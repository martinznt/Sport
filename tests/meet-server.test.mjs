// S12 — côté serveur : « libre / pris » partagé seulement si la personne le choisit ; rien d'autre (pas d'heure exacte) ; valeurs invalides refusées.
import assert from 'node:assert/strict';
import { Client, makeEnv, ok, done } from './helpers.mjs';
console.log('Quand se retrouver (S12)');
const env = makeEnv(), A = new Client(env), B = new Client(env), C = new Client(env), D = new Client(env);
await A.register('alice'); await B.register('bruno'); await C.register('chloe'); await D.register('dana');
const save = (c, share, vis = 'public') => c.post('/api/social/profile', { visibility: vis, bio: '', shareStats: false, shareRecords: false, shareSessions: false, share });
const AV = '000001000000000000000000'.slice(0, 21);
await ok('le créneau libre partagé arrive chez un suiveur, avec le nom de la salle', async () => {
  assert.equal((await save(A, { avail: AV, place: 'Bloc Club' })).status, 200); await save(B, {});
  assert.equal((await B.post('/api/social/follow', { username: 'alice' })).status, 200);
  const p = (await B.get('/api/social/feed')).data.people.find((x) => x.username === 'alice'); assert.equal(p.avail, AV); assert.equal(p.place, 'Bloc Club');
});
await ok('rien partagé : chaîne vide ; valeur invalide : refusée (vide)', async () => {
  assert.equal((await C.post('/api/social/follow', { username: 'alice' })).status, 200);
  await save(C, { avail: '12345', place: '' }); await C.post('/api/social/follow', { username: 'bruno' });
  const p = (await A.post('/api/social/follow', { username: 'chloe' }), (await A.get('/api/social/feed')).data.people.find((x) => x.username === 'chloe')); assert.equal(p.avail, '');
});
await ok('profil privé : jamais visible', async () => {
  await save(A, { avail: AV, place: 'Bloc Club' }, 'private');
  const f = (await B.get('/api/social/feed')).data.people; assert.ok(!f.some((x) => x.username === 'alice'));
});
await ok('S02 groupe : les dates de fermeture partagées arrivent (nom, secteur, jour seulement)', async () => {
  await save(A, { closings: [{ n: 'Dévers jaune', s: 'Dévers', d: '2026-12-31', photo: 'secret', note: 'secret' }, { n: '', d: '2026-12-31' }, { n: 'Mauvaise date', d: 'demain' }] });
  const p = (await B.get('/api/social/feed')).data.people.find((x) => x.username === 'alice'); assert.deepEqual(p.closings, [{ n: 'Dévers jaune', s: 'Dévers', d: '2026-12-31' }]);
});
await ok('S12 : alice et bruno se suivent → proposition reçue, visible seulement par bruno', async () => {
  assert.equal((await A.post('/api/social/follow', { username: 'bruno' })).status, 200); await B.post('/api/social/follow/accept', { username: 'alice' }).catch(() => {});
  const r = await A.post('/api/social/meet', { usernames: ['bruno'], day: '2026-12-29', time: '18:30', place: 'Bloc Club', title: 'Séance à plusieurs' });
  if (r.status !== 200) { console.log('  (suivi mutuel non établi par cette route : voir ci-dessous)', r.data); }
  assert.equal(r.status, 200); assert.equal(r.data.sent, 1);
  const mine = (await B.get('/api/social/meets')).data.meets; assert.equal(mine.length, 1); assert.deepEqual([mine[0].from, mine[0].day, mine[0].time, mine[0].answer], ['alice', '2026-12-29', '18:30', 0]);
  assert.equal((await A.get('/api/social/meets')).data.meets.length, 0);
});
await ok('S12 : une personne non partenaire ne reçoit rien ; une réponse d’un autre compte est refusée ; « oui » est enregistré', async () => {
  assert.equal((await A.post('/api/social/meet', { usernames: ['dana'], day: '2026-12-29', time: '18:30' })).status, 403);
  const id = (await B.get('/api/social/meets')).data.meets[0].id;
  assert.equal((await A.post('/api/social/meet/answer', { id, answer: 'yes' })).status, 404);
  assert.equal((await B.post('/api/social/meet/answer', { id, answer: 'yes' })).status, 200);
  assert.equal((await B.get('/api/social/meets')).data.meets[0].answer, 1);
});
await ok('S12 : date invalide refusée', async () => assert.equal((await A.post('/api/social/meet', { usernames: ['bruno'], day: 'demain' })).status, 400));
await ok('S18 monde : mélangé seulement entre partenaires qui l’ont tous les deux choisi, sans nom', async () => {
  const env2 = makeEnv(), P = new Client(env2), Q = new Client(env2), R = new Client(env2); await P.register('paul'); await Q.register('quentin'); await R.register('rose'); const u = Date.now();
  for (const c of [P, Q, R]) await c.post('/api/social/profile', { visibility: 'public', bio: '', shareStats: false, shareRecords: false, shareSessions: false, share: {} });
  await P.post('/api/social/follow', { username: 'quentin' }); await Q.post('/api/social/follow', { username: 'paul' }); await P.post('/api/social/follow', { username: 'rose' });
  const on = (c, v, n) => c.post('/api/items', { changes: [{ c: 'config', id: 'sports', u: u + n, d: { crowdShare: v } }] }), touch = (c, id) => c.post('/api/items', { changes: [{ c: 'crowd', id, u, d: { place: 'Salle A', dow: 2, slot: 'soir', level: 'beaucoup', date: u } }] });
  await touch(Q, 'q1'); await touch(R, 'r1'); const lit = () => P.get('/api/social/crowd?place=salle%20a');
  assert.equal((await lit()).status, 403, 'il faut avoir choisi soi-même'); await on(P, true, 1); assert.equal((await lit()).data.touches.length, 0, 'le partenaire n’a pas choisi');
  await on(Q, true, 1); await on(R, true, 1); const r = (await lit()).data; assert.deepEqual(r, { ok: true, people: 1, touches: [{ dow: 2, slot: 'soir', level: 'beaucoup' }] }, 'Rose ne suit pas en retour ; aucun nom');
  await on(Q, false, 2); assert.equal((await lit()).data.touches.length, 0);
});
await done();
