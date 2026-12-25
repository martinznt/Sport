// SP10 « Voir comme » — l'administrateur voit les écrans avec les accès d'une personne, sans lire ses données.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' }), admin = new Client(env), member = new Client(env);
await admin.register('ChefVoir'); await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' });
const M = (await member.register('MembreVoir')).data.user.id;
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {}), errors = [];
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const until = async (p, fn, arg) => { for (let i = 0; i < 80; i++) { if (await p.evaluate(fn, arg)) return; await p.waitForTimeout(60); } assert.fail('jamais vrai : ' + fn); };
try {
  const a = await (await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' })).newPage(); a.on('pageerror', (e) => errors.push(e.message));
  await a.goto(srv.base); await a.click('[data-act=authPick][data-id=login]'); await a.fill('[name=username]', 'ChefVoir'); await a.fill('[name=password]', 'motdepasse1'); await a.click('form[data-submit=login] button[type=submit]'); await a.waitForSelector('nav.tabs');
  await a.evaluate(async () => { const { putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); });
  await step('l’administrateur ferme « Coller un texte » aux personnes non choisies', async () => {
    await a.evaluate(() => { location.hash = '#/settings/aPeople'; }); await a.click('#adm-tools [data-act=setSub][data-id=acces]'); await a.waitForSelector('[data-access-map] [data-acc=create-texte]');
    await a.selectOption('select[data-change=accLevel][data-id=create-texte]', 'choisis'); await until(a, async () => (await import('/state.js')).S.admin.acces.data.levels['create-texte'] === 'choisis');
  });
  await step('« Voir les écrans comme MembreVoir » : bandeau, et la fonction est fermée pour lui', async () => {
    await a.click('[data-act=accView][data-id=personne]'); await a.selectOption('#acc-person', M); await a.waitForSelector('[data-act=viewAsStart]'); await a.click('[data-act=viewAsStart]');
    await a.waitForSelector('#viewas-banner'); assert.match(await a.locator('#viewas-banner').innerText(), /MembreVoir.*données restent les tiennes/s);
    await a.evaluate(() => { location.hash = '#/library/import'; }); await a.waitForSelector('[data-closed=create-texte]');
    assert.equal(await a.evaluate(async () => (await import('/access.js')).actOff('openImport')), true);
  });
  await step('rien de ses données n’est lu : l’identité de session reste celle de l’administrateur', async () => {
    assert.equal(await a.evaluate(async () => (await import('/state.js')).S.user.username), 'ChefVoir');
  });
  await step('« Revenir à mon compte » : bandeau retiré, la fonction est de nouveau ouverte pour l’administrateur', async () => {
    await a.click('#viewas-banner [data-act=viewAsStop]'); await a.waitForFunction(() => !document.querySelector('#viewas-banner'));
    await a.evaluate(() => { location.hash = '#/library/home'; }); await a.evaluate(() => { location.hash = '#/library/import'; }); await a.waitForFunction(() => !document.querySelector('[data-closed]') && document.querySelector('textarea'));
  });
  await step('l’aperçu ne survit pas à un rechargement', async () => {
    await a.evaluate(async () => { const { ACT } = await import('/state.js'); (await import('/access.js')).previewStart('Test', ['create-texte']); });
    await a.reload(); await a.waitForSelector('nav.tabs'); assert.equal(await a.locator('#viewas-banner').count(), 0);
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes « voir comme » E2E OK`);
} finally { await browser.close(); }

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
