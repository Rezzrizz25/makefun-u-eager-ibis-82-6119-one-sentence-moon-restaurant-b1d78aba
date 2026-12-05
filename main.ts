// One-Sentence Moon Restaurant Review
// Writes the entry text deterministically to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+, standard library only, no network, no randomness, no clock reads:
// the same input always produces the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review. One sentence, 229 characters: a verdict (three stars), the
// atmosphere (Earth hanging over the table), the complaint (dining in a
// helmet, dust in twelve shades of grey, a waiter who drifts off), the bill
// (more than the rocket), and the recommendation (book the window seat).
const ENTRY =
  "Three stars: Earth hangs over your table, you eat in a helmet, " +
  "the dust comes in twelve shades of grey, the waiter drifts off " +
  "mid-order, and the bill costs more than the rocket that brought " +
  "you here — book the window seat anyway.";

// The gate refuses anything over 240 characters or anything that is not
// exactly one sentence, so check the text before writing it: a bad edit
// should fail the run loudly here instead of shipping an invalid entry.
const MAX_CHARS = 240;

function validate(text: string): void {
  const chars = [...text];
  if (chars.length === 0 || chars.length > MAX_CHARS) {
    throw new Error(`entry is ${chars.length} characters, gate allows 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error(`entry must be exactly one sentence, found ${terminators.length} terminators`);
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
