// Mises à jour automatiques : jamais pendant une séance, une création, une fenêtre, une visite, « Organiser » ou un envoi.
import test from 'node:test';
import assert from 'node:assert/strict';
import { updateBlockers, canUpdateNow } from '../public/update-gate.js';
test('moment sûr : accueil, rien d’ouvert', () => { assert.ok(canUpdateNow({ hash: '#/home/dash' })); assert.ok(canUpdateNow({})); });
test('chaque situation à risque bloque, avec sa raison', () => {
  assert.deepEqual(updateBlockers({ player: true }), ['séance en cours']);
  assert.deepEqual(updateBlockers({ hash: '#/library/climbplan' }), ['création en cours']);
  assert.deepEqual(updateBlockers({ sheetOpen: true }), ['fenêtre ouverte']);
  assert.deepEqual(updateBlockers({ dialogOpen: true }), ['question ouverte']);
  assert.deepEqual(updateBlockers({ touring: true }), ['visite en cours']);
  assert.deepEqual(updateBlockers({ organizing: true }), ['« Organiser » en cours']);
  assert.deepEqual(updateBlockers({ sending: true }), ['envoi en cours']);
  assert.ok(canUpdateNow({ hash: '#/library/seances' }), 'la liste des séances n’est pas une création');
});
test('revue 11/12 : une saisie en cours ou récente (moins de 30 s) bloque aussi', () => {
  assert.deepEqual(updateBlockers({ typing: true }), ['saisie en cours']);
  assert.deepEqual(updateBlockers({ lastInputAgo: 5000 }), ['saisie récente']);
  assert.ok(canUpdateNow({ lastInputAgo: 31000 })); assert.ok(canUpdateNow({ lastInputAgo: NaN }));
});
