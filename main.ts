// Sauvage at Home: One DIY Recipe
// Deterministic entry program. Writes one short DIY recipe that recreates
// the Dior Sauvage scent at home, to /output/entry.txt as UTF-8 text with
// no trailing newline. No network, no randomness, no reads outside the repo.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Dior Sauvage-inspired eau de toilette, 50 ml at 18%. " +
  "Make a 9 ml concentrate: Calabrian bergamot 56 drops (2.8 ml), " +
  "Sichuan pepper 20 drops, lavender 32 drops, star anise 10 drops, " +
  "ambroxan 0.4 g, vanilla absolute 20 drops, dipropylene glycol to 9 ml. " +
  "1) Dissolve the ambroxan crystals and vanilla in the glycol, warming " +
  "the bottle in warm water if the crystals are slow to dissolve. " +
  "2) Stir in the pepper, lavender and star anise. " +
  "3) Add the bergamot last, so the fresh citrus opening leads, the " +
  "peppered lavender heart follows, and ambroxan with vanilla anchors " +
  "the base. Macerate 4 weeks in a sealed amber glass bottle, shaking " +
  "daily. Filter through a coffee filter, dilute with 41 ml perfumer's " +
  "alcohol (96% ethanol), rest 48 hours, then decant into a 50 ml spray " +
  "bottle. Safety: patch-test a drop of the diluted blend on the inner " +
  "arm for 24 hours; ethanol is flammable, keep it from flame; mix with " +
  "a window open; store the bottle cool, dark and sealed, and use within " +
  "12 months.";

const OUT_DIR = "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, RECIPE, "utf8");

// The entry must be exactly these bytes: no trailing newline is added,
// and nothing else is written to the file.
if (RECIPE.endsWith("\n")) {
  throw new Error("entry must not end with a newline");
}

const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${chars}`);
}
console.log(`wrote ${OUT_PATH} (${chars} characters, ${Buffer.byteLength(RECIPE, "utf8")} bytes)`);
