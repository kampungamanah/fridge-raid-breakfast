// Fridge Raid Breakfast — entry for make.fun
// Writes one original 10-minute, high-protein student breakfast recipe
// to /output/entry.txt (or $ENTRY_OUTPUT when set for local testing).
// Node 22 stdlib only, no network, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `THE FRIDGE-RAID POWER SCRAMBLE
10 minutes · 1 pan · ~33 g protein · serves 1

INGREDIENTS
- 2 eggs
- 40 g rolled oats
- 30 g grated cheddar
- 100 g Greek yogurt
- 1 slice of bread
- 80 g frozen mixed veg
- 1 tsp butter or oil
- Salt, black pepper, pinch of garlic powder and chilli flakes

METHOD
1. Melt the butter in a pan over medium heat. Tip in the frozen veg and fry 2 minutes until hot and steaming.
2. Beat the eggs with the oats, garlic powder, salt and pepper. Pour into the pan and stir gently for 2 minutes until just set and creamy.
3. Take off the heat and fold in the cheddar until it melts into gooey ribbons.
4. Toast the bread while the eggs rest for 1 minute.
5. Spoon the scramble onto the toast, dollop the yogurt on top and scatter chilli flakes. Eat straight away.

WHY IT WORKS: oats make the eggs thick and filling, the cheese melts through everything, and the cold yogurt against the hot scramble is the bite you will want again tomorrow.
`;

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(out.slice(0, out.lastIndexOf("/")), { recursive: true });
writeFileSync(out, RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} chars to ${out}`);
