// « Qui a accès à quoi » (24/12) : la règle, les rôles à code, et le refus par le serveur (pas seulement à l'écran).
import assert from 'node:assert/strict';
import { makeEnv, Client, ok, done } from './helpers.mjs';
import { ACCESS_ITEMS, ACCESS_BY_KEY, LEVELS, decideFull, blockedKeys, sanitizeAccess, keyForApi, keysForAct, keyForPage, whoIs, guestBlocks } from '../public/access-map.js';

const who = (x = {}) => ({ admin: false, guest: false, blocks: new Set(x.blocks), allows: new Set(x.allows), roles: x.roles || [], ...(x.admin ? { admin: true } : {}), ...(x.guest ? { guest: true } : {}) });
await ok('clés uniques, parents connus, textes en français simple', () => {
  assert.equal(new Set(ACCESS_ITEMS.map((i) => i.key)).size, ACCESS_ITEMS.length);
  for (const i of ACCESS_ITEMS) { assert.ok(!i.parent || ACCESS_BY_KEY.has(i.parent), i.key); assert.ok(i.name && i.what.length > 10, i.key); assert.ok(!i.guest || !i.api, `${i.key} : un visiteur ne peut pas appeler le serveur`); }
  assert.deepEqual(LEVELS.map((l) => l[0]), ['tous', 'comptes', 'choisis', 'personne']);
});
await ok('ordre des règles : fermée pour tous > personne > rôle > niveau', () => {
  const bad = { name: 'Enfants', blocks: ['share'], allows: [] }, good = { name: 'Amis', blocks: [], allows: ['share'] };
  assert.equal(decideFull({ share: 'personne' }, 'share', who({ admin: true })).ok, false);
  assert.equal(decideFull({}, 'share', who({ blocks: ['share'], roles: [good] })).ok, false);
  assert.equal(decideFull({ share: 'choisis' }, 'share', who({ allows: ['share'], roles: [bad] })).ok, true);
  assert.equal(decideFull({}, 'share', who({ roles: [bad, good] })).ok, false);
  assert.equal(decideFull({ share: 'choisis' }, 'share', who({ roles: [good] })).ok, true);
  assert.equal(decideFull({ share: 'choisis' }, 'share', who()).ok, false);
  assert.equal(decideFull({ create: 'personne' }, 'create-texte', who({ allows: ['create-texte'] })).ok, false, 'la fonction du dessus commande');
  assert.deepEqual(blockedKeys({}, who()), [], 'au départ, rien n’est fermé');
  assert.deepEqual(guestBlocks(sanitizeAccess({})), [], 'au départ, le visiteur garde tout ce qu’il avait');
});
await ok('adresses, boutons et pages reconnus', () => {
  assert.equal(keyForApi('POST', '/api/ai/chat'), 'ia-discuter'); assert.equal(keyForApi('POST', '/api/ai/nouveau'), 'ia');
  assert.equal(keyForApi('GET', '/api/ai/status'), null); assert.equal(keyForApi('GET', '/api/sync'), null);
  assert.deepEqual(keysForAct('libSub', 'catalog'), ['catalog']); assert.deepEqual(keysForAct('libSub', 'seances'), []);
  assert.equal(keyForPage('library/climbplan'), 'create-pas');
});
await ok('configuration abîmée ou piégée : nettoyée', () => {
  const c = sanitizeAccess({ roles: [{ name: '<b>Amis</b>', perms: ['super', 'content'], blocks: ['share', 'x'], allows: ['share', 'ia'] }, { name: ' ' }], members: { u1: ['b-amis-b', 'zz'], '__proto__ x': ['a'] }, levels: { share: 'tous', ia: 'choisis', zz: 'personne' } });
  assert.equal(c.roles.length, 1); assert.deepEqual(c.roles[0].perms, ['content']); assert.deepEqual(c.roles[0].allows, ['ia']); assert.deepEqual(c.levels, { ia: 'choisis' });
  assert.equal(whoIs(c, 'constructor').roles.length, 0);
});

