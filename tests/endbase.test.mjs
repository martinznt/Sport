// S04 « séance » : le test d'endurance des doigts est rappelé dans les séances, seulement si la personne le choisit.
import assert from 'node:assert/strict';
import { applyEnduranceTest } from '../public/endbase.js';
let n = 0; const t = (name, fn) => { fn(); n++; console.log('  ✓', name); };
const hang = { name: 'Suspension répétée', mode: 'time', risk: 'finger', caps: { endurance_doigts: 0.8 }, note: '' }, pull = { name: 'Tractions', mode: 'reps', caps: { force_tirage: 1 } };
const tests = [{ date: 1, endKg: 15 }, { date: 5, endKg: 21 }];
t('choix désactivé : rien ne change', () => { const r = applyEnduranceTest([hang, pull], tests, false); assert.equal(r.changed, 0); assert.equal(r.exercises[0].note, ''); });
t('aucun test : rien ne change, même si le choix est activé', () => assert.equal(applyEnduranceTest([hang], [], true).changed, 0));
t('choix activé : la suspension d’endurance reçoit le repère, deux unités, test le plus récent', () => { const r = applyEnduranceTest([hang, pull], tests, true); assert.equal(r.changed, 1); assert.match(r.exercises[0].note, /21 kg \(46,3 lb\)|21 kg \(46\.3 lb\)/); assert.match(r.exercises[0].note, /non prouvé/); assert.equal(r.exercises[1].note, undefined); });
t('pas de doublon si on l’applique deux fois', () => { const r = applyEnduranceTest(applyEnduranceTest([hang], tests, true).exercises, tests, true); assert.equal(r.changed, 0); });
t('les exercices d’origine ne sont pas modifiés (copie)', () => { applyEnduranceTest([hang], tests, true); assert.equal(hang.note, ''); });
console.log(`\n${n} contrôles S04 « séance » OK`);
