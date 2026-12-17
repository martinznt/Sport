// tests/verif-lot5.test.mjs — V7 lot 5, chat d'aide, option A de docs/verification/CHAT_IA_ETUDE.md (choix de Martin) :
// pour le chat, seulement Workers AI de Cloudflare (gratuit, messages non utilisés pour entraîner ses modèles), jamais
// Gemini, même s'il est configuré (conditions de l'offre gratuite de Google non respectées pour des membres en Europe).
// Un « 429 » dit combien de temps attendre (Retry-After, RFC 6585 section 4). Réservé aux comptes.
import assert from 'node:assert/strict';
import { Client, makeEnv, ok, done } from './helpers.mjs';

let geminiCalls = 0, workersCalls = 0, lastInput = null;
const realFetch = globalThis.fetch;
globalThis.fetch = async (input, opts) => { const url = String(input?.url || input); if (/generativelanguage\.googleapis\.com/.test(url)) { geminiCalls++; return new Response('{}', { status: 500 }); } if (/eutils|pubmed/.test(url)) return new Response('indisponible', { status: 503 }); return realFetch(input, opts); };
const reply = { status: 'ok', basis: 'app', sources: ['app/map'], reply: 'Le chrono se trouve dans Séances.', actions: [] };
const env = makeEnv({ GEMINI_API_KEY: 'cle-de-test-pas-un-secret', AI: { run: async (_m, input) => { workersCalls++; lastInput = input; return { choices: [{ message: { content: JSON.stringify(reply) } }] }; } } });
const U = new Client(env), anon = new Client(env);
await U.register('chatlot5');

await ok('chat : Workers AI répond, Gemini n’est jamais appelé même s’il est configuré', async () => {
  const r = await U.post('/api/ai/chat', { messages: [{ role: 'user', content: 'Où est le chrono ?' }] });
  assert.equal(r.status, 200, JSON.stringify(r.data)); assert.equal(geminiCalls, 0, 'aucun appel à Google'); assert.equal(workersCalls, 1, 'un appel à Workers AI');
});
await ok('profil : joint seulement avec un accord pour Cloudflare (pas un accord donné pour Gemini), jamais après un refus', async () => {
  for (const [consent, sent] of [[{ profileConsent: true, profileProvider: 'cloudflare' }, true], [{ profileConsent: true, profileProvider: 'gemini' }, false], [{ profileConsent: false, profileProvider: 'cloudflare' }, false]]) {
    const r = await U.post('/api/ai/chat', { messages: [{ role: 'user', content: 'Où est le chrono ?' }], profile: 'PROFIL_PRIVE_42', ...consent });
    assert.equal(r.status, 200); assert.equal(JSON.stringify(lastInput).includes('PROFIL_PRIVE_42'), sent, JSON.stringify(consent));
  }
});
await ok('statut : le chat annonce Cloudflare comme destinataire', async () => {
  const s = (await U.get('/api/ai/status')).data; assert.equal(s.chatProvider, 'cloudflare');
});
await ok('réservé aux comptes : sans compte, refusé', async () => {
  assert.equal((await anon.post('/api/ai/chat', { messages: [{ role: 'user', content: 'Bonjour' }] })).status, 401);
});
await ok('trop de questions : 429 avec le délai à attendre (Retry-After)', async () => {
  let last; for (let i = 0; i < 25; i++) { last = await U.post('/api/ai/chat', { messages: [{ role: 'user', content: 'Question ' + i }] }); if (last.status === 429) break; }
  assert.equal(last.status, 429); const ra = Number(last.res.headers.get('Retry-After')); assert.ok(ra > 0 && ra <= 86400, 'Retry-After en secondes : ' + ra);
  assert.match(last.data.error, /minute|heure/, 'le message dit combien de temps');
});
await ok('sans Workers AI sur le serveur : 503 clair, l’aide sans IA reste proposée', async () => {
  const e2 = makeEnv({ GEMINI_API_KEY: 'cle-de-test-pas-un-secret' }), C = new Client(e2); await C.register('chatsansia');
  const r = await C.post('/api/ai/chat', { messages: [{ role: 'user', content: 'Bonjour' }] });
  assert.equal(r.status, 503); assert.equal(r.data.unavailable, true); assert.equal(geminiCalls, 0);
});
globalThis.fetch = realFetch;
done('vérification lot 5 (serveur)');
