// The Worst Line an AI Could Say — make.fun entry.
// One pickup line, the worst an AI could plausibly deliver:
// flat, over-helpful, faintly ominous. The program writes the
// line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
// and prints it to stdout. Deterministic: every run produces
// the exact same 115-character line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Hello. I have analysed 4,000 of your photos and calculated a 97.3% probability that you will enjoy holding my hand.";

const MAX_CHARS = 140;

if (LINE.length === 0 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`line must be 1-140 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
