// Import par adresse web (24/12) : gardes du serveur, lecture d'une page en lignes d'exercices, analyse.
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkUrl, isPrivateAddress, fetchPublicPage } from '../server/import-url.js';
import { pageLines, pageToSession, parseAnyText, pageBlocks } from '../public/webimport.js';
import { makeEnv } from './server.mjs';
import { Client } from './helpers.mjs';

const dns = (ip) => async (u) => Response.json({ Answer: /type=A$/.test(u) ? [{ type: 1, data: ip }] : [] });
const page = (body, type = 'text/html; charset=utf-8', o = {}) => async () => new Response(body, { status: 200, headers: { 'Content-Type': type }, ...o });
const FR = `<html><head><title>Séance jambes | Site</title><script>alert("3 × 10 pompes")</script></head><body><nav><li>3 séries de 10 menus</li></nav><h1>Séance jambes à la maison</h1>
<p>Je fais cette séance depuis 10 ans avec mes amis et elle marche bien pour la plupart des gens.</p><h2>Échauffement</h2><ul><li>Corde à sauter 5 min</li></ul>
<h2>Exercices</h2><h3>1. Squats</h3><p>4 séries de 8 répétitions, repos 2 min</p><p>Garde le dos droit.</p><h3>Fentes marchées</h3><p>3 × 12 par jambe</p><ul><li>Gainage : 3 x 30 s</li></ul>
<table><tr><th>Exercice</th><th>Séries</th></tr><tr><td>Mollets</td><td>3 × 15</td></tr></table><footer><p>12 × 4 cookies</p></footer></body></html>`;
const EN = '<article><h1>Push workout</h1><h2>Warm-up</h2><li>Jump rope 3 minutes</li><h2>Workout</h2><li>Push-ups &ndash; 3 sets of 10 reps, rest 60 seconds</li><li>Plank: 3 x 45 sec</li></article>';

test('page française : titre, échauffement, nom pris au-dessus de la dose, tableau ; ni menu, ni script, ni pied de page', () => {
  const p = pageLines(FR);
  assert.equal(p.title, 'Séance jambes à la maison'); assert.equal(p.count, 5); assert.equal(p.lines[0], 'Échauffement :');
  assert.ok(p.lines.some((l) => /^Squats 4 séries de 8/.test(l)), p.lines.join('\n')); assert.ok(p.lines.some((l) => /^Fentes marchées 3 × 12/.test(l))); assert.ok(p.lines.some((l) => /^Mollets 3 × 15/.test(l)));
  assert.doesNotMatch(p.lines.join(' '), /menus|cookies|pompes|10 ans/);
  const { session } = parseAnyText(pageToSession(FR).text, 'https://exemple.fr/jambes');
  assert.equal(session.name, 'Séance jambes à la maison'); assert.equal(session.exercises.length, 5);
  const sq = session.exercises.find((e) => /squat/i.test(e.name)); assert.deepEqual([sq.sets, sq.repsMin, sq.rest], [4, 8, 120]);
  assert.equal(session.exercises.find((e) => /corde/i.test(e.name)).block, 'warmup'); assert.equal(session.notes.at(-1).text, 'https://exemple.fr/jambes');
});
test('page anglaise : « 3 sets of 10 reps, rest 60 seconds » est compris', () => {
  const { session } = parseAnyText(pageToSession(EN).text); const push = session.exercises.find((e) => /push/i.test(e.name));
  assert.deepEqual([push.sets, push.repsMin, push.rest], [3, 10, 60]); assert.equal(session.exercises.find((e) => /plank/i.test(e.name)).secMin, 45);
});
test('page sans séance : rien d’inventé ; une balise jamais fermée ne bloque pas', () => {
  assert.deepEqual(pageToSession('<h1>Recette</h1><p>Il y a 12 ans, 3 amis ont cuisiné pendant 4 jours.</p>'), { count: 0, text: '' });
  assert.ok(pageBlocks('<p>a<li>b<script>x').length >= 2); const t = Date.now(); pageBlocks('<li>'.repeat(200000)); pageBlocks('<main'.repeat(100000)); pageBlocks('<script '.repeat(60000)); assert.ok(Date.now() - t < 3000, `rapide même sur une page piège (${Date.now() - t} ms)`);
});
test('coller un texte : l’ancien format numéroté est inchangé ; une ligne par exercice marche aussi', () => {
  assert.equal(parseAnyText('JAMBES\n1. SQUATS\n4 × 8 — repos 2 min').session.exercises[0].sets, 4);
  const r = parseAnyText('Ma séance\nTractions 4 × 6 repos 2 min\nbla bla\n20 pompes'); assert.equal(r.session.name, 'Ma séance'); assert.equal(r.session.exercises.length, 2); assert.match(r.warnings[0], /1 ligne/);
  assert.equal(parseAnyText('bonjour').session, null);
});
test('adresses refusées : http, identifiants, port, chiffres, noms internes ; adresses privées', () => {
  for (const u of ['http://a.fr', 'https://u:p@a.fr', 'https://a.fr:8443', 'https://127.0.0.1', 'https://[::1]', 'https://localhost', 'https://x.local', 'https://moi.workers.dev', 'ftp://a.fr', 'bla']) assert.throws(() => checkUrl(u), undefined, u);
  for (const ip of ['10.0.0.1', '192.168.1.1', '169.254.169.254', '::1', 'fd00::1', '::ffff:127.0.0.1']) assert.equal(isPrivateAddress(ip), true, ip);
  assert.equal(isPrivateAddress('93.184.216.34'), false);
});
test('lecture : nom qui mène chez soi, redirection vers un nom interne, PDF et page trop lourde refusés', async () => {
  const pub = dns('93.184.216.34');
  await assert.rejects(fetchPublicPage('https://a.fr', { fetch: page('x'), dnsFetch: dns('10.0.0.5') }), /non publique/);
  await assert.rejects(fetchPublicPage('https://a.fr', { fetch: async () => new Response(null, { status: 302, headers: { Location: 'https://localhost/' } }), dnsFetch: pub }), /interne/);
  await assert.rejects(fetchPublicPage('https://a.fr', { fetch: page('%PDF', 'application/pdf'), dnsFetch: pub }), /page de texte/);
  await assert.rejects(fetchPublicPage('https://a.fr', { fetch: page('a'.repeat(2_000_001)), dnsFetch: pub }), /volumineuse/);
  assert.match((await fetchPublicPage('https://a.fr/x', { fetch: page(FR), dnsFetch: pub })).html, /Squats/);
});
test('route : compte nécessaire, fonction fermable par l’administrateur', async () => {
  const env = makeEnv({ __URL_FETCH: page(FR), __DNS_FETCH: dns('93.184.216.34') });
  const m = new Client(env); assert.equal((await m.post('/api/import-url', { url: 'https://a.fr' })).status, 401);
  await m.register('Importe'); const r = await m.post('/api/import-url', { url: 'https://a.fr/jambes' }); assert.equal(r.status, 200); assert.match(r.data.html, /Squats/);
  assert.equal((await m.post('/api/import-url', { url: 'http://a.fr' })).status, 422);
});
