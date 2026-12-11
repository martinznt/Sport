// Objectif : avance / retard par rapport à la date (objectifs comptés depuis leur début) ; jours du calendrier ;
// rien d'inventé sans données ; une performance (part de ton niveau actuel) n'a que la date.
import test from 'node:test';
import assert from 'node:assert/strict';
import { goalPace } from '../public/goalpace.js';

const day = 864e5, start = Date.parse('2026-12-01T12:00:00'), g = { type: 'sessions', startedAt: start, deadline: '2026-12-30' };
const at = (d) => start + d * day;
test('séances comptées depuis le début : à mi-parcours 50 % → dans les temps, 70 % → en avance, 20 % → en retard', () => {
  assert.match(goalPace(g, 50, at(15)).text, /Dans les temps/);
  assert.match(goalPace(g, 70, at(15)).text, /En avance/);
  const r = goalPace(g, 20, at(15)); assert.equal(r.level, 'warn'); assert.match(r.text, /En retard[\s\S]*séance/);
});
test('performance (10 tractions, cotation) : jamais « en avance » le premier jour, seulement la date', () => {
  const r = goalPace({ type: 'metric', startedAt: start, deadline: '2026-12-30' }, 80, at(0));
  assert.equal(r.text, 'Date visée dans 29 jours.');
});
test('jours du calendrier : le jour J = « aujourd’hui », le lendemain = passée depuis 1 jour', () => {
  assert.match(goalPace({ ...g, deadline: '2026-12-11' }, null, Date.parse('2026-12-11T10:00:00')).text, /aujourd’hui/);
  assert.match(goalPace({ ...g, deadline: '2026-12-11' }, null, Date.parse('2026-12-12T10:00:00')).text, /passée depuis 1 jour/);
  assert.match(goalPace({ ...g, deadline: '2026-12-12' }, null, Date.parse('2026-12-11T23:30:00')).text, /dans 1 jour\b/);
});
test('sans date, sans progression mesurée, objectif réussi, date illisible', () => {
  assert.match(goalPace({ startedAt: start }, 30).text, /Pas de date/);
  assert.equal(goalPace(g, null, at(5)).text, 'Date visée dans 24 jours.');
  assert.equal(goalPace({ ...g, status: 'done' }, 100, at(5)), null);
  assert.equal(goalPace({ deadline: 'n’importe quoi' }, 10), null);
});
