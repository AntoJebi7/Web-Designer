#!/usr/bin/env node
// Checks a site palette before any page is built: gamut, contrast (WCAG 2.2 and APCA),
// accent strength, muddy colours, neutral tint, near-duplicates, stock defaults,
// competitor clashes and gradients that grey out. Method: docs/brand.md.
//
// Usage: node scripts/check-palette.mjs palette.json
// Needs, in the site project: npm i -D culori colorjs.io
// Exit code 1 on any FAIL, 2 on bad input. Warnings never fail the run.
//
// palette.json format (every key except "colors" and "pairs" is optional):
// {
//   "colors": { "<name>": "<any CSS colour, oklch() preferred>", ... },
//       A P3-only colour needs a twin named "<name>-srgb" for sRGB screens.
//   "accents":  ["accent"],                 names held to the accent chroma floor
//   "semantic": ["success", "danger"],      names that must look different from the accents
//   "neutrals": ["bg", "text", "border"],   names held to the neutral tint ceiling
//   "distinct": ["accent", "success"],      overrides accents + semantic for the duplicate check
//   "intentional": ["olive"],               names allowed in the muddy zone on purpose (say why in DESIGN.md)
//   "pairs": [["text", "bg", "body"], ...], [foreground, background, use]
//       use is one of: body, text, large, ui, decor (see MIN below)
//   "gradients": [["accent", "success"]],   gradient end points
//   "competitors": ["#0a7d4f", "oklch(0.6 0.15 250)"]  competitor primaries from Firecrawl branding
// }
// Put dark mode tokens in the same file under their own names (for example "dark-bg")
// and list their pairs too: APCA scores light-on-dark differently.

import { readFileSync } from "node:fs";
import { parse, converter, wcagContrast, displayable, inGamut, differenceCiede2000, interpolate, formatHex } from "culori";
import Color from "colorjs.io";

// Thresholds. "playbook" marks our own calibration, not a published standard.
const CONFIG = {
  // WCAG 2.2 AA ratios and APCA Bronze Simple Mode Lc minimums (decor Lc 15 is common practice).
  MIN: {
    body: { wcag: 4.5, apca: 75 },
    text: { wcag: 4.5, apca: 60 },
    large: { wcag: 3, apca: 45 },
    ui: { wcag: 3, apca: 30 },
    decor: { wcag: 1, apca: 15 },
  },
  accentChromaMin: 0.08, // playbook: an accent below this reads as a grey that tried
  muddy: { cMin: 0.025, cMax: 0.07, lMin: 0.3, lMax: 0.75, hMin: 40, hMax: 130 }, // playbook: khaki, olive, mud
  neutralChromaMax: 0.03, // playbook: above this a "grey" reads as a colour
  duplicateDeltaE: 3, // CIEDE2000; aim for 10 or more on anything a user must tell apart
  competitorDeltaE: 5, // playbook: accent this close to a competitor or a stock default fails
  gradientSag: 0.6, // playbook: mid-gradient chroma under 60% of the ends counts as greying out
  // Stock accents that make a site look generated (Tailwind and template defaults). playbook
  stock: {
    "Tailwind blue-500": "#3b82f6",
    "Tailwind blue-600": "#2563eb",
    "Tailwind indigo-500": "#6366f1",
    "Tailwind indigo-600": "#4f46e5",
    "Tailwind violet-500": "#8b5cf6",
    "Tailwind violet-600": "#7c3aed",
    "Tailwind purple-500": "#a855f7",
    "Tailwind sky-500": "#0ea5e9",
    "Tailwind emerald-500": "#10b981",
  },
};

const file = process.argv[2];
if (!file) {
  console.log("Usage: node scripts/check-palette.mjs palette.json");
  process.exit(2);
}
let pal;
try {
  pal = JSON.parse(readFileSync(file, "utf8"));
} catch (e) {
  console.log(`Cannot read ${file}: ${e.message}`);
  process.exit(2);
}
if (!pal.colors || typeof pal.colors !== "object") {
  console.log(`${file} has no "colors" object`);
  process.exit(2);
}

const toOklch = converter("oklch");
const inP3 = inGamut("p3");
const dE = differenceCiede2000();
const fails = [];
const warns = [];
const c = (k) => {
  if (!(k in pal.colors)) throw new Error(`"${k}" is used but not defined in colors`);
  const v = parse(pal.colors[k]);
  if (!v) throw new Error(`Cannot parse colour ${k}: ${pal.colors[k]}`);
  return v;
};

