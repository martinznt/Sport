// S3 : création de séance par texte, sans IA. Méthode du Livre de recettes : de vrais textes variés, ce qui doit
// être compris, et un test par défaut trouvé (« N fois », travail/repos « 7/3 », « Échauffement : … » sur une ligne).
import test from 'node:test';
import assert from 'node:assert/strict';
const { parseQuickList } = await import('../public/engine.js');
const one = (t) => { const e = parseQuickList(t).exercises[0]; return e && { name: e.name, sets: e.sets, mode: e.mode, reps: [e.repsMin, e.repsMax], sec: e.mode === 'time' ? e.secMin : null, unit: e.unit, load: e.load, rest: e.rest, perSide: e.perSide, block: e.block }; };

test('vingt textes réels : séries, répétitions, temps, charge, repos, distance', () => {
  const cases = [
    ['4x8 tractions, repos 2 min', { name: 'Tractions', sets: 4, reps: [8, 8], rest: 120 }],
    ['4×8 tractions repos 2min', { name: 'Tractions', sets: 4, rest: 120 }],
    ['Squat 5x5 80kg repos 3 min', { name: 'Squat', sets: 5, reps: [5, 5], load: '80kg', rest: 180 }],
    ['3 séries de 10 pompes', { name: 'Pompes', sets: 3, reps: [10, 10] }],
    ['3 series de 12 fentes par jambe', { name: 'Fentes', sets: 3, perSide: true }],
    ['Gainage 3x45s', { name: 'Gainage', sets: 3, mode: 'time', sec: 45 }],
    ['gainage 3 x 1 min repos 30s', { sets: 3, sec: 60, rest: 30 }],
    ['Développé couché 4x6-8 70 kg, repos 2 min 30', { sets: 4, reps: [6, 8], load: '70 kg', rest: 150 }],
    ['10 min footing', { name: 'Footing', mode: 'time', sec: 600 }],
    ['Course 5 km', { reps: [5, 5], unit: 'km' }],
    ['6 x 400 m récup 1 min 30', { sets: 6, reps: [400, 400], unit: 'm', rest: 90 }],
    ['Tractions lestées 5x3 +10kg', { sets: 5, load: '+10kg' }],
    ['Soulevé de terre: 3x5 @ 100kg', { name: 'Soulevé de terre', sets: 3, load: '100kg' }],
    ['Rowing haltère 3x10 par bras 20kg', { sets: 3, perSide: true, load: '20kg' }],
    ['Mollets 4 séries de 15', { sets: 4, reps: [15, 15] }],
  ];
  for (const [t, want] of cases) { const got = one(t); for (const [k, v] of Object.entries(want)) assert.deepEqual(got[k], v, `${t} → ${k}`); }
});

test('« 3 fois 30 secondes » : 3 séries de 30 s (avant : un exercice nommé « Planche 3 fois »)', () => {
  assert.deepEqual((({ name, sets, mode, sec }) => ({ name, sets, mode, sec }))(one('Planche 3 fois 30 secondes')), { name: 'Planche', sets: 3, mode: 'time', sec: 30 });
});

test('travail / repos « 7/3 × 6 » et Tabata « 8 × 20s/10s »', () => {
  const h = one('Suspensions 7/3 x 6, 20 mm');
  assert.equal(h.sets, 6); assert.equal(h.mode, 'time'); assert.equal(h.sec, 7); assert.equal(h.rest, 3); assert.match(h.name, /^Suspensions/); assert.doesNotMatch(h.name, /\//);
  const t = one('Tabata burpees 8x20s/10s');
  assert.deepEqual([t.name, t.sets, t.sec, t.rest], ['Tabata burpees', 8, 20, 10]);
  assert.equal(one('Course 1/2 marathon').mode === 'time' && one('Course 1/2 marathon').sec === 1, false, 'une fraction n’est pas un travail/repos');
});

test('« Échauffement : 10 min vélo » sur une seule ligne : l’exercice va dans l’échauffement', () => {
  const r = parseQuickList('Échauffement : 10 min vélo\n4x8 tractions');
  assert.equal(r.exercises[0].name, 'Vélo'); assert.equal(r.exercises[0].block, 'warmup'); assert.equal(r.exercises[0].secMin, 600);
  assert.equal(r.exercises[1].block, 'warmup', 'les lignes suivantes restent dans la partie ouverte, comme avec « Échauffement : » seul');
  assert.equal(parseQuickList('Pompes : 3 × 10').exercises[0].block, 'main', 'un nom d’exercice suivi de « : » n’ouvre pas de partie');
});