const env = makeEnv(), A = new Client(env), B = new Client(env), C = new Client(env), G = new Client(env);
await A.register('Patron'); const bid = (await B.register('Bruno')).data.user.id, cid = (await C.register('Chloe')).data.user.id;
await A.post('/api/admin/activate', { password: 'Adm1n-Secret!' });
const put = (b) => A.put('/api/admin/acces', b), blocks = async (c) => (await c.get('/api/auth/me')).data.user.blocks;

await ok('réservé au super-administrateur', async () => {
  assert.equal((await B.get('/api/admin/acces')).status, 403); assert.equal((await B.put('/api/admin/acces', { levels: { share: 'personne' } })).status, 403);
  await A.post(`/api/admin/users/${cid}/role`, { admin: true }); await A.post(`/api/admin/users/${cid}/roles`, { roles: ['users', 'content'] });
  assert.equal((await C.put('/api/admin/acces', { roles: [{ name: 'Moi', perms: ['technical'] }] })).status, 403, 'personne ne se donne des droits');
  await A.post(`/api/admin/users/${cid}/role`, { admin: false });
});
await ok('une fonction fermée est refusée par le serveur, puis rendue', async () => {
  assert.notEqual((await B.post('/api/bugs', { title: 'Un souci', description: 'Le bouton ne marche pas' })).status, 403);
  assert.equal((await put({ levels: { bugs: 'personne' } })).status, 200);
  const r = await B.post('/api/bugs', { title: 'Un souci', description: 'Le bouton ne marche pas du tout' }); assert.equal(r.status, 403); assert.equal(r.data.closed, 'bugs');
  assert.equal((await A.post('/api/bugs', { title: 'Un souci', description: 'Administrateur compris' })).status, 403);
  await put({ levels: { bugs: 'choisis' } }); assert.ok((await blocks(B)).includes('bugs')); assert.deepEqual(await blocks(A), []);
  await put({ person: { id: bid, roles: [], blocks: [], allows: ['bugs'] } }); assert.deepEqual(await blocks(B), []); assert.ok((await blocks(C)).includes('bugs'));
  await put({ levels: { bugs: 'comptes' } }); assert.deepEqual(await blocks(C), []);
  assert.equal((await put({ levels: { bugs: 'tous' } })).status, 400, 'un visiteur ne peut pas signaler : niveau refusé');
});
await ok('visiteur : /api/global dit ce qui lui est fermé', async () => {
  assert.deepEqual((await G.get('/api/global')).data.blocks, []);
  await put({ levels: { 'create-texte': 'comptes' } }); assert.deepEqual((await G.get('/api/global')).data.blocks, ['create-texte']);
  const g = (await B.get('/api/global')).data; assert.deepEqual(g.blocks, []); assert.equal(g.viewer, bid);
  await put({ levels: { 'create-texte': 'tous' } });
});
await ok('les deux réglages d’avant (assistant, partage) restent une seule vérité', async () => {
  await A.put(`/api/admin/global/block/${bid}`, { data: { ai: true, share: false } });
  assert.deepEqual(await blocks(B), ['ia']); assert.deepEqual((await A.get('/api/admin/acces')).data.userBlocks[bid], ['ia']);
  await put({ person: { id: bid, roles: [], blocks: ['share'], allows: [] } });
  assert.deepEqual(await blocks(B), ['share']);
  assert.deepEqual((await A.get('/api/global')).data.items.find((x) => x.kind === 'block' && x.id === bid).data, { ai: false, share: true });
  await put({ person: { id: bid, roles: [], blocks: [], allows: [] } }); assert.deepEqual(await blocks(B), []);
});
let role;
await ok('rôle : créé, donné, bloque et ouvre ; droits d’administration sans « super »', async () => {
  const r = await put({ roles: [{ name: 'Modérateurs', perms: ['technical', 'super'], blocks: ['social'], allows: [], code: 'escalade6b' }] });
  assert.equal(r.status, 200); role = r.data.roles[0]; assert.equal(role.id, 'moderateurs'); assert.equal(role.hasCode, true);
  assert.ok(!JSON.stringify(r.data).includes('hash') && !JSON.stringify(r.data).includes('escalade6b'), 'jamais l’empreinte ni le code');
  assert.equal((await B.get('/api/admin/bugs')).status, 403);
  await put({ person: { id: bid, roles: [role.id], blocks: [], allows: [] } });
  assert.equal((await B.get('/api/admin/bugs')).status, 200); assert.equal((await B.get('/api/admin/users')).status, 403); assert.equal((await B.get('/api/admin/acces')).status, 403);
  assert.equal((await B.post('/api/social/follow', { username: 'Chloe' })).status, 403);
  await put({ person: { id: bid, roles: [], blocks: [], allows: [] } }); assert.equal((await B.get('/api/admin/bugs')).status, 403);
});
await ok('code : mauvais refusé, bon accepté, changé = tout le monde ressort, essais limités', async () => {
  assert.deepEqual((await C.get('/api/roles')).data.withCode, [{ id: role.id, name: 'Modérateurs' }]);
  assert.equal((await C.post('/api/roles/enter', { role: role.id, code: 'faux-code' })).status, 403);
  assert.equal((await C.post('/api/roles/enter', { role: 'inconnu', code: '' })).status, 403);
  assert.equal((await C.post('/api/roles/enter', { role: role.id, code: 'escalade6b' })).status, 200);
  assert.equal((await C.get('/api/admin/bugs')).status, 200);
  assert.equal((await put({ roles: [{ id: role.id, name: 'Modérateurs', perms: ['technical'], blocks: [], allows: [], code: 'nouveau7a' }] })).status, 200);
  assert.equal((await C.get('/api/admin/bugs')).status, 403);
  await C.post('/api/roles/enter', { role: role.id, code: 'nouveau7a' }); assert.equal((await C.get('/api/admin/bugs')).status, 200);
  await C.post('/api/roles/leave', { role: role.id }); assert.equal((await C.get('/api/admin/bugs')).status, 403);
  let last; for (let i = 0; i < 8; i++) last = await C.post('/api/roles/enter', { role: role.id, code: 'essai-' + i }); assert.equal(last.status, 429);
  assert.equal((await put({ roles: [{ name: 'Court', code: 'abc' }] })).status, 400);
});
await ok('site entier fermé : plus rien ne répond, le compte et ses données restent', async () => {
  await put({ person: { id: bid, roles: [], blocks: ['site'], allows: [] } });
  assert.equal((await B.get('/api/sync')).status, 403); assert.deepEqual(await blocks(B), ['site']);
  assert.equal((await B.post('/api/auth/login', { username: 'Bruno', password: 'motdepasse1' })).data.user.blocks[0], 'site');
  await put({ person: { id: bid, roles: [], blocks: [], allows: [] } }); assert.equal((await B.get('/api/sync')).status, 200);
});
await ok('un gestionnaire de comptes ne touche pas à qui a un rôle d’administration', async () => {
  await put({ roles: [{ id: role.id, name: 'Modérateurs', perms: ['technical'] }, { name: 'Accueil', perms: ['users'] }] });
  await put({ person: { id: bid, roles: ['accueil'], blocks: [], allows: [] } }); await put({ person: { id: cid, roles: [role.id], blocks: [], allows: [] } });
  assert.equal((await B.post(`/api/admin/users/${cid}/password`, { password: 'motdepasse9' })).status, 403);
  assert.equal((await A.post(`/api/admin/users/${cid}/rename`, { username: 'Chloe2' })).status, 200);
});
await ok('compte supprimé : retiré des accès ; journal sans secret', async () => {
  assert.equal((await B.post('/api/auth/delete', { password: 'motdepasse1' })).status, 200);
  const d = (await A.get('/api/admin/acces')).data; assert.equal(d.members[bid], undefined);
  const audit = JSON.stringify((await A.get('/api/admin/audit')).data); assert.ok(audit.includes('"access"')); assert.ok(!audit.includes('nouveau7a') && !/"salt"|"hash"/.test(audit));
});
done('contrôles « qui a accès à quoi »');
