// tests/propositions.test.mjs — 24/12/2026 : « Propositions » (Administration › Modifier le site). Règles pures, idées complètes, route serveur.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Client, makeEnv, ok, done } from './helpers.mjs';
import { IDEES, GROUPES } from '../public/propositions-idees.js';
import { bilan, deCode, liste, repondre, resume, reunir, sain, versCode } from '../public/propositions.js';

await ok('les idées : complètes, deux versions au moins, une page de l’appli pour chaque idée Sport', () => {
  assert.equal(new Set(IDEES.map((x) => x.id)).size, IDEES.length); assert.ok(IDEES.filter((x) => x.s.includes('s')).length >= 15);
  for (const x of IDEES) { assert.ok(GROUPES[x.g] && x.t && x.quoi && x.pb && x.v.length >= 2, x.id); if (x.s.includes('s')) assert.match(x.ou.s?.[0] || '', /^(home|library|progress|profile|settings)\/\w+$/, x.id); if (!x.src) assert.equal(x.m, 'H', x.id); }
});
await ok('répondre, garder une partie, réunir deux copies dans les deux sens', () => {
  const p = IDEES.find((x) => x.parts.length > 1), a = repondre(null, p.id, { parts: [p.parts[0][0]] }, 10), b = repondre(null, p.id, { d: 'non' }, 20);
  assert.equal(a.rep[p.id].d, 'partie'); assert.equal(reunir(a, b).rep[p.id].d, 'non'); assert.deepEqual(reunir(a, b), reunir(b, a)); assert.equal(bilan(liste(IDEES, b, 's')).non, p.s.includes('s') ? 1 : 0); assert.match(resume(liste(IDEES, b)), new RegExp(p.id));
  assert.deepEqual(deCode(`x\n${versCode(b)}`), sain(b)); assert.equal(deCode('rien'), null);
});
await ok('serveur : rôle Contenu seulement, valeurs filtrées, deux appareils réunis', async () => {
  const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' }), a = new Client(env), b = new Client(env); await a.register('Chef'); await b.register('Autre');
  assert.equal((await b.get('/api/admin/propositions')).status, 403); assert.equal((await b.put('/api/admin/propositions', { etat: {} })).status, 403);
  await a.post('/api/admin/activate', { password: 'secret-admin-de-test' }); const get = async () => (await a.get('/api/admin/propositions')).data?.etat; assert.deepEqual(await get(), { rep: {}, miennes: [] });
  assert.equal((await a.put('/api/admin/propositions', { etat: { rep: { S01: { d: 'oui', at: 5, pirate: 'x' }, '../x': { d: 'oui' } } } })).status, 200);
  await a.put('/api/admin/propositions', { etat: { rep: { S01: { d: 'non', at: 3 }, S02: { d: 'pirate', c: 'note', at: 4 } } } });
  assert.deepEqual(await get(), { rep: { S01: { d: 'oui', at: 5 }, S02: { d: '', at: 4, c: 'note' } }, miennes: [] });
});
await ok('fichiers servis hors connexion : liste du serveur ET du précache', () => {
  const w = readFileSync(new URL('../worker.js', import.meta.url), 'utf8'), sw = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
  for (const f of ['/propositions.js', '/propositions-idees.js', '/propositions-ui.js', '/views-propositions.js']) assert.ok(w.includes(`'${f}'`) && sw.includes(`'${f}'`), f);
});
done();
