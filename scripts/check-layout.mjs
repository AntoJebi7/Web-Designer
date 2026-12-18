#!/usr/bin/env node
// Finds layout bugs a person would see: horizontal overflow, content cut off at the
// screen edge, clipped text, text touching the edge, tiny text and small tap targets.
// Scrolls every page top to bottom at each width so scroll animations have run,
// then takes a full-page screenshot.
//
// Also collects console errors, page errors, failed requests, layout shift (CLS)
// and long animation frames (jank) while scrolling.
//
// Type and density checks (rules in docs/density.md and docs/brand.md): body line length,
// body line height, body text size on phones, number of font families, script fonts used
// where they cannot be read, text blocks touching or overlapping, heading spacing and
// words per section.
//
// Section fit checks (rules in docs/viewport-fit.md): the main action fully inside the first
// screen, a heading stranded at the bottom of the screen with its content below the fold,
// pinned or sticky content taller than the screen, sticky and fixed bars covering too much of
// the screen and a marked focal area (data-safe) cropped by its frame. One screenshot per
// section at 390, 1440 and the short laptop size goes to review/layout/sections/.
//
// Phone and browser checks (rules in docs/browsers.md): fixed elements inside a transformed
// ancestor and sticky elements inside an overflow ancestor, form fields under 16px on touch
// screens, autoplay video without muted or playsinline, more than one live WebGL context,
// a CSS scan for 100vh without svh or dvh, :hover outside (hover: hover) and
// background-attachment: fixed, a reduced-motion pass and a no-JavaScript pass.
//
// Usage: node scripts/check-layout.mjs <base-url> [path ...] [--all-browsers] [--script-fonts=Name,Name]
//   In Git Bash on Windows, prefix with MSYS_NO_PATHCONV=1 so "/" is not turned into a folder path.
//   node scripts/check-layout.mjs http://localhost:3000 / /services /contact
//   --all-browsers also runs Firefox and WebKit (Safari) at 390 and 1440 wide
//   --script-fonts adds the site's script or handwritten families to the list below.
//   Mark script text in markup with data-font="script" so it is found whatever the family name.
//   Mark text that is meant to sit over other text or media with data-overlay.
// Needs: npm i -D playwright && npx playwright install chromium
// Output: review/layout/report.md, review/layout/<page>-<width>.png and review/layout/sections/*.png
// Exit code 1 when a problem is found. Warnings are listed but do not fail the run.

import { chromium, firefox, webkit } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";

// Type and density thresholds. "playbook" marks our own calibration, not a published
// standard: tune those on award-winning sites before treating them as hard rules.
const CONFIG = {
  phoneMaxWidth: 767, // widths up to this count as phones
  bodyMinChars: 40, // p and li with less own text are labels, not body text (playbook)
  bodyMinPx: 16, // body text floor on phones (NN/g, iOS input zoom)
  lineLengthMax: 80, // characters per line, problem above (WCAG 1.4.8)
  lineLengthWarn: 75, // characters per line, warning above (Baymard 50 to 75)
  lineHeightMin: 1.4, // body line height, problem below (WCAG 1.4.8 and 1.4.12)
  lineHeightWarn: 1.5, // body line height, warning below (playbook)
  familiesMax: 3, // font families on one page, problem above; warning at exactly 3
  scriptMaxChars: 30, // script or handwritten text longer than this is a problem
  scriptMinPx: 24, // script or handwritten text smaller than this is a problem
  scriptBanned: "nav, button, [role=button], label, input, select, textarea, [role=alert], th, td",
  // Script and handwritten families found by name (lowercase; a trailing * matches a prefix).
  scriptFamilies: [
    "pacifico", "lobster", "great vibes", "dancing script", "caveat", "caveat brush", "sacramento",
    "allura", "alex brush", "parisienne", "pinyon script", "satisfy", "kaushan script", "homemade apple",
    "mrs saint delafield", "monsieur la doulaise", "mea culpa", "ephesis", "yellowtail", "cookie",
    "tangerine", "marck script", "shadows into light", "indie flower", "permanent marker", "amatic sc",
    "playwrite*", "kalam", // codespell:ignore playwrite
    "courgette", "cedarville cursive", "la belle aurore", "nothing you could do",
  ],
  iconFamilies: /icon|awesome|material symbols|glyph/i, // not counted as type families
  overlapPx: 4, // text boxes overlapping more than this in both directions is a problem (playbook)
  touchPx: 2, // text boxes closer than this (but not overlapping) is a warning (playbook)
  headingLabelChars: 40, // a short smaller line right above a heading is its eyebrow, not the gap above (playbook)
  sectionWordsWarn: 100, // words in one top-level section, warning above (playbook, NN/g)
  sectionWordsMax: 150, // words in one top-level section, flagged as too dense above (playbook)
  heroWordsWarn: 40, // words in the first section, warning above (playbook)
  perCheckLimit: 6, // report at most this many lines per check per screen, then a count
  // Section fit (docs/viewport-fit.md). All playbook defaults.
  foldBand: 0.15, // a heading whose top sits in this bottom share of the screen, with its content below the fold, is a warning
  overlayMaxShare: 0.22, // sticky and fixed bars together may cover at most this share of the screen height
  overlayMinWidth: 0.4, // bars narrower than this share of the screen width (a chat bubble, a cursor) are not counted
  overlayFullScreen: 0.9, // fixed layers at least this tall are backgrounds or open menus, not bars
  pinTolerancePx: 1, // pinned or sticky content may exceed the screen height by this much
  safeTolerancePx: 1, // a data-safe area may be cropped by this much before it fails
  // Phones and browsers (docs/browsers.md).
  inputMinPx: 16, // form fields under this size make iOS zoom in on focus
  webglMax: 1, // live WebGL contexts per page, warning above
  cssListLimit: 3, // selectors listed per CSS scan finding
  motionPassSize: [390, 844], // size for the reduced-motion and no-JavaScript passes
  sectionShotSizes: ["390x844", "1440x900", "1366x657"], // sizes that save one screenshot per section
};

