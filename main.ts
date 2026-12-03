// One Pan, One Perfect Omelette — writes the complete recipe to /output/entry.txt
import { writeFileSync, mkdirSync } from "node:fs";

const recipe = `Brown-Butter Herb Omelette
Serves 1, 20cm pan

3 large eggs (~150g), 1 tbsp cream, pinch of salt, 15g butter, 1 tbsp chopped chives, 40g sauteed mushrooms, 25g soft goat cheese.

1. Crack eggs into a bowl with cream and salt. Beat 20 seconds until just combined. Rest 30 seconds.
2. Heat the pan over medium-low for 1 minute. Add butter; swirl 30 seconds until foamy and nutty.
3. Pour in the eggs. Stir gently 20 seconds, then stop and let the base set 30 seconds.
4. Tilt the pan, scatter the mushrooms and goat cheese over one half, and fold. Slide onto a warm plate after 20 seconds; the centre should still look glossy.

Variations: Smoky harissa — swap the mushrooms for 1 tsp harissa and crumbled feta. Garden green — add spinach and soft herbs, finish with lemon zest.
Tips: Keep the heat low — high heat makes eggs rubbery. Don't overbeat; loose eggs stay fluffy. Pull it before it looks done — carryover heat finishes it on the plate.`;

// Guard the 1–1000 char limit and required sections before writing.
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`Entry is ${recipe.length} chars; must be 1–1000.`);
}
for (const required of ["eggs", "Variations:", "Tips:"]) {
  if (!recipe.includes(required)) {
    throw new Error(`Entry is missing required element: ${required}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote ${recipe.length} chars to /output/entry.txt`);
