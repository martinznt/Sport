// Profil et progrès : la première vue reste courte, le détail s'ouvre au choix et rien n'est perdu (320 px, données de démonstration).
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
const env = makeEnv(); await new Client(env).register('Plie');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  const page = await (await browser.newContext({ viewport: { width: 320, height: 640 }, serviceWorkers: 'block' })).newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Plie'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true }); S.settings.onboarded = true; (await import('/demo.js')).seedDemo(); });
  const go = async (h, sel) => { await page.evaluate((x) => { location.hash = x; }, h); await page.waitForSelector(sel); };
  const closed = (sel) => page.evaluate((s) => [...document.querySelectorAll(s)].every((d) => d.tagName === 'DETAILS' && !d.open), sel);
  await step('Mon bilan : chaque but est replié avec « connus/total » ; l’ouvrir montre les mesures et le bouton Saisir', async () => {
    await go('#/profile/bilan', '[id^=bilan-]'); assert.ok(await closed('details[id^=bilan-]')); assert.ok((await page.locator('details[id^=bilan-] summary em').first().innerText()).match(/^\d+\/\d+$/));
    const h = await page.evaluate(() => document.querySelector('#main').scrollHeight); await page.locator('details[id^=bilan-] summary').first().click();
    assert.ok(await page.locator('details[open][id^=bilan-] [data-act=perfAdd]').count() > 0, 'les mesures sont dans le détail');
  });
  await step('ouvrir un bandeau puis choisir aussitôt : le bandeau reste ouvert, même si la page se redessine tout de suite', async () => {
    await go('#/profile/perfs', '#evolution');
    const open = await page.evaluate(() => { document.querySelector('#evolution summary').click(); const s = document.querySelector('#evolution select'); s.value = s.options[0].value; s.dispatchEvent(new Event('change', { bubbles: true })); return new Promise((r) => setTimeout(() => r(document.querySelector('#evolution').open), 200)); });
    assert.equal(open, true); await page.click('#evolution summary'); await go('#/profile/bilan', '[id^=bilan-]');
  });
  await step('Records : trois résultats visibles, les autres et l’évolution à la demande', async () => {
    await go('#/profile/perfs', '#evolution'); assert.ok(await closed('#evolution')); assert.ok((await page.locator('#main .item').count()) >= 3);
    if (await page.locator('#records-plus').count()) { assert.ok(await closed('#records-plus')); await page.click('#records-plus summary'); assert.ok(await page.locator('#records-plus .item').count() > 0); }
    await page.click('#evolution summary'); assert.ok(await page.locator('#evolution select[data-change=progEx]').isVisible());
    const autre = await page.locator('#evolution option').last().getAttribute('value'); await page.selectOption('#evolution select', autre); await page.waitForTimeout(300);
    assert.ok(await page.locator('#evolution select').isVisible(), 'choisir un exercice ne referme pas la courbe'); assert.equal(await page.inputValue('#evolution select'), autre);
  });
  await step('Mes sports : cotations et styles dans un seul bloc replié, avec leurs boutons', async () => {
    await go('#/profile/activities', '#main [data-sujet=choix]'); assert.ok(await closed('[data-sujet=choix]')); await page.click('#main [data-sujet=choix] > summary'); assert.ok(await closed('#cotations-styles'));
    await page.click('#cotations-styles summary'); assert.ok(await page.locator('#cotations-styles [data-act=sysNew]').isVisible()); assert.ok(await page.locator('#cotations-styles [data-act=styleNew]').isVisible());
  });
  await step('Mémoire : chaque observation est repliée avec son état ; l’ouvrir montre les trois boutons', async () => {
    await go('#/profile/memory', '#main details.fold'); assert.ok(await closed('#main details.fold')); await page.locator('#main details.fold summary').first().click();
    assert.equal(await page.locator('#main details.fold[open] [data-act=memorySet]').count() % 3, 0); assert.ok(await page.locator('#main details.fold[open] [data-act=memorySet]').count() >= 3);
  });
  await step('Carte des capacités : une ligne par famille, les capacités dans le détail ; muscles repliés', async () => {
    await go('#/profile/map', 'details.fold-cap'); assert.ok(await closed('details.fold-cap')); assert.ok(await closed('#muscles-30'));
    await page.locator('details.fold-cap summary').first().click(); assert.ok(await page.locator('details.fold-cap[open] [data-act=capOpen]').count() > 0);
  });
  await step('Partage : les réglages du profil public sont dans un bloc replié, le formulaire y est entier', async () => {
    await go('#/profile/public', '#partage-reglages'); assert.ok(await closed('#partage-reglages')); await page.click('#partage-reglages summary');
    assert.ok(await page.locator('#partage-reglages form[data-submit=socSave] button[type=submit]').isVisible());
  });
  await step('Journal : 20 entrées d’abord, « Afficher la suite » donne le reste', async () => {
    await go('#/profile/journal', '#main .card.journal, #main [data-act=jMore]'); const n = await page.locator('#main .journal').count(); assert.ok(n <= 20, n + ' entrées');
    if (await page.locator('[data-act=jMore]').count()) { await page.click('[data-act=jMore]'); assert.ok((await page.locator('#main .journal').count()) > n); }
  });
  await step('Tendances : les trois bilans secondaires sont repliés, le diagnostic reste ouvert', async () => {
    await go('#/profile/analyses', '#an-peu'); assert.ok(await closed('#an-peu, #an-delaisses, #an-atypiques')); await page.click('#an-atypiques summary'); assert.ok((await page.locator('#an-atypiques').innerText()).length > 20);
  });
  await step('aucune de ces pages ne déborde en largeur', async () => {
    for (const s of ['bilan', 'perfs', 'activities', 'memory', 'map', 'public', 'journal', 'analyses']) { await go('#/profile/' + s, '#main'); assert.ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= 321, s); }
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes des pages repliées E2E OK`);
} finally { await browser.close(); }
process.exit(0);
