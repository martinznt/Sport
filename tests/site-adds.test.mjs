// tests/site-adds.test.mjs — « Modifier le site » : boutons ajoutés et qui voit chaque élément (24/12). Règles pures + routes.
import assert from 'node:assert/strict';
import { Client, makeEnv, ok, done } from './helpers.mjs';
import { rowKeyOfRoute, changeAdds, viewAdds, cleanAdds, cleanTarget, canRestrict, keyOfButton, selectorOf, DESTINATIONS, ADD_LIMITS } from '../public/site-adds.js';
import { readFileSync } from 'node:fs';
const btn = { label: 'Nos défis', to: '#/library/common', page: '#/home/dash', icon: '🎯', where: 'apres', after: 'bloc:home.hero' };

await ok('un bouton neuf n’est vu que des administrateurs, puis de ceux que l’on choisit', () => {
  const a = changeAdds(null, { op: 'bouton', button: btn }, 'b-aaaa').adds; assert.equal(a.buttons[0].level, 'admin');
  assert.deepEqual(['admin', 'comptes', 'visiteur'].map((w) => viewAdds(a, w).buttons.length), [1, 0, 0]);
  const b = changeAdds(a, { op: 'bouton', button: { ...a.buttons[0], level: 'comptes' } }).adds; assert.equal(b.buttons.length, 1);
  assert.deepEqual(['admin', 'comptes', 'visiteur'].map((w) => viewAdds(b, w).buttons.length), [1, 1, 0]); assert.equal('level' in viewAdds(b, 'comptes').buttons[0], false);
  assert.equal(changeAdds(b, { op: 'retirer', id: 'b-aaaa' }).adds.buttons.length, 0);
});
await ok('la destination est une page du site ou une adresse https, jamais du code', () => {
  for (const bad of ['javascript:alert(1)', 'http://a.fr', 'data:text/html,x', '//a.fr', 'https://a:b@c.fr', '#/home/x"y', '', 'https://local', '#/admin/x']) assert.equal(cleanTarget(bad), '', bad);
  for (const [to] of DESTINATIONS) assert.equal(cleanTarget(to), to);
  assert.match(changeAdds(null, { op: 'bouton', button: { ...btn, to: 'javascript:1' } }, 'b-aaaa').error, /https/);
  assert.ok(!changeAdds(null, { op: 'bouton', button: { ...btn, label: '<img src=x>Oui' } }, 'b-aaaa').adds.buttons[0].label.includes('<'));
  let a = null; for (let i = 0; i < ADD_LIMITS.buttons; i++) a = changeAdds(a, { op: 'bouton', button: btn }, `b-${1000 + i}`).adds; assert.match(changeAdds(a, { op: 'bouton', button: btn }, 'b-zzzz').error, /au plus/);
});
await ok('un élément se réserve, sauf les indispensables ; la clé ne peut pas porter de code', () => {
  const a = changeAdds(null, { op: 'voir', key: 'btn:setSub:display', name: 'Affichage', level: 'comptes' }).adds;
  assert.deepEqual([viewAdds(a, 'visiteur').hide, viewAdds(a, 'comptes').hide, viewAdds(a, 'admin').hide], [['btn:setSub:display'], [], []]);
  assert.deepEqual(changeAdds(a, { op: 'voir', key: 'btn:setSub:display', level: 'tous' }).adds.see, {});
  for (const k of ['btn:tab:home', 'btn:setSub:account', 'btn:setSub:main', 'btn:setSub', 'btn:logout', 'btn:siteLeave', 'btn:editMenu', 'btn:closeSheet', 'btn:setSub:aEdit']) { assert.equal(canRestrict(k), false, k); assert.match(changeAdds(null, { op: 'voir', key: k, level: 'admin' }).error, /indispensable/, k); }
  for (const k of ['btn:x"]*,body{', 'bloc:home.hero"]', '__proto__', 'constructor', '', null]) assert.match(changeAdds(null, { op: 'voir', key: k, level: 'admin' }).error, /existe pas/, String(k));
  assert.equal(selectorOf('btn:setSub:display'), '[data-act="setSub"][data-id="display"]'); assert.equal(keyOfButton('seanceOpen', 'a1b2-uuid'), 'btn:seanceOpen');
  assert.deepEqual(cleanAdds({ see: { 'btn:tab:home': { level: 'admin' }, 'bloc:home.gen': { level: 'x' } } }).see, {});
});
await ok('serveur : réservé à l’administrateur ; un essai n’est jamais envoyé aux autres ; deux changements ne s’écrasent pas ; journal', async () => {
  const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' }), adm = new Client(env), mem = new Client(env), vis = new Client(env); await adm.register('ChefAjout'); await mem.register('MembreAjout');
  assert.equal((await mem.post('/api/admin/site-adds', { op: 'bouton', button: btn })).status, 403); assert.equal((await adm.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
  const r = await adm.post('/api/admin/site-adds', { op: 'bouton', button: btn }); assert.equal(r.status, 200, JSON.stringify(r.data)); const b = r.data.adds.buttons[0];
  assert.deepEqual((await mem.get('/api/global')).data.adds, { buttons: [], items: [], order: [], hide: [], values: {} }); assert.equal((await adm.get('/api/global')).data.adds.buttons.length, 1);
  await Promise.all([adm.post('/api/admin/site-adds', { op: 'bouton', button: { ...b, level: 'comptes' } }), adm.post('/api/admin/site-adds', { op: 'voir', key: 'bloc:home.gen', name: 'Séance du jour', level: 'admin' })]);
  const seen = (await mem.get('/api/global')).data.adds; assert.equal(seen.buttons[0].label, 'Nos défis'); assert.deepEqual(seen.hide, ['bloc:home.gen']); assert.equal(seen.see, undefined);
  assert.equal((await vis.get('/api/global')).data.adds.buttons.length, 0); assert.equal((await adm.post('/api/admin/site-adds', { op: 'voir', key: 'btn:tab:home', level: 'admin' })).status, 400);
  assert.match(readFileSync(new URL('../public/views-studio.js', import.meta.url), 'utf8'), /'site-adds': '/);
});
await ok('ranger une page dans un autre menu : essai pour l’administrateur, puis pour tous, puis annuler', () => {
  assert.equal(rowKeyOfRoute('#/profile/goals'), 'btn:profSub:goals'); assert.equal(rowKeyOfRoute('#/settings/main'), ''); assert.equal(rowKeyOfRoute('#/home/dash'), '');
  const base = { op: 'ranger', route: '#/profile/goals', dest: '#/library/home', label: 'Objectifs' };
  const a = changeAdds({}, { ...base, mode: 'essai' }, 'b-abcd1234').adds;
  assert.equal(a.buttons[0].level, 'admin'); assert.equal(a.buttons[0].from, '#/profile/goals'); assert.deepEqual(a.see, {});
  const b = changeAdds(a, { ...base, mode: 'tous' }).adds;
  assert.equal(b.buttons.length, 1); assert.equal(b.buttons[0].level, 'tous'); assert.equal(b.see['btn:profSub:goals'].level, 'admin');
  const c = changeAdds(b, { ...base, mode: 'annuler' }).adds; assert.deepEqual(c.buttons, []); assert.deepEqual(c.see, {});
  assert.match(changeAdds({}, { ...base, mode: 'essai', dest: '#/profile/home' }).error, /déjà dans ce menu/);
  assert.match(changeAdds({}, { ...base, mode: 'essai', route: '#/settings/main' }).error, /ne peut pas être rangée/);
  assert.match(changeAdds({}, { ...base, mode: 'essai', dest: '#/home/dash' }).error, /Choisis un menu/);
});
await ok('alerte de santé : jamais réservée ni cachée, même par le serveur ; un rappel se reformule mais ne s’efface pas', async () => {
  const { isAlertText, canRestrict } = await import('../public/site-adds.js'), { cleanGlobal } = await import('../server/global.js');
  assert.equal(canRestrict('bloc:home.finger'), false); assert.equal(canRestrict('bloc:home.gen'), true);
  for (const level of ['admin', 'comptes', 'choisis']) assert.match(changeAdds({}, { op: 'voir', key: 'bloc:home.finger', level, people: ['x'] }).error, /alerte de santé/);
  assert.deepEqual(cleanAdds({ see: { 'bloc:home.finger': { level: 'admin' } } }).see, {}, 'une ancienne réserve ne compte plus');
  for (const t of ['Ce n’est pas un avis médical.', 'En cas de douleur, arrête le test.', 'Arrête si tu sens une douleur', 'Demande à un médecin', 'Douleur vive, craquement… arrête la séance', 'Allergie aux noix']) assert.ok(isAlertText(t), t);
  for (const t of ['Mes objectifs', 'Séance du jour', 'Arrêter la séance', 'Force des doigts']) assert.ok(!isAlertText(t), t);
  assert.equal(cleanGlobal('text', { from: 'En cas de douleur, arrête le test.', to: '.' }), null); assert.ok(cleanGlobal('text', { from: 'En cas de douleur, arrête le test.', to: 'En cas de douleur, stop.' })); assert.ok(cleanGlobal('text', { from: 'Bonjour', to: 'Salut' }));
});
done();
