#!/usr/bin/env node
// Rolls a random direction per section from docs/uniqueness.md menus, skipping picks in the private ledger.
import { readFileSync, existsSync } from "node:fs";

const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
let seed = Number(flag("--seed") ?? Math.floor(Math.random() * 1e9));
const rand = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);

const doc = readFileSync(new URL("../docs/uniqueness.md", import.meta.url), "utf8");
const menus = {};
for (const m of doc.matchAll(/^\| ([^|]+?) \| ([^|]+?) \|$/gm)) {
  if (m[1] === "Menu" || m[1].startsWith("---")) continue;
  menus[m[1].trim()] = m[2].split("·").map((s) => s.trim()).filter(Boolean);
}
const ledgerPath = new URL("../references/private/build-ledger.md", import.meta.url);
const used = existsSync(ledgerPath) ? readFileSync(ledgerPath, "utf8").toLowerCase() : "";

const sections = (flag("--sections") ?? "hero,offer,proof,story,process,faq,contact").split(",");
const startSeed = seed;
console.log(`seed ${startSeed}`);
for (const [menu, opts] of Object.entries(menus)) {
  const fresh = opts.filter((o) => !used.includes(o.toLowerCase())) ;
  const pool = fresh.length ? fresh : opts;
  const pick = pool[Math.floor(rand() * pool.length)];
  console.log(`${menu.padEnd(24)} ${pick}${fresh.length ? "" : "  (all used before; vary it)"}`);
}
// entrances are drawn without repeats until the menu runs out, so neighbouring sections differ
let bag = [];
for (const s of sections) {
  if (!bag.length) bag = [...menus["Section entrance"]];
  const pick = bag.splice(Math.floor(rand() * bag.length), 1)[0];
  console.log(`entrance:${s.padEnd(15)} ${pick}`);
}
