// S07 — « Refaire pareil / Un peu de neuf / Tout changer » : effet réel sur le générateur, comparaison avec les 3 dernières séances.
import assert from 'node:assert/strict';
import * as G from '../public/generator.js';
import { varietyAt, varietyStep, recentScore, recentKeys, compareWithRecent, compareText } from '../public/variety.js';
import { exKey } from '../public/shared.js';
import { act, env, entry, ctxOf } from './fixtures.mjs';
let n = 0; const ok = (name, fn) => { fn(); n++; console.log('  ✓', name); };
const items = [act('conditioning'), act('strength'), env('Salle', ['mat', 'weights', 'bench', 'barbell', 'bar'])];
const base = ctxOf({ items });
const first = G.generateFromPlan(G.planSession({ activityId: 'conditioning', minutes: 45, seed: 7 }, base), base).session;
const mains = (s) => s.exercises.filter((e) => e.block === 'main').map((e) => e.name);
const hist = [entry(2, mains(first))], c = ctxOf({ items, history: hist });
const gen = (variety, seed) => G.generateFromPlan(G.planSession({ activityId: 'conditioning', minutes: 45, seed, variety }, c), c).session;
const kept = (s) => compareWithRecent(s, hist).kept.length;
ok('« tout changer » garde moins d’exercices récents que « refaire pareil » (sur 6 graines)', () => {
  let same = 0, neu = 0; for (let seed = 1; seed <= 6; seed++) { same += kept(gen('same', seed)); neu += kept(gen('new', seed)); }
  assert.ok(same > neu, `pareil=${same} neuf=${neu}`);
});
ok('« tout changer » : au plus un exercice repris, sur chaque graine', () => { for (let seed = 1; seed <= 6; seed++) assert.ok(kept(gen('new', seed)) <= Math.max(1, Math.floor(mains(first).length / 3)), `graine ${seed}`); });
ok('le plan garde le choix', () => assert.equal(G.planSession({ activityId: 'conditioning', minutes: 30, seed: 1, variety: 'new' }, c).variety, 'new'));
ok('un choix inconnu est ignoré', () => assert.equal(G.planSession({ activityId: 'conditioning', minutes: 30, seed: 1, variety: 'zzz' }, c).variety, ''));
ok('on regarde les 3 dernières séances, pas la 4e', () => {
  const h = [entry(1, ['A']), entry(2, ['B']), entry(3, ['C']), entry(4, ['D'])]; const k = recentKeys(h);
  assert.ok(k.has(exKey('A')) && k.has(exKey('C')) && !k.has(exKey('D')));
});
ok('la phrase de comparaison compte gardés et nouveaux ; rien sans historique', () => {
  assert.match(compareText({ kept: ['a'], fresh: ['b', 'c'], known: true }), /1 exercice gardé, 2 nouveaux/); assert.equal(compareText({ kept: [], fresh: ['x'], known: false }), '');
});
ok('le curseur a cinq crans, du plus pareil au plus neuf ; l’effet baisse à chaque cran', () => {
  assert.deepEqual([0, 1, 2, 3, 4].map(varietyAt), ['same', 'near', 'some', 'more', 'new']); assert.equal(varietyStep('more'), 3); assert.equal(varietyStep('zzz'), 2); assert.equal(varietyStep(), 2);
  const w = [0, 1, 2, 3, 4].map((i) => recentScore(varietyAt(i))); assert.ok(w.every((x, i) => !i || x < w[i - 1]), w.join(' '));
  for (const v of ['near', 'more']) assert.equal(G.planSession({ activityId: 'conditioning', minutes: 30, seed: 1, variety: v }, c).variety, v);
});
console.log(`\n${n} contrôles variété OK`);
