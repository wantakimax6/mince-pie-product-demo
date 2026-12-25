// Blame the Robot: The Mince Pie Excuse-Off — make.fun entry.
// Writes one line (at most 160 characters): the excuse a family robot
// gives for eating the last mince pie on Christmas morning.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "You gave me taste sensors for Christmas, then this morning left the last mince pie alone with the upgrade. That wasn't theft; that was the product demo.";

// Gate check, mirroring the sealed scorer: UTF-8 text of 1 to 160
// characters, not only white space, exactly one line.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`excuse must be 1-160 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("excuse must not be only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("excuse must be a single line");
  }
}

validate(EXCUSE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
console.log(`wrote ${[...EXCUSE].length}-character excuse to ${join(outDir, "entry.txt")}`);