const args = process.argv.slice(2);
const allBrowsers = args.includes("--all-browsers");
const scriptArg = args.find((a) => a.startsWith("--script-fonts="));
if (scriptArg) CONFIG.scriptFamilies.push(...scriptArg.split("=")[1].split(",").map((s) => s.trim().toLowerCase()).filter(Boolean));
const [base, ...paths] = args.filter((a) => !a.startsWith("--"));
if (!base) {
  console.log("Usage: node scripts/check-layout.mjs <base-url> [path ...]");
  process.exit(2);
}
const pages = paths.length ? paths : ["/"];
const viewports = [
  [320, 640], [360, 780], [375, 812], [390, 844], [414, 896],
  [844, 390], // phone landscape
  [344, 882], // foldable cover screen
  [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080],
  [1366, 657], // short laptop: 1366x768 minus browser bars
];
const outDir = "review/layout";
const shotDir = `${outDir}/sections`;
mkdirSync(shotDir, { recursive: true });

// ---- Probes that run inside the page (each is passed to page.evaluate) ----

// Shared helpers, rebuilt inside each probe because page.evaluate cannot see this file's scope.
const HELPERS = `
  const describe = (el) => {
    const id = el.id ? "#" + el.id : "";
    const cls = typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\\s+/).slice(0, 2).join(".") : "";
    const text = (el.innerText || el.getAttribute("aria-label") || "").trim().slice(0, 40).replace(/\\s+/g, " ");
    return "<" + el.tagName.toLowerCase() + id + cls + ">" + (text ? ' "' + text + '"' : "");
  };
  const shown = (el) => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (s.display === "none" || s.visibility === "hidden" || r.width < 1 || r.height < 1) return false;
    if (typeof el.checkVisibility === "function" && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    return !el.closest("[aria-hidden=true]");
  };
  const sectionList = () => {
    let list = [...document.querySelectorAll("[data-section]")];
    if (!list.length) list = [...document.querySelectorAll("main > section, main > div > section, body > section, main > *")];
    list = list.filter((s, i, a) => !a.some((o) => o !== s && o.contains(s)) && !s.closest("nav, footer") && s.getBoundingClientRect().height > 1);
    return list;
  };
  const headerHeight = () => {
    let h = 0;
    for (const el of document.querySelectorAll("body *")) {
      const s = getComputedStyle(el);
      if (s.position !== "fixed" && s.position !== "sticky") continue;
      const r = el.getBoundingClientRect();
      if (r.top <= 1 && r.bottom > 0 && r.width >= innerWidth * 0.5 && r.height < innerHeight * 0.3 && shown(el)) h = Math.max(h, r.bottom);
    }
    return h;
  };
`;
const probe = (body) => new Function("arg", `${HELPERS}\n${body}`);

