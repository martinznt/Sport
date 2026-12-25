// S06 — corriger une série : calculs purs (poids, répétitions, durée), deux unités, jamais sous zéro.
import assert from 'node:assert/strict';
import { adjustSet, setButtons, setText, bigLoadStepKg } from '../public/setedit.js';
let n = 0; const t = (name, fn) => { fn(); n++; console.log('  ✓', name); };
const kg = {}, lb = { units: 'imperial' };
t('répétitions : ± 1, jamais sous zéro', () => {
  assert.equal(adjustSet({ reps: 8 }, 'reps', 1, kg).reps, 9); assert.equal(adjustSet({ reps: 8 }, 'reps', -1, kg).reps, 7);
  assert.equal(adjustSet({ reps: 0 }, 'reps', -1, kg).reps, 0);
});
t('charge : ± 2,5 kg ou ± 5 lb, jamais sous zéro, sans dérive', () => {
  assert.equal(adjustSet({ load: 40 }, 'load', 1, kg).load, 42.5); assert.equal(adjustSet({ load: 40 }, 'load', -1, kg).load, 37.5);
  assert.equal(adjustSet({ load: 1 }, 'load', -1, kg).load, 0);
  assert.ok(Math.abs(bigLoadStepKg(lb) * 2.20462262 - 5) < 1e-9);
  let s = { load: 40 }; for (let i = 0; i < 20; i++) s = adjustSet(s, 'load', i % 2 ? -1 : 1, kg); assert.equal(s.load, 40);
});
t('durée : ± 5 s ; la série corrigée est marquée', () => {
  const s = adjustSet({ seconds: 30 }, 'seconds', 1, kg); assert.equal(s.seconds, 35); assert.equal(s.edited, true);
  assert.equal(adjustSet({ seconds: 3 }, 'seconds', -1, kg).seconds, 0);
});
t('la série d’origine n’est pas modifiée sur place ; un champ inconnu ne change rien', () => {
  const o = { reps: 8, load: 40 }; adjustSet(o, 'reps', 1, kg); assert.deepEqual(o, { reps: 8, load: 40 });
  assert.deepEqual(adjustSet(o, 'zzz', 1, kg), { reps: 8, load: 40, });
});
t('boutons : la charge n’est proposée que si l’exercice en a une ; durée pour les exercices chronométrés', () => {
  assert.deepEqual(setButtons({ mode: 'reps' }, { reps: 8 }, kg).map((b) => b[2]), ['− 1', '+ 1']);
  assert.deepEqual(setButtons({ mode: 'reps' }, { load: 40 }, kg).map((b) => b[2]), ['− 1', '+ 1', '− 2,5 kg', '+ 2,5 kg']);
  assert.deepEqual(setButtons({ mode: 'reps' }, { load: 40 }, lb).map((b) => b[2]).slice(2), ['− 5 lb', '+ 5 lb']);
  assert.deepEqual(setButtons({ mode: 'time' }, { seconds: 30 }, kg).map((b) => b[2]), ['− 5 s', '+ 5 s']);
});
t('texte : « 8 × 40 kg », « 8 × 88,2 lb » (unité choisie), « 45 s »', () => {
  assert.equal(setText({ reps: 8, load: 40 }, { mode: 'reps' }, kg), '8 × 40 kg'); assert.match(setText({ reps: 8, load: 40 }, { mode: 'reps' }, lb), /^8 × 88,2 lb$/);
  assert.equal(setText({ reps: 12 }, { mode: 'reps' }, kg), '12'); assert.equal(setText({ seconds: 45 }, { mode: 'time' }, kg), '45 s');
});
t('S06 doigts : une suspension (temps tenu) peut recevoir une charge ajoutée, texte « 45 s × … »', () => {
  const hang = { mode: 'time', risk: 'finger' }, b = setButtons(hang, { seconds: 45 }, {});
  assert.deepEqual(b.map((x) => x[0]), ['seconds', 'seconds', 'load', 'load']);
  assert.equal(adjustSet({ seconds: 45 }, 'load', 1, {}).load, 2.5);
  assert.match(setText({ seconds: 45, load: 5 }, hang, {}), /^45 s × 5 kg/);
  assert.deepEqual(setButtons({ mode: 'time' }, { seconds: 30 }, {}).map((x) => x[0]), ['seconds', 'seconds']);
});
console.log(`\n${n} vérifications S06 OK`);
