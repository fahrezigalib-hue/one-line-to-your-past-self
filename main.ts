// One Line to Your Past Self Before That Trade — entry for make.fun.
// One warning line to a past self about to make a bad trade. The sealed
// scorer requires UTF-8 text of 1 to 280 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Step away from the keyboard — that coin is a group-chat tip, and you are the exit liquidity.";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line outside the 1-280 character gate: ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