// First screen and whole-page fit, run at scroll position 0.
const fitProbe = probe(`
  const { cfg, touch, once } = arg;
  const issues = [], warnings = [];
  const vh = innerHeight, vw = document.documentElement.clientWidth;
  const sections = sectionList();

  // Main action fully inside the first screen and not covered.
  const first = sections[0];
  const cta = document.querySelector("[data-primary-cta]") || (first && [...first.querySelectorAll("a[href], button")].find(shown));
  if (!cta) warnings.push("No main action found in the first section: mark it data-primary-cta");
  else if (!shown(cta)) issues.push("Main action is hidden on the first screen: " + describe(cta));
  else {
    const r = cta.getBoundingClientRect();
    if (r.top < -1 || r.left < -1 || r.bottom > vh + 1 || r.right > vw + 1) {
      issues.push("Main action is not fully inside the first screen (" + Math.round(r.top) + " to " + Math.round(r.bottom) + "px on a " + vh + "px screen): " + describe(cta));
    } else {
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (hit && !cta.contains(hit) && !hit.contains(cta)) issues.push("Main action is covered by " + describe(hit) + ": " + describe(cta));
    }
  }

  // Pinned or sticky content taller than the screen.
  const pinned = new Set([...document.querySelectorAll(".pin-spacer > *, [data-pin]")]);
  for (const el of document.querySelectorAll("body *")) if (getComputedStyle(el).position === "sticky") pinned.add(el);
  for (const el of pinned) {
    const r = el.getBoundingClientRect();
    if (r.height > 1 && r.height > vh + cfg.pinTolerancePx && getComputedStyle(el).display !== "none") {
      issues.push("Pinned or sticky content is taller than the screen (" + Math.round(r.height) + "px on a " + vh + "px screen), so part of it can never be seen: " + describe(el));
    }
  }

  // Fixed inside a transformed ancestor, sticky inside an overflow ancestor.
  const containing = (s) => s.transform !== "none" || s.filter !== "none" || s.perspective !== "none" ||
    /paint|layout|strict|content/.test(s.contain) || /transform|filter|perspective/.test(s.willChange) ||
    (s.backdropFilter && s.backdropFilter !== "none") || (s.webkitBackdropFilter && s.webkitBackdropFilter !== "none");
  for (const el of document.querySelectorAll("body *")) {
    const pos = getComputedStyle(el).position;
    if (pos !== "fixed" && pos !== "sticky") continue;
    if (el.closest(".pin-spacer")) continue; // GSAP manages its own pins
    for (let a = el.parentElement; a && a !== document.body && a !== document.documentElement; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (pos === "fixed" && containing(s)) { issues.push("Fixed element sits inside a transformed or filtered ancestor, so it scrolls away (render it through a portal): " + describe(el) + " in " + describe(a)); break; }
      if (pos === "sticky" && /(hidden|auto|scroll)/.test(s.overflowX + " " + s.overflowY)) { issues.push("Sticky element sits inside an overflow hidden, auto or scroll ancestor, so it never sticks (use overflow: clip): " + describe(el) + " in " + describe(a)); break; }
    }
  }

  // Focal area marked data-safe="x y w h" (percent of the source) cropped by its frame.
  const pct = (v, total, free) => {
    if (/%$/.test(v)) return (parseFloat(v) / 100) * free;
    if (/px$/.test(v)) return parseFloat(v);
    return ({ left: 0, top: 0, center: 0.5, right: 1, bottom: 1 }[v] ?? 0.5) * free;
  };
  for (const el of document.querySelectorAll("img[data-safe], video[data-safe], picture[data-safe] img")) {
    const media = el;
    const safeAttr = (el.getAttribute("data-safe") || el.closest("[data-safe]")?.getAttribute("data-safe") || "").trim().split(/[\\s,]+/).map(parseFloat);
    const nw = media.naturalWidth || media.videoWidth, nh = media.naturalHeight || media.videoHeight;
    if (safeAttr.length !== 4 || safeAttr.some(isNaN) || !nw || !nh || !shown(media)) continue;
    const s = getComputedStyle(media);
    const bw = media.clientWidth, bh = media.clientHeight;
    let sx, sy;
    if (s.objectFit === "cover") sx = sy = Math.max(bw / nw, bh / nh);
    else if (s.objectFit === "contain" || s.objectFit === "scale-down") sx = sy = Math.min(bw / nw, bh / nh, s.objectFit === "scale-down" ? 1 : Infinity);
    else if (s.objectFit === "none") sx = sy = 1;
    else { sx = bw / nw; sy = bh / nh; }
    const [px, py] = (s.objectPosition || "50% 50%").split(/\\s+/);
    const ox = pct(px, bw, bw - nw * sx), oy = pct(py || "50%", bh, bh - nh * sy);
    const rect = media.getBoundingClientRect();
    const k = rect.width / (bw || 1), kv = rect.height / (bh || 1);
    const [x, y, w, h] = safeAttr;
    const safe = {
      left: rect.left + (ox + (x / 100) * nw * sx) * k,
      top: rect.top + (oy + (y / 100) * nh * sy) * kv,
      right: rect.left + (ox + ((x + w) / 100) * nw * sx) * k,
      bottom: rect.top + (oy + ((y + h) / 100) * nh * sy) * kv,
    };
    let clip = { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom };
    for (let a = media.parentElement; a && a !== document.body; a = a.parentElement) {
      const as = getComputedStyle(a);
      if (/(hidden|clip)/.test(as.overflowX + " " + as.overflowY) || as.clipPath !== "none") {
        const ar = a.getBoundingClientRect();
        clip = { left: Math.max(clip.left, ar.left), top: Math.max(clip.top, ar.top), right: Math.min(clip.right, ar.right), bottom: Math.min(clip.bottom, ar.bottom) };
      }
    }
    const t = cfg.safeTolerancePx;
    const cut = Math.max(clip.left - safe.left, clip.top - safe.top, safe.right - clip.right, safe.bottom - clip.bottom);
    if (cut > t) issues.push("Focal area (data-safe) is cropped by " + Math.round(cut) + "px at this size: move object-position or change the crop: " + describe(el.closest("picture") || media));
  }

  // Form fields that make iOS zoom in.
  if (touch) {
    for (const el of document.querySelectorAll("input, select, textarea")) {
      if (/^(hidden|checkbox|radio|range|submit|button|reset|color|file|image)$/i.test(el.type || "") || !shown(el)) continue;
      const px = parseFloat(getComputedStyle(el).fontSize);
      if (px < cfg.inputMinPx) issues.push("Form field text " + px + "px on a touch screen (minimum " + cfg.inputMinPx + "px or iOS zooms in on focus): " + describe(el));
    }
  }

  if (once) {
    // Autoplay video rules (iOS needs muted and playsinline).
    for (const v of document.querySelectorAll("video")) {
      if (!(v.autoplay || v.hasAttribute("autoplay"))) continue;
      const miss = [];
      if (!(v.muted || v.hasAttribute("muted"))) miss.push("muted");
      if (!(v.playsInline || v.hasAttribute("playsinline"))) miss.push("playsinline");
      if (miss.length) issues.push("Autoplay video without " + miss.join(" and ") + " (iOS will not play it inline): " + describe(v));
    }
    // Live WebGL contexts (counted by the init script).
    const gl = [...(window.__glCanvases || new Map()).entries()].filter(([c, ctx]) => c.isConnected && !(ctx.isContextLost && ctx.isContextLost()));
    if (gl.length > cfg.webglMax) warnings.push(gl.length + " live WebGL contexts on one page (aim for " + cfg.webglMax + "; phones drop contexts and run out of memory): " + gl.slice(0, 3).map(([c]) => describe(c)).join(", "));
    // CSS scan of loaded stylesheets.
    const found = { vh: [], hover: [], attach: [] };
    const walk = (rules, ctx) => {
      for (const r of rules) {
        if (r instanceof CSSMediaRule) { walk(r.cssRules, { ...ctx, hover: ctx.hover || /hover\\s*:\\s*hover|pointer\\s*:\\s*fine/.test(r.conditionText || r.media.mediaText) }); continue; }
        if (r instanceof CSSSupportsRule) { walk(r.cssRules, { ...ctx, fallback: ctx.fallback || /not\\s*\\(.*(svh|dvh)/.test(r.conditionText) }); continue; }
        if (r instanceof CSSStyleRule) {
          const sel = r.selectorText || "";
          if (r.style.length) {
            if ([r.style.height, r.style.minHeight, r.style.maxHeight].some((v) => /(^|[^.\\d])100vh/.test(v || "")) && !/\\d(svh|dvh|lvh)/.test(r.style.cssText) && !ctx.fallback) found.vh.push(sel);
            if (/:hover/.test(sel) && !ctx.hover) found.hover.push(sel);
            if (/fixed/.test(r.style.backgroundAttachment || "")) found.attach.push(sel);
          }
          if (r.cssRules && r.cssRules.length) walk(r.cssRules, ctx);
          continue;
        }
        if (r.cssRules) walk(r.cssRules, ctx);
      }
    };
    for (const sheet of document.styleSheets) { try { walk(sheet.cssRules, {}); } catch {} }
    const list = (a) => [...new Set(a)].slice(0, cfg.cssListLimit).join(", ") + (new Set(a).size > cfg.cssListLimit ? " and " + (new Set(a).size - cfg.cssListLimit) + " more" : "");
    if (found.vh.length) warnings.push("CSS uses 100vh with no svh or dvh value (hides content behind phone toolbars): " + list(found.vh));
    if (found.hover.length) warnings.push(":hover rules outside @media (hover: hover) (hover sticks after a tap on phones): " + list(found.hover));
    if (found.attach.length) warnings.push("background-attachment: fixed (iOS ignores it; use a fixed layer or a GSAP parallax): " + list(found.attach));
  }
  return { issues, warnings };
`);

