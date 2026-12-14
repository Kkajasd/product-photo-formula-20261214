// The Product Photo Prompt Formula — make.fun entry.
// Writes one reusable fill-in prompt formula + one filled example to
// /output/entry.txt (1-780 chars, under 120 words). Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "FORMULA: \"[PRODUCT: material, colour, size] on [SURFACE], seamless [BACKGROUND: colour/gradient], lit by [LIGHT: large softbox 45° left, weak fill right, rim light behind], shot [ANGLE: 3/4 front, eye-level] on [LENS: 85mm, f/8], [STYLE: clean e-commerce], tack-sharp label, true colour, one soft shadow, product fills 80% of a square frame; no hands, props, text or reflections.\"",
  "EXAMPLE: \"Matte sage ceramic mug, 350ml, on pale oak, seamless warm-cream background, large softbox 45° left, weak fill right, rim light behind, 3/4 front eye-level, 85mm f/8, clean e-commerce style, tack-sharp glaze, true colour, one soft shadow, fills 80% of square frame; no hands, props, text or reflections.\"",
  "RULE: swap only bracketed slots; fixed light/lens/shadow keeps listings matching.",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`chars=${entry.length} words=${entry.split(/\s+/).length}`);
