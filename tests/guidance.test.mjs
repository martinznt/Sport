// tests/guidance.test.mjs — 11/12 soir : « Pour commencer » (se coche tout seul) et « Trouver mon objectif »
// (propositions calculées depuis les valeurs mesurées, jamais une cible inventée sans valeur).
import assert from 'node:assert/strict';
import { startSteps, finderProposals } from '../public/guidance.js';
import { TIPS } from '../public/tips.js';
import fs from 'node:fs';
import { it, perf, ctxOf } from './fixtures.mjs';
let n = 0; const ok = (name, fn) => { fn(); n++; console.log('  ✓', name); };

ok('Pour commencer : 4 étapes, aucune faite pour un compte neuf', () => {
  const s = startSteps();
  assert.deepEqual(s.map((x) => x.key), ['profil', 'objectif', 'seance', 'faire']);
  assert.ok(s.every((x) => !x.done && x.act));
});
ok('Pour commencer : chaque étape se coche d’après ce qui a été fait (une séance faite vaut « créée »)', () => {
  const s = startSteps({ setupDone: true, goals: 1, seances: 0, history: 1 });
  assert.ok(s.every((x) => x.done));
  assert.deepEqual(startSteps({ seances: 2 }).map((x) => x.done), [false, false, true, false]);
});
ok('Trouver mon objectif : sans aucune mesure, seulement la régularité (aucun chiffre inventé)', () => {
  const c = ctxOf({ items: [it('config', { goals: ['force'] }, 'main')] });
  const p = finderProposals(c, { goals: ['force'] });
  assert.deepEqual(p.map((x) => x.kind), ['regular']);
  assert.match(p[0].label, /^3 séances par semaine pendant 8 semaines$/);
  assert.match(p[0].why, /pas encore indiqué/);
});
ok('Trouver mon objectif : avec des tractions mesurées, une cible calculée depuis la dernière valeur et le rythme indiqué', () => {
  const c = ctxOf({ items: [it('config', { goals: ['force'], perWeek: 4 }, 'main'), perf('max_tractions', 8)] });
  const p = finderProposals(c, { goals: ['force'], perWeek: 4 });
  const t = p.find((x) => x.kind === 'suggested');
  assert.ok(t, 'une proposition chiffrée');
  assert.match(t.label, /10/); assert.match(t.why, /8/);
  assert.match(p.find((x) => x.kind === 'regular').label, /^4 séances/);
});
ok('Trouver mon objectif : pas de 2e objectif de régularité si un est déjà en cours', () => {
  const c = ctxOf({ items: [it('config', { goals: ['forme'] }, 'main'), it('goal', { type: 'sessions', target: 24, status: 'active', label: 'x' })] });
  assert.equal(finderProposals(c, {}).some((x) => x.kind === 'regular'), false);
});
ok('Bulles « ? » : chaque bulle utilisée dans les pages a son texte, et chaque texte est utilisé', () => {
  const used = new Set(); for (const f of fs.readdirSync('public').filter((x) => x.endsWith('.js'))) for (const m of fs.readFileSync('public/' + f, 'utf8').matchAll(/\btip\('([\w-]+)'/g)) used.add(m[1]);
  for (const k of used) assert.ok(TIPS[k], `texte manquant : ${k}`);
  for (const k of Object.keys(TIPS)) assert.ok(used.has(k), `bulle jamais affichée : ${k}`);
});
console.log(`\n${n} tests du guidage OK`);
