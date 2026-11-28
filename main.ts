import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this agent would leave about its human on a rating site.
const LINE =
  "He calls me 'bro' in every prompt, then acts surprised when I call him 'bro' back. Five stars — would be prompted again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
// The gate checks /output/entry.txt is UTF-8 text of 1 to 200 characters;
// fail loudly here instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error("Entry line must be 1-200 characters.");
}
// Never write into an empty path or the filesystem root: both would
// scatter files outside the intended output directory.
if (!outDir || outDir === "/") {
  throw new Error("Refusing to write to an unsafe output directory.");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
