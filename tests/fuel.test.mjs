// « 🍽️ Avant / après ta séance » : repères calculés sans IA, jamais de chiffre par kilo sans poids noté.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fuelAdvice, FUEL_SOURCES } from '../public/fuel.js';

test('70 kg, séance de 90 min dure : protéines 100-140 g, glucides 6-10 g/kg, repas avant conseillé', () => {
  const f = fuelAdvice({ weightKg: 70, minutes: 90, intense: true });
  assert.match(f.day[0], /100 à 140 g/); assert.match(f.day[1], /420 à 700 g/); assert.match(f.before[0], /1 à 4 h avant/);
  assert.match(f.after[0], /20 g|25 g/); assert.equal(f.missing, '');
});
test('séance courte : pas de repas spécial ; glucides 3-5 g/kg', () => {
  const f = fuelAdvice({ weightKg: 60, minutes: 30 });
  assert.match(f.before[0], /repas habituel/); assert.match(f.day[1], /180 à 300 g/);
});
test('sans poids (ou poids absurde) : aucun chiffre par kilo inventé, et on dit quoi faire', () => {
  for (const w of [null, 0, 5, 'abc', 900]) { const f = fuelAdvice({ weightKg: w, minutes: 60 }); assert.ok(f.missing); assert.doesNotMatch(f.day.join(' '), /\d+ à \d+ g \(/); }
});
test('grand gabarit : la portion de protéines après reste dans 20-40 g', () => {
  assert.match(fuelAdvice({ weightKg: 200, minutes: 45 }).after[0], /environ 40 g/);
  assert.equal(FUEL_SOURCES.length, 3);
});
