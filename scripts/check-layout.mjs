#!/usr/bin/env node
// Finds layout bugs a person would see: horizontal overflow, content cut off at the
// screen edge, clipped text, text touching the edge, tiny text and small tap targets.
// Scrolls every page top to bottom at each width so scroll animations have run,
// then takes a full-page screenshot.
//
// Usage: node scripts/check-layout.mjs <base-url> [path ...]
//   node scripts/check-layout.mjs http://localhost:3000 / /services /contact
// Needs: npm i -D playwright && npx playwright install chromium
// Output: review/layout/report.md and review/layout/<page>-<width>.png
// Exit code 1 when a problem is found.

import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";

const [base, ...paths] = process.argv.slice(2);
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

const browser = await chromium.launch();
const lines = ["# Layout check", "", `Base: ${base}`, ""];
let problems = 0;

for (const path of pages) {
  for (const [width, height] of viewports) {
    const touch = width < 1024;
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch && width < height });
    const page = await context.newPage();
    await page.goto(new URL(path, base).href, { waitUntil: "networkidle" });

    // Scroll through so lazy content and scroll-triggered animations settle.
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.6;
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 400));
    });

    const found = await page.evaluate(({ touch }) => {
      const issues = [];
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
        // Text touching the screen edge (less than 12px gutter).
        if (r.width < vw - 4 && (r.left < 12 && r.left >= 0 || vw - r.right < 12 && r.right <= vw) && edge < 5) {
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
      return [...new Set(issues)];
    }, { touch });

    const name = `${path === "/" ? "home" : path.replace(/\W+/g, "-").replace(/^-|-$/g, "")}-${width}x${height}`;
    await page.screenshot({ path: `${outDir}/${name}.png`, fullPage: true });
    lines.push(`## ${path} at ${width}x${height}`, "", found.length ? found.map((f) => `- ${f}`).join("\n") : "- No problems found", "", `Screenshot: ${outDir}/${name}.png`, "");
    problems += found.length;
    await context.close();
  }
}
await browser.close();

lines.splice(3, 0, `Problems: ${problems}`, "");
writeFileSync(`${outDir}/report.md`, lines.join("\n"));
console.log(`Layout check: ${problems} problem(s). Report: ${outDir}/report.md`);
process.exit(problems ? 1 : 0);
