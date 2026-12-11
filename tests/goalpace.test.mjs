// Objectif : avance / retard par rapport à la date, calcul linéaire dit tel quel ; rien d'inventé sans données.
import test from 'node:test';
import assert from 'node:assert/strict';
import { goalPace } from '../public/goalpace.js';

const day = 864e5, start = Date.parse('2026-12-01T12:00:00'), g = { startedAt: start, deadline: '2026-12-31' };
const at = (d) => start + d * day;
test('à mi-parcours : 50 % → dans les temps, 70 % → en avance, 20 % → en retard avec un conseil', () => {
  assert.match(goalPace(g, 50, at(15)).text, /Dans les temps/);
  assert.match(goalPace(g, 70, at(15)).text, /En avance/);
  const r = goalPace(g, 20, at(15)); assert.equal(r.level, 'warn'); assert.match(r.text, /En retard[\s\S]*séance/);
});
test('sans date, sans progression mesurée, date passée, objectif réussi', () => {
  assert.match(goalPace({ startedAt: start }, 30).text, /Pas de date/);
  assert.equal(goalPace(g, null, at(5)).text, 'Date visée dans 26 jours.');
  assert.match(goalPace(g, 40, at(35)).text, /passée depuis/);
  assert.equal(goalPace({ ...g, status: 'done' }, 100, at(5)), null);
  assert.equal(goalPace({ deadline: 'n’importe quoi' }, 10), null);
});
