// tests/verif-lot6.test.mjs — V7 lot 6, réponses de Martin du 17/12 (10 h 39), transmises par le fil « Vérifier le site Sport ».
// S-5 : la case « Envoyer au coach le résumé de mon profil » est décochée par défaut : sans accord explicite, le serveur
// ne joint jamais le profil (avant : joint si la personne n'avait rien répondu).
import assert from 'node:assert/strict';
import { Client, makeEnv, ok, done } from './helpers.mjs';

let lastInput = null;
const reply = { status: 'ok', basis: 'app', sources: ['app/map'], reply: 'Réponse.', actions: [] };
const env = makeEnv({ AI: { run: async (_m, input) => { lastInput = input; return { choices: [{ message: { content: JSON.stringify(reply) } }] }; } } });
const U = new Client(env); await U.register('lotsix');
const sent = () => JSON.stringify(lastInput).includes('PROFIL_PRIVE_66');

await ok('S-5 chat : sans réponse de la personne, le profil n’est pas joint', async () => {
  const r = await U.post('/api/ai/chat', { messages: [{ role: 'user', content: 'Bonjour' }], profile: 'PROFIL_PRIVE_66' });
  assert.equal(r.status, 200, JSON.stringify(r.data)); assert.equal(sent(), false);
});
await ok('S-5 chat : avec la case cochée (accord pour Cloudflare), il est joint', async () => {
  const r = await U.post('/api/ai/chat', { messages: [{ role: 'user', content: 'Bonjour' }], profile: 'PROFIL_PRIVE_66', profileConsent: true, profileProvider: 'cloudflare' });
  assert.equal(r.status, 200); assert.equal(sent(), true);
});
await ok('S-5 objectif : sans réponse de la personne, le profil n’est pas joint non plus', async () => {
  lastInput = null;
  await U.post('/api/ai/goal', { text: 'Faire 10 tractions', profile: 'PROFIL_PRIVE_66' });
  assert.equal(sent(), false);
});
done();
