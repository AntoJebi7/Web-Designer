#!/usr/bin/env node
// Claude Code Stop hook: blocks the agent from stopping until review/PASS exists.
// review/PASS is written by /build-site only when every gate passes in the same round.
// Safety cap: after MAX_BLOCKS blocked stops it lets the agent stop, so it can never loop forever.
// Setup: see docs/autonomy.md.

import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const MAX_BLOCKS = 40;
let input = "";
for await (const chunk of process.stdin) input += chunk;
const { cwd = process.cwd() } = JSON.parse(input || "{}");

const reviewDir = join(cwd, "review");
const counterFile = join(reviewDir, ".stop-blocks");

// Only guard projects that are a site build in progress.
if (!existsSync(join(cwd, "DESIGN.md"))) process.exit(0);
if (existsSync(join(reviewDir, "PASS"))) process.exit(0);

const blocks = existsSync(counterFile) ? Number(readFileSync(counterFile, "utf8")) || 0 : 0;
if (blocks >= MAX_BLOCKS) process.exit(0);
mkdirSync(reviewDir, { recursive: true });
writeFileSync(counterFile, String(blocks + 1));

console.log(JSON.stringify({
  decision: "block",
  reason:
    "The site is not finished: review/PASS does not exist. Continue /build-site from where it stopped. " +
    "Run the next review round (visual-reviewer, qa-auditor, scripts/check-layout.mjs), fix what fails and repeat. " +
    "Write review/PASS only when every gate passes in the same round after at least three rounds.",
}));
