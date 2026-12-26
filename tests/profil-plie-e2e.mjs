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
  await step('Records : trois résultats visibles, les autres et l’évolution à la demande', async () => {
    await go('#/profile/perfs', '#evolution'); assert.ok(await closed('#evolution')); assert.ok((await page.locator('#main .item').count()) >= 3);
    if (await page.locator('#records-plus').count()) { assert.ok(await closed('#records-plus')); await page.click('#records-plus summary'); assert.ok(await page.locator('#records-plus .item').count() > 0); }
    await page.click('#evolution summary'); assert.ok(await page.locator('#evolution select[data-change=progEx]').isVisible());
    const autre = await page.locator('#evolution option').last().getAttribute('value'); await page.selectOption('#evolution select', autre); await page.waitForTimeout(300);
    assert.ok(await page.locator('#evolution select').isVisible(), 'choisir un exercice ne referme pas la courbe'); assert.equal(await page.inputValue('#evolution select'), autre);
  });
  await step('Mes sports : cotations et styles dans un seul bloc replié, avec leurs boutons', async () => {
    await go('#/profile/activities', '#cotations-styles'); assert.ok(await closed('#cotations-styles'));
    await page.click('#cotations-styles summary'); assert.ok(await page.locator('#cotations-styles [data-act=sysNew]').isVisible()); assert.ok(await page.locator('#cotations-styles [data-act=styleNew]').isVisible());
  });
  await step('aucune de ces pages ne déborde en largeur', async () => {
    for (const s of ['bilan', 'perfs', 'activities']) { await go('#/profile/' + s, '#main'); assert.ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= 321, s); }
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes des pages repliées E2E OK`);
} finally { await browser.close(); }
process.exit(0);
