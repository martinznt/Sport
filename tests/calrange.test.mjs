// S4-1 — planning sur une semaine, un mois ou plusieurs semaines selon l'objectif : calculs purs.
import assert from 'node:assert/strict';
import { weekRows, shiftAnchor, rangeLabel, weeksForGoal, mondayOf, clampWeeks } from '../public/calrange.js';
let n = 0; const t = (name, fn) => { fn(); n++; console.log('  ✓', name); };
t('lundi de la semaine du jeudi 2026-12-24', () => assert.equal(mondayOf('2026-12-24'), '2026-12-21'));
t('une semaine : 1 ligne de 7 jours du lundi au dimanche', () => { const r = weekRows('week', '2026-12-24'); assert.equal(r.length, 1); assert.equal(r[0][0], '2026-12-21'); assert.equal(r[0][6], '2026-12-27'); });
t('plusieurs semaines : autant de lignes que demandé, entre 2 et 26', () => { assert.equal(weekRows('weeks', '2026-12-24', 8).length, 8); assert.equal(weekRows('weeks', '2026-12-24', 1).length, 2); assert.equal(weekRows('weeks', '2026-12-24', 99).length, 26); assert.equal(clampWeeks('abc'), 6); });
t('on se déplace d’une semaine, ou de la durée de la plage', () => { assert.equal(shiftAnchor('week', '2026-12-24', 1), '2026-12-31'); assert.equal(shiftAnchor('weeks', '2026-12-24', -1, 4), '2026-11-26'); });
t('titre de la plage, avec l’année si elle change', () => { assert.equal(rangeLabel(weekRows('week', '2026-12-24')), '21 déc. – 27 déc.'); assert.match(rangeLabel(weekRows('weeks', '2026-12-24', 2)), /21 déc\. – 3 janv\. 2027/); });
t('« selon mon objectif » : le programme d’abord, puis l’échéance, sinon rien', () => {
  assert.equal(weeksForGoal({ weeks: 10 }, [], '2026-12-24'), 10);
  assert.equal(weeksForGoal(null, [{ deadline: '2027-02-18' }, { deadline: '2027-05-01' }], '2026-12-24'), 8);
  assert.equal(weeksForGoal(null, [{ deadline: '2020-01-01' }, {}], '2026-12-24'), 0); assert.equal(weeksForGoal(null, [], '2026-12-24'), 0);
});
console.log(`\n${n} contrôles planning sur durée choisie OK`);
