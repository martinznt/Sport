// tests/modele.test.mjs — « Réfléchir au site » (25/12) : projets de regroupement, avant/après, envoi à Claude (issue GitHub). Règles pures + routes.
import assert from 'node:assert/strict';
import { Client, makeEnv, ok, done } from './helpers.mjs';
import { sanitizeModele, impact, envoiProblem, requestText, newModeleId, FORMES, MODELE_LIMITS } from '../public/modele.js';
import { openIssue } from '../server/codeedit.js';

const cat = [['#/progress/summary', 'Résumé'], ['#/progress/journal', 'Journal'], ['#/profile/goals', 'Objectifs'], ['#/profile/body', 'Mon corps']].map(([route, titre]) => ({ route, titre }));
const projet = (extra = {}) => ({ id: 'abcd1234', nom: 'Mon suivi', note: 'Les objectifs vont avec les progrès.', groupes: [{ id: 'gr000001', nom: 'Mon suivi', forme: 'bandeau', items: ['#/progress/journal', '#/profile/goals'] }], ...extra });

await ok('un projet est nettoyé : adresses permises seulement, formes connues, limites', () => {
  const m = sanitizeModele({ projets: [{ ...projet(), nom: '<b>Mon</b>   suivi', groupes: [{ id: 'gr000001', nom: 'X', forme: 'inconnue', items: ['#/profile/goals', '#/profile/goals', 'javascript:alert(1)', '#/admin/x', 42, '#/progress/journal'] }] }, { id: 'NOT VALID' }, null] });
  assert.equal(m.projets.length, 1); assert.ok(!/[<>]/.test(m.projets[0].nom)); assert.equal(m.projets[0].groupes[0].forme, 'menu'); assert.deepEqual(m.projets[0].groupes[0].items, ['#/profile/goals', '#/progress/journal']);
  assert.equal(sanitizeModele({ projets: Array.from({ length: 50 }, (_, i) => ({ id: 'p' + String(i).padStart(7, '0') })) }).projets.length, MODELE_LIMITS.projets);
  assert.equal(sanitizeModele({ projets: [{ ...projet(), etat: 'envoye', envoye: { at: 1, url: 'https://evil.test/x' } }] }).projets[0].envoye.url, '');
  assert.equal(FORMES.map((f) => f[0]).join(), 'menu,bandeau,carte,cacher'); assert.match(newModeleId(), /^[a-z0-9]{8}$/);
});
await ok('avant / après : ce qui sort de chaque menu et ce qui entre dans le groupe ; « cacher » ne compte pas comme un groupe', () => {
  const im = impact(sanitizeModele({ projets: [projet()] }).projets[0], cat);
  assert.deepEqual(im.before, { progress: 2, profile: 2 }); assert.deepEqual(im.after, { progress: 1, profile: 1 }); assert.deepEqual(im.groupes, [{ nom: 'Mon suivi', forme: 'bandeau', n: 2 }]);
  const hid = impact({ ...projet(), groupes: [{ id: 'gr000001', nom: 'X', forme: 'cacher', items: ['#/profile/body'] }] }, cat); assert.equal(hid.hidden, 1); assert.deepEqual(hid.groupes, []);
});
await ok('envoi : refusé tant que rien n’est réuni ; la demande est en français et sans secret', () => {
  assert.match(envoiProblem({ ...projet(), groupes: [] }), /Choisis d’abord/); assert.match(envoiProblem({ ...projet(), groupes: [{ id: 'gr000001', nom: 'X', forme: 'menu', items: ['#/profile/goals'] }] }), /au moins deux/);
  assert.equal(envoiProblem(projet()), ''); assert.equal(envoiProblem({ ...projet(), groupes: [{ id: 'gr000001', nom: 'X', forme: 'cacher', items: ['#/profile/body'] }] }), '');
  const t = requestText(projet(), (r) => (cat.find((c) => c.route === r) || {}).titre || r);
  assert.match(t, /Demande de Martin : Mon suivi/); assert.match(t, /Objectifs \(#\/profile\/goals\)/); assert.match(t, /bandeau/i); assert.match(t, /La mise en ligne reste décidée par Martin/); assert.doesNotMatch(t, /token|secret|password/i);
});
await ok('openIssue : dépose une issue avec une étiquette ; refus clair si le jeton n’a pas le droit', async () => {
  let seen; const fake = async (url, init) => { seen = { url, init }; return { ok: true, status: 201, json: async () => ({ html_url: 'https://github.com/martinznt/Sport/issues/7', number: 7 }) }; };
  const r = await openIssue({ repo: 'martinznt/Sport', token: 'T', title: 'Demande', body: 'corps' }, fake);
  assert.equal(r.url, 'https://github.com/martinznt/Sport/issues/7'); assert.equal(seen.url, 'https://api.github.com/repos/martinznt/Sport/issues'); assert.deepEqual(JSON.parse(seen.init.body).labels, ['demande-de-martin']);
  await assert.rejects(openIssue({ repo: 'martinznt/Sport', token: 'T', title: 'x', body: 'y' }, async () => ({ ok: false, status: 403, json: async () => ({}) })), /droit « Issues »/);
  await assert.rejects(openIssue({ repo: 'pas bon', token: 'T' }, fake), /GITHUB_REPO/);
});
await ok('serveur : réservé à l’administrateur ; envoi refusé sans GitHub (avec la demande à copier), puis réussi avec GitHub ; jamais fusionné ni déployé', async () => {
  const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' }), adm = new Client(env), mem = new Client(env); await adm.register('ChefModele'); await mem.register('MembreModele');
  assert.equal((await mem.get('/api/admin/modele')).status, 403); assert.equal((await adm.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
  const first = await adm.get('/api/admin/modele'); assert.equal(first.status, 200); assert.deepEqual(first.data.modele.projets, []); assert.equal(first.data.github, false);
  const put = await adm.put('/api/admin/modele', { modele: { projets: [{ ...projet(), etat: 'envoye', envoye: { at: 1, url: 'https://github.com/a/b/issues/1' } }] } });
  assert.equal(put.status, 200); assert.equal(put.data.modele.projets[0].etat, 'brouillon', 'on ne peut pas se déclarer « envoyé » soi-même');
  assert.equal((await adm.post('/api/admin/modele/envoyer', { id: 'zzzzzzzz' })).status, 400);
  const no = await adm.post('/api/admin/modele/envoyer', { id: 'abcd1234' }); assert.equal(no.status, 503); assert.equal(no.data.unavailable, true); assert.match(no.data.error, /GITHUB_TOKEN/); assert.match(no.data.demande, /Demande de Martin/);
  assert.equal((await mem.post('/api/admin/modele/envoyer', { id: 'abcd1234' })).status, 403);
  const env2 = Object.assign(env, { GITHUB_TOKEN: 'jeton-de-test', GITHUB_REPO: 'martinznt/Sport' }); const real = globalThis.fetch; let call;
  globalThis.fetch = async (url, init) => { if (String(url).startsWith('https://api.github.com/')) { call = { url: String(url), body: JSON.parse(init.body) }; return new Response(JSON.stringify({ html_url: 'https://github.com/martinznt/Sport/issues/9', number: 9 }), { status: 201 }); } return real(url, init); };
  try {
    const sent = await adm.post('/api/admin/modele/envoyer', { id: 'abcd1234' }); assert.equal(sent.status, 200, JSON.stringify(sent.data));
    assert.equal(sent.data.deployed, false); assert.equal(sent.data.merged, false); assert.equal(sent.data.modele.projets[0].etat, 'envoye'); assert.equal(sent.data.url, 'https://github.com/martinznt/Sport/issues/9');
    assert.match(call.body.title, /Mon suivi/); assert.match(call.body.body, /Objectifs/); assert.doesNotMatch(JSON.stringify(call), /jeton-de-test/);
  } finally { globalThis.fetch = real; }
  assert.equal(env2.GITHUB_TOKEN, 'jeton-de-test');
});
done();
