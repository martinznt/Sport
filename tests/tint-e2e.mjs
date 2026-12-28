// 11/12/2026 — Affichage : teinte du thème sombre (Noir, Marron, Ardoise), comme le Livre de recettes ; gardée au rechargement.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), account = new Client(env); await account.register('Teinte');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const page = await (await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', colorScheme: 'dark' /* lot 4 : thème par défaut = système */ })).newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
const bg = () => page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--bg').trim().toLowerCase());
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Teinte'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs');
  await page.evaluate(() => { location.hash = '#/settings/dTheme'; }); await page.waitForSelector('[data-act=appear][data-k=tint]');
  assert.equal(await page.locator('[data-act=appear][data-k=tint]').count(), 3); assert.equal(await bg(), '#000');
  await page.click('[data-act=appear][data-k=tint][data-v=marron]'); await page.waitForFunction(() => document.documentElement.dataset.tint === 'marron');
  assert.equal(await bg(), '#140f0b');
  await page.click('[data-act=appear][data-k=tint][data-v=ardoise]'); assert.equal(await bg(), '#0e1418');
  await page.reload(); await page.waitForSelector('nav.tabs'); assert.equal(await page.evaluate(() => document.documentElement.dataset.tint), 'ardoise', 'gardée au rechargement');
  await page.evaluate(() => { location.hash = '#/settings/dTheme'; }); await page.waitForSelector('[data-act=appear][data-k=mode][data-v=light]');
  await page.click('[data-act=appear][data-k=mode][data-v=light]'); await page.waitForFunction(() => document.documentElement.dataset.mode === 'light');
  assert.equal(await page.locator('[data-act=appear][data-k=tint]').count(), 0, 'en clair, pas de choix de teinte sombre');
  assert.equal(await bg(), '#f7f4ee', 'fond clair du style « Carnet de montagne » (8.71.0) ; #f5f5f7 avant et en « Sobre »');
  assert.equal(await page.evaluate(() => document.querySelector('meta[name=theme-color]').content), '#f7f4ee', 'la barre du téléphone suit le fond');
  await page.evaluate(() => window.__sea.save({ ...window.__sea.load(), vibe: 'sobre' })); assert.equal(await bg(), '#f5f5f7');
  // 28/12 : « Carnet kraft » se choisit dans Couleurs et ambiance, et se quitte d'un toucher.
  await page.evaluate(() => { location.hash = '#/settings/dColors'; }); await page.click('[data-choice-group=vibe] [data-v=kraft]'); await page.waitForFunction(() => document.documentElement.dataset.ticket === 'on'); assert.equal(await bg(), '#efe8d8');
  await page.click('[data-choice-group=vibe] [data-v=classique]'); await page.waitForFunction(() => !document.documentElement.dataset.ticket); assert.equal(await bg(), '#f7f4ee');
  assert.deepEqual(errors, []);
  console.log('  ✓ Noir, Marron, Ardoise en sombre ; gardée au rechargement ; masquée en clair\n\n1 étape teinte du sombre E2E OK');
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
