// tests/verif-lot6-s4.test.mjs — Lot 6, S-4 (17/12) : « Un compte certifié c'est un compte qui a vérifié son adresse
// mail » → IA seulement pour ces comptes ; pas de robot sur le site (Turnstile branché mais éteint sans secret, robots.txt).
// Les comptes de test sont vérifiés par défaut (helpers.mjs) ; ici, `noAutoVerify` garde des comptes NON vérifiés.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import worker from '../worker.js';
import { makeEnv, Client, ok, done, ORIGIN } from './helpers.mjs';
import { ADD_COLUMNS } from '../schema.js';

// Clés de test officielles Cloudflare (developers.cloudflare.com/turnstile/troubleshooting/testing/, lu dans le dépôt
// cloudflare/cloudflare-docs le 17/12) : 1x… passe toujours, 2x… échoue toujours.
const PASS_SECRET = '1x0000000000000000000000000000000AA', FAIL_SECRET = '2x0000000000000000000000000000000AA';
const PASS_SITEKEY = '1x00000000000000000000AA';
// Le réseau vers challenges.cloudflare.com n'existe pas ici : on imite la réponse documentée de siteverify selon la clé.
const realFetch = globalThis.fetch; const seen = [];
globalThis.fetch = async (input, init) => {
  const u = String(input?.url || input);
  if (u === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') {
    const body = init?.body instanceof FormData ? Object.fromEntries(init.body) : JSON.parse(init?.body || '{}');
    seen.push(body);
    const success = String(body.secret).startsWith('1x') && !!body.response;
    return new Response(JSON.stringify(success ? { success: true, 'error-codes': [] } : { success: false, 'error-codes': ['invalid-input-response'] }), { headers: { 'Content-Type': 'application/json' } });
  }
  return realFetch(input, init);
};

await ok('colonne additive users.email_verified (0 par défaut : comptes existants non vérifiés)', async () => {
  const col = ADD_COLUMNS.find(([t, c]) => t === 'users' && c === 'email_verified');
  assert.ok(col, 'colonne email_verified absente');
  assert.match(col[2], /DEFAULT 0/);
  const env = makeEnv({ noAutoVerify: true }), c = new Client(env); await c.register('nouveau');
  const row = await env.DB.prepare('SELECT email_verified FROM users WHERE username=?').bind('nouveau').first();
  assert.equal(row.email_verified, 0);
});

await ok('IA refusée à un compte non vérifié, avec un message clair ; acceptée une fois vérifié', async () => {
  const env = makeEnv({ noAutoVerify: true }), c = new Client(env); await c.register('pasverifie');
  for (const p of ['/api/ai/chat', '/api/ai/goal', '/api/ai/draft', '/api/ai/agenda']) {
    const r = await c.post(p, { message: 'Bonjour, aide-moi', text: 'Bonjour, aide-moi' });
    assert.equal(r.status, 403, p + ' : ' + JSON.stringify(r.data));
    assert.match(r.data.error, /adresse e-mail est vérifiée/, p);
  }
  const st = await c.get('/api/ai/status');
  assert.equal(st.status, 200); assert.equal(st.data.emailVerified, false);
  await env.DB.prepare('UPDATE users SET email_verified=1 WHERE username=?').bind('pasverifie').run();
  const r = await c.post('/api/ai/chat', { message: 'Bonjour, aide-moi' });
  assert.doesNotMatch(String(r.data?.error || ''), /adresse e-mail est vérifiée/);
  assert.equal((await c.get('/api/ai/status')).data.emailVerified, true);
});

await ok('un administrateur garde l’IA (son rôle est relu en base) même sans e-mail vérifié', async () => {
  const env = makeEnv({ noAutoVerify: true }), c = new Client(env); await c.register('chef');
  assert.equal((await c.post('/api/admin/activate', { password: 'Adm1n-Secret!' })).status, 200);
  const r = await c.post('/api/ai/chat', { message: 'Bonjour, aide-moi' });
  assert.doesNotMatch(String(r.data?.error || ''), /adresse e-mail est vérifiée/);
});

await ok('Turnstile éteint sans secret : inscription et connexion marchent sans jeton, aucun appel à Cloudflare', async () => {
  seen.length = 0;
  const env = makeEnv(), c = new Client(env);
  assert.equal((await c.post('/api/auth/register', { username: 'sansrobot', password: 'motdepasse1' })).status, 200);
  assert.equal((await new Client(env).post('/api/auth/login', { username: 'sansrobot', password: 'motdepasse1' })).status, 200);
  assert.equal(seen.length, 0);
  const cfg = await c.get('/api/auth/captcha'); assert.equal(cfg.status, 200); assert.equal(cfg.data.siteKey, null);
});

