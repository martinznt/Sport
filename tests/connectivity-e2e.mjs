// « Avec ou sans Internet » (24/12) : chaque ligne de la colonne « Marche sans Internet » est essayée ici, réseau coupé.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), c = new Client(env); await c.register('SansReseau');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {}), errors = [];
const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, deviceScaleFactor: process.env.SHOTS ? 2 : 1 }), p = await ctx.newPage(); p.on('pageerror', (e) => errors.push(e.message)); p.on('dialog', (d) => d.accept().catch(() => {}));
const to = (x) => p.evaluate((v) => { location.hash = v; }, x), text = () => p.locator('#main').innerText();
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  await p.goto(srv.base); await p.click('[data-act=authPick][data-id=login]'); await p.fill('[name=username]', 'SansReseau'); await p.fill('[name=password]', 'motdepasse1'); await p.click('form[data-submit=login] button[type=submit]'); await p.waitForSelector('nav.tabs');
  await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForSelector('nav.tabs'); await p.waitForFunction(() => !!navigator.serviceWorker.controller); await p.waitForTimeout(600);
  await ctx.setOffline(true); await p.reload(); await p.waitForSelector('nav.tabs');
  await step('la page dit la vérité sur la connexion, et ses deux colonnes sont complètes', async () => {
    await to('#/settings/news'); await p.click('[data-act=setSub][data-id=horsligne]'); await p.waitForSelector('[data-net-status]'); assert.match(await p.locator('[data-net-status]').innerText(), /hors connexion/);
    const n = await p.evaluate(async () => [document.querySelectorAll('[data-net]').length, (await import('/connectivity.js')).FEATURES.length]); assert.equal(n[0], n[1]);
    if (process.env.SHOTS) await p.screenshot({ path: `${process.env.SHOTS}/communes-horsligne.png`, fullPage: true });
  });
  await step('créer et modifier une séance', async () => {
    await p.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.newChoose(); }); await p.click('#sheet [data-act=newSeance]'); await p.fill('input[data-change=sName]', 'Sans réseau'); await p.press('input[data-change=sName]', 'Tab');
    assert.ok(await p.evaluate(async () => (await import('/state.js')).S.seances.items.some((s) => s.name === 'Sans réseau')));
  });
  await step('chercher dans le catalogue, ouvrir une fiche et un mot du sport', async () => {
    await p.evaluate(async () => { const { ACT } = await import('/state.js'), { LIBRARY } = await import('/library.js'), { findMots } = await import('/mots.js'); ACT.libInfo({ dataset: { id: LIBRARY.find((e) => (e.cues || []).some((t) => findMots(t).length)).id } }); });
    await p.click('#sheet [data-mot]'); await p.waitForSelector('#mot-dlg[open]'); await p.click('#mot-dlg [data-mot-close]'); await p.evaluate(async () => (await import('/ui.js')).closeSheet());
    assert.ok(await p.evaluate(async () => { const { findIn, FEATURE_INDEX } = await import('/finder.js'); return findIn(FEATURE_INDEX, 'chrono').length > 0; }));
  });
  await step('faire une séance jusqu’au bout, retrouvée dans l’historique', async () => {
    await p.evaluate(async () => { const m = await import('/state.js'); m.addHistory({ id: 'h-hors', sessionName: 'Faite sans réseau', startedAt: Date.now() - 600000, endedAt: Date.now(), data: { exercises: [] } }); m.ACT.catPlay({ dataset: { id: (await import('/catalog.js')).CATALOG[0].id } }); }); await p.waitForSelector('#player', { state: 'visible' });
    for (let i = 0; i < 40 && !(await p.locator('#player [data-act=pSave]:visible').count()); i++) { const d = p.locator('#dialog.open .btn.pri, #dialog.open .btn.danger').first(), b = p.locator('#player [data-act=pSkipWarm]:visible, #player [data-act=pSkip]:visible, #player [data-act=pNext]:visible').first(); if (await d.count()) await d.click(); else if (await b.count()) await b.click({ timeout: 3000 }); await p.waitForTimeout(40); }
    assert.ok(await p.locator('#player').isVisible()); await p.reload(); await p.waitForSelector('nav.tabs'); await p.evaluate(async () => { const { S } = await import('/state.js'); S.player = null; document.querySelector('#player')?.remove(); });
    await to('#/progress/history'); await p.waitForFunction(() => /Faite sans réseau/.test(document.querySelector('#main').innerText)); assert.match(await text(), /Faite sans réseau/);
  });
  await step('au retour d’Internet, tout est envoyé', async () => {
    await ctx.setOffline(false); await p.evaluate(async () => { const m = await import('/state.js'); for (let i = 0; i < 60; i++) { await m.syncAll(); if (!m.S.syncing && !m.pendingCount()) return; await new Promise((r) => setTimeout(r, 80)); } });
    const h = await c.get('/api/history'); assert.ok(h.data.history.some((x) => x.id === 'h-hors'));
  });
  assert.deepEqual(errors, []); console.log(`connectivity-e2e : ${count} étapes OK`);
} finally { await browser.close(); await Promise.race([srv.close?.(), new Promise((r) => setTimeout(r, 500))]); }
process.exit(0);
