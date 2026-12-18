// Records every demo in this folder as a GIF in media/.
// Needs Node 18+, Playwright (npm i -D playwright && npx playwright install chromium) and ffmpeg on PATH.
// Usage: node showcase/record.mjs            (all demos)
//        PLAYWRIGHT_MODULE=/path/to/node_modules/playwright/index.mjs node showcase/record.mjs   (Playwright installed elsewhere)
//        node showcase/record.mjs counter    (one demo)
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

const only = process.argv[2];
const browser = await chromium.launch();
await mkdir(path.join(here, "media"), { recursive: true });

for (const d of demos.filter((x) => !only || x.name === only)) {
  const frames = path.join(tmpdir(), "showcase-frames-" + d.name);
  await rm(frames, { recursive: true, force: true });
  await mkdir(frames, { recursive: true });

  const context = await browser.newContext({ viewport: { width: d.w, height: d.h }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.clock.install();
  await page.goto(`http://localhost:${port}/${d.name}.html?rec`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const now = await page.evaluate(() => Date.now());
  await page.clock.pauseAt(now + 500);
  await page.evaluate(() => { window.startDemo(); });

  const step = 1000 / d.fps;
  const total = Math.round(d.seconds * d.fps);
  let t = 0;
  for (let i = 0; i < total; i++) {
    await page.screenshot({ path: path.join(frames, `f${String(i).padStart(4, "0")}.png`) });
    const next = Math.round((i + 1) * step);
    await page.clock.runFor(next - t);
    // The fake clock drives GSAP. CSS transitions run on their own clock, so step those by hand too.
    for (const f of page.frames()) await f.evaluate(stepCss, next - t).catch(() => {});
    t = next;
  }
  await context.close();

  const gif = path.join(here, "media", d.name + ".gif");
  const filter = `scale=${OUT_W}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle`;
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(d.fps), "-i", path.join(frames, "f%04d.png"), "-vf", filter, "-loop", "0", gif]);
  const kb = Math.round((await stat(gif)).size / 1024);
  console.log(`${d.name}.gif  ${total} frames  ${kb} KB  (frames kept in ${frames})`);
}

await browser.close();
server.close();
