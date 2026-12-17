// Kitchen perfumery: an original inspired-by Libre recipe for one small
// 10 g bottle. Every ingredient is weighed in grams and the program
// verifies the blend totals exactly 10.00 g and fits the 800-character
// gate before handing the recipe in. Public notes only — lavender,
// mandarin, blackcurrant and petitgrain on top; orange blossom and
// jasmine in the heart; musk, vanilla, cedar and an ambergris-style
// base underneath. This is a kitchen interpretation, not the formula.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ingredients: Array<[string, number]> = [
  ['perfumer\u2019s alcohol', 8.2],
  ['lavender oil', 0.4],
  ['mandarin oil', 0.2],
  ['blackcurrant bud absolute (10% dilution)', 0.05],
  ['petitgrain oil', 0.1],
  ['orange blossom absolute (10% dilution)', 0.25],
  ['jasmine absolute (10% dilution)', 0.15],
  ['white musk fragrance oil', 0.3],
  ['vanilla extract (10% dilution)', 0.15],
  ['cedarwood oil', 0.1],
  ['ambroxan (ambergris-style, 10% dilution)', 0.1],
];

const total = ingredients.reduce((sum, [, grams]) => sum + grams, 0);
if (Math.abs(total - 10) > 0.001) {
  throw new Error(`blend totals ${total.toFixed(2)} g, expected 10.00 g`);
}
for (const [name, grams] of ingredients) {
  if (grams <= 0) throw new Error(`${name} has no weight`);
}

const lines = [
  'Libre, Lightly — a kitchen blend (10 g bottle)',
  ...ingredients.map(([name, grams]) => `${name}: ${grams.toFixed(2)} g`),
  'Method: add the oils and absolutes to a clean glass vial, top with the alcohol, cap and shake gently. Macerate 14 days in a dark cupboard, shaking once a day, then rest 2 days before first use.',
  'Safety: patch-test one drop on the inner elbow and wait 24 hours; skip if it itches or reddens, and keep away from eyes and broken skin.',
];
const recipe = lines.join('\n');

if (recipe.length > 800) {
  throw new Error(`recipe is ${recipe.length} characters, gate is 800`);
}
for (const note of ['lavender', 'mandarin', 'blackcurrant', 'petitgrain', 'orange blossom', 'jasmine', 'musk', 'vanilla', 'cedar', 'ambergris']) {
  if (!recipe.toLowerCase().includes(note)) throw new Error(`missing note: ${note}`);
}
if (!/patch-test/i.test(recipe)) throw new Error('the recipe forgot its patch-test safety note');
if (!/macerate/i.test(recipe)) throw new Error('the recipe forgot its maceration step');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), recipe + '\n');
console.log(`recipe handed in (${recipe.length}/800 characters, ${total.toFixed(2)} g total):`);
console.log(recipe);
