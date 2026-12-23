// tests/site-comments.test.mjs — 23/12/2026 : commentaires de l'administrateur sur les pages du site. Règles pures + route serveur.
import assert from 'node:assert/strict';
import { Client, makeEnv, ok, done } from './helpers.mjs';
import { sanitizeComments, emptyComments, newCommentId, commentsToMarkdown, COMMENT_LIMITS } from '../public/site-comments.js';

const good = (o = {}) => ({ id: 'c-abcd1', page: '#/library/seances', tag: 'derange', statut: 'ouvert', note: 'Le bouton est trop petit', ...o });
await ok('sanitizeComments : jamais d’erreur ; page, étiquette, état et taille contrôlés', () => {
  for (const bad of [null, 'x', 5, [], { list: 'oups' }, { list: [null, 3] }]) assert.deepEqual(sanitizeComments(bad), emptyComments());
  const r = sanitizeComments({ list: [good(), good({ id: 'c-abcd1' }), good({ id: 'pas-un-id' }), good({ id: 'c-zzzz2', page: 'https://mauvais.example' }), good({ id: 'c-zzzz3', note: '   ' }),
    good({ id: 'c-zzzz4', page: 'player', tag: 'inconnu', statut: 'bizarre', note: '<b>Gras</b>' + 'x'.repeat(900), element: 'e'.repeat(300), at: 'hier' }), good({ id: 'c-zzzz5', page: 'seance' })] });
  assert.deepEqual(r.list.map((c) => c.id), ['c-abcd1', 'c-zzzz4', 'c-zzzz5'], 'doublon, identifiant, adresse et note vide écartés');
  const c = r.list[1]; assert.equal(c.tag, 'idee'); assert.equal(c.statut, 'ouvert'); assert.equal(c.note.length, COMMENT_LIMITS.note); assert.ok(!c.note.includes('<')); assert.equal(c.element.length, COMMENT_LIMITS.element); assert.equal(c.at, '');
  assert.equal(sanitizeComments({ list: Array.from({ length: 300 }, (_, i) => good({ id: `c-a${String(i).padStart(4, '0')}` })) }).list.length, COMMENT_LIMITS.comments);
});
await ok('newCommentId : accepté par le contrôle, différent à chaque fois', () => {
  const a = newCommentId(), b = newCommentId(() => 0.9);
  assert.match(a, /^c-[a-z0-9]{4,12}$/); assert.notEqual(a, b); assert.equal(sanitizeComments({ list: [good({ id: a })] }).list.length, 1);
});
await ok('« Copier pour Claude » : rangé par page, en français', () => {
  assert.match(commentsToMarkdown(null), /Aucun commentaire/);
  const t = commentsToMarkdown({ list: [good(), good({ id: 'c-abcd2', page: 'player', tag: 'idee', note: 'Gros boutons' })] }, (p) => (p === 'player' ? 'Séance en cours' : p));
  assert.match(t, /## Séance en cours/); assert.match(t, /\*\*c-abcd2\*\* \(Idée, Ouvert\)/); assert.match(t, /Me dérange/);
});

const env = makeEnv();
const A = new Client(env), B = new Client(env), U = new Client(env);
await A.register('chef'); await B.register('chef2'); await U.register('membre');
for (const c of [A, B]) assert.equal((await c.post('/api/admin/activate', { password: 'Adm1n-Secret!' })).status, 200);
await ok('visiteur : 401 ; membre : 403', async () => {
  assert.equal((await new Client(env).get('/api/admin/comments')).status, 401);
  assert.equal((await U.get('/api/admin/comments')).status, 403);
  assert.equal((await U.put('/api/admin/comments', { comments: { list: [good()] } })).status, 403);
});
await ok('chaque administrateur a ses propres commentaires, nettoyés à l’enregistrement', async () => {
  assert.deepEqual((await A.get('/api/admin/comments')).data.comments, emptyComments());
  const r = await A.put('/api/admin/comments', { comments: { list: [good(), good({ id: 'x', note: 'refusé' })] } });
  assert.equal(r.status, 200); assert.equal(r.data.comments.list.length, 1);
  assert.equal((await A.get('/api/admin/comments')).data.comments.list[0].note, 'Le bouton est trop petit');
  assert.deepEqual((await B.get('/api/admin/comments')).data.comments, emptyComments(), 'l’autre administrateur ne les voit pas');
});
await ok('un corps absurde ne casse rien ; clés additives seulement', async () => {
  assert.equal((await B.put('/api/admin/comments', { comments: 'oups' })).status, 200);
  const keys = (await env.DB.prepare("SELECT key FROM system_state WHERE key LIKE 'admin:comments:%'").all()).results.length;
  assert.equal(keys, 2);
});
done('tests des commentaires du site');
