// S21 — lien coach : lecture seule, seulement ce qui est coché ; poids et douleurs jamais sans accord ; notes permises ou refusées ; lien arrêté.
import assert from 'node:assert/strict';
import { Client, makeEnv, ok, done, hist } from './helpers.mjs';
console.log('Un coach qui lit mon carnet (S21)');
const env = makeEnv(), A = new Client(env), COACH = new Client(env);
await A.register('alice');
const now = Date.now();
await A.post('/api/items', { changes: [
  { c: 'ascent', id: 'a1', u: now, d: { kind: 'bloc', name: 'Bloc rouge', grade: { label: '6a', order: 1 }, result: 'send', date: now } },
  { c: 'fingertest', id: 't1', u: now, d: { mode: 'hang', side: 'g', values: [{ v: 28 }], date: now } },
  { c: 'config', id: 'body', u: now, d: { weight: 70 } },
  { c: 'pain', id: 'p1', u: now, d: { zone: 'fingers', state: 'gene' } }] });
await A.post('/api/history', hist('h1', now));
const token = (r) => r.data.url.split('/coach/')[1];
await ok('sans lien : rien d’actif, et un jeton inventé est refusé', async () => {
  assert.equal((await A.get('/api/coach')).data.active, false);
  assert.equal((await COACH.get('/coach/' + 'x'.repeat(43))).status, 404);
});
await ok('lien « séances et blocs » : le coach voit les blocs, jamais le poids ni les douleurs ni les tests', async () => {
  const r = await A.post('/api/coach', { scope: ['seances', 'blocs'], canWrite: false }); assert.equal(r.status, 200);
  const page = await (await COACH.call('GET', '/coach/' + token(r))).res.text();
  assert.match(page, /Bloc rouge/); assert.doesNotMatch(page, /70 kg|Douleurs|Poids|Tests des doigts/);
});
await ok('poids et douleurs seulement quand ils sont cochés', async () => {
  const r = await A.post('/api/coach', { scope: ['poids', 'douleurs', 'tests'], canWrite: false });
  const page = await (await COACH.call('GET', '/coach/' + token(r))).res.text(); assert.match(page, /70 kg/); assert.match(page, /Douleurs/); assert.match(page, /28 kg/);
});
await ok('l’empreinte seule est gardée : le jeton n’est pas dans la base', async () => {
  const r = await A.post('/api/coach', { scope: ['blocs'] }); const rows = (await env.DB.prepare('SELECT token_hash FROM coach_links').all()).results; assert.ok(rows.every((x) => !token(r).includes(x.token_hash)) && rows[0].token_hash !== token(r));
});
await ok('note du coach refusée si non permise ; permise : elle arrive chez la personne', async () => {
  let r = await A.post('/api/coach', { scope: ['blocs'], canWrite: false }); let t = token(r);
  assert.equal((await COACH.call('POST', '/coach/' + t, 'text=Bravo&ref=Bloc', { 'Content-Type': 'application/x-www-form-urlencoded' })).status, 403);
  r = await A.post('/api/coach', { scope: ['blocs'], canWrite: true }); t = token(r);
  assert.equal((await COACH.call('POST', '/coach/' + t, 'text=Beau+travail+sur+les+pieds&ref=Bloc+rouge', { 'Content-Type': 'application/x-www-form-urlencoded' })).status, 200);
  const info = (await A.get('/api/coach')).data; assert.equal(info.notes.length, 1); assert.equal(info.notes[0].text, 'Beau travail sur les pieds');
});
await ok('un nouveau lien coupe l’ancien ; « arrêter » coupe le lien', async () => {
  const r1 = await A.post('/api/coach', { scope: ['blocs'] }), r2 = await A.post('/api/coach', { scope: ['blocs'] });
  assert.equal((await COACH.get('/coach/' + token(r1))).status, 404); assert.equal((await COACH.get('/coach/' + token(r2))).status, 200);
  assert.equal((await A.del('/api/coach')).status, 200); assert.equal((await COACH.get('/coach/' + token(r2))).status, 404);
});
await ok('le texte du coach est échappé dans la page', async () => {
  const r = await A.post('/api/coach', { scope: ['blocs'], canWrite: true }); const t = token(r);
  await A.post('/api/items', { changes: [{ c: 'ascent', id: 'a2', u: now + 1, d: { kind: 'bloc', name: '<script>x</script>', grade: { label: '6b', order: 2 }, result: 'send', date: now } }] });
  const page = await (await COACH.call('GET', '/coach/' + t)).res.text(); assert.doesNotMatch(page, /<script>x/); assert.match(page, /&lt;script&gt;/);
});
await ok('la semaine en une ligne ; douleurs lisibles (zone, force, côté, jour) ; poids et tests en kg et en lb', async () => {
  await A.post('/api/items', { changes: [{ c: 'pain', id: 'p2', u: now + 5, d: { zone: 'elbows', level: 4, side: 'gauche', date: now } }] });
  const r = await A.post('/api/coach', { scope: ['seances', 'blocs', 'poids', 'douleurs', 'tests'], canWrite: true }), page = await (await COACH.call('GET', '/coach/' + token(r))).res.text();
  assert.match(page, /Cette semaine/); assert.match(page, /1 séance \(30 min\) · 2 blocs ou voies réussis sur 2 notés/); assert.match(page, /coudes · gauche · gêne 4 sur 10/); assert.match(page, /70 kg \(154[.,]3 lb\)/); assert.match(page, /28 kg \(61[.,]7 lb\)/);
  assert.match(page, /<option>Jambes · \d{4}-\d\d-\d\d<\/option>/); assert.doesNotMatch(page, /undefined/);
});
await ok('deuxième lien « amis » : semaine, séances et blocs seulement, sans note ; il ne coupe pas celui du coach et se coupe seul', async () => {
  const coach = await A.post('/api/coach', { scope: ['poids'], canWrite: true }), amis = await A.post('/api/coach', { kind: 'amis' }); assert.equal(amis.status, 200);
  const page = await (await COACH.call('GET', '/coach/' + token(amis))).res.text(); assert.match(page, /Cette semaine/); assert.match(page, /Bloc rouge/); assert.doesNotMatch(page, /70 kg|Douleurs|Tests des doigts|Laisser une note/);
  assert.equal((await COACH.call('POST', '/coach/' + token(amis), 'text=Bravo', { 'Content-Type': 'application/x-www-form-urlencoded' })).status, 403);
  assert.equal((await COACH.get('/coach/' + token(coach))).status, 200); assert.equal((await A.get('/api/coach')).data.friend.active, true);
  assert.equal((await A.del('/api/coach?kind=amis')).status, 200); assert.equal((await COACH.get('/coach/' + token(amis))).status, 404); assert.equal((await COACH.get('/coach/' + token(coach))).status, 200);
});
done('tests du lien coach');
process.exit(0);
