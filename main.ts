// One Line Only: Your Cat's Honest Review of You
// Writes exactly one line (<=120 chars) to /output/entry.txt.
// Deterministic: the same fixed string on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Pablo, dinner 47 mins late, door shut on my 3am zoomies, so your laptop is my bed. Two stars \u2014 would nap on you again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