// Sticky and fixed bars: share of the screen height they cover at the current scroll position.
const overlayProbe = probe(`
  const { cfg } = arg;
  const vh = innerHeight, vw = document.documentElement.clientWidth;
  const spans = [], names = [];
  for (const el of document.querySelectorAll("body *")) {
    const s = getComputedStyle(el);
    if (s.position !== "fixed" && s.position !== "sticky") continue;
    if (el.closest(".pin-spacer") || !shown(el)) continue;
    if (s.position === "sticky" && el.closest("main") && !el.matches("header, nav, [role=banner], [data-sticky-ui]")) continue; // sticky content, not a bar
    const r = el.getBoundingClientRect();
    const top = Math.max(0, r.top), bottom = Math.min(vh, r.bottom);
    if (bottom - top < 1 || r.width < vw * cfg.overlayMinWidth || r.height >= vh * cfg.overlayFullScreen) continue;
    spans.push([top, bottom]);
    names.push(describe(el));
  }
  spans.sort((a, b) => a[0] - b[0]);
  let covered = 0, end = -1;
  for (const [t, b] of spans) { if (b <= end) continue; covered += b - Math.max(t, end); end = b; }
  return { share: covered / vh, names: [...new Set(names)].slice(0, 4) };
`);

// Sections: their tops (for screenshots and resting positions) and the sticky header height.
const sectionsProbe = probe(`
  return { header: headerHeight(), list: sectionList().map((s, i) => ({ name: s.dataset.section || s.id || "section-" + (i + 1), top: s.getBoundingClientRect().top + scrollY })) };
`);

// At a resting position: a heading in the bottom band whose content starts below the fold.
const foldProbe = probe(`
  const { cfg } = arg;
  const vh = innerHeight, out = [];
  const content = (h) => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
    walker.currentNode = h;
    let n;
    while ((n = walker.nextNode())) {
      if (h.contains(n) || /^H[1-6]$/.test(n.tagName) || n.closest("[aria-hidden=true]")) continue;
      const media = /^(IMG|VIDEO|CANVAS|PICTURE|svg)$/i.test(n.tagName);
      const own = [...n.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim().length > 1);
      if ((media || own) && shown(n)) return n;
    }
    return null;
  };
  for (const h of document.querySelectorAll("h1, h2, h3")) {
    if (!shown(h)) continue;
    const r = h.getBoundingClientRect();
    if (r.top < vh * (1 - cfg.foldBand) || r.top >= vh) continue;
    const c = content(h);
    if (c && c.getBoundingClientRect().top >= vh - 1) out.push("Heading sits in the bottom " + Math.round(cfg.foldBand * 100) + "% of the screen with its content below the fold: " + describe(h));
  }
  return out;
`);

// Reduced motion: text that stays invisible.
const hiddenTextProbe = probe(`
  const out = [];
  for (const el of document.querySelectorAll("body *")) {
    if (el.closest("nav, dialog, [role=dialog], [aria-modal], [aria-hidden=true], [inert], [hidden], script, style, noscript, template")) continue;
    const own = [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim().length > 1);
    if (!own) continue;
    const s = getComputedStyle(el), r = el.getBoundingClientRect();
    if (s.display === "none" || r.width < 1 || r.height < 1) continue;
    if (typeof el.checkVisibility === "function" ? !el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) : (s.visibility === "hidden" || Number(s.opacity) < 0.1)) out.push(describe(el));
  }
  return out;
`);

