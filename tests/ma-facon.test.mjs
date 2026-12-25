// tests/ma-facon.test.mjs — 25/12/2026 : « À ma façon » et « Ma journée » côté serveur. Chacun le sien, deux appareils réunis, adresse secrète
// lisible par le site Recettes sans couper celle du téléphone, tout part avec le compte.
import assert from 'node:assert/strict';
import { Client, makeEnv, ok, done } from './helpers.mjs';
import { choisir, choix } from '../public/mien.js';
import { ADRESSES } from '../public/repas.js';

const vide = { dessins: {}, ecritures: {}, choix: {} }, chemin = (u) => new URL(u).pathname;
await ok('mes choix : chacun les siens, le plus récent gagne, valeurs filtrées, compte nécessaire', async () => {
  const env = makeEnv({}), a = new Client(env), b = new Client(env); await a.register('Alex'); await b.register('Bruno');
  await a.put('/api/mien', { etat: choisir(null, 'main', 'gauche', 10) }); const r = await a.put('/api/mien', { etat: { pirate: '<script>', choix: { main: { v: 'droite', at: 5 }, moments: { v: 'pirate', at: 9 } } } });
  assert.equal(r.status, 200); assert.equal(choix(r.data.etat, 'main'), 'gauche'); assert.equal(choix(r.data.etat, 'moments'), 'non'); assert.equal(r.data.etat.pirate, undefined); assert.deepEqual((await b.get('/api/mien')).data.etat, vide); assert.equal((await new Client(env).get('/api/mien')).status, 401);
});
await ok('l’adresse pour Recettes : seule l’empreinte est gardée, l’agenda du téléphone n’est pas coupé, une nouvelle coupe l’ancienne', async () => {
  const env = makeEnv({}), a = new Client(env), anon = new Client(env); await a.register('Alex'); const tel = chemin((await a.post('/api/ical', {})).data.url), un = chemin((await a.post('/api/mien/agenda', {})).data.url), deux = chemin((await a.post('/api/mien/agenda', {})).data.url);
  const rows = JSON.stringify((await env.DB.prepare('SELECT * FROM system_state').all()).results); for (const u of [un, deux]) assert.ok(!rows.includes(u.slice(6, 40)));
  assert.equal((await anon.get(tel)).status, 200); assert.equal((await anon.get(un)).status, 404); const r = await anon.get(deux); assert.equal(r.status, 200); assert.equal((r.headers || r.res?.headers)?.get('access-control-allow-origin'), ADRESSES.recettes);
});
await ok('supprimer son compte enlève ses choix et son adresse ; ceux des autres restent', async () => {
  const env = makeEnv({}), a = new Client(env), b = new Client(env), anon = new Client(env); await a.register('Alex'); await b.register('Bruno'); for (const c of [a, b]) await c.put('/api/mien', { etat: choisir(null, 'main', 'gauche', 1) });
  const ua = chemin((await a.post('/api/mien/agenda', {})).data.url), ub = chemin((await b.post('/api/mien/agenda', {})).data.url); assert.equal((await a.post('/api/auth/delete', { password: 'motdepasse1' })).status, 200);
  const cles = (await env.DB.prepare("SELECT key FROM system_state WHERE key LIKE 'mien:%' OR key LIKE 'agenda%'").all()).results; assert.equal(cles.length, 3); assert.equal((await anon.get(ua)).status, 404); assert.equal((await anon.get(ub)).status, 200);
});
done();
