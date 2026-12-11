// tests/v1-sports.test.mjs — Sport v1 (SPT-005, SPT-033) : 4 sports en vedette ; natation et sports libres MASQUÉS,
// jamais supprimés ; tout revient avec « Afficher aussi la natation et les sports libres ».
import assert from 'node:assert/strict';
import { ctxOf, it, act, entry } from './fixtures.mjs';
import { V1_SPORTS, V1_HIDDEN_NATIVE, v1Hides, v1ShowAll } from '../public/v1.js';
import { cleanItem } from '../public/items.js';
import { ACTIVITIES } from '../public/model.js';
let n = 0; const ok = (name, fn) => { fn(); n++; console.log('  ✓', name); };

console.log('Sport v1 : quatre sports');
const items = [act('climbing_boulder'), act('running'), act('swimming'), act('strength'), act('conditioning'),
  it('activity', { preset: '', label: 'Vélo', emoji: '🚴' }, 'custom-velo')];
const history = [entry(1, ['Crawl'], { activity: 'swimming' }), entry(2, ['Tractions'], { activity: 'climbing_boulder' }), entry(3, ['Vélo'], { activity: 'custom-velo' })];

ok('les sports v1 existent tous dans le modèle (escalade bloc et voie, course, renforcement, musculation)', () => {
  for (const id of V1_SPORTS) assert.ok(ACTIVITIES[id], id);
  assert.deepEqual(V1_HIDDEN_NATIVE, ['swimming']);
});
ok('par défaut : natation et activité personnalisée absentes des sports proposés', () => {
  const c = ctxOf({ items, history });
  assert.deepEqual(Object.keys(c.activities).sort(), ['climbing_boulder', 'conditioning', 'running', 'strength']);
});
ok('rien n’est supprimé : les séances de natation et de vélo restent dans l’historique', () => {
  const c = ctxOf({ items, history });
  assert.equal(c.history.length, 3);
});
ok('« Afficher aussi… » : natation et vélo reviennent, avec leurs réglages', () => {
  const c = ctxOf({ items: [...items, it('config', { showAllSports: true }, 'sports')], history });
  assert.ok(c.activities.swimming); assert.equal(c.activities['custom-velo'].label, 'Vélo');
});
ok('le réglage passe le nettoyage des données (sinon il serait perdu à la synchronisation)', () => {
  assert.equal(cleanItem({ c: 'config', id: 'sports', u: 1, d: { showAllSports: true, never: [] } }).d.showAllSports, true);
});
ok('v1Hides : natif v1 visible, natation et personnalisé masqués, tout visible si demandé', () => {
  assert.equal(v1Hides('running'), false); assert.equal(v1Hides('swimming'), true); assert.equal(v1Hides(''), true);
  assert.equal(v1Hides('swimming', true), false); assert.equal(v1Hides('', true), false);
});

ok('v1ShowAll : le choix de la personne l’emporte ; sinon masqué, sauf pour un compte qui n’a que natation ou sports libres', () => {
  const bloc = { key: 'act-climbing_boulder', preset: 'climbing_boulder' }, nage = { key: 'act-swimming', preset: 'swimming' }, velo = { key: 'custom-velo', preset: '' };
  assert.equal(v1ShowAll(true, [bloc]), true); assert.equal(v1ShowAll(false, [nage]), false);
  assert.equal(v1ShowAll(undefined, [bloc, nage, velo]), false, 'Martin : masqué par défaut');
  assert.equal(v1ShowAll(undefined, [nage]), true, 'un membre qui ne fait que nager garde son sport');
  assert.equal(v1ShowAll(undefined, [velo, nage]), true, 'idem pour des sports libres seuls');
  assert.equal(v1ShowAll(undefined, [bloc, { ...nage, archived: true }]), false);
  assert.equal(v1ShowAll(undefined, []), false);
  const c = ctxOf({ items: [it('activity', { preset: '', label: 'Cyclisme', emoji: '🚴' }, 'custom-cyclo')], history: [] });
  assert.ok(c.activities['custom-cyclo'], 'buildContext applique l’exception');
});
console.log(`\n${n} tests Sport v1 OK`);
