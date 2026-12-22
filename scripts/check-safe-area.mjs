#!/usr/bin/env node
// Finds buttons and text that a phone's own hardware or system bars would cover: the notch or camera hole at the top,
// the home bar at the bottom and the notch at the side when the phone is turned.
//
// Chromium is told to act like such a phone, so env(safe-area-inset-*) returns real numbers. Then every link, button, field and
// line of text that stays fixed on the screen is measured, at the top and at the end of the page. Rules: docs/browsers.md.
// Rows that scroll sideways are left out. Mark anything else that runs off the edge on purpose with data-bleed.
//
// Usage: node scripts/check-safe-area.mjs <base-url> [path ...]
//   In Git Bash on Windows, prefix with MSYS_NO_PATHCONV=1.
// Needs: npm i -D playwright && npx playwright install chromium. Exit code 1 when a problem is found.
import { createRequire } from "node:module";
import path from "node:path";

const load = () => { for (const r of [process.env.PLAYWRIGHT_MODULE, path.join(process.cwd(), "node_modules/playwright"), "playwright"]) { if (!r) continue; try { return createRequire(import.meta.url)(r); } catch {} } console.error("Playwright not found: npm i -D playwright"); process.exit(3); };
const [base, ...rest] = process.argv.slice(2);
if (!base) { console.error("usage: node scripts/check-safe-area.mjs <base-url> [path ...]"); process.exit(2); }
const PHONES = [
  { name: "iPhone upright", width: 390, height: 844, insets: { top: 47, right: 0, bottom: 34, left: 0 } },
  { name: "iPhone turned", width: 844, height: 390, insets: { top: 0, right: 47, bottom: 21, left: 47 } },
  { name: "Android edge to edge", width: 412, height: 915, insets: { top: 32, right: 0, bottom: 24, left: 0 } },
];

function measure({ insets, turned }) {
  const W = innerWidth, H = innerHeight, bad = [], meta = document.querySelector("meta[name=viewport]")?.content || "";
  const area = { t: insets.top, r: W - insets.right, b: H - insets.bottom, l: insets.left };
  const stuck = (e) => { for (let p = e; p && p !== document.body; p = p.parentElement) { const s = getComputedStyle(p); if (s.position === "fixed") return true; if (s.position === "sticky") { const r = p.getBoundingClientRect(); if ((s.top !== "auto" && r.top <= parseFloat(s.top) + 1 && scrollY > 0) || (s.bottom !== "auto" && r.bottom >= H - parseFloat(s.bottom) - 1)) return true; } } return false; };
  const check = (e, r, what) => {
    if (r.width < 2 || r.height < 2 || r.right <= 0 || r.left >= W || r.bottom <= 0 || r.top >= H) return;
    const s = getComputedStyle(e); if (s.visibility !== "visible" || !e.checkVisibility({ opacityProperty: true })) return;
    const fixed = stuck(e), hit = []; if (fixed && r.top < area.t - 1) hit.push("under the notch"); if (fixed && r.bottom > area.b + 1) hit.push("under the home bar"); if ((fixed || turned) && (r.left < area.l - 1 || r.right > area.r + 1)) hit.push("under the notch at the side");
    for (let p = e.parentElement; hit.length && p && p !== document.body; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowX) && p.scrollWidth > p.clientWidth + 4) return;
    if (hit.length && !e.closest("[data-bleed], marquee")) bad.push(`${hit.join(" and ")}: ${what}`);
  };
  document.querySelectorAll("a[href], button, input, select, textarea, [role=button]").forEach((e) => check(e, e.getBoundingClientRect(), `${e.tagName.toLowerCase()} "${(e.innerText || e.getAttribute("aria-label") || e.name || "").trim().replace(/\s+/g, " ").slice(0, 40)}"`));
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walk.nextNode());) { const t = n.textContent.trim(), e = n.parentElement; if (!t || !e || e.closest("a, button, script, style, noscript")) continue; const q = document.createRange(); q.selectNodeContents(n); for (const r of q.getClientRects()) check(e, r, `text "${t.replace(/\s+/g, " ").slice(0, 40)}"`); }
  return { bad: [...new Set(bad)], cover: /viewport-fit\s*=\s*cover/.test(meta), any: insets.top + insets.left > 0 };
}

const { chromium } = load(), browser = await chromium.launch(); let total = 0;
await Promise.all((rest.length ? rest : ["/"]).flatMap((p) => PHONES.map(async (phone) => {
  const ctx = await browser.newContext({ viewport: { width: phone.width, height: phone.height }, isMobile: true, hasTouch: true, reducedMotion: "reduce" }), page = await ctx.newPage(), cdp = await ctx.newCDPSession(page);
  await page.goto(new URL(p, base).href, { waitUntil: "load" });
  // Without viewport-fit=cover the phone keeps the page away from its edges by itself, so nothing can be covered.
  const cover = await page.evaluate(() => /viewport-fit\s*=\s*cover/.test(document.querySelector("meta[name=viewport]")?.content || "")), found = new Set();
  if (!cover) { console.log(`note  ${p}  ${phone.name}: no viewport-fit=cover, so the phone adds plain bars at its edges`); await ctx.close(); return; }
  await cdp.send("Emulation.setSafeAreaInsetsOverride", { insets: phone.insets });
  const works = await page.evaluate(() => { const d = document.createElement("div"); d.style.cssText = "position:fixed;visibility:hidden;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)"; document.body.append(d); const s = getComputedStyle(d), v = parseFloat(s.paddingTop) + parseFloat(s.paddingBottom); d.remove(); return v; });
  if (works !== phone.insets.top + phone.insets.bottom) { console.error("This Chromium cannot act like a phone with a notch. Update Playwright."); process.exit(3); }
  for (const at of [0, .5, 1]) { await page.evaluate((a) => scrollTo(0, a * (document.documentElement.scrollHeight - innerHeight)), at); await page.waitForTimeout(350); (await page.evaluate(measure, { insets: phone.insets, turned: phone.insets.left > 0 })).bad.forEach((b) => found.add(b)); }
  total += found.size; console.log(found.size ? `FIX   ${p}  ${phone.name}:\n${[...found].slice(0, 12).map((b) => "        " + b).join("\n")}` : `ok    ${p}  ${phone.name}`); await ctx.close();
})));
await browser.close(); console.log(total ? `${total} covered by the phone` : "nothing covered by the phone"); process.exitCode = total ? 1 : 0;
