// Mots du sport (24/12) : contenu complet, sources valables, repérage juste et sans contresens.
import test from 'node:test';
import assert from 'node:assert/strict';
import { MOTS, MOT_SOURCES, MOT_GROUPS, findMots, searchMots } from '../public/mots.js';
import { LIBRARY } from '../public/library.js';
import { DEFAULT_SETTINGS } from '../public/state.js';

const ids = (t) => findMots(t).map((f) => f.id);
test('chaque mot a un nom, une définition, des gestes, une astuce, un groupe et des sources connues', () => {
  assert.equal(new Set(MOTS.map((t) => t.id)).size, MOTS.length); assert.ok(MOTS.length >= 60);
  const groups = new Set(MOT_GROUPS.map(([g]) => g));
  for (const t of MOTS) {
    assert.ok(t.name && t.what && t.tip && t.how.length, t.id); assert.ok(groups.has(t.g), t.id);
    for (const s of [...t.def, ...(t.tips || [])]) assert.ok(MOT_SOURCES[s], `${t.id} : ${s}`);
    assert.doesNotMatch(`${t.what} ${t.how.join(' ')} ${t.tip}`, /\d ?kg(?![^.]*lb)/, `${t.id} : deux unités`);
  }
  const used = new Set(MOTS.flatMap((t) => [...t.def, ...(t.tips || [])]));
  for (const [k, [title, by, url]] of Object.entries(MOT_SOURCES)) { assert.ok(title && by && /^https:\/\//.test(url), k); assert.ok(used.has(k), `source inutile : ${k}`); }
});
test('repère les mots avec accents, majuscules et pluriels, une fois par bloc', () => {
  assert.deepEqual(ids('Réglettes de 20 mm, doigts en demi-arqué'), ['reglette', 'demi-arquee']);
  assert.deepEqual(ids('jamais arquée à fond'), ['arquee']); assert.deepEqual(ids('semi-arquée'), ['demi-arquee']);
  assert.deepEqual(ids('Garde 1–2 reps en réserve.'), ['rir']); assert.deepEqual(ids('EMOM puis EMOM'), ['emom']);
  const seen = new Set(); findMots('un dévers', { seen }); assert.deepEqual(findMots('un dévers', { seen }), []);
});
test('pas de contresens : le mot dépend du sujet du texte', () => {
  assert.deepEqual(ids('Mets tes plats au four'), []); assert.deepEqual(ids('Une image inversée'), []); assert.deepEqual(ids('Le drapeau à la barre verticale'), []);
  assert.deepEqual(ids('Tu pinces les lèvres'), []); assert.deepEqual(ids('rapprochement, bacon, contigu'), []);
  assert.deepEqual(ids('En dévers, fais un drapeau'), ['devers', 'drapeau']);
});
test('reste léger : jamais plus de 6 mots soulignés par exercice du catalogue', () => {
  for (const e of LIBRARY) { const l = [e.start, e.loadHow, e.easier, e.harder, ...(e.cues || []), ...(e.bad || [])].filter(Boolean), seen = new Set(), whole = l.join(' '); for (const t of l) findMots(t, { whole, seen }); assert.ok(seen.size <= 6, `${e.name} : ${[...seen]}`); }
});
test('recherche sans accents, et réglage allumé au départ', () => {
  assert.ok(searchMots('arquee').some((t) => t.id === 'arquee')); assert.equal(searchMots('zzz').length, 0); assert.equal(searchMots('').length, MOTS.length); assert.equal(DEFAULT_SETTINGS.mots, true);
});
