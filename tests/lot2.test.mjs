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
ok('S13 : « en tête », « lead », « encordé », « avec corde » comptent ; la corde à sauter et « tête en bas » non ; à la main pour toute escalade hors bloc', () => { const t = (name, activity = 'climbing') => L.ropeSession({ activity, exercises: [{ name, block: 'main' }] }); for (const n of ['Escalade en tête', 'Grimper en tête 6a', 'Lead 6b', 'Escalade avec corde', 'Endurance sur cordes', 'Effort encordé', 'Moulinettes']) assert.equal(t(n), true, n); for (const n of ['Saut à la corde', 'Chien tête en bas', 'Traversée', 'Leadership']) assert.equal(t(n), false, n); assert.equal(L.maybeRope({ activity: 'climbing_route' }), true); assert.equal(L.maybeRope({ activity: 'climbing_boulder' }), false); assert.equal(L.maybeRope({ activity: 'running' }), false); });
ok('S13 : seulement une séance d’escalade, hors échauffement', () => { assert.equal(L.ropeSession({ activity: 'climbing', exercises: [{ name: 'Voies faciles', block: 'main' }] }), true); assert.equal(L.ropeSession({ activity: 'climbing', exercises: [{ name: 'Voie de chauffe', block: 'warmup' }] }), false); assert.equal(L.ropeSession({ activity: 'climbing', exercises: [{ name: 'Blocs faciles' }] }), false); assert.equal(L.ropeSession({ activity: 'running', exercises: [{ name: 'voie' }] }), false); assert.equal(L.CHECK_GESTES.length, 5); });
ok('S14 : la salle choisie dans « Où ? » compte, même sans nom écrit ; pyramide ; un mot dans une salle peu connue', () => {
  const envs = [{ id: 'e1', name: 'Salle A' }, { id: 'e2', name: 'Salle B' }], B = (env, g, order, n) => Array.from({ length: n }, () => ({ context: { env, place: '' }, grade: { label: g, order }, result: 'send' }));
  const c = L.gymCompare([...B('e1', '6a', 1, 8), ...B('e1', '6b', 2, 4), ...B('e2', '6a', 1, 3)], envs);
  assert.deepEqual(c.places.map((p) => [p.place, p.sends]), [['Salle A', 12], ['Salle B', 3]]);
  assert.deepEqual(L.gymPyramid(c.places[0]), [{ grade: '6b', done: 4 }, { grade: '6a', done: 8 }]);
  assert.match(L.newGymHint(c, 'Salle B'), /3 réussites notées/); assert.equal(L.newGymHint(c, 'Salle A'), ''); assert.equal(L.newGymHint(L.gymCompare([], envs), 'Salle B'), '');
});
ok('S15 : tirage à un bras et jambe ; la note « côté faible » seulement si elle est choisie, une fois, sur le bon exercice', () => {
  const sides = [{ what: 'bras', side: 'g', reps: 5, date: 1 }, { what: 'bras', side: 'd', reps: 8, date: 2 }, { what: 'jambe', side: 'g', reps: 10, date: 1 }, { what: 'jambe', side: 'd', reps: 10, date: 2 }];
  assert.equal(L.repGap(sides, 'bras').weaker, 'g'); assert.equal(L.repGap(sides, 'jambe').pct, 0);
  const ex = [{ name: 'Rowing', group: 'tirer', perSide: true, block: 'main' }, { name: 'Fente', group: 'jambes', perSide: true, block: 'main' }, { name: 'Traction', group: 'tirer', block: 'main' }];
  assert.deepEqual(L.applyWeakSide(ex, { sides }), ex); const r = L.applyWeakSide(ex, { sides, on: true });
  assert.match(r[0].note, /plus à gauche/); assert.equal(r[1].note, undefined); assert.equal(r[2].note, undefined); assert.deepEqual(L.applyWeakSide(r, { sides, on: true }), r);
});
ok('S16 : contrainte écrite dans la technique si elle est choisie ; compte de la semaine', () => {
  const d = new Date('2026-12-27T12:00'), cfg = { twistWeek: `${L.weekKey(d)}|Sans le pouce` }; assert.equal(L.twistOf(cfg, d), 'Sans le pouce'); assert.equal(L.twistOf(cfg, new Date('2027-01-06T12:00')), '');
  const ex = [{ name: 'Blocs 4 — pieds silencieux', block: 'main' }, { name: 'Blocs 6a', block: 'main' }];
  assert.equal(L.personalNotes(ex, { config: { sports: cfg }, now: +d })[0].note, undefined);
  const r = L.personalNotes(ex, { config: { sports: { ...cfg, twistOn: true } }, now: +d }); assert.match(r[0].note, /Contrainte de la semaine : Sans le pouce/); assert.equal(r[1].note, undefined);
  assert.equal(L.twistCount([{ twist: 'Sans le pouce', date: +d }, { twist: 'Sans le pouce', date: +d - 30 * 864e5 }, { date: +d }], 'Sans le pouce', d), 1);
});
ok('S18 : la semaine en cases et « souvent beaucoup de monde »', () => {
  const t = [{ place: 'A', dow: 2, slot: 'soir', level: 'beaucoup' }, { place: 'A', dow: 2, slot: 'soir', level: 'beaucoup' }, { place: 'B', dow: 2, slot: 'soir', level: 'peu' }], g = L.crowdGrid(t, 'A');
  assert.equal(g[2].cells[1].avg, 2); assert.equal(g[0].cells[1].avg, null); assert.equal(L.busySlot(t, 'A', '2026-12-29', '19:00'), true); assert.equal(L.busySlot(t, 'A', '2026-12-29', '09:00'), false); assert.equal(L.busySlot(t.slice(1), 'A', '2026-12-29', '19:00'), false);
});
ok('S19 : la question arrive le soir du jour choisi, sinon le lendemain', () => {
  const p = { day: '2026-12-27', time: '18:30', date: 0 }; assert.equal(L.planToAsk([p], Date.parse('2026-12-27T18:45')), undefined); assert.equal(L.planToAsk([p], Date.parse('2026-12-27T19:45')), p);
  const q = { date: Date.parse('2026-12-26T12:00') }; assert.equal(L.planToAsk([q], Date.parse('2026-12-26T20:00')), undefined); assert.equal(L.planToAsk([q], Date.parse('2026-12-27T12:00')), q);
});
const { buildFromParts } = await import('../public/climbplan.js'), { buildContext } = await import('../public/brain.js');
ok('S15 et S16 : les notes arrivent dans une vraie séance fabriquée par le site', () => {
  const base = buildContext({ items: new Map(), history: [], events: [], seances: [] }), ctx = { ...base, now: Date.now(), config: { ...base.config, sports: { twistWeek: `${L.weekKey(new Date())}|Sans le pouce`, twistOn: true } } };
  const s = buildFromParts([{ id: 'p1', type: 'climb', kind: 'bloc', intensity: 'easy', minutes: 30, structure: 'technique' }], ctx, { name: 'Test' }); assert.ok(s.exercises.some((e) => /Sans le pouce/.test(e.note)), JSON.stringify(s.exercises.map((e) => [e.name, e.note])));
});
ok('S13 : « avant la dernière voie » = dernière série du dernier exercice principal, jamais dès la première voie ni au retour au calme', () => {
  const s = { exercises: [{ block: 'warmup', sets: 1 }, { block: 'main', sets: 3 }, { block: 'cooldown', sets: 1 }] };
  assert.equal(L.lastClimb(s, 1, 2), true); assert.equal(L.lastClimb(s, 1, 1), false); assert.equal(L.lastClimb(s, 2, 0), false); assert.equal(L.lastClimb({ exercises: [{ block: 'main', sets: 1 }] }, 0, 0), false);
  assert.equal(L.lastClimb({ exercises: [{ block: 'main', sets: 2 }, { block: 'main', sets: 1 }] }, 1, 0), true);
});
console.log('17 tests du lot 2 (S13 à S22) OK');
