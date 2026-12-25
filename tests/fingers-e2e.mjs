// S10 — vrais clics : la question après la séance, les mains, un doigt « douleur », le rappel et le suivi des douleurs.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), account = new Client(env); await account.register('DoigtParDoigt');
assert.equal((await account.post('/api/items', { changes: [
  { c: 'config', id: 'main', u: Date.now(), d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } },
] })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const context = await browser.newContext({ viewport: { width: 320, height: 760 }, serviceWorkers: 'block' }), page = await context.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const noOverflow = async () => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'DoigtParDoigt'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
  await step('après une séance de doigts, « Gêne ou douleur » propose de montrer où, sur les mains', async () => {
    await page.evaluate(async () => { const { S } = await import('/state.js'); S.settings.autoWarm = false; const { startPlayer } = await import('/player.js');
      startPlayer({ id: 's10-1', name: 'Test doigts', exercises: [{ name: 'Suspension poutre', block: 'main', mode: 'time', sets: 1, secMin: 10, secMax: 10, rest: 30, risk: 'finger' }] }, { fromGenerator: true }); });
    await page.waitForSelector('#player.open [data-act=pGo]'); await page.click('#player [data-act=pGo]');
    await page.waitForSelector('#player [data-act=pGo], #player [data-act=pWorkDone], #player [data-act=pSave]');
    for (let i = 0; i < 6 && !(await page.locator('#player [data-act=qAns][data-k=doigts]').count()); i++) {
      const b = page.locator('#player [data-act=pGo], #player [data-act=pRestSkip], #player [data-act=pWorkDone], #player [data-act=pDone]').first();
      if (await b.count()) await b.click(); await page.waitForTimeout(150);
    }
    await page.waitForSelector('#player [data-act=qAns][data-k=doigts]');
    assert.equal(await page.locator('#player [data-act=qAns][data-k=doigts]').count(), 4);
    await page.click('#player [data-act=qAns][data-v="Gêne ou douleur"]'); await page.waitForSelector('#player [data-act=fgOpen]');
  });
  await step('les 5 doigts se touchent (44 px) : annulaire droit › Douleur', async () => {
    await page.click('#player [data-act=fgOpen]'); await page.waitForSelector('#sheet.open .fghand');
    assert.equal(await page.locator('#sheet .fg').count(), 5); await noOverflow();
    for (const b of await page.locator('#sheet .fg').all()) assert.ok((await b.boundingBox()).width >= 44 - 0.5, 'doigt trop étroit');
    await page.click('#sheet .fg-annulaire'); await page.click('#sheet [data-act=fgSet][data-s=douleur]');
    await page.waitForFunction(() => /À surveiller/.test(document.querySelector('#sheet')?.innerText || ''));
    assert.match(await page.locator('#sheet').innerText(), /annulaire.*douleur/i);
  });
  await step('c’est enregistré et le suivi des douleurs ménage les doigts', async () => {
    const r = await page.evaluate(async () => { const { S, itemsOf } = await import('/state.js'); return { f: itemsOf('finger').map((x) => [x.hand, x.finger, x.state]), p: itemsOf('pain').filter((x) => x.zone === 'fingers').map((x) => [x.level, !!x.healed]) }; });
    assert.deepEqual(r.f, [['d', 'annulaire', 'douleur']]); assert.deepEqual(r.p, [[5, false]]);
  });
  await step('Profil › Douleurs : la carte « Doigt par doigt » montre le rappel ; « Plus rien » l’efface et guérit la zone', async () => {
    await page.evaluate(async () => { const { closeSheet } = await import('/ui.js'); closeSheet(); });
    await page.click('#player [data-act=pSave]'); await page.waitForFunction(() => !document.querySelector('#player.open'));
    await page.evaluate(async () => { const { go } = await import('/state.js'); go('profile/bPain'); });
    await page.waitForFunction(() => /Doigt par doigt/.test(document.body.innerText) && /annulaire/i.test(document.body.innerText));
    await page.click('[data-act=fgOpen]'); await page.waitForSelector('#sheet .fg'); await page.click('#sheet .fg-annulaire'); await page.click('#sheet [data-act=fgSet][data-s=ok]');
    await page.waitForFunction(() => /Aucun doigt à signaler/.test(document.querySelector('#sheet')?.innerText || ''));
    const p = await page.evaluate(async () => { const { itemsOf } = await import('/state.js'); return itemsOf('pain').filter((x) => x.zone === 'fingers').sort((a, b) => b.date - a.date)[0]; });
    assert.equal(p.healed, true);
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes doigt par doigt E2E OK`);
} finally { await browser.close(); await srv.close?.(); }

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
