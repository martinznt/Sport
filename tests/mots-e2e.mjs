// Mots du sport expliqués (24/12) — vrais clics à 360 px : fiche d'exercice, séance en cours, liste, réglage, fermeture par l'administrateur.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' }), c = new Client(env); await c.register('MotsSport');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {}), errors = [];
const p = await (await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', deviceScaleFactor: process.env.SHOTS ? 2 : 1 })).newPage(); p.on('pageerror', (e) => errors.push(e.message));
p.on('dialog', (d) => d.accept().catch(() => {})); // quitter une séance en cours demande confirmation
const shot = async (n) => { if (process.env.SHOTS) await p.screenshot({ path: `${process.env.SHOTS}/${n}.png` }); };
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const sheet = (id) => p.evaluate(async (x) => { const { ACT } = await import('/state.js'); ACT.libInfo({ dataset: { id: x } }); }, id);
try {
  await p.goto(srv.base); await p.click('[data-act=authPick][data-id=login]'); await p.fill('[name=username]', 'MotsSport'); await p.fill('[name=password]', 'motdepasse1'); await p.click('form[data-submit=login] button[type=submit]'); await p.waitForSelector('nav.tabs');
  const ID = await p.evaluate(async () => { const { LIBRARY } = await import('/library.js'), { findMots } = await import('/mots.js'); return LIBRARY.find((e) => (e.cues || []).some((t) => findMots(t).some((f) => f.id === 'demi-arquee'))).id; });
  await step('fiche d’exercice : mot souligné une seule fois, l’explication s’ouvre par-dessus et se ferme sans quitter la fiche', async () => {
    await sheet(ID); await p.waitForSelector('#sheet [data-mot=demi-arquee]'); assert.equal(await p.locator('#sheet [data-mot=demi-arquee]').count(), 1);
    assert.deepEqual(await p.locator('#sheet button .mot, #sheet a .mot, #sheet summary .mot').evaluateAll((l) => l.map((x) => x.closest('button,a,summary').outerHTML)), []);
    await shot('mots-fiche'); await p.click('#sheet [data-mot=demi-arquee]'); await p.waitForSelector('#mot-dlg[open]'); assert.match(await p.locator('#mot-dlg').innerText(), /Demi-arquée[\s\S]*Comment faire/);
    await p.click('#mot-dlg summary'); assert.ok(await p.locator('#mot-dlg a[href^="https://pmc.ncbi"]').isVisible()); await shot('mots-explication');
    assert.ok(await p.evaluate(() => { const d = document.getElementById('mot-dlg'); return d.scrollWidth <= d.clientWidth + 1; }));
    await p.click('#mot-dlg [data-mot-close]'); await p.waitForSelector('#mot-dlg', { state: 'detached' }); assert.ok(await p.locator('#sheet [data-mot=demi-arquee]').isVisible());
  });
  await step('au clavier : Entrée ouvre, Échap ferme et rend la place', async () => {
    await p.focus('#sheet [data-mot=demi-arquee]'); await p.keyboard.press('Enter'); await p.waitForSelector('#mot-dlg[open]'); await p.keyboard.press('Escape'); await p.waitForSelector('#mot-dlg', { state: 'detached' });
    assert.equal(await p.evaluate(() => document.activeElement?.dataset.mot), 'demi-arquee');
  });
  await step('« Ne plus souligner » masque tout, le réglage le rend, et la liste se cherche', async () => {
    await p.click('#sheet [data-mot=demi-arquee]'); await p.click('#mot-dlg [data-mot-hide]'); await p.waitForFunction(() => !document.querySelector('.mot')); await p.evaluate(async () => (await import('/ui.js')).closeSheet());
    await sheet(ID); await p.waitForTimeout(200); assert.equal(await p.locator('.mot').count(), 0); await p.evaluate(async () => (await import('/ui.js')).closeSheet());
    await p.evaluate(() => { location.hash = '#/settings/dHelp'; }); await p.waitForSelector('input[name=mots]'); assert.equal(await p.isChecked('input[name=mots]'), false); await p.check('input[name=mots]'); await shot('mots-reglage');
    await p.click('[data-act=motsOpen]'); await p.fill('#mot-dlg input[type=search]', 'seuil'); assert.ok(await p.locator('[data-mot-item=seuil]').isVisible()); assert.equal(await p.locator('[data-mot-item=dalle]').count(), 0); await p.click('#mot-dlg > .stack > [data-mot-close]');
    await sheet(ID); await p.waitForSelector('#sheet [data-mot]'); await p.evaluate(async () => (await import('/ui.js')).closeSheet());
  });
  await step('changer de page ferme l’explication : elle ne reste jamais par-dessus la page suivante', async () => {
    await p.evaluate(() => { location.hash = '#/settings/dHelp'; }); await p.click('[data-act=motsOpen]'); await p.waitForSelector('#mot-dlg[open]');
    await p.evaluate(() => { location.hash = '#/home'; }); await p.waitForSelector('#mot-dlg', { state: 'detached', timeout: 3000 });
  });
  await step('pendant la séance : le mot s’explique sans arrêter la séance', async () => {
    await p.evaluate(async (id) => { const { byId } = await import('/library.js'), { ACT } = await import('/state.js'), { CATALOG, buildSession } = await import('/catalog.js'); const e = CATALOG.find((x) => buildSession(x).exercises.some((y) => y.libId === id)) || CATALOG[0]; ACT.catPlay({ dataset: { id: e.id } }); byId(id); }, ID);
    await p.waitForSelector('#player', { state: 'visible' });
    for (let i = 0; i < 12 && !(await p.locator('#player .cues [data-mot]:visible').count()); i++) { const d = p.locator('#dialog.open .btn.pri, #dialog.open .btn.danger').first(), b = p.locator('#player [data-act=pSkipWarm]:visible, #player [data-act=pSkip]:visible, #player [data-act=pNext]:visible').first(); if (await d.count()) await d.click(); else if (await b.count()) await b.click({ timeout: 3000 }); await p.waitForTimeout(80); }
    assert.ok(await p.locator('#player .cues [data-mot]:visible').count(), await p.locator('#player').innerText());
    await shot('mots-seance'); await p.locator('#player .cues [data-mot]:visible').first().click(); await p.waitForSelector('#mot-dlg[open]'); await p.click('#mot-dlg [data-mot-close]'); assert.ok(await p.locator('#player').isVisible());
  });
  await step('fonction fermée pour tous : plus de mot souligné ni de réglage', async () => {
    const admin = new Client(env); await admin.register('ChefMots'); await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' });
    const put = await admin.put('/api/admin/acces', { levels: { termes: 'personne' } });
    await p.reload(); await p.evaluate(async () => (await import('/content.js')).loadGlobal()); const off = await p.evaluate(async () => (await import('/access.js')).isOff('termes'));
    assert.ok(off, JSON.stringify(put.data).slice(0, 300)); await sheet(ID); await p.waitForTimeout(200); assert.equal(await p.locator('.mot').count(), 0);
  });
  assert.deepEqual(errors, []); console.log(`mots-e2e : ${count} étapes OK`);
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