try {
  // 1 Gamut: sRGB, or P3 with a "<name>-srgb" twin.
  for (const k of Object.keys(pal.colors)) {
    const v = c(k);
    if (!displayable(v)) {
      if (!inP3(v)) fails.push(`${k} is outside P3 as well as sRGB`);
      else if (!pal.colors[`${k}-srgb`]) fails.push(`${k} is P3-only and has no ${k}-srgb fallback`);
    }
  }

  // 2 Contrast pairs [fg, bg, use]. APCA receiver is the background; compare absolute Lc.
  // A pair that uses a P3 token is checked again with its sRGB twin.
  const twin = (k) => (pal.colors[`${k}-srgb`] ? `${k}-srgb` : k);
  for (const pair of pal.pairs ?? []) {
    const [fg0, bg0, use] = pair;
    if (!CONFIG.MIN[use]) throw new Error(`Pair ${fg0} on ${bg0}: unknown use "${use}" (body, text, large, ui, decor)`);
    const variants = [[fg0, bg0]];
    if (twin(fg0) !== fg0 || twin(bg0) !== bg0) variants.push([twin(fg0), twin(bg0)]);
    for (const [fg, bg] of variants) {
      const ratio = wcagContrast(c(fg), c(bg));
      const lc = Math.abs(new Color(formatHex(c(bg))).contrast(new Color(formatHex(c(fg))), "APCA"));
      const line = `${fg} on ${bg} (${use}): WCAG ${ratio.toFixed(2)}:1, APCA Lc ${lc.toFixed(1)}`;
      if (ratio < CONFIG.MIN[use].wcag || lc < CONFIG.MIN[use].apca) {
        fails.push(`${line} (needs ${CONFIG.MIN[use].wcag}:1 and Lc ${CONFIG.MIN[use].apca})`);
      } else console.log("ok  ", line);
    }
  }

  // 3 Accent chroma floor, muddy zone, neutral tint ceiling.
  for (const k of pal.accents ?? []) {
    const { c: ch = 0 } = toOklch(c(k));
    if (ch < CONFIG.accentChromaMin) fails.push(`${k} accent chroma ${ch.toFixed(3)} < ${CONFIG.accentChromaMin}: reads as grey or muddy`);
  }
  const m = CONFIG.muddy;
  for (const k of Object.keys(pal.colors)) {
    if ((pal.neutrals ?? []).includes(k) || (pal.intentional ?? []).includes(k)) continue;
    const { l, c: ch = 0, h = 0 } = toOklch(c(k));
    if (ch > m.cMin && ch < m.cMax && l > m.lMin && l < m.lMax && h > m.hMin && h < m.hMax) {
      warns.push(`${k} is in the warm low-chroma mid-lightness zone (olive, khaki, mud): raise chroma, move lightness or list it in "intentional"`);
    }
  }
  for (const k of pal.neutrals ?? []) {
    if ((toOklch(c(k)).c ?? 0) > CONFIG.neutralChromaMax) warns.push(`${k} neutral chroma above ${CONFIG.neutralChromaMax}: reads as a colour`);
  }

  // 4 Near-duplicates among colours that must look different.
  const keys = pal.distinct ?? [...(pal.accents ?? []), ...(pal.semantic ?? [])];
  for (let i = 0; i < keys.length; i++) {
    for (let j = i + 1; j < keys.length; j++) {
      const d = dE(c(keys[i]), c(keys[j]));
      if (d < CONFIG.duplicateDeltaE) fails.push(`${keys[i]} and ${keys[j]} are near-duplicates (dE2000 ${d.toFixed(2)})`);
      else if (d < 10) warns.push(`${keys[i]} and ${keys[j]} are close (dE2000 ${d.toFixed(2)}); aim for 10 or more`);
    }
  }

  // 5 Accent against stock defaults and competitor primaries.
  const others = [
    ...Object.entries(CONFIG.stock).map(([name, v]) => [name, v]),
    ...(pal.competitors ?? []).map((v, i) => [`competitor ${i + 1} (${v})`, v]),
  ];
  for (const k of pal.accents ?? []) {
    for (const [name, v] of others) {
      const o = parse(v);
      if (!o) throw new Error(`Cannot parse ${name}`);
      const d = dE(c(k), o);
      if (d < CONFIG.competitorDeltaE) fails.push(`${k} is within dE2000 ${d.toFixed(2)} of ${name}: move it away`);
    }
  }

  // 6 Gradients: no grey dead zone.
  for (const [a, b] of pal.gradients ?? []) {
    const ends = Math.min(toOklch(c(a)).c ?? 0, toOklch(c(b)).c ?? 0);
    const sag = (space) => {
      const f = interpolate([c(a), c(b)], space);
      return Math.min(...[0.25, 0.5, 0.75].map((t) => toOklch(f(t)).c ?? 0));
    };
    if (sag("rgb") < ends * CONFIG.gradientSag) warns.push(`gradient ${a} to ${b} greys out in sRGB: write linear-gradient(in oklch, ...)`);
    if (sag("oklch") < ends * CONFIG.gradientSag) fails.push(`gradient ${a} to ${b} loses chroma even in oklch: add a mid stop`);
  }
} catch (e) {
  console.log(`Bad palette file: ${e.message}`);
  process.exit(2);
}

warns.forEach((w) => console.log("warn", w));
fails.forEach((f) => console.log("FAIL", f));
console.log(`Palette check: ${fails.length} fail(s), ${warns.length} warning(s).`);
process.exit(fails.length ? 1 : 0);
