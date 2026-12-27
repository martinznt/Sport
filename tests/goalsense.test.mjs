// S11 — « Cette séance sert à ton objectif » : phrase construite à partir des capacités réelles, source ou « pratique de terrain ».
import assert from 'node:assert/strict';
import { goalSentence, goalThread, overlap } from '../public/goalsense.js';
let n = 0; const t = (name, fn) => { fn(); n++; console.log('  ✓', name); };
const ctx = { goals: [{ id: 'g1', type: 'custom', label: 'Tenir 10 s de plus sur réglette', caps: [{ id: 'force_doigts', w: 1 }, { id: 'gainage_anterieur', w: 0.2 }], status: 'active' }, { id: 'g2', type: 'custom', label: 'Courir 10 km', caps: [{ id: 'endurance_aerobie', w: 1 }], status: 'archived' }], metrics: {}, personalByKey: new Map() };
const ex = (name, caps, extra = {}) => ({ name, block: 'main', sets: 3, caps, ...extra });
t('une séance de doigts est reliée à l’objectif de doigts', () => {
  const g = goalSentence({ exercises: [ex('Suspension', { force_doigts: 1 })] }, ctx);
  assert.match(g.text, /ton objectif « Tenir 10 s de plus sur réglette »/); assert.match(g.text, /doigts/i);
});
t('une séance qui n’a rien à voir ne dit rien (jamais de phrase inventée)', () => assert.equal(goalSentence({ exercises: [ex('Souplesse', { mobilite_hanches: 1 })] }, ctx), null));
t('un objectif archivé n’est pas cité', () => assert.equal(goalSentence({ exercises: [ex('Footing', { endurance_aerobie: 1 })] }, ctx), null));
t('l’échauffement ne compte pas', () => assert.equal(overlap({ exercises: [ex('Échauffement doigts', { force_doigts: 1 }, { block: 'warmup' })] }, ctx.goals[0], ctx).share, 0));
t('travail des doigts : la source est citée', () => { const g = goalSentence({ exercises: [ex('Suspension', { force_doigts: 1 })] }, ctx); assert.equal(g.practice, false); assert.ok(g.ids.length > 0); });
t('sans source connue : « pratique de terrain », ids vides', () => {
  const c2 = { ...ctx, goals: [{ id: 'g3', type: 'custom', label: 'Gainage', caps: [{ id: 'gainage_anterieur', w: 1 }], status: 'active' }] };
  const g = goalSentence({ exercises: [{ name: 'Planche', block: 'main', mode: 'time', sets: 3, caps: { gainage_anterieur: 1 } }] }, c2); assert.ok(g); assert.equal(g.practice, true); assert.deepEqual(g.ids, []);
});
t('séance vide : rien', () => assert.equal(goalSentence({ exercises: [] }, ctx), null));
t('« un fil » : séance → ce mois → objectif ; seules les séances du mois qui servent l’objectif comptent', () => {
  const now = new Date(2026, 11, 27, 12).getTime(), at = (m, d) => new Date(2026, m, d, 12).getTime(), done = (d, caps) => ({ startedAt: d, data: { exercises: [ex('x', caps, { sets: [{}, {}] })] } });
  const c = { ...ctx, goals: [{ ...ctx.goals[0], deadline: '2027-03-01' }], history: [done(at(11, 3), { force_doigts: 1 }), done(at(11, 9), { force_doigts: 1 }), done(at(11, 10), { mobilite_hanches: 1 }), done(at(10, 30), { force_doigts: 1 })] };
  const f = goalThread({ name: 'Doigts' }, 'g1', c, now); assert.deepEqual(f.map((x) => x.k), ['Cette séance', 'Ce mois', 'Mon objectif']); assert.equal(f[1].t, '2 séances faites pour cet objectif'); assert.match(f[2].t, /avant le 1 mars 2027/);
  assert.match(goalThread({}, 'g1', { ...c, history: [] }, now)[1].t, /première/); assert.equal(goalThread({}, 'g2', c, now), null);
});
console.log(`\n${n} contrôles phrase objectif OK`);
