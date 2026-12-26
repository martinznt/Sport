import assert from 'node:assert/strict';
import * as L from '../public/lot2.js';
const ok = (n, f) => { f(); console.log('  ✓', n); };
const A = (place, grade, result, order = 1) => ({ context: { place }, grade: { label: grade, order }, result });
const many = (place, grade, done, total) => Array.from({ length: total }, (_, i) => A(place, grade, i < done ? 'send' : 'fail'));
ok('S14 : rien tant qu’une salle a moins de 10 réussites', () => { const c = L.gymCompare([...many('A', '6a', 9, 10), ...many('B', '6a', 4, 8)]); assert.equal(c.enough, false); assert.equal(L.gymSentence(c, 'B'), ''); });
ok('S14 : deux salles prêtes → phrase et pourcentages', () => { const c = L.gymCompare([...many('A', '6a', 10, 12), ...many('B', '6a', 10, 20)]); assert.equal(c.enough, true); assert.match(L.gymSentence(c, 'B'), /moins ici qu’à A/); assert.deepEqual(L.gymOverall(c).map((x) => x.place), ['A', 'B']); });
ok('S15 : écart gauche/droite', () => { const g = L.sideGap([{ side: 'g', date: 2, endKg: 28 }, { side: 'd', date: 1, endKg: 32 }]); assert.equal(g.pct, 13); assert.equal(g.weaker, 'g'); assert.equal(L.sideGap([{ side: 'g', date: 1, endKg: 20 }]), null); });
ok('S22 : % du poids, avec le poids du jour', () => { assert.equal(L.fingerPct(73, 70), 104); assert.equal(L.fingerPct(0, 70), null); const s = L.pctSeries([{ date: 100, mode: 'hang', endKg: 70 }], [{ date: 50, weight: 70 }]); assert.equal(s[0].pct, 100); });
ok('S16 : tirage sans répétition, contraintes perso comprises', () => { const r = L.drawTwists(['Mon défi'], 3, () => 0.99); assert.equal(new Set(r).size, 3); assert.ok(L.drawTwists(['Mon défi'], 20, () => 0).includes('Mon défi')); });
ok('S18 : au moins 5 touches, puis le créneau le plus calme', () => { const t = (dow, slot, level) => ({ dow, slot, level }); assert.equal(L.calmSlot([t(2, 'soir', 'peu')]), null); const c = L.calmSlot([t(2, 'soir', 'peu'), t(2, 'soir', 'peu'), t(6, 'matin', 'beaucoup'), t(6, 'matin', 'beaucoup'), t(4, 'soir', 'normal')]); assert.equal(c.dow, 2); assert.match(L.calmText(c), /mardi, en soirée/); });
ok('S20 : à contrôler si jamais contrôlé ou depuis plus de 6 mois ; jamais de date limite', () => { const now = Date.parse('2026-12-25T12:00'); assert.equal(L.gearAge({ bought: '2025-10-25' }, now).toCheck, true); assert.equal(L.gearAge({ bought: '2025-10-25', checked: now - 86400000 }, now).toCheck, false); assert.equal(L.gearAge({ bought: '2025-10-25' }, now).months, 14); });
ok('S19 : bilan des plans', () => { assert.deepEqual(L.planKept([{ outcome: 'oui' }, { outcome: 'non' }, {}]), { yes: 1, half: 0, no: 1 }); assert.equal(L.planKept([]), null); });
ok('S17 : pluie le jour prévu → prochain créneau sec', () => { const c = [{ day: '2026-12-26', slot: 'matin', score: 0, text: 'pluie' }, { day: '2026-12-27', slot: 'matin', score: 2 }]; assert.equal(L.rainSwap(c, '2026-12-26').dry.day, '2026-12-27'); assert.equal(L.rainSwap(c, '2026-12-27'), null); });
const { LIBRARY, byId } = await import('../public/library.js'), { CATALOG } = await import('../public/catalog.js');
const rope = (e) => L.ropeExercise(e, byId(e.libId || e.id));
ok('S13 : reconnaissance juste sur tous les exercices du catalogue (pas d’échauffement, pas de corde à sauter)', () => {
  const yes = LIBRARY.filter((e) => rope(e)).map((e) => e.name);
  for (const n of ['Voie connue à vitesse max', 'Voies faciles enchaînées (continuité)', 'Apprendre à chuter (en tête)']) assert.ok(yes.includes(n), n + ' devrait être reconnue');
  for (const n of ['Corde à sauter', 'Chien tête en bas', 'Extension triceps au-dessus de la tête (haltère)']) assert.ok(!yes.includes(n), n + ' ne doit pas l’être');
  assert.ok(yes.length > 2 && yes.length < 40, `${yes.length} exercices reconnus : ${yes.join(' | ')}`);
});
ok('S13 : séances du catalogue : jamais une séance de bloc seul, de course ou de muscu', () => {
  const hit = CATALOG.filter((c) => L.ropeSession({ activity: c.activity, exercises: (c.ex || []).map((x) => ({ name: x.name || x.id || x, libId: x.id || x.libId || x })) }, byId));
  for (const c of hit) assert.ok(String(c.activity).startsWith('climbing') && c.activity !== 'climbing_boulder', c.name);
  console.log('    séances du catalogue avec une voie en corde :', hit.length, 'sur', CATALOG.filter((c) => String(c.activity).startsWith('climbing')).length, 'd’escalade');
});
ok('S13 : seulement une séance d’escalade, hors échauffement', () => { assert.equal(L.ropeSession({ activity: 'climbing', exercises: [{ name: 'Voies faciles', block: 'main' }] }), true); assert.equal(L.ropeSession({ activity: 'climbing', exercises: [{ name: 'Voie de chauffe', block: 'warmup' }] }), false); assert.equal(L.ropeSession({ activity: 'climbing', exercises: [{ name: 'Blocs faciles' }] }), false); assert.equal(L.ropeSession({ activity: 'running', exercises: [{ name: 'voie' }] }), false); assert.equal(L.CHECK_GESTES.length, 5); });
console.log('10 tests du lot 2 (S14 à S22) OK');
