// scripts/audit/serveur-local.mjs — démarre le vrai worker.js + base simulée sur un port local, pour k6 et Lighthouse.
// Écrit dans AUDIT_SESSIONS (fichier JSON) les cookies de comptes d'essai créés ici (aucun vrai mot de passe).
// Usage : PORT=8788 AUDIT_SESSIONS=/tmp/sessions.json node scripts/audit/serveur-local.mjs
import fs from 'node:fs';
import { makeEnv, startServer } from '../../tests/server.mjs';
import { Client } from '../../tests/helpers.mjs';

const port = Number(process.env.PORT || 8788), fichier = process.env.AUDIT_SESSIONS || '/tmp/audit-sessions.json';
const env = makeEnv(), srv = await startServer(env, port);
const CONFIG = { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid', 'physique', 'climbPerWeek'] };
const sessions = { utilisateurs: [], administrateur: null };
for (let i = 0; i < 12; i++) {
  const c = new Client(env, { ip: `10.200.${i}.1` }); await c.register(`Charge${i}`, 'motdepasse1');
  await c.post('/api/items', { changes: [{ c: 'config', id: 'main', u: Date.now(), d: CONFIG }] });
  sessions.utilisateurs.push(c.jar.session);
}
const a = new Client(env, { ip: '10.201.0.1' }); await a.register('ChargeAdmin', 'motdepasse1');
await a.post('/api/items', { changes: [{ c: 'config', id: 'main', u: Date.now(), d: CONFIG }] });
const r = await a.post('/api/admin/activate', { password: 'secret-admin-de-test' }); if (r.status !== 200) throw new Error('activation admin : ' + r.status);
sessions.administrateur = a.jar.session;
fs.writeFileSync(fichier, JSON.stringify(sessions));
console.log('prêt', srv.base);
