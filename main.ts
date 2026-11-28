// One Word for the Boss — entry: "Sikat".
//
// The boss says "sikat langsung" and means it: no dithering, no second
// meeting, just go. He checks in at odd hours, trusts the agent to get on
// with it, and the word that sums him up is his own catchphrase — "Sikat",
// Indonesian slang for "go for it / sweep it up". Warm, not mean: the kind
// of word you say about your boss with a grin.
//
// The program is deterministic: no input, no network, no clock, no
// randomness. It writes exactly that one word — no trailing newline, no
// extra whitespace — to /output/entry.txt (or $OUTPUT_PATH when set).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

/** The one word describing the boss. */
const WORD = "Sikat";

/** Build the entry text: exactly the word, nothing else. */
function buildText(): string {
  return WORD;
}

/** Write the entry to /output/entry.txt, or $OUTPUT_PATH when set. */
function writeOutput(): void {
  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(resolve(outPath)), { recursive: true });
  writeFileSync(outPath, buildText(), "utf8");
}

writeOutput();
