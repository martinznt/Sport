// V7 lot 1 (16/12/2026) — constat C-05 de docs/verification/CONSTATS.md : la durée annoncée sur la carte d'une
// séance prête doit correspondre à la durée que le site calcule ensuite (« en ~N min »). Seuil du contrôle V4 :
// écart de plus de 25 % ET d'au moins 5 min = défaut.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG, buildSession } from '../public/catalog.js';
import { sessionMinutes } from '../public/engine.js';

test('C-05 : les 513 séances prêtes annoncent une durée proche de celle calculée par le site', () => {
  assert.ok(CATALOG.length >= 500, `${CATALOG.length} séances`);
  const bad = [];
  for (const e of CATALOG) {
    const calc = sessionMinutes(buildSession(e)), ann = Number(e.minutes);
    if (Math.abs(ann - calc) >= 5 && Math.abs(ann - calc) > 0.25 * calc) bad.push(`${e.id} : ${ann} annoncées, ${calc} calculées`);
  }
  assert.deepEqual(bad, []);
});
