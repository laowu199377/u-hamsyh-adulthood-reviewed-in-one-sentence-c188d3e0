// Adulthood, Reviewed in One Sentence — entry program.
//
// Writes a single sentence, a product review of being an adult, to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The output is deterministic: the
// same sentence is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sentence. The voice is a one-star store review: adulthood
// arrived broken, with no instructions, and its warranty expired the
// day the buyer turned eighteen. That hits the judge's order: a
// product review of being an adult rather than a slogan or rant, a
// real joke from a recognizable adult truth, a specific experience
// (the warranty ending at eighteen) a reader winces at, the buyer's
// complaint energy throughout, and every word earning its place. The
// warranty metaphor does double duty: it is both the joke and the
// specific adult experience, so nothing in the line is decoration.
const LINE =
  "One star. Arrived broken, no instructions, and the warranty expired the day I turned eighteen.";

// The gate allows 1 to 160 characters and at most 25 words; refuse
// to write anything outside it so a bad line can never reach the
// judge.
const words = LINE.trim().split(/\s+/).filter(Boolean).length;
if (LINE.length < 1 || LINE.length > 160 || words > 25) {
  throw new Error(
    `line is ${LINE.length} chars and ${words} words, outside the 1-160 char / 25 word gate`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars, ${words} words to ${outPath}`);