await ok('Turnstile allumé (clé qui échoue) : inscription et connexion refusées sans jeton valide', async () => {
  const env = makeEnv({ TURNSTILE_SECRET: PASS_SECRET });
  assert.equal((await new Client(env).post('/api/auth/register', { username: 'avant', password: 'motdepasse1', 'cf-turnstile-response': 'XXXX.DUMMY.TOKEN.XXXX' })).status, 200);
  env.TURNSTILE_SECRET = FAIL_SECRET;
  const reg = await new Client(env).post('/api/auth/register', { username: 'robot', password: 'motdepasse1', 'cf-turnstile-response': 'XXXX.DUMMY.TOKEN.XXXX' });
  assert.equal(reg.status, 403); assert.match(reg.data.error, /robot/i);
  const log = await new Client(env).post('/api/auth/login', { username: 'avant', password: 'motdepasse1', 'cf-turnstile-response': 'XXXX.DUMMY.TOKEN.XXXX' });
  assert.equal(log.status, 403);
  env.TURNSTILE_SECRET = PASS_SECRET;
  const noTok = await new Client(env).post('/api/auth/login', { username: 'avant', password: 'motdepasse1' });
  assert.equal(noTok.status, 403, 'sans jeton : refusé');
});

await ok('Turnstile allumé (clé qui passe) : le jeton est vérifié auprès de siteverify avec le secret et l’IP', async () => {
  seen.length = 0;
  const env = makeEnv({ TURNSTILE_SECRET: PASS_SECRET, TURNSTILE_SITEKEY: PASS_SITEKEY }), c = new Client(env, { ip: '10.9.9.9' });
  const r = await c.post('/api/auth/register', { username: 'humain', password: 'motdepasse1', 'cf-turnstile-response': 'XXXX.DUMMY.TOKEN.XXXX' });
  assert.equal(r.status, 200, JSON.stringify(r.data));
  assert.equal(seen[0].secret, PASS_SECRET); assert.equal(seen[0].response, 'XXXX.DUMMY.TOKEN.XXXX'); assert.equal(seen[0].remoteip, '10.9.9.9');
  assert.equal((await c.get('/api/auth/captcha')).data.siteKey, PASS_SITEKEY);
});

await ok('la page n’autorise le script Turnstile que si la clé publique est configurée', async () => {
  const csp = async (env) => (await worker.fetch(new Request(ORIGIN + '/'), env)).headers.get('Content-Security-Policy');
  assert.doesNotMatch(await csp(makeEnv()), /challenges\.cloudflare\.com/);
  assert.doesNotMatch(await csp(makeEnv({ TURNSTILE_SITEKEY: PASS_SITEKEY })), /challenges\.cloudflare\.com/, 'clé publique sans secret : reste éteint');
  const on = await csp(makeEnv({ TURNSTILE_SITEKEY: PASS_SITEKEY, TURNSTILE_SECRET: PASS_SECRET }));
  assert.match(on, /script-src 'self' https:\/\/challenges\.cloudflare\.com/);
  assert.match(on, /frame-src https:\/\/challenges\.cloudflare\.com/);
});

await ok('robots.txt interdit toute l’exploration', async () => {
  const txt = fs.readFileSync(new URL('../public/robots.txt', import.meta.url), 'utf8');
  assert.match(txt, /^User-agent: \*$/m); assert.match(txt, /^Disallow: \/$/m);
});

await ok('SP3 : l’administrateur certifie un e-mail à la main (l’assistant s’ouvre), peut le retirer ; un membre ne peut pas ; c’est écrit au journal', async () => {
  const env = makeEnv({ noAutoVerify: true }), a = new Client(env), b = new Client(env); await a.register('chef2'); await b.register('membre2'); await a.post('/api/admin/activate', { password: 'Adm1n-Secret!' });
  const row = () => env.DB.prepare('SELECT id,email,email_verified FROM users WHERE username=?').bind('membre2').first(), id = (await row()).id, url = `/api/admin/users/${id}/email`;
  assert.equal((await b.post(url, { verified: true })).status, 403); assert.equal((await row()).email_verified, 0);
  await env.DB.prepare('UPDATE users SET email=NULL WHERE id=?').bind(id).run(); assert.equal((await a.post(url, { verified: true })).status, 409, 'sans adresse : refusé');
  await env.DB.prepare("UPDATE users SET email='m@example.org' WHERE id=?").bind(id).run(); assert.equal((await a.post(url, { verified: true })).status, 200); assert.equal((await b.get('/api/ai/status')).data.emailVerified, true);
  const l = (await a.get('/api/admin/users')).data.users.find((x) => x.id === id); assert.equal(l.emailVerified, true); assert.doesNotMatch(JSON.stringify(l), /m@example/);
  assert.equal((await a.post(url, { verified: false })).status, 200); assert.equal((await row()).email_verified, 0);
  assert.ok(await env.DB.prepare("SELECT 1 x FROM audit_events WHERE action='user_email_ok'").first());
});

globalThis.fetch = realFetch;
done('contrôles S-4 (comptes vérifiés, robots)');
