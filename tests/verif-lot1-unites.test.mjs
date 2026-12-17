// V7 lot 1 (16/12/2026) — constat C-04 de docs/verification/CONSTATS.md : avec le réglage « Livres et miles »,
// les mesures (poids, charges, distances) s'affichaient encore en kg ou km. Les données restent en kg et km.
import test from 'node:test';
import assert from 'node:assert/strict';
import { perfText } from '../public/brain.js';
import { fmtVal } from '../public/assess.js';
import { aboutMe } from '../public/aboutme.js';
import { fmtQty } from '../public/units.js';

const IMP = { units: 'imperial' };
const metrics = { body_weight: { label: 'Poids du corps', unit: 'kg' }, squat: { label: 'Squat', unit: 'kg' }, run: { label: '10 km', unit: 'km' }, hang: { label: 'Suspension', unit: 's' } };

test('C-04 : une performance en kg ou km suit le réglage « Livres et miles »', () => {
  assert.equal(perfText({ metricId: 'squat', value: 107.5 }, { metrics, settings: IMP }), '237 lb');
  assert.equal(perfText({ metricId: 'run', value: 10 }, { metrics, settings: IMP }), '6,2 mi');
  assert.equal(perfText({ metricId: 'squat', value: 107.5 }, { metrics, settings: {} }), '107,5 kg', 'métrique par défaut, virgule française');
  assert.equal(perfText({ metricId: 'hang', value: 9.58 }, { metrics, settings: IMP }), '9,58 s', 'les secondes ne changent pas');
});

test('C-04 : le bilan (records, carte, profil public) suit le réglage', () => {
  assert.equal(fmtVal(metrics.squat, { value: 107.5 }, IMP), '237 lb');
  assert.equal(fmtVal({ unit: 'reps' }, { value: 12 }, IMP), '12 rép.');
  assert.equal(fmtVal(metrics.squat, { value: 80 }), '80 kg');
});

test('C-04 : « Ce que le site sait de moi » donne le poids dans l’unité choisie', () => {
  const lines = aboutMe({ perfs: [{ metricId: 'body_weight', value: 71.5, date: 1 }], settings: IMP }).find((x) => x.id === 'body').lines.join(' ');
  assert.match(lines, /157,6 lb/); assert.doesNotMatch(lines, /\bkg\b/);
});

test('« la dernière » pesée est bien la plus récente, même si les mesures arrivent de la plus récente à la plus ancienne', () => {
  const perfs = [{ metricId: 'body_weight', value: 71.5, date: 2000 }, { metricId: 'body_weight', value: 70, date: 1000 }];
  assert.match(aboutMe({ perfs, settings: {} }).find((x) => x.id === 'body').lines.join(' '), /la dernière 71,5 kg/);
});

test('C-04 : écarts et unités inconnues', () => {
  assert.equal(fmtQty(-1.5, 'kg', IMP), '-3,3 lb');
  assert.equal(fmtQty(12, '%', IMP), '12 %');
  assert.equal(fmtQty(5, '', IMP), '5');
});
