import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "FORMULA: '[Product + finish], on [background + one prop], lit by [lighting: source, direction, soft/hard], shot from [camera angle] on [lens], [style], sharp label, true colors, one soft shadow, no hands, no added text, square crop, empty space top-left for a headline.'",
  "EXAMPLE: 'Matte black earbuds case, lid ajar with both buds visible, on wet slate beside one eucalyptus leaf, soft window light raking in from the left, 45 degrees above on an 85mm lens, minimal premium ad, crisp logo, droplets catching the light, square crop.'",
  "REUSE: swap only the bracketed slots; keep the fixed tail so every shot matches.",
].join(" ");

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
