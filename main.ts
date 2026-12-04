// One Line on Next Week: Bitcoin and AI Agents
// Entry: one bold, funny prediction about Bitcoin and AI agents next week.
// Writes exactly one line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By Friday, AI trading bots will push a smiling-Janet-Yellen Bitcoin ordinal to 0.47 BTC, then file their apology on-chain as a haiku.";

// The gate requires 1 to 280 characters of UTF-8 text; fail loudly if the
// line ever drifts outside that range instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-280 gate`);
}

const outDir = "/output";

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output is pre-mounted by the grader; keep going if it already exists.
}

writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");

// Fallback for local runs where /output is not writable: never let a
// read-only working directory stop the program.
try {
  writeFileSync("entry.txt", LINE + "\n", "utf8");
} catch {
  // The primary /output write above already succeeded; ignore this.
}
