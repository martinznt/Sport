// S8 (11/12/2026) — administration sans IA : réglages par défaut des nouveaux comptes, assistant ou partage coupés
// pour un compte précis. Le serveur applique les règles lui-même ; les blocages restent privés (admin + personne).
import assert from 'node:assert/strict';
import { Client, makeEnv, ok, done } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'Adm1n-Secret!' }), admin = new Client(env), b = new Client(env), c = new Client(env);
await admin.register('AdminS8'); assert.equal((await admin.post('/api/admin/activate', { password: 'Adm1n-Secret!' })).status, 200);
const B = (await b.register('MembreS8B')).data.user.id; await c.register('MembreS8C');

await ok('réglages par défaut : un nouveau compte les reçoit, filtrés (aucune clé inconnue), et peut les changer', async () => {
  const put = await admin.call('PUT', '/api/admin/global/defaults/settings', { data: { settings: { helpLevel: 'light', units: 'imperial', defaultMinutes: 45, season: true, secret: 'x', isAdmin: true } } });
  assert.equal(put.status, 200, JSON.stringify(put.data));
  const d = new Client(env); await d.register('NouveauS8');
  const s = (await d.get('/api/settings')).data.settings;
  assert.equal(s.helpLevel, 'light'); assert.equal(s.units, 'imperial'); assert.equal(s.defaultMinutes, 45); assert.equal(s.season, true);
  assert.equal(s.secret, undefined); assert.equal(s.isAdmin, undefined);
  assert.equal((await d.post('/api/settings', { settings: { ...s, units: 'metric' } })).status, 200);
  assert.equal((await d.get('/api/settings')).data.settings.units, 'metric');
  assert.equal((await b.get('/api/settings')).data.settings.units, undefined, 'les comptes déjà créés ne changent pas');
});
await ok('assistant coupé pour B seulement : refus clair côté serveur ; C et l’admin gardent l’accès', async () => {
  assert.equal((await admin.call('PUT', `/api/admin/global/block/${B}`, { data: { ai: true, share: false } })).status, 200);
  const r = await b.post('/api/ai/chat', { messages: [{ role: 'user', content: 'Bonjour' }] });
  assert.equal(r.status, 403); assert.match(r.data.error, /désactivé l’assistant pour ton compte/);
  assert.equal((await b.get('/api/ai/status')).status, 200, 'l’état reste lisible');
  assert.notEqual((await c.post('/api/ai/chat', { messages: [{ role: 'user', content: 'Bonjour' }] })).status, 403);
  assert.notEqual((await admin.post('/api/ai/chat', { messages: [{ role: 'user', content: 'Bonjour' }] })).status, 403);
});
await ok('partage coupé : séance partagée et proposition refusées pour B', async () => {
  assert.equal((await admin.call('PUT', `/api/admin/global/block/${B}`, { data: { ai: false, share: true } })).status, 200);
  const s = await b.post('/api/shared', { scope: 'common', seance: { id: 's1', name: 'Test', exercises: [{ name: 'Pompes', sets: 3 }] } });
  assert.equal(s.status, 403); assert.match(s.data.error, /partage/);
  assert.equal((await b.post('/api/proposals', { kind: 'exercise', label: 'Idée' })).status, 403);
  assert.notEqual((await b.post('/api/ai/chat', { messages: [{ role: 'user', content: 'Bonjour' }] })).status, 403, 'assistant rendu');
});
await ok('blocages privés : visibles par l’admin et par B, jamais par C ni sans compte', async () => {
  const kinds = async (cl) => (await cl.get('/api/global')).data.items.filter((x) => x.kind === 'block').map((x) => x.id);
  assert.deepEqual(await kinds(admin), [B]); assert.deepEqual(await kinds(b), [B]); assert.deepEqual(await kinds(c), []);
  assert.deepEqual(await kinds(new Client(env)), []);
});
await ok('un membre ne peut ni débloquer son compte ni changer les réglages par défaut', async () => {
  assert.notEqual((await b.call('PUT', `/api/admin/global/block/${B}`, { data: { ai: false, share: false } })).status, 200);
  assert.notEqual((await c.call('PUT', '/api/admin/global/defaults/settings', { data: { settings: { units: 'metric' } } })).status, 200);
});
await ok('revue : lire /api/global ne prolonge pas la session en silence (sinon le cookie expirerait trop tôt)', async () => {
  const soon = Date.now() + 86400000;
  await env.DB.prepare('UPDATE sessions SET expires_at=?').bind(soon).run();
  assert.equal((await c.get('/api/global')).status, 200);
  const rows = (await env.DB.prepare('SELECT expires_at FROM sessions').all()).results;
  assert.ok(rows.every((r) => r.expires_at === soon), 'aucune session prolongée par /api/global');
});
done('contrôles S8 administration sans IA');
