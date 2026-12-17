import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Whisk 3g ceremonial matcha with 60g 80C water and 5g sugar until foamy. Fill a tall glass with ice, pour 120g cold milk over it, then float the matcha on top so it layers. Tip: 80C, never boiling - above 85C pulls out bitterness.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log("wrote " + target + " (" + ENTRY_TEXT.length + " chars)");
