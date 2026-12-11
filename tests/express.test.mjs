// Séance express (SPT-010, SPT-011) : logique pure.
import test from 'node:test';
import assert from 'node:assert/strict';
import { EXPRESS_MINUTES, expressSports, expressDefaults, rememberExpress, sessionTypes } from '../public/express-core.js';

test('sports proposés : ceux du profil dans la v1, sinon les 5 sports v1 (jamais la natation)', () => {
  assert.deepEqual(expressSports({ running: {}, swimming: {}, 'custom-velo': {} }), ['running']);
  const all = expressSports({});
  assert.equal(all.length, 5); assert.ok(!all.includes('swimming'));
});
test('réglages préremplis : dernière fois > défaut du profil > 45 min ; lieu disparu remplacé', () => {
  const envs = [{ id: 'salle', name: 'Salle' }, { id: 'old', name: 'Ancienne', archived: true }];
  assert.deepEqual(expressDefaults('running', {}), { minutes: 45, envId: 'none' });
  assert.deepEqual(expressDefaults('running', { defaultMinutes: 60, envs, defEnvId: 'salle' }), { minutes: 60, envId: 'salle' });
  assert.deepEqual(expressDefaults('running', { memory: { running: { minutes: 30, envId: 'old' } }, envs, defEnvId: 'salle' }), { minutes: 30, envId: 'salle' });
  assert.deepEqual(expressDefaults('running', { memory: { running: { minutes: 9999, envId: 'inconnu' } } }), { minutes: 300, envId: 'none' });
  assert.ok(EXPRESS_MINUTES.includes(45));
});
test('mémoire : un sport ne touche pas les autres, valeurs bornées', () => {
  const m = rememberExpress({ strength: { minutes: 60, envId: 'salle' } }, 'running', { minutes: 2, envId: '' });
  assert.deepEqual(m, { strength: { minutes: 60, envId: 'salle' }, running: { minutes: 10, envId: 'none' } });
});
test('séances types : ce sport seulement, la plus récemment faite d’abord, vides et archivées exclues', () => {
  const ex = [{ id: 'e' }];
  const seances = [
    { id: 'a', name: 'A', activity: 'running', exercises: ex, updatedAt: 5 },
    { id: 'b', name: 'B', activity: 'running', exercises: ex, updatedAt: 1 },
    { id: 'c', name: 'C', activity: 'running', exercises: ex, updatedAt: 9 },
    { id: 'd', name: 'D', activity: 'strength', exercises: ex },
    { id: 'e', name: 'E', activity: 'running', exercises: [] },
    { id: 'f', name: 'F', activity: 'running', exercises: ex, archived: true },
  ];
  const t = sessionTypes(seances, [{ sessionId: 'b', startedAt: 100 }, { sessionId: 'b', startedAt: 50 }], 'running');
  assert.deepEqual(t.map((x) => x.id), ['b', 'c', 'a']);
  assert.equal(t[0].lastDone, 100);
  assert.equal(sessionTypes(seances, [], 'running', 1).length, 1);
});
