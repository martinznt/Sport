// « Qui a accès à quoi » (24/12) — vrais clics à 360 px : régler les accès, créer un rôle à code, et voir l'effet chez un membre et un visiteur.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' }), admin = new Client(env), member = new Client(env);
await admin.register('ChefAcces'); await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' });
const M = (await member.register('MembreAcces')).data.user.id;
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {}), errors = [];
const open = async () => { const p = await (await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', deviceScaleFactor: process.env.SHOTS ? 2 : 1 })).newPage(); p.on('pageerror', (e) => errors.push(e.message)); await p.goto(srv.base); return p; };
const login = async (p, name) => { await p.click('[data-act=authPick][data-id=login]'); await p.fill('[name=username]', name); await p.fill('[name=password]', 'motdepasse1'); await p.click('form[data-submit=login] button[type=submit]'); await p.waitForSelector('nav.tabs'); await until(p, async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; }); };
const to = (p, hash) => p.evaluate((x) => { location.hash = x; }, hash);
const reload = async (p) => { await p.evaluate(async () => (await import('/content.js')).loadGlobal()); };
const until = async (p, fn, arg) => { for (let i = 0; i < 80; i++) { if (await p.evaluate(fn, arg)) return; await p.waitForTimeout(60); } assert.fail('jamais vrai : ' + fn); }; // waitForFunction(async…) passerait toujours
const shot = async (p, n) => { if (process.env.SHOTS) await p.screenshot({ path: `${process.env.SHOTS}/${n}.png`, fullPage: true }); };
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  const a = await open(), m = await open(); await login(a, 'ChefAcces'); await login(m, 'MembreAcces');
  await step('la page s’ouvre depuis « Personnes et accès », liste toutes les fonctions, sans débordement', async () => {
    await to(a, '#/settings/aPeople'); await a.click('#adm-tools [data-act=setSub][data-id=acces]'); await a.waitForSelector('[data-access-map] [data-acc=create]');
    const n = await a.evaluate(async () => [document.querySelectorAll('[data-access-map] [data-acc]').length, (await import('/access-map.js')).ACCESS_ITEMS.length]); assert.equal(n[0], n[1]);
    assert.ok(await a.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    const small = await a.evaluate(() => [...document.querySelectorAll('[data-access-map] select,[data-access-map] button')].filter((e) => { const r = e.getBoundingClientRect(); return r.height < 43.5 || r.width < 43.5; }).length); assert.equal(small, 0, 'cibles de 44 px');
    await shot(a, 'sport-acces-fonctions');
  });
  await step('« Coller un texte » réservé aux personnes choisies : retiré du menu du membre, page directe expliquée', async () => {
    await m.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.newChoose(); }); await m.waitForSelector('#sheet [data-act=openImport]:visible');
    await a.selectOption('select[data-change=accLevel][data-id=create-texte]', 'choisis'); await until(a, async () => (await import('/state.js')).S.admin.acces.data.levels['create-texte'] === 'choisis');
    await reload(m); await m.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.newChoose(); });
    assert.equal(await m.locator('#sheet [data-act=openImport]').count(), 0); assert.ok(await m.locator('#sheet [data-act=newSeance]').isVisible());
    await m.evaluate(async () => { (await import('/ui.js')).closeSheet(); }); await to(m, '#/library/import'); await m.waitForSelector('[data-closed=create-texte]'); await shot(m, 'sport-acces-ferme');
    assert.equal(await m.evaluate(async () => { const { findIn, FEATURE_INDEX } = await import('/finder.js'); return findIn(FEATURE_INDEX, 'coller un texte').length; }) > 0, true);
    await m.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.findOpen(); }); await m.fill('#sheet input[data-input=findQ]', 'coller un texte'); assert.equal(await m.locator('#findres .setrow', { hasText: 'Coller un texte' }).count(), 0, 'la recherche ne mène pas à une fonction fermée');
    await m.evaluate(async () => { const { ACT } = await import('/state.js'); (await import('/ui.js')).closeSheet(); ACT.openImport({ dataset: {} }); }); await m.waitForFunction(() => /est fermé pour l’instant/.test(document.body.innerText));
  });
  await step('exception pour une personne, en deux touchers', async () => {
    await a.click('[data-act=accExcept][data-id=create-texte]'); await a.selectOption(`#sheet select[data-user="${M}"]`, 'oui'); await a.waitForFunction((id) => document.querySelector(`#sheet select[data-user="${id}"]`)?.value === 'oui' && document.querySelector('[data-acc-ex=create-texte]'), M);
    assert.match(await a.locator('[data-acc-ex=create-texte]').innerText(), /MembreAcces : ouverte/); await a.click('#sheet .panel button[data-act=closeSheet]:last-of-type');
    await reload(m); await to(m, '#/library/home'); await to(m, '#/library/import'); await m.waitForFunction(() => !document.querySelector('[data-closed]') && document.querySelector('textarea'));
  });
  await step('rôle à code : créé ici, ouvert par le membre dans « Mon compte », avec ses droits', async () => {
    await a.click('[data-act=accView][data-id=role]'); await a.click('[data-act=accRoleEdit][data-id=""]'); await a.fill('#sheet [name=name]', 'Modérateurs'); await a.fill('#sheet [name=code]', 'bloc-rouge'); await a.check('#sheet input[name=perm][value=technical]'); await shot(a, 'sport-acces-role-creation'); await a.click('#sheet button[type=submit]');
    await a.waitForSelector('select[data-change=accRole][data-role=moderateurs]'); await a.selectOption('select[data-change=accRole][data-id=timer]', 'non'); await until(a, async () => (await import('/state.js')).S.admin.acces.data.roles[0].blocks.includes('timer')); await shot(a, 'sport-acces-roles');
    await to(m, '#/settings/account'); await m.fill('[data-my-roles] [name=code]', 'mauvais'); await m.click('[data-my-roles] button[type=submit]'); await m.waitForFunction(() => /Code incorrect/.test(document.body.innerText));
    await m.fill('[data-my-roles] [name=code]', 'bloc-rouge'); await m.click('[data-my-roles] button[type=submit]'); await m.waitForSelector('[data-my-roles] [data-act=roleLeave]'); await shot(m, 'sport-mes-roles');
    assert.equal(await m.evaluate(async () => { const { actOff } = await import('/access.js'); return actOff('timerOpen'); }), true); assert.equal((await member.get('/api/admin/bugs')).status, 200);
    await m.click('[data-act=roleLeave]'); await m.waitForFunction(() => !document.querySelector('[data-act=roleLeave]')); assert.equal((await member.get('/api/admin/bugs')).status, 403);
  });
  await step('vue « Personnes » : la raison est écrite, et le site entier se ferme et se rouvre', async () => {
    await a.click('[data-act=accView][data-id=personne]'); await a.selectOption('#acc-person', M); await a.waitForSelector(`select[data-change=accPerson][data-user="${M}"]`);
    assert.match(await a.locator('[data-acc=create-texte] .acc-verdict').innerText(), /Ouverte pour cette personne/); await shot(a, 'sport-acces-personnes');
    await a.selectOption('select[data-change=accPerson][data-id=site]', 'non'); await a.waitForFunction(() => /Le site est fermé/.test(document.querySelector('[data-acc=site]').innerText));
    await reload(m); await m.waitForSelector('[data-closed=site]'); await shot(m, 'sport-site-ferme');
    await a.selectOption('select[data-change=accPerson][data-id=site]', ''); await a.waitForFunction(() => /Le site est ouvert/.test(document.querySelector('[data-acc=site]').innerText));
    await m.click('[data-act=accessCheck]'); await m.waitForSelector('nav.tabs');
  });
  await step('visiteur : une fonction réservée aux comptes n’est plus proposée en mode invité', async () => {
    await admin.put('/api/admin/acces', { levels: { timer: 'comptes' } }); const g = await open(); await g.click('[data-act=guestStart]'); await g.waitForSelector('nav.tabs'); await reload(g);
    await until(g, async () => (await import('/access.js')).actOff('timerOpen')); assert.equal(await g.locator('[data-act=timerOpen]:visible').count(), 0);
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes « qui a accès à quoi » E2E OK`);
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
