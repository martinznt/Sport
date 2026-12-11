// S10 : « Ce que le site sait de moi » : tout ce qui est enregistré, compté et cité, avec où le modifier.
import test from 'node:test';
import assert from 'node:assert/strict';
import { aboutMe } from '../public/aboutme.js';
test('compte vide : chaque rubrique dit « rien » plutôt que d’inventer', () => {
  const r = aboutMe({}, { username: 'Martin', seances: 0 }), all = r.flatMap((x) => x.lines).join('\n');
  assert.deepEqual(r.map((x) => x.id), ['account', 'sessions', 'sports', 'body', 'goals', 'ai', 'where']);
  assert.match(all, /Nom affiché : Martin/); assert.match(all, /Aucune séance faite/); assert.match(all, /Poids : jamais noté/); assert.match(all, /Aucun objectif en cours/);
  for (const x of r) assert.match(x.to, /^(settings|profile|library)\/[a-z]+$/, 'chaque rubrique mène à sa page');
});
test('compte rempli : chiffres exacts, poids le plus récent, envoi au coach dit clairement', () => {
  const c = { history: [{ startedAt: Date.UTC(2026, 9, 1) }, { startedAt: Date.UTC(2026, 10, 1) }], activities: { a: { label: 'Bloc' }, b: { label: 'Course à pied' } }, envs: [{ name: 'Arkose' }],
    perfs: [{ metricId: 'body_weight', value: 71 }, { metricId: 'body_weight', value: 70.5 }], goals: [{ status: 'active' }, { status: 'done' }], ascents: [{}, {}, {}], pains: [] };
  const all = aboutMe(c, { username: 'M', seances: 4, coachProfile: false }).flatMap((x) => x.lines).join('\n');
  assert.match(all, /4 séances enregistrées/); assert.match(all, /2 séances faites depuis le 1 octobre 2026/);
  assert.match(all, /Sports : Bloc, Course à pied/); assert.match(all, /Lieux : Arkose/); assert.match(all, /2 mesures, la dernière 70,5 kg/);
  assert.match(all, /1 objectif en cours/); assert.match(all, /3 blocs ou voies notés/); assert.match(all, /n’est PAS joint/);
});
