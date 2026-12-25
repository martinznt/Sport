// tests/site-items.test.mjs — 25/12 : « Modifier le site » : un réglage, un texte ou un schéma posé, et pour qui (rôles, personnes). Règles pures + routes.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Client, makeEnv, ok, done } from './helpers.mjs';
import { changeAdds, viewAdds, cleanAdds, cleanItem, whoSees, cleanValue, cleanValues, valueOf, attrOf } from '../public/site-adds.js';

const reglage = { kind: 'reglage', page: '#/home/dash', label: 'Taille du texte', type: 'choix', options: ['Petit', 'Moyen', 'Grand'], def: '1' };

await ok('un élément posé : réglage, texte, schéma ; refusés avec une phrase claire quand ils sont incomplets', () => {
  const a = changeAdds(null, { op: 'element', item: reglage }, 'b-aaaa1').adds; assert.equal(a.items[0].id, 'i-aaaa1'); assert.equal(a.items[0].level, 'admin');
  assert.match(changeAdds(null, { op: 'element', item: { ...reglage, type: 'choix', options: ['Un'] } }, 'b-aaaa2').error, /deux possibilités/);
  assert.match(changeAdds(null, { op: 'element', item: { kind: 'schema', page: '#/home/dash', label: 'Le chemin', steps: [{ t: 'a' }] } }, 'b-aaaa3').error, /deux cases/);
  assert.match(changeAdds(null, { op: 'element', item: { kind: 'texte', page: '#/home/dash', body: ' ' } }, 'b-aaaa4').error, /Écris le texte/);
  assert.match(changeAdds(null, { op: 'element', item: { kind: 'texte', page: '#/admin/x', body: 'Bonjour' } }, 'b-aaaa5').error, /cette page/);
  const t = changeAdds(a, { op: 'element', item: { kind: 'texte', page: '#/home/dash', body: 'Pensez à boire <b>de l’eau</b>', tone: 'astuce', where: 'apres', after: 'bloc:home.hero' } }, 'b-aaaa6').adds;
  assert.equal(t.items.length, 2); assert.equal(t.items[1].body.includes('<'), false); assert.equal(t.items[1].after, 'bloc:home.hero');
  assert.equal(changeAdds(t, { op: 'retirer-element', id: 'i-aaaa1' }).adds.items.length, 1);
  assert.equal(cleanItem({ id: 'i-sch01', kind: 'schema', page: '#/home/dash', label: 'Le chemin', dir: 'droite', steps: [{ t: 'Pétrir', note: '10 min' }, { t: 'Cuire' }] }, { pageOk: () => true }).steps.length, 2);
});
await ok('pour qui : rôle, personne, compte, visiteur, administrateur', () => {
  const who = { level: 'choisis', roles: ['b-cuisiniers'], people: ['u-paul'] };
  const lea = { kind: 'comptes', user: 'u-lea', roles: ['b-cuisiniers'] }, paul = { kind: 'comptes', user: 'u-paul', roles: [] }, zoe = { kind: 'comptes', user: 'u-zoe', roles: [] };
  assert.deepEqual([whoSees(who, lea), whoSees(who, paul), whoSees(who, zoe), whoSees(who, 'visiteur'), whoSees(who, 'admin')], [true, true, false, false, true]);
  const a = changeAdds(null, { op: 'element', item: { ...reglage, ...who } }, 'b-bbbb1').adds;
  assert.deepEqual([lea, paul, zoe, 'visiteur', 'admin'].map((v) => viewAdds(a, v).items.length), [1, 1, 0, 0, 1]);
  assert.equal(JSON.stringify(viewAdds(a, lea).items[0]).includes('"roles"'), false); assert.deepEqual(viewAdds(a, 'admin').items[0].people, ['u-paul']);
  const b = changeAdds(null, { op: 'bouton', button: { label: 'Nos défis', to: '#/library/common', page: '#/home/dash', ...who } }, 'b-cccc1').adds;
  assert.deepEqual([lea, zoe].map((v) => viewAdds(b, v).buttons.length), [1, 0], 'les boutons aussi se donnent à des personnes choisies');
  assert.match(changeAdds(null, { op: 'voir', key: 'bloc:home.gen', level: 'x' }).error, /Choix inconnu/);
});
await ok('valeurs d’un réglage : seulement celles permises', () => {
  const it = cleanAdds(changeAdds(null, { op: 'element', item: reglage }, 'b-dddd1').adds).items[0];
  assert.equal(valueOf(it, {}), '1'); assert.equal(valueOf(it, { [it.id]: '2' }), '2'); assert.equal(valueOf(it, { [it.id]: '9' }), '1');
  assert.deepEqual([cleanValue(it, '0'), cleanValue(it, '3'), cleanValue(it, 'x')], ['0', null, null]);
  assert.deepEqual(cleanValues({ [it.id]: '2', 'i-autre': 'on' }, [it]), { [it.id]: '2' }); assert.equal(attrOf('i-AbCd'), 'data-aj-i-abcd');
});
await ok('serveur : chacun son réglage, rôle et personne ouvrent, un essai n’est envoyé à personne', async () => {
  const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' }), adm = new Client(env), lea = new Client(env), paul = new Client(env), zoe = new Client(env), vis = new Client(env);
  await adm.register('ChefItems'); const lid = (await lea.register('LeaItems')).data.user.id, pid = (await paul.register('PaulItems')).data.user.id; await zoe.register('ZoeItems');
  assert.equal((await adm.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
  assert.equal((await lea.post('/api/admin/site-adds', { op: 'element', item: reglage })).status, 403);
  const role = (await adm.put('/api/admin/acces', { roles: [{ name: 'Cuisiniers', perms: [], blocks: [], allows: [] }] })).data.roles.find((r) => r.name === 'Cuisiniers');
  assert.equal((await adm.put('/api/admin/acces', { person: { id: lid, roles: [role.id], blocks: [], allows: [] } })).status, 200);
  const r = await adm.post('/api/admin/site-adds', { op: 'element', item: reglage }); assert.equal(r.status, 200, JSON.stringify(r.data)); const it = r.data.adds.items[0];
  for (const c of [lea, paul, zoe, vis]) assert.equal((await c.get('/api/global')).data.adds.items.length, 0, 'un essai : pas envoyé');
  assert.equal((await adm.post('/api/admin/site-adds', { op: 'element', item: { ...it, level: 'choisis', roles: [role.id], people: [pid] } })).status, 200);
  assert.equal((await lea.get('/api/global')).data.adds.items.length, 1, 'le rôle'); assert.equal((await paul.get('/api/global')).data.adds.items.length, 1, 'la personne');
  assert.equal((await zoe.get('/api/global')).data.adds.items.length, 0); assert.equal((await vis.get('/api/global')).data.adds.items.length, 0);
  assert.equal((await lea.put('/api/site-adds/valeur', { id: it.id, value: '2' })).status, 200); assert.equal((await paul.put('/api/site-adds/valeur', { id: it.id, value: '0' })).status, 200);
  assert.equal((await lea.put('/api/site-adds/valeur', { id: it.id, value: '7' })).status, 400); assert.equal((await zoe.put('/api/site-adds/valeur', { id: it.id, value: '1' })).status, 400, 'elle ne le voit pas');
  assert.deepEqual([(await lea.get('/api/global')).data.adds.values[it.id], (await paul.get('/api/global')).data.adds.values[it.id]], ['2', '0']);
  assert.equal((await adm.get('/api/global')).data.adds.values[it.id], undefined, 'celle d’un autre n’est jamais envoyée');
  assert.equal((await adm.post('/api/admin/site-adds', { op: 'retirer-element', id: it.id })).status, 200); assert.deepEqual((await lea.get('/api/global')).data.adds.values, {});
  assert.match(readFileSync(new URL('../public/site-items.js', import.meta.url), 'utf8'), /MÊME FICHIER/);
});
await ok('cacher un élément du site à des personnes choisies', () => {
  const a = changeAdds(null, { op: 'voir', key: 'bloc:home.gen', name: 'Séance du jour', level: 'choisis', roles: ['b-cuisiniers', '<x>'], people: ['u-paul'] }).adds;
  assert.deepEqual(a.see['bloc:home.gen'], { level: 'choisis', roles: ['b-cuisiniers'], people: ['u-paul'], name: 'Séance du jour' });
  const hide = (w) => viewAdds(a, w).hide;
  assert.deepEqual([hide({ kind: 'comptes', user: 'u-lea', roles: ['b-cuisiniers'] }), hide({ kind: 'comptes', user: 'u-paul', roles: [] }), hide({ kind: 'comptes', user: 'u-zoe', roles: [] }), hide('visiteur'), hide('admin')], [[], [], ['bloc:home.gen'], ['bloc:home.gen'], []]);
  assert.deepEqual(cleanAdds(a).see, a.see); assert.deepEqual(changeAdds(a, { op: 'voir', key: 'bloc:home.gen', level: 'tous' }).adds.see, {});
});
await ok('réordonner les ajouts : seulement parmi ceux de la même page et de la même place', () => {
  const t = (k, where = 'bas') => ({ kind: 'texte', page: '#/home/dash', body: `Texte ${k}`, where }); let a = null, n = 0;
  for (const [k, item] of [['a', t('a')], ['b', t('b')], ['c', t('c', 'haut')]]) a = changeAdds(a, { op: 'element', item }, `b-${k}${k}${k}${k}${++n}`).adds;
  a = changeAdds(a, { op: 'bouton', button: { label: 'Un bouton', to: '#/library/common', page: '#/home/dash', where: 'bas' } }, 'b-bout1').adds;
  const order = () => cleanAdds(a).order.join(',');
  assert.equal(order(), 'i-aaaa1,i-bbbb2,i-cccc3,b-bout1');
  a = changeAdds(a, { op: 'deplacer', id: 'i-bbbb2', dir: -1 }).adds; assert.equal(order(), 'i-bbbb2,i-aaaa1,i-cccc3,b-bout1');
  a = changeAdds(a, { op: 'deplacer', id: 'b-bout1', dir: -1 }).adds; assert.equal(order(), 'i-bbbb2,b-bout1,i-cccc3,i-aaaa1');
  assert.equal(changeAdds(a, { op: 'deplacer', id: 'i-cccc3', dir: -1 }).adds.order.join(','), order());
  assert.match(changeAdds(a, { op: 'deplacer', id: 'i-inconnu', dir: 1 }).error, /n’existe plus/);
  assert.deepEqual(viewAdds(a, 'admin').order, cleanAdds(a).order);
});
await ok('un bouton qui lance une action : seulement dans la liste fermée, jamais du code', () => {
  const b = { label: 'Imprimer', page: '#/home/dash', where: 'bas' };
  const ok1 = changeAdds(null, { op: 'bouton', button: { ...b, do: 'imprimer', to: '#/library/common' } }, 'b-print1').adds.buttons[0]; assert.deepEqual([ok1.do, ok1.to], ['imprimer', '']);
  for (const bad of ['alert(1)', 'javascript:1', '__proto__', 'IMPRIMER', 'copier ']) assert.match(changeAdds(null, { op: 'bouton', button: { ...b, do: bad } }, 'b-bad001').error, /Choisis où mène/, bad);
  assert.equal(cleanAdds({ buttons: [{ id: 'b-old001', label: 'Vieux', to: '#/library/common', page: '#/home/dash' }] }).buttons[0].do, '');
});
done();
