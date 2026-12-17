// V7 lot 7 (17/12/2026) — petits défauts du recontrôle V8 (docs/verification/RECONTROLE.md, N-02 à N-05).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { bodyOut, bodyIn } from '../public/units.js';
import { cleanBody } from '../public/body-rules.js';

const IMP = { units: 'imperial' }, MET = {};
let n = 0; const ok = (name, fn) => { fn(); n++; console.log('  ✓', name); };

ok('N-02 : « Livres et miles » → le poids se lit en lb, avec les kg rappelés', () => {
  assert.deepEqual(bodyOut('weight', 70, IMP), { v: 154.3, u: 'lb', other: 'soit 70 kg' });
  assert.deepEqual(bodyOut('weight', 70, MET), { v: 70, u: 'kg', other: 'soit 154,3 lb' });
});
ok('N-02 : la taille se lit en pouces, avec pieds-pouces et cm rappelés', () => {
  assert.deepEqual(bodyOut('height', 175, IMP), { v: 69, u: 'po', other: 'soit 5 pieds 9 pouces, 175 cm' });
  assert.deepEqual(bodyOut('height', 175, MET), { v: 175, u: 'cm', other: 'soit 5 pieds 9 pouces' });
});
ok('N-02 : la saisie en lb et en pouces est enregistrée en kg et en cm (virgule acceptée)', () => {
  assert.equal(bodyIn('weight', '154,3', IMP), 69.99); assert.equal(bodyIn('height', '69', IMP), 175.3);
  assert.equal(bodyIn('weight', '70', MET), 70); assert.equal(bodyIn('height', '175', MET), 175);
  assert.equal(bodyIn('weight', '', IMP), ''); assert.equal(bodyIn('weight', 'abc', IMP), '');
});
ok('N-02 : aller-retour sans dérive (lb → kg → lb, pouces → cm → pouces)', () => {
  for (const lb of [100, 154.3, 220.5, 330]) assert.equal(bodyOut('weight', bodyIn('weight', String(lb), IMP), IMP).v, lb);
  for (const lb of [100, 154.3, 220.5, 330]) assert.equal(bodyOut('weight', cleanBody({ weight: bodyIn('weight', String(lb), IMP) }).weight, IMP).v, lb, 'après enregistrement');
  for (const inch of [48, 60, 69, 80]) assert.equal(bodyOut('height', bodyIn('height', String(inch), IMP), IMP).v, inch);
});
ok('N-02 : vide reste vide (rien d’inventé)', () => { assert.deepEqual(bodyOut('weight', '', IMP), { v: '', u: 'lb', other: '' }); assert.deepEqual(bodyOut('height', undefined, MET), { v: '', u: 'cm', other: '' }); });

const src = (f) => readFileSync(new URL('../public/' + f, import.meta.url), 'utf8');
// Texte montré à l'écran seulement : les lignes de commentaire du code ne comptent pas.
const shown = (f) => src(f).split('\n').filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l)).join('\n');
ok('N-03 : la fenêtre d’aide s’appelle « l’assistant », plus « le coach »', () => {
  for (const f of ['views-coach.js', 'views-library.js', 'aboutme.js']) assert.doesNotMatch(shown(f), /\b(au|du|le|Le) coach\b(?! vocal)/, f);
  assert.match(src('views-coach.js'), /Envoyer à l’assistant le résumé de mon profil/); assert.match(src('views-library.js'), /💬 Demander à l’assistant/);
});
ok('N-04 : le bouton 💬 de l’en-tête porte le mot « Assistant »', () => { assert.match(src('layout.js'), /class="ti asst-top lbl"[^>]*>.*<small aria-hidden="true">Assistant<\/small><\/button>/); });
ok('N-05 : le sous-titre d’Affichage ne promet plus d’« icônes »', () => {
  const line = src('views-settings.js').split('\n').find((l) => l.includes("['display', '🎨', 'Affichage'")); assert.ok(line); assert.doesNotMatch(line, /icônes/);
});
console.log(`\n${n} tests lot 7 OK`);
