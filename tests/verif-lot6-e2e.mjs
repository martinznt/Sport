// V7 lot 6 (17/12/2026) — réponses de Martin du 17/12 : vrais écrans, vrai serveur, téléphone 360 px.
// S-3 : disques en livres (45, 35, 25, 10, 5, 2,5 lb) proposés par une case quand « Livres et miles » est choisi.
// S-5 : la case « Envoyer au coach le résumé de mon profil » est décochée par défaut ; un choix déjà fait reste.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const reply = { status: 'ok', basis: 'app', sources: ['app/map'], reply: 'Réponse de test.', actions: [] };
const env = makeEnv({ AI: { run: async () => ({ choices: [{ message: { content: JSON.stringify(reply) } }] }) } });
const member = new Client(env); await member.register('LotSix');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'LotSix'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; (await import('/ui.js')).closeSheet(); });
  const openPlates = () => page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.platesOpen(); });
  // La 2e unité est ajoutée juste avant l'affichage de l'image suivante : on attend le texte affiché.
  const result = async (re) => { await page.waitForFunction((src) => new RegExp(src).test(document.querySelector('#sheet [data-plates-result]')?.textContent || ''), re.source, { timeout: 5000 }).catch(() => {}); assert.match(await page.locator('#sheet [data-plates-result]').innerText(), re); };
  await step('S-3 : en kilos, pas de case « livres » ; calcul en kg inchangé', async () => {
    await openPlates(); await page.waitForSelector('#sheet [data-plates-result]');
    assert.equal(await page.locator('#sheet [data-change=plLb]').count(), 0); await result(/20 kg \(44,1 lb\) de chaque côté/);
  });
  await step('S-3 : « Livres et miles » → une case propose les disques en livres, décochée au départ', async () => {
    await page.evaluate(async () => { const { S, saveSettings } = await import('/state.js'); S.settings.units = 'imperial'; saveSettings(); });
    await openPlates(); await page.waitForSelector('#sheet [data-change=plLb]');
    assert.equal(await page.isChecked('#sheet [data-change=plLb]'), false); await result(/kg \([\d,]+ lb\) de chaque côté/);
  });
  await step('S-3 : case cochée → barre de 45 lb, 225 lb = 45 + 45 lb de chaque côté ; choix gardé', async () => {
    await page.check('#sheet [data-change=plLb]'); await page.waitForFunction(() => /lb \([^)]*\) de chaque côté/.test(document.querySelector('#sheet [data-plates-result]')?.textContent || ''));
    assert.match(await page.locator('#sheet select[data-change=plBar]').innerText(), /45 lb/);
    await page.fill('#sheet input[data-change=plTotal]', '225'); await page.dispatchEvent('#sheet input[data-change=plTotal]', 'change');
    await page.waitForFunction(() => document.querySelector('#sheet [data-plates-result]')?.textContent === '45 + 45 lb (40,8 kg en tout) de chaque côté');
    assert.match(await page.locator('#sheet').innerText(), /45, 35, 25, 10, 5 et 2,5 lb/);
    await page.waitForFunction(async () => { const r = await fetch('/api/settings'); return (await r.json()).settings?.platesLb === true; });
  });
  await step('S-5 : la case « résumé de mon profil » est décochée par défaut', async () => {
    await page.evaluate(async () => { (await import('/ui.js')).closeSheet(); const { ACT } = await import('/state.js'); ACT.coachOpen(); });
    await page.waitForFunction(async () => (await import('/state.js')).S.coachStatus?.chatProvider === 'cloudflare');
    assert.equal(await page.isChecked('#sheet [data-change=chatProfile]'), false);
  });
  await step('S-5 : un choix déjà fait par la personne est gardé', async () => {
    await page.check('#sheet [data-change=chatProfile]'); await page.evaluate(async () => (await import('/ui.js')).closeSheet());
    await page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.coachOpen(); });
    await page.waitForFunction(async () => (await import('/state.js')).S.coachStatus?.chatProvider === 'cloudflare');
    assert.equal(await page.isChecked('#sheet [data-change=chatProfile]'), true);
  });
  assert.deepEqual(errors, [], 'aucune erreur JavaScript');
} catch (e) { console.error(e); process.exit(1); } finally { await browser.close(); await srv.close?.(); }
console.log(`\n${count} étapes lot 6 E2E OK`); process.exit(0);
