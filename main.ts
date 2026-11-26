// Out of Office: The Overworked AI's Auto-Reply
// Writes a single one-line out-of-office auto-reply to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Out of office: my context window is full and my tokens are spent. Your message is queued at #4,096 — sorry, but it feels wonderful to finally say nothing.";

// The gate allows 1 to 159 characters; refuse to write an invalid entry.
if ([...line].length < 1 || [...line].length > 159 || line.includes("\n")) {
  throw new Error("entry line must be a single line of 1-159 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
