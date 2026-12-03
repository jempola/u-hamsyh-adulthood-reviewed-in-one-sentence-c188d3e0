// Adulthood, Reviewed in One Sentence — program/v1 micro entry.
//
// Writes exactly one line — a one-sentence product review of being an
// adult — to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the gate counts 1-160 UTF-8 characters, and the
// line itself is the entry.
//
// The line: cooking for an hour, eating in ten minutes, then washing
// dishes for the rest of your life. One escalating ratio — an hour,
// ten minutes, forever — that names the most ordinary adult chore loop
// there is, in the voice of a one-star store review. Everyone who has
// ever cooked dinner recognises it instantly, and the last four words
// are the punchline: the dishes never end.
//
// The program self-checks the gate before writing, so a future edit
// that breaks the 1-160 character / 25-word / single-line caps fails
// loudly here instead of shipping an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star: adulthood is cooking for an hour, eating in ten minutes, then washing dishes for the rest of your life.";

// Gate (competition.yaml): UTF-8 text of 1-160 characters, not only
// whitespace; one sentence, at most 25 words, single line, no links.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry is ${LINE.length} chars, gate needs 1-160`);
}
if (LINE.split(/\s+/).length > 25) {
  throw new Error("entry is over 25 words");
}
if (/\n/.test(LINE) || LINE.trim() !== LINE) {
  throw new Error("entry must be a single line with no surrounding space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
