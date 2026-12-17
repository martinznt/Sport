// tests/verif-lot4.test.mjs — vérification V7, lot 4 (partie serveur).
// Réponse de Martin (16/12, A1) : un compte administrateur garde son rôle sur tous ses appareils, attaché à son compte ;
// pendant une mise à jour, il entre directement, sans ressaisir le mot de passe administrateur.
import assert from 'node:assert/strict';
import { Client, makeEnv, ok, done } from './helpers.mjs';

const env = makeEnv();
const A = new Client(env), B = new Client(env), U = new Client(env), anon = new Client(env);
await A.register('chef'); await B.register('chef2'); await U.register('membre');
for (const c of [A, B]) assert.equal((await c.post('/api/admin/activate', { password: 'Adm1n-Secret!' })).status, 200);
assert.equal((await A.post('/api/admin/maintenance-mode', { action: 'start' })).status, 200);

await ok('A1 : un autre administrateur entre pendant la mise à jour sans mot de passe administrateur', async () => {
  const r = await B.get('/api/settings'); assert.notEqual(r.status, 503, 'pas bloqué');
  assert.equal((await B.get('/api/maintenance/status')).data.allowed, true);
});
await ok('A1 : le même administrateur sur un nouvel appareil (nouvelle connexion) entre aussi directement', async () => {
  const C = new Client(env); assert.equal((await C.post('/api/auth/login', { username: 'chef2', password: 'motdepasse1' })).status, 200);
  assert.notEqual((await C.get('/api/settings')).status, 503);
  const me = (await C.get('/api/auth/me')).data; assert.equal(me.user.isAdmin, true, 'le rôle suit le compte');
});
await ok('les membres et les visiteurs restent bloqués côté serveur', async () => {
  const r = await U.get('/api/settings'); assert.equal(r.status, 503); assert.equal(r.data.needsAdminPassword, false);
  assert.equal((await anon.get('/api/global')).status, 503);
  assert.equal((await U.get('/api/maintenance/status')).data.allowed, false);
});
await ok('un administrateur retiré n’entre plus, même s’il avait saisi le mot de passe administrateur avant', async () => {
  assert.equal((await B.post('/api/maintenance/unlock', { password: 'Adm1n-Secret!' })).status, 200);
  await env.DB.prepare('UPDATE users SET is_admin=0 WHERE username=?').bind('chef2').run();
  assert.equal((await B.get('/api/settings')).status, 503);
});
done('vérification lot 4 (serveur)');
