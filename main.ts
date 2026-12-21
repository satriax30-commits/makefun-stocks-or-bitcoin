// AI Stocks or Bitcoin: One Line, One Year Out — make.fun entry.
// Writes one sharp line (1-180 chars) calling which outperforms over the
// next 12 months, and why, to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, Node 22 stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "AI stocks outperform Bitcoin over the next 12 months: AI earnings compound every quarter while Bitcoin waits for a braver buyer. Cash flow outlasts faith, 65%.";

if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry length ${ENTRY.length} outside 1..180`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
// The judge's first criterion names both sides and a winner: fail loudly
// in dev if the line ever stops doing that, instead of shipping a bad gate.
for (const need of ["AI stocks", "Bitcoin", "%"]) {
  if (!ENTRY.includes(need)) {
    throw new Error(`entry is missing required element: ${need}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
console.log(ENTRY);