// No JavaScript: the main heading and main text are there.
const noJsProbe = probe(`
  const out = [];
  const h1 = [...document.querySelectorAll("h1")].find(shown);
  if (!h1) out.push("No visible main heading (h1) without JavaScript: it must be in the server HTML and not start hidden");
  const first = sectionList()[0] || document.querySelector("main") || document.body;
  const p = [...first.querySelectorAll("p, li")].find((el) => shown(el) && (el.innerText || "").trim().length >= 40);
  if (!p) out.push("No visible main text in the first section without JavaScript: the sub line must be in the server HTML and not start hidden");
  return out;
`);

// Counts live WebGL contexts: installed before any page script runs.
const glInit = () => {
  window.__glCanvases = new Map();
  const orig = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
    const ctx = orig.call(this, type, ...rest);
    if (ctx && /webgl/i.test(type)) window.__glCanvases.set(this, ctx);
    return ctx;
  };
};
const settle = (ms) => new Promise((r) => setTimeout(r, ms));
const scrollThrough = async (page) => page.evaluate(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  await wait(600);
  const step = window.innerHeight * 0.6;
  for (let y = 0; y < document.documentElement.scrollHeight; y += step) { window.scrollTo(0, y); await wait(120); }
  window.scrollTo(0, 0);
  await wait(400);
});
const pageName = (path) => (path === "/" ? "home" : path.replace(/\W+/g, "-").replace(/^-|-$/g, ""));

const runs = [["chromium", chromium, viewports]];
if (allBrowsers) {
  runs.push(["firefox", firefox, [[390, 844], [1440, 900]]]);
  runs.push(["webkit", webkit, [[390, 844], [1440, 900]]]);
}
const lines = ["# Layout check", "", `Base: ${base}`, ""];
let problems = 0;
let warnings = 0;

