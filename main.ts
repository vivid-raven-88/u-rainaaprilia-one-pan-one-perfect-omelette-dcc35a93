// One Pan, One Perfect Omelette — make.fun entry.
// Writes the recipe text to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `One Perfect Omelette
3 eggs, 1 tbsp milk, 1/4 tsp salt, black pepper, 15g butter, 30g grated Gruyère, 1 tbsp chives
1. Whisk eggs, milk, salt 30 sec, just till no streaks.
2. 20cm nonstick pan, medium heat; melt butter till foaming, nutty, not brown.
3. Add eggs; stir in small circles, shaking pan, 20-30 sec, till soft curds form, top still glossy-wet.
4. Stop stirring; scatter cheese + chives, 15 sec more: edges set, centre trembling.
5. Fold in thirds, slide seam-down onto warm plate, rest 30 sec: creamy centre, golden edges.
Variations: 1) Sambal-shallot: fry 2 sliced shallots in butter 1 min, whisk 1 tsp sambal into eggs, 30g mozzarella instead, kecap manis drizzle. 2) Miso-mushroom: brown 80g mushrooms first, whisk 1 tsp miso into eggs, top spring onion + 1/2 tsp sesame oil.
Tips: 1) Medium heat only - high heat tightens egg protein; that is the rubber. 2) Pull it while top looks underdone; carryover heat finishes it. 3) Whisk just till blended, salt last; overbeaten eggs weep.`;

// Self-checks, one per gate/brief requirement.
const chars = [...recipe].length;
if (chars < 1 || chars > 1000) throw new Error(`char cap: ${chars} not in 1..1000`);
if (recipe.trim().length === 0) throw new Error("entry is only white space");
for (const step of ["1.", "2.", "3.", "4.", "5."]) {
  if (!recipe.includes(`\n${step} `)) throw new Error(`missing step ${step}`);
}
if (!recipe.includes("medium heat")) throw new Error("missing heat level");
if (!/\d+ sec/.test(recipe)) throw new Error("missing cooking times");
const variations = recipe.split("Variations:")[1]?.split("Tips:")[0] ?? "";
if (!variations.includes("1)") || !variations.includes("2)")) {
  throw new Error("need two numbered variations");
}
const tips = recipe.split("Tips:")[1] ?? "";
if (!tips.includes("1)") || !tips.includes("2)") || !tips.includes("3)")) {
  throw new Error("need three numbered tips");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote entry.txt: ${chars} chars, ${Buffer.byteLength(recipe, "utf8")} bytes`);
