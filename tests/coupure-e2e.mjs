// 25/12/2026 — réseau coupé au milieu d'un fichier (wagon, ascenseur, fond de salle) : l'application doit s'ouvrir avec la
// copie de l'appareil. Avant, le Service Worker rendait le fichier incomplet et l'écran disait « n'a pas pu démarrer ».
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), membre = new Client(env); await membre.register('Coupure');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 } }), page = await ctx.newPage();
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Coupure'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.evaluate(() => navigator.serviceWorker.ready); await page.reload(); await page.waitForSelector('nav.tabs');
  assert.ok(await page.evaluate(() => !!navigator.serviceWorker.controller), 'le Service Worker sert la page');
  for (const fichier of ['/app.js', '/state.js', '/']) {
    let coupes = 0; srv.cut = (req) => { const oui = new URL(req.url).pathname === fichier; if (oui) coupes += 1; return oui; };
    await page.reload().catch(() => {});
    await page.waitForSelector('nav.tabs, .boot-error', { timeout: 15000 });
    assert.equal(await page.locator('.boot-error').count(), 0, `${fichier} coupé : l’application s’ouvre quand même`);
    assert.ok(coupes > 0, `${fichier} : la coupure a bien eu lieu`);
    srv.cut = null; await page.reload(); await page.waitForSelector('nav.tabs');
    console.log(`  ✓ ${fichier} coupé en route : l’application s’ouvre avec la copie de l’appareil`);
  }
  console.log('coupure-e2e : 3 fichiers OK');
} finally { await browser.close(); srv.server.close(); }
process.exit(0);
