// Records the demos in this folder, effects/ and professional/ as short loops in media/.
// Needs Node 18+, Playwright (npm i -D playwright && npx playwright install chromium) and ffmpeg on PATH.
// Usage: node showcase/record.mjs                      (all demos)
//        node showcase/record.mjs law clinic           (only these)
//        node showcase/record.mjs law --still 3,5      (pictures at 3 and 5 seconds, to check a design)
//        node showcase/record.mjs law --size 390x844   (another screen size)
//        PLAYWRIGHT_MODULE=/path/to/node_modules/playwright/index.mjs node showcase/record.mjs   (Playwright installed elsewhere)
// Each demo waits for window.startDemo() when opened with ?rec. The script fakes the page clock and
// steps it (and every CSS transition) one frame at a time, so every frame is sharp and the timing is exact on any machine.

import { createServer } from "node:http";
import { readFile, mkdir, rm, stat } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : "playwright");
const here = path.dirname(fileURLToPath(import.meta.url));
const demos = [
  { name: "opening", w: 1280, h: 800, seconds: 6.2, fps: 18 },
  { name: "pinned-slats", w: 1280, h: 800, seconds: 6.5, fps: 18 },
  { name: "counter", w: 1280, h: 800, seconds: 6.6, fps: 18 },
  { name: "step-form", w: 1280, h: 800, seconds: 12.5, fps: 14 },
  { name: "micro", w: 1280, h: 800, seconds: 9, fps: 16 },
  { name: "phone-desktop", w: 1280, h: 720, seconds: 6.5, fps: 16 },
  // Loops for README.md and GALLERY.md. from: the second the loop starts at. It is saved as WebP, a quarter of the size of a GIF.
  ...Object.entries({
    law: [0.9, 5.4], accounting: [0.5, 4.6], clinic: [0.9, 5.6], advisory: [0.6, 5.2],
    manufacturing: [0.8, 5], architecture: [0.4, 5.6], logistics: [0.5, 5.6], residences: [0.5, 5.7], insurance: [0.8, 5.2], software: [0.7, 5],
  }).map(([name, [from, seconds]]) => ({ name, dir: "professional", w: 1280, h: 800, from, seconds, fps: 15 })),
  ...Object.entries({
    "ring-carousel": [0.5, 5.6], "giant-word": [0.4, 5.6], "liquid-change": [0.7, 6.4], "type-wave": [0, 5.8], "open-card": [0.6, 5.2], cloth: [0.6, 5.4], "bead-morph": [0.7, 5], "map-unfold": [0.5, 5.4], "travelling-object": [0.4, 5.6], "every-screen": [0.4, 6.4],
  }).map(([name, [from, seconds]]) => ({ name, dir: "effects", w: 1280, h: 800, from, seconds, fps: 15 })),
];
const OUT_W = 800;

function stepCss(ms) {
  const seen = (window.__cssClock ||= new WeakMap());
  for (const a of document.getAnimations()) {
    let t = seen.get(a);
    if (t === undefined) { a.pause(); t = 0; }
    t += ms;
    a.currentTime = t;
    seen.set(a, t);
  }
}

const types = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".gif": "image/gif", ".css": "text/css" };
const server = createServer(async (req, res) => {
  const file = path.join(here, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(here)) return res.writeHead(403).end();
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, r));
const port = server.address().port;

const argv = process.argv.slice(2), opt = (n) => { const i = argv.indexOf("--" + n); return i < 0 ? null : argv.splice(i, 2)[1]; };
const stills = opt("still")?.split(",").map(Number), size = opt("size")?.split("x").map(Number), out = opt("out") || path.join(here, "media"), only = argv;
const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", "--enable-gpu", "--use-angle=" + (process.platform === "win32" ? "d3d11" : "default")] });
await mkdir(out, { recursive: true });

for (const d of demos.filter((x) => !only.length || only.includes(x.name))) {
  if (size) [d.w, d.h] = size; if (stills) { d.fps = 10; d.seconds = Math.max(...stills) + 0.1; }
  const frames = path.join(tmpdir(), "showcase-frames-" + d.name);
  await rm(frames, { recursive: true, force: true });
  await mkdir(frames, { recursive: true });

  const context = await browser.newContext({ viewport: { width: d.w, height: d.h }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on("pageerror", (e) => console.error(d.name + ": " + e.message)); page.on("console", (m) => m.type() === "error" && console.error(d.name + ": " + m.text()));
  await page.clock.install();
  await page.goto(`http://localhost:${port}/${d.dir ? d.dir + "/" : ""}${d.name}.html?rec`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const now = await page.evaluate(() => Date.now());
  await page.clock.pauseAt(now + 500);
  await page.evaluate(() => { window.startDemo(); });

  const step = 1000 / d.fps;
  const total = Math.round(d.seconds * d.fps);
  let t = 0;
  for (let i = 0; i < total; i++) {
    const now = i / d.fps;
    if (stills) { const n = stills.find((x) => Math.abs(x - now) < 0.049); if (n !== undefined) await page.screenshot({ path: path.join(out, `${d.name}-${n}.png`) }); }
    else if (now >= (d.from || 0) - 1e-6) await page.screenshot({ path: path.join(frames, `f${String(i - Math.ceil((d.from || 0) * d.fps - 1e-6)).padStart(4, "0")}.png`) });
    const next = Math.round((i + 1) * step);
    await page.clock.runFor(next - t);
    // The fake clock drives GSAP. CSS transitions run on their own clock, so step those by hand too.
    for (const f of page.frames()) await f.evaluate(stepCss, next - t).catch(() => {});
    t = next;
  }
  await context.close();
  if (stills) continue;

  if (d.dir) {
    const webp = path.join(out, d.name + ".webp");
    for (const q of [74, 62, 50, 38]) { execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(d.fps), "-i", path.join(frames, "f%04d.png"), "-vf", "tpad=stop_mode=clone:stop_duration=0.9,scale=640:-2:flags=lanczos", "-c:v", "libwebp_anim", "-quality", String(q), "-compression_level", "5", "-loop", "0", webp]); if ((await stat(webp)).size < 900_000) break; }
    console.log(`${d.name}.webp  ${Math.round((await stat(webp)).size / 1024)} KB`); continue;
  }
  const gif = path.join(out, d.name + ".gif");
  const filter = `scale=${OUT_W}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle`;
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(d.fps), "-i", path.join(frames, "f%04d.png"), "-vf", filter, "-loop", "0", gif]);
  const kb = Math.round((await stat(gif)).size / 1024);
  console.log(`${d.name}.gif  ${total} frames  ${kb} KB  (frames kept in ${frames})`);
}

await browser.close();
server.close();
