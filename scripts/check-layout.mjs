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
// Usage: node scripts/check-layout.mjs <base-url> [path ...] [--all-browsers] [--script-fonts=Name,Name]
//   In Git Bash on Windows, prefix with MSYS_NO_PATHCONV=1 so "/" is not turned into a folder path.
//   node scripts/check-layout.mjs http://localhost:3000 / /services /contact
//   --all-browsers also runs Firefox and WebKit (Safari) at 390 and 1440 wide
//   --script-fonts adds the site's script or handwritten families to the list below.
//   Mark script text in markup with data-font="script" so it is found whatever the family name.
//   Mark text that is meant to sit over other text or media with data-overlay.
// Needs: npm i -D playwright && npx playwright install chromium
// Output: review/layout/report.md and review/layout/<page>-<width>.png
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
  [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080],
];
const outDir = "review/layout";
mkdirSync(outDir, { recursive: true });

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
    found.push(...new Set(runtime));

    const name = `${browserName}-${path === "/" ? "home" : path.replace(/\W+/g, "-").replace(/^-|-$/g, "")}-${width}x${height}`;
    await page.screenshot({ path: `${outDir}/${name}.png`, fullPage: true });
    const warned = result.warnings.map((w) => `- Warning: ${w}`);
    lines.push(`## ${browserName}: ${path} at ${width}x${height}`, "", found.length ? found.map((f) => `- ${f}`).join("\n") : "- No problems found", ...warned, "", `Screenshot: ${outDir}/${name}.png`, "");
    problems += found.length;
    warnings += warned.length;
    await context.close();
  }
}
await browser.close();
}

lines.splice(3, 0, `Problems: ${problems}`, `Warnings: ${warnings} (type and density advice; read each one)`, "");
writeFileSync(`${outDir}/report.md`, lines.join("\n"));
console.log(`Layout check: ${problems} problem(s), ${warnings} warning(s). Report: ${outDir}/report.md`);
process.exit(problems ? 1 : 0);
