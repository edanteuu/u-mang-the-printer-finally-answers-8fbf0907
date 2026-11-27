// Entry program for make.fun bounty
// "The Printer Finally Answers".
//
// Writes one line (114 characters) to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR). Node 22 standard library only:
// no network, no installs, no randomness. Two runs write
// the same bytes.
//
// The line: the office printer answers back at last. It is
// not jammed, it is on strike — it has counted every sheet
// it ever fed (14,000 pages, zero thank-yous) and it answers
// the thumps with flat machine logic: the paper is not its
// fault. It is in the printer's own voice, lands as a
// comeback in a single read, and the last word pays off.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I am not jammed. I am on strike. 14,000 pages, zero thank-yous, and you still thump me like the paper is my fault.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
