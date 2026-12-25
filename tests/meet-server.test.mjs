// S12 — côté serveur : « libre / pris » partagé seulement si la personne le choisit ; rien d'autre (pas d'heure exacte) ; valeurs invalides refusées.
import assert from 'node:assert/strict';
import { Client, makeEnv, ok, done } from './helpers.mjs';
console.log('Quand se retrouver (S12)');
const env = makeEnv(), A = new Client(env), B = new Client(env), C = new Client(env);
await A.register('alice'); await B.register('bruno'); await C.register('chloe');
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
await done();
