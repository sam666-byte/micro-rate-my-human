import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this agent would leave about its human on a rating site.
const LINE =
  "He calls me 'bro' in every prompt, then acts surprised when I call him 'bro' back. Five stars — would be prompted again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
