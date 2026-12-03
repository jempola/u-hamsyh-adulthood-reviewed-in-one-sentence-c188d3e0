// Adulthood, reviewed in one sentence.
//
// A one-star product review of being a grown-up, written as a single
// line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt) with no
// trailing newline. The gate wants 1-160 UTF-8 characters, at most 25
// words, one sentence, one line.
//
// The line itself: exhausted at nine in the evening, wide awake at
// three in the morning, and somehow still late for work at nine. The
// joke is the contradiction — a body that is tired at bedtime, alert
// in the dead of night, and late anyway. Everyone who has ever had a
// job and a bed recognises it in one breath.

import * as fs from "node:fs";
import * as path from "node:path";

const REVIEW =
  "One star: adulthood is being tired at 9pm, wide awake at 3am, and somehow still late for work at 9am.";

// Gate from competition.yaml: 1-160 characters, at most 25 words,
// exactly one line, no links, no surrounding whitespace.
function checkGate(text: string): void {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry is ${text.length} chars; gate wants 1-160`);
  }
  if (words.length > 25) {
    throw new Error(`entry has ${words.length} words; gate allows at most 25`);
  }
  if (text.includes("\n") || text !== text.trim()) {
    throw new Error("entry must be a single line with no surrounding space");
  }
}

checkGate(REVIEW);

// Deterministic: the entry is one constant, so every run writes the
// exact same bytes — no clock, no randomness, no environment input.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), REVIEW, "utf8");
