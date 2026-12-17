// tests/verif-lot6-units.test.mjs — V7 lot 6, S-3 (Martin, 17/12) : disques en livres (45, 35, 25, 10, 5, 2,5 lb), avec un
// choix pour les activer quand « Livres et miles » est choisi. Le calcul en kilos ne change pas (tests/sports.test.mjs).
import assert from 'node:assert/strict';
import * as SP from '../public/sports.js';
import { Client, makeEnv } from './helpers.mjs';

let n = 0; const ok = async (name, fn) => { await fn(); n++; console.log('  ✓', name); };
await ok('liste des disques en livres : 45, 35, 25, 10, 5, 2,5', () => assert.deepEqual(SP.PLATES_LB, [45, 35, 25, 10, 5, 2.5]));
await ok('225 lb sur une barre de 45 lb : 45 + 45 lb de chaque côté', () => {
  const r = SP.plates(225, { bar: 45, available: SP.PLATES_LB, unit: 'lb' });
  assert.deepEqual(r.perSide, [45, 45]); assert.equal(r.ok, true); assert.equal(r.text, '45 + 45 lb de chaque côté');
});
await ok('155 lb : 45 + 10 lb ; 100 lb : impossible au demi-livre près, le reste est dit en lb', () => {
  assert.deepEqual(SP.plates(155, { bar: 45, available: SP.PLATES_LB, unit: 'lb' }).perSide, [45, 10]);
  const r = SP.plates(101, { bar: 45, available: SP.PLATES_LB, unit: 'lb' }); assert.equal(r.ok, false); assert.equal(r.rest, 0.5);
});
await ok('moins que la barre : dit en lb', () => assert.equal(SP.plates(40, { bar: 45, available: SP.PLATES_LB, unit: 'lb' }).text, 'Moins que la barre seule (45 lb)'));
await ok('kilos inchangés par défaut', () => assert.equal(SP.plates(100).text, '25 + 15 kg de chaque côté'));
await ok('le choix « disques en livres » est gardé par le serveur (réglage du compte)', async () => {
  const c = new Client(makeEnv()); await c.register('disqueslb');
  assert.equal((await c.post('/api/settings', { settings: { units: 'imperial', platesLb: true } })).status, 200);
  const s = (await c.get('/api/settings')).data.settings; assert.equal(s.platesLb, true);
});
console.log(`\n${n} contrôles des disques en livres OK`);
