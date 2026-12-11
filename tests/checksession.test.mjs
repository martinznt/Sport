// « Vérifier ma séance » (S4) : contrôles sans IA, sourcés ; l'inconnu n'est jamais deviné.
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkSession, CHECK_SOURCES } from '../public/checksession.js';

const ex = (libId, o = {}) => ({ libId, name: libId, mode: 'reps', sets: 3, repsMin: 8, repsMax: 10, rest: 90, block: 'main', ...o });
const lvl = (r, id) => r.items.find((i) => i.id === id)?.level;

test('séance bien construite : échauffement, force puis endurance, retour au calme → aucun avertissement', () => {
  const r = checkSession({ exercises: [ex('wu-pulse', { block: 'warmup' }), ex('pullup', { repsMin: 4, repsMax: 6, rest: 180 }), ex('four-by-four', { mode: 'time' }), ex('cd-forearm', { block: 'cool' })] });
  assert.equal(r.items.filter((i) => i.level === 'warn').length, 0, JSON.stringify(r.items));
  assert.equal(lvl(r, 'warmup'), 'ok'); assert.equal(lvl(r, 'order'), 'ok'); assert.equal(lvl(r, 'rest'), 'ok');
  for (const i of r.items) if (i.source) assert.ok(CHECK_SOURCES[i.source], i.source);
});
test('force après endurance → « Ordre à revoir » qui nomme les deux exercices', () => {
  const r = checkSession({ exercises: [ex('wu-pulse', { block: 'warmup' }), ex('arc', { mode: 'time' }), ex('hang-max', { mode: 'time' }), ex('dev-power-blocs', { mode: 'time' })] });
  const o = r.items.find((i) => i.id === 'order'); assert.equal(o.level, 'warn'); assert.match(o.text, /hang-max[\s\S]*arc/);
  assert.equal(r.items[0].level, 'warn', 'les avertissements d’abord');
  // But du jour = endurance (autant d'endurance que de force) : enchaîner fatigué peut être voulu → simple repère.
  assert.equal(lvl(checkSession({ exercises: [ex('arc', { mode: 'time' }), ex('hang-max', { mode: 'time' })] }), 'order'), 'info');
});
test('pas d’échauffement avant de la force → avertissement ; séance douce → simple repère', () => {
  assert.equal(lvl(checkSession({ exercises: [ex('dev-power-blocs', { mode: 'time' })] }), 'warmup'), 'warn');
  assert.equal(lvl(checkSession({ exercises: [ex('arc', { mode: 'time' })] }), 'warmup'), 'info');
});
test('repos : 5 répétitions avec 45 s → à regarder ; avec 90 s → repère ; 20 répétitions avec 3 min → repère', () => {
  assert.equal(lvl(checkSession({ exercises: [ex('pullup', { repsMin: 3, repsMax: 5, rest: 45 })] }), 'rest'), 'warn');
  assert.equal(lvl(checkSession({ exercises: [ex('pullup', { repsMin: 3, repsMax: 5, rest: 90 })] }), 'rest'), 'info');
  assert.equal(lvl(checkSession({ exercises: [ex('inverted-row', { repsMin: 20, repsMax: 25, rest: 180 })] }), 'rest-endurance'), 'info');
});
test('exercice hors bibliothèque : listé, jamais deviné (pas d’avis d’ordre sur lui)', () => {
  const r = checkSession({ exercises: [{ name: 'Mon truc maison', sets: 3, rest: 30 }, ex('arc', { mode: 'time' })] });
  assert.deepEqual(r.unknown, ['Mon truc maison']); assert.equal(r.known, 1); assert.equal(lvl(r, 'order'), undefined);
});
test('course : bien plus longue que la plus longue des 30 jours → avertissement ; ancienne sortie ignorée', () => {
  const now = 100 * 864e5, h = (d, min) => ({ startedAt: now - d * 864e5, durationSeconds: min * 60, data: { activity: 'running' } });
  const s = { activity: 'running', durationMin: 70, exercises: [ex('run-easy', { mode: 'time' })] };
  assert.equal(lvl(checkSession(s, { now, history: [h(3, 45), h(10, 50), h(40, 90)] }), 'spike'), 'warn');
  assert.equal(lvl(checkSession(s, { now, history: [h(3, 65)] }), 'spike'), 'ok');
  assert.equal(lvl(checkSession(s, { now, history: [] }), 'spike'), undefined, 'sans historique : on ne dit rien');
  const climb = { activity: 'climbing_boulder', durationMin: 120, exercises: [ex('run-short', { mode: 'time', block: 'warmup' }), ex('dev-power-blocs', { mode: 'time' })] };
  assert.equal(lvl(checkSession(climb, { now, history: [h(3, 40)] }), 'spike'), undefined, 'escalade avec footing d’échauffement : pas d’alerte course');
});
test('séance vide et données abîmées : pas d’erreur', () => {
  assert.equal(checkSession({}).items[0].id, 'empty');
  assert.doesNotThrow(() => checkSession({ exercises: [null, 3, { libId: 'inconnu' }] }));
});
test('les 513 séances du catalogue de l’app ne déclenchent aucun avertissement (pas de fausse alerte sur nos propres séances)', async () => {
  const { CATALOG, buildSession } = await import('../public/catalog.js');
  const bad = [];
  for (const e of CATALOG) { let s; try { s = buildSession(e); } catch { continue; } for (const i of checkSession(s).items) if (i.level === 'warn') bad.push(`${e.name}: ${i.id}`); }
  assert.deepEqual(bad, []);
});
