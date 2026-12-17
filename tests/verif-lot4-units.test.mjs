// tests/verif-lot4-units.test.mjs — V7 lot 4, C-32 : les exemples écrits en dur (aide, nouveautés, consignes)
// donnent aussi l'équivalent en lb ou en miles quand la personne a choisi « Livres et miles ».
import assert from 'node:assert/strict';
import { bothUnits, qtyIn, qtyOut } from '../public/units.js';

const imp = { units: 'imperial' }, met = { units: 'metric' };
assert.equal(bothUnits('on monte (+2,5 kg ou +1 répétition)', met), 'on monte (+2,5 kg ou +1 répétition)', 'métrique : rien ne change');
assert.equal(bothUnits('on monte (+2,5 kg ou +1 répétition)', imp), 'on monte (+2,5 kg, soit 5,5 lb, ou +1 répétition)');
assert.equal(bothUnits('Ajoute 2,5 à 5 kg à la ceinture', imp), 'Ajoute 2,5 à 5 kg (5,5 à 11 lb) à la ceinture');
assert.equal(bothUnits('Ex. 10 km en 50 min', imp), 'Ex. 10 km (6,2 mi) en 50 min');
assert.equal(bothUnits('100 kg au squat', imp), '100 kg (220,5 lb) au squat');
assert.equal(bothUnits('déjà 5 kg (11 lb)', imp), 'déjà 5 kg (11 lb)', 'pas deux fois');
assert.equal(bothUnits('', imp), ''); assert.equal(bothUnits(undefined, imp), '');
// H-13 : saisie dans l'unité affichée, enregistrement dans l'unité de la mesure.
assert.equal(qtyIn(220.5, 'kg', imp), 100.02); assert.equal(qtyIn(100, 'kg', met), 100);
assert.equal(qtyIn(6.2, 'km', imp), 9.978); assert.equal(qtyIn(12, 'rep', imp), 12);
assert.equal(qtyOut(qtyIn(150, 'kg', imp), 'kg', imp).v, 150, 'aller-retour sans écart affiché');
console.log('12 contrôles C-32 et H-13 (unités) OK');
