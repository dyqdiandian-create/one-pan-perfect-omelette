// One Pan, One Perfect Omelette — make.fun entry.
// Node 22, standard library only.
//
// The entry is one complete omelette recipe (995 characters, inside the
// gate's 1-1000 character limit), written to /output/entry.txt:
// exact amounts, timed steps with heat levels, two variations and
// three anti-rubber tips.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const recipe = `Perfect One-Pan Omelette (serves 1)
Eggs: 3 large, 1T milk, 1/4t salt, pinch pepper. Fill: 30g Gruyere, 1T chives. Pan: 20cm nonstick, 10g butter+1t oil.
1) Beat eggs+milk+salt+pepper 30s, streak-free; rest 5min.
2) Heat pan medium 1min; add oil+butter; foam fading (~30s, unbrowned), swirl to coat.
3) Eggs in, medium-low: wait 20s, stir in slow circles, pulling set edges to centre, tilting to fill gaps, 60-90s, till softly set and wet.
4) Scatter cheese+chives; 30s still: edges set, centre still wobbles.
5) Off heat: tilt, fold far third over centre, roll seam-down onto warm plate; rest 1min: carryover creams centre; pale gold.
Variations: A) 40g smoked salmon+1T creme fraiche+dill, no cheese. B) Mushroom-spinach: pre-fry 60g mushrooms+30g spinach till dry in pan; add at 4) with 20g goat cheese.
Tips: 1) Room-temp eggs, gentle heat: fierce heat turns eggs rubbery. 2) Off heat while wet-looking: carryover finishes it silky. 3) Fillings warm+dry, serve now: wet filling steams+leaks.`;

if (recipe.length < 1 || recipe.length > 1000 || !recipe.trim()) {
  throw new Error(`entry must be 1-1000 characters of real text, got ${recipe.length}`);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), recipe, 'utf8');
console.log(`${recipe.length} characters written to ${join(out, 'entry.txt')}`);
