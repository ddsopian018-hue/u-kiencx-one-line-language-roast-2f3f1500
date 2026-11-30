// One-Line Language Roast — make.fun program/v1 entry.
// Writes one line (max 160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line is a fixed, hand-written roast: no network, no randomness,
// no files read — the output is fully deterministic. The joke lands on
// the twist: the roast target is COBOL, the language everyone mocks,
// which quietly still runs the banks and bills by the hour. Line is
// 129 chars, inside the 160-char cap.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "COBOL still runs your bank, your pension and your patience — it outlived every language that mocked it, and it bills by the hour.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to entry.txt`);