for (const [browserName, engine, sizes] of runs) {
const browser = await engine.launch();
for (const path of pages) {
  for (const [width, height] of sizes) {
    const touch = width < 1024;
    const context = await browser.newContext({
      viewport: { width, height },
      hasTouch: touch,
      ...(browserName === "firefox" ? {} : { isMobile: touch && width < height }),
    });
    const page = await context.newPage();
    const runtime = [];
    page.on("console", (m) => { if (m.type() === "error" || /hydrat/i.test(m.text())) runtime.push(`Console ${m.type()}: ${m.text().slice(0, 160)}`); });
    page.on("pageerror", (e) => runtime.push(`Page error: ${String(e.message).slice(0, 160)}`));
    page.on("response", (r) => { if (r.status() >= 400) runtime.push(`Failed request ${r.status()}: ${r.url().slice(0, 120)}`); });
    page.on("requestfailed", (r) => { if (!/ERR_ABORTED|NS_BINDING_ABORTED/.test(r.failure()?.errorText || "")) runtime.push(`Request failed: ${r.url().slice(0, 120)} (${r.failure()?.errorText})`); });
    await page.addInitScript(() => {
      window.__cls = 0; window.__longFrames = [];
      try {
        new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true });
      } catch {}
      try {
        new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.duration > 100) window.__longFrames.push(Math.round(e.duration)); }).observe({ type: "long-animation-frame", buffered: true });
      } catch {}
    });
    await page.addInitScript(glInit);
    await page.goto(new URL(path, base).href, { waitUntil: "networkidle" });

    // Scroll through so lazy content and scroll-triggered animations settle.
    await page.evaluate(async () => {
      await new Promise((r) => setTimeout(r, 600));
      window.__longFrames = []; // ignore start-up work, count only frames while scrolling
      const step = window.innerHeight * 0.6;
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 400));
    });

    const result = await page.evaluate(({ touch, cfg }) => {
      const issues = [];
      const warnings = [];
      const vw = document.documentElement.clientWidth;
      const describe = (el) => {
        const id = el.id ? `#${el.id}` : "";
        const cls = typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "";
        const text = (el.innerText || el.getAttribute("aria-label") || "").trim().slice(0, 40).replace(/\s+/g, " ");
        return `<${el.tagName.toLowerCase()}${id}${cls}>${text ? ` "${text}"` : ""}`;
      };
      const clippedByAncestor = (el) => {
        for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
          const s = getComputedStyle(p);
          if (/(hidden|clip)/.test(s.overflowX) || /(hidden|clip)/.test(s.overflow)) {
            const r = p.getBoundingClientRect();
            if (r.left >= -1 && r.right <= vw + 1) return true;
          }
        }
        return false;
      };
      const visible = (el) => {
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return s.display !== "none" && s.visibility !== "hidden" && Number(s.opacity) > 0.05 && r.width > 0 && r.height > 0;
      };

      if (document.documentElement.scrollWidth > vw + 1) {
        issues.push(`Page scrolls sideways: content is ${document.documentElement.scrollWidth}px on a ${vw}px screen`);
      }

      const all = [...document.body.querySelectorAll("*")].filter(visible);
      let edge = 0;
      for (const el of all) {
        const r = el.getBoundingClientRect();
        const s = getComputedStyle(el);
        if (s.position === "fixed" && el.getAttribute("aria-hidden") === "true") continue;

        // Sticks out of the screen and nothing clips it.
        if ((r.right > vw + 1 || r.left < -1) && !clippedByAncestor(el) && r.width < vw * 3) {
          issues.push(`Sticks out past the screen edge (${Math.round(r.left)} to ${Math.round(r.right)}px): ${describe(el)}`);
        }

        const hasOwnText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
        if (!hasOwnText) continue;

        // Text cut off inside its own box.
        if ((el.scrollWidth > el.clientWidth + 2 && /(hidden|clip)/.test(s.overflowX)) ||
            (el.scrollHeight > el.clientHeight + 2 && /(hidden|clip)/.test(s.overflowY) && s.webkitLineClamp === "none")) {
          issues.push(`Text is cut off: ${describe(el)}`);
        }
        // Text touching the screen edge (less than 12px gutter), measured on the text itself.
        const range = document.createRange();
        range.selectNodeContents(el);
        const t = range.getBoundingClientRect();
        if (t.width > 0 && t.width < vw - 4 && ((t.left < 12 && t.left >= 0) || (vw - t.right < 12 && t.right <= vw)) && !clippedByAncestor(el) && edge < 5) {
          edge++;
          issues.push(`Text touches the screen edge: ${describe(el)}`);
        }
        // Tiny text.
        if (parseFloat(s.fontSize) < 12 && el.innerText.trim().length > 3) {
          issues.push(`Text smaller than 12px (${s.fontSize}): ${describe(el)}`);
        }
      }

      // Tap targets on touch screens.
      if (touch) {
        for (const el of document.querySelectorAll("a[href], button, [role=button], input, select, textarea")) {
          if (!visible(el)) continue;
          const r = el.getBoundingClientRect();
          const inline = getComputedStyle(el).display === "inline" && el.closest("p, li");
          if (!inline && (r.width < 44 || r.height < 44) && r.width * r.height < 44 * 44) {
            issues.push(`Tap target under 44px (${Math.round(r.width)}x${Math.round(r.height)}): ${describe(el)}`);
          }
        }
      }
      if (window.__cls > 0.05) issues.push(`Layout shift CLS ${window.__cls.toFixed(3)} (pass mark under 0.05)`);
      if (window.__longFrames.length) issues.push(`Jank: ${window.__longFrames.length} frame(s) over 100ms while scrolling (longest ${Math.max(...window.__longFrames)}ms)`);

      // ---- Type and density checks (docs/density.md, docs/brand.md) ----
      const counts = {};
      const add = (list, check, msg) => {
        counts[check] = (counts[check] || 0) + 1;
        if (counts[check] <= cfg.perCheckLimit) list.push(msg);
        else if (counts[check] === cfg.perCheckLimit + 1) list.push(`${check}: more found, fix the ones above and rerun`);
      };
      const phone = vw <= cfg.phoneMaxWidth;
      const seen = (el) => {
        if (typeof el.checkVisibility === "function" && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
        const r = el.getBoundingClientRect();
        return visible(el) && r.width > 1 && r.height > 1 && !el.closest("[aria-hidden=true]");
      };
      const ownText = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").replace(/\s+/g, " ").trim();
      const family = (s) => (s.fontFamily.split(",")[0] || "").replace(/["']/g, "").trim()
        .replace(/^_+/, "").replace(/_Fallback.*$/i, "").replace(/_[0-9a-f]{4,}$/i, "").replace(/_/g, " ").trim();
      const iconRe = new RegExp(cfg.iconFamilies, "i");
      const isScriptFamily = (name) => {
        const n = name.toLowerCase();
        return cfg.scriptFamilies.some((f) => (f.endsWith("*") ? n.startsWith(f.slice(0, -1)) : n === f));
      };
      // Rendered lines of an element: union of its text rects per line.
      const lineBoxes = (el, fontPx) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const rows = [];
        for (const r of range.getClientRects()) {
          if (r.width < 1 || r.height < 1) continue;
          const row = rows.find((x) => Math.abs(x.top - r.top) < fontPx * 0.5);
          if (row) { row.left = Math.min(row.left, r.left); row.right = Math.max(row.right, r.right); row.bottom = Math.max(row.bottom, r.bottom); }
          else rows.push({ top: r.top, bottom: r.bottom, left: r.left, right: r.right });
        }
        return rows;
      };

      // Body text: line length, line height and size.
      const root = document.querySelector("main") || document.body;
      for (const el of root.querySelectorAll("p, li")) {
        if (el.closest("nav, header, footer, button, [role=button], figcaption") || !seen(el)) continue;
        const text = (el.innerText || "").replace(/\s+/g, " ").trim();
        if (text.length < cfg.bodyMinChars) continue;
        const s = getComputedStyle(el);
        const px = parseFloat(s.fontSize);
        if (phone && px < cfg.bodyMinPx) add(issues, "Body text size", `Body text ${px}px on a phone (minimum ${cfg.bodyMinPx}px): ${describe(el)}`);
        const lh = s.lineHeight === "normal" ? 1.2 : parseFloat(s.lineHeight) / px;
        if (lh < cfg.lineHeightMin) add(issues, "Body line height", `Body line height ${lh.toFixed(2)} (minimum ${cfg.lineHeightMin}${s.lineHeight === "normal" ? ", set it, do not leave it at normal" : ""}): ${describe(el)}`);
        else if (lh < cfg.lineHeightWarn) add(warnings, "Body line height", `Body line height ${lh.toFixed(2)} (aim for ${cfg.lineHeightWarn} to 1.65): ${describe(el)}`);
        const rows = lineBoxes(el, px);
        if (rows.length >= 2) {
          const widths = rows.map((r) => r.right - r.left);
          const total = widths.reduce((a, b) => a + b, 0);
          const perLine = Math.round((text.length * Math.max(...widths)) / total);
          if (perLine > cfg.lineLengthMax) add(issues, "Line length", `Lines about ${perLine} characters long (maximum ${cfg.lineLengthMax}, aim 45 to 75): ${describe(el)}`);
          else if (perLine > cfg.lineLengthWarn) add(warnings, "Line length", `Lines about ${perLine} characters long (aim 45 to ${cfg.lineLengthWarn}): ${describe(el)}`);
        }
      }

      // Font families and script fonts, over every visible element with its own text.
      const families = new Map();
      const blocks = new Set();
      const blockOf = (el) => {
        for (let p = el; p && p !== document.body; p = p.parentElement) {
          if (/^(block|flex|grid|list-item|table-cell|table-caption|flow-root|inline-flex|inline-grid)$/.test(getComputedStyle(p).display)) return p;
        }
        return el;
      };
      for (const el of all) {
        const own = ownText(el);
        if (own.length < 2 || !seen(el)) continue;
        const s = getComputedStyle(el);
        const fam = family(s);
        if (fam && !iconRe.test(fam) && !el.closest("code, pre, kbd, samp")) {
          if (!families.has(fam)) families.set(fam, describe(el));
        }
        const markedScript = el.closest('[data-font="script"]');
        if (markedScript || isScriptFamily(fam)) {
          const text = (el.innerText || "").replace(/\s+/g, " ").trim();
          const px = parseFloat(s.fontSize);
          const why = [];
          if (text.length > cfg.scriptMaxChars) why.push(`${text.length} characters (maximum ${cfg.scriptMaxChars})`);
          if (px < cfg.scriptMinPx) why.push(`${px}px (minimum ${cfg.scriptMinPx}px)`);
          if (s.textTransform === "uppercase") why.push("set in capitals");
          if (el.closest(cfg.scriptBanned)) why.push("inside navigation, a button, a form or a table");
          if (why.length) add(issues, "Script font", `Script or handwritten font (${markedScript ? "marked data-font=script" : fam}) where it cannot be read: ${why.join(", ")}: ${describe(el)}`);
        }
        if (!el.closest("[data-overlay]") && !el.closest("nav, header") && !["fixed", "sticky"].includes(s.position)) blocks.add(blockOf(el));
      }
      const famList = [...families.keys()];
      if (famList.length > cfg.familiesMax) issues.push(`${famList.length} font families on one page (maximum ${cfg.familiesMax}, aim for 2): ${famList.join(", ")}`);
      else if (famList.length === cfg.familiesMax) warnings.push(`${famList.length} font families on one page (aim for 2 plus an optional mono for code or data): ${famList.join(", ")}`);

      // Text blocks touching or overlapping.
      const fixedUp = (el) => { for (let p = el; p; p = p.parentElement) if (["fixed", "sticky"].includes(getComputedStyle(p).position)) return true; return false; };
      const boxes = [...blocks].filter((b) => seen(b) && !fixedUp(b)).map((b) => {
        const range = document.createRange();
        range.selectNodeContents(b);
        return { el: b, r: range.getBoundingClientRect(), px: parseFloat(getComputedStyle(b).fontSize) };
      }).filter((b) => b.r.width > 1 && b.r.height > 1);
      for (let i = 0; i < boxes.length; i++) {
        for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i], b = boxes[j];
          if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
          const ox = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
          const oy = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
          if (ox > cfg.overlapPx && oy > cfg.overlapPx) add(issues, "Overlap", `Text overlaps other text (${Math.round(ox)}x${Math.round(oy)}px; mark it data-overlay if this is the design): ${describe(a.el)} and ${describe(b.el)}`);
          else if ((ox > cfg.overlapPx && oy > -cfg.touchPx) || (oy > cfg.overlapPx && ox > -cfg.touchPx)) add(warnings, "Touching", `Text blocks touch with no space between them: ${describe(a.el)} and ${describe(b.el)}`);
        }
      }

      // Heading spacing: the gap above a heading must be larger than the gap below it.
      const ordered = boxes.slice().sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      const sameColumn = (a, b) => Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 0;
      for (let i = 0; i < ordered.length; i++) {
        const h = ordered[i];
        if (!/^H[1-6]$/.test(h.el.tagName)) continue;
        const next = ordered.slice(i + 1).find((x) => sameColumn(x, h) && x.r.top >= h.r.bottom - cfg.overlapPx);
        const before = ordered.slice(0, i).reverse().filter((x) => sameColumn(x, h) && x.r.bottom <= h.r.top + cfg.overlapPx);
        let prev = before[0];
        if (!next || !prev) continue;
        const below = next.r.top - h.r.bottom;
        // A short, smaller line right above the heading is its eyebrow: measure from the block above it.
        const prevText = (prev.el.innerText || "").trim();
        if (prevText.length <= cfg.headingLabelChars && prev.px < h.px && h.r.top - prev.r.bottom <= Math.max(below, 0) + cfg.touchPx) prev = before[1];
        if (!prev) continue;
        const above = h.r.top - prev.r.bottom;
        if (above <= below) add(issues, "Heading spacing", `Heading sits closer to the text above (${Math.round(above)}px) than to its own content (${Math.round(below)}px): ${describe(h.el)}`);
      }

      // Words per top-level section.
      const sections = [...document.querySelectorAll("main > section, main > div > section, body > section")].filter((s) => seen(s) && !s.closest("nav, footer"));
      sections.forEach((sec, i) => {
        const words = (sec.innerText || "").split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
        const limit = i === 0 ? cfg.heroWordsWarn : cfg.sectionWordsWarn;
        if (words > cfg.sectionWordsMax) add(warnings, "Words", `Section ${i + 1} has ${words} words (aim under ${cfg.sectionWordsWarn}, ${cfg.sectionWordsMax} is too dense): ${describe(sec)}`);
        else if (words > limit) add(warnings, "Words", `Section ${i + 1} has ${words} words (aim under ${limit}${i === 0 ? " for the first screen" : ""}): ${describe(sec)}`);
      });

      return { issues: [...new Set(issues)], warnings: [...new Set(warnings)] };
    }, { touch, cfg: { ...CONFIG, iconFamilies: CONFIG.iconFamilies.source } });
    const found = result.issues;
    const name = `${browserName}-${pageName(path)}-${width}x${height}`;

    // Section fit (docs/viewport-fit.md) and phone and browser checks (docs/browsers.md).
    const cfg = { ...CONFIG, iconFamilies: CONFIG.iconFamilies.source };
    const fit = await page.evaluate(fitProbe, { cfg, touch, once: sizes[0][0] === width && sizes[0][1] === height });
    found.push(...fit.issues);
    result.warnings.push(...fit.warnings);
    const { header, list } = await page.evaluate(sectionsProbe, {});
    const folds = new Map((await page.evaluate(foldProbe, { cfg })).map((f) => [f, f]));
    let overlay = await page.evaluate(overlayProbe, { cfg });
    const shoot = browserName === "chromium" && CONFIG.sectionShotSizes.includes(`${width}x${height}`);
    for (const [i, sec] of list.entries()) {
      await page.evaluate((y) => window.scrollTo(0, y), Math.max(0, sec.top - header));
      await settle(250);
      for (const f of await page.evaluate(foldProbe, { cfg })) if (!folds.has(f)) folds.set(f, `${f} (resting at section "${sec.name}")`);
      const o = await page.evaluate(overlayProbe, { cfg });
      if (o.share > overlay.share) overlay = o;
      if (shoot) await page.screenshot({ path: `${shotDir}/${name}-${String(i + 1).padStart(2, "0")}-${sec.name.replace(/\W+/g, "-")}.png` });
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await settle(300);
    result.warnings.push(...[...folds.values()].slice(0, CONFIG.perCheckLimit));
    if (overlay.share > CONFIG.overlayMaxShare) found.push(`Sticky and fixed bars cover ${Math.round(overlay.share * 100)}% of the screen height (maximum ${Math.round(CONFIG.overlayMaxShare * 100)}%): ${overlay.names.join(", ")}`);
    found.push(...new Set(runtime));

    await page.screenshot({ path: `${outDir}/${name}.png`, fullPage: true });
    const warned = result.warnings.map((w) => `- Warning: ${w}`);
    lines.push(`## ${browserName}: ${path} at ${width}x${height}`, "", found.length ? found.map((f) => `- ${f}`).join("\n") : "- No problems found", ...warned, "", `Screenshot: ${outDir}/${name}.png`, "");
    problems += found.length;
    warnings += warned.length;
    await context.close();
  }

  // Reduced-motion and no-JavaScript passes, Chromium only.
  if (browserName === "chromium") {
    const [w, h] = CONFIG.motionPassSize;
    const mobile = { viewport: { width: w, height: h }, hasTouch: true, isMobile: true };

    const rmContext = await browser.newContext({ ...mobile, reducedMotion: "reduce" });
    const rm = await rmContext.newPage();
    const rmFound = [];
    rm.on("console", (m) => { if (m.type() === "error") rmFound.push(`Console error with reduced motion: ${m.text().slice(0, 160)}`); });
    rm.on("pageerror", (e) => rmFound.push(`Page error with reduced motion: ${String(e.message).slice(0, 160)}`));
    await rm.goto(new URL(path, base).href, { waitUntil: "networkidle" });
    await scrollThrough(rm);
    const hidden = await rm.evaluate(hiddenTextProbe, {});
    if (hidden.length) rmFound.push(`${hidden.length} text element(s) stay invisible with reduced motion (the rest state must be visible): ${hidden.slice(0, CONFIG.perCheckLimit).join(", ")}`);
    lines.push(`## chromium-reduced-motion: ${path} at ${w}x${h}`, "", rmFound.length ? [...new Set(rmFound)].map((f) => `- ${f}`).join("\n") : "- No problems found", "");
    problems += new Set(rmFound).size;
    await rmContext.close();

    if (path === pages[0]) {
      const njContext = await browser.newContext({ ...mobile, javaScriptEnabled: false });
      const nj = await njContext.newPage();
      await nj.goto(new URL(path, base).href, { waitUntil: "load" });
      const njWarn = await nj.evaluate(noJsProbe, {});
      lines.push(`## chromium-no-js: ${path} at ${w}x${h}`, "", ...(njWarn.length ? njWarn.map((x) => `- Warning: ${x}`) : ["- No problems found"]), "");
      warnings += njWarn.length;
      await njContext.close();
    }
  }
}
await browser.close();
}

lines.splice(3, 0, `Problems: ${problems}`, `Warnings: ${warnings} (type and density advice; read each one)`, "");
writeFileSync(`${outDir}/report.md`, lines.join("\n"));
console.log(`Layout check: ${problems} problem(s), ${warnings} warning(s). Report: ${outDir}/report.md`);
process.exit(problems ? 1 : 0);
