// S06 — vrais clics : corriger la série qu'on vient de faire pendant le repos, puis toutes les séries depuis
// « Outils de la séance » ; ce qui est enregistré dans le journal est la valeur corrigée.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), account = new Client(env); await account.register('CorrigeSerie');
assert.equal((await account.post('/api/items', { changes: [
  { c: 'config', id: 'main', u: Date.now(), d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } },
] })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const context = await browser.newContext({ viewport: { width: 320, height: 760 }, serviceWorkers: 'block' }), page = await context.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const noOverflow = async () => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
const sets = () => page.evaluate(async () => { const { S } = await import('/state.js'); return JSON.parse(JSON.stringify(S.player.log.map((l) => l.sets))); });
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'CorrigeSerie'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
  await step('une séance de 2 exercices démarre ; la première série faite ouvre le repos avec « Tu as fait »', async () => {
    await page.evaluate(async () => { const { S } = await import('/state.js'); S.settings.autoWarm = false; const { startPlayer } = await import('/player.js');
      startPlayer({ id: 's06-1', name: 'Test corriger', exercises: [
        { name: 'Développé couché', block: 'main', mode: 'reps', sets: 2, repsMin: 8, repsMax: 8, load: '40 kg', rest: 90 },
        { name: 'Gainage', block: 'main', mode: 'time', sets: 1, secMin: 30, secMax: 30, rest: 30 }] }, { fromGenerator: true }); });
    await page.waitForSelector('#player.open [data-act=pGo]'); await page.click('#player [data-act=pGo]');
    await page.waitForSelector('#player #lastset');
    assert.match(await page.locator('#lastset').innerText(), /Tu as fait\s+8 × 40 kg/); await noOverflow();
  });
  await step('+ 1 répétition et − 2,5 kg : l’écran et la série changent', async () => {
    await page.click('#lastset [data-f=reps][data-d="1"]'); await page.click('#lastset [data-f=load][data-d="-1"]');
    assert.match(await page.locator('#lastset').innerText(), /9 × 37,5 kg/);
    const s = (await sets())[0][0]; assert.deepEqual([s.reps, s.load], [9, 37.5]);
    assert.ok((await page.locator('#lastset button').first().boundingBox()).height >= 44, 'boutons de 44 px au moins');
  });
  await step('la série suivante propose la charge corrigée', async () => {
    await page.click('#player [data-act=pRestSkip]'); await page.waitForSelector('#player [data-act=pGo]');
    assert.match(await page.locator('#player').innerText(), /37,5/);
  });
  await step('« Outils de la séance › Corriger mes séries » : toutes les séries, corrigeables', async () => {
    await page.click('#player [data-act=pGo]'); await page.waitForFunction(() => /Gainage/.test(document.querySelector('#player')?.innerText || ''));
    assert.equal(await page.locator('#player #lastset').count(), 0, 'pas de repos après le dernier exercice : on corrige par la fiche');
    await page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.pTools(); }); await page.waitForSelector('#sheet.open [data-act=pSets]');
    await page.click('#sheet [data-act=pSets]'); await page.waitForSelector('#sheet .setrowedit');
    assert.equal(await page.locator('#sheet .setrowedit').count(), 2);
    await page.locator('#sheet .setrowedit').first().locator('[data-f=reps][data-d="1"]').click();
    await page.waitForFunction(() => /Série 1 : 10 × 37,5 kg/.test(document.querySelector('#sheet')?.innerText || ''));
    const s = (await sets())[0]; assert.deepEqual([s[0].reps, s[1].reps], [10, 8]); await noOverflow();
    await page.click('#sheet .panel button[data-act=closeSheet]');
  });
  await step('S06 cotation : « Noter un bloc » en séance, puis le bloc se corrige d’un toucher, la séance reste ouverte', async () => {
    await page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.pTools(); }); await page.waitForSelector('#sheet.open [data-act=pBlocs]');
    await page.click('#sheet [data-act=pBlocs]'); await page.waitForSelector('#sheet [data-act=ascQuick]');
    assert.match(await page.locator('#sheet').innerText(), /Aucun bloc noté/);
    await page.click('#sheet [data-act=ascQuick]'); await page.waitForSelector('#sheet [data-act=aqGrade]');
    await page.locator('#sheet [data-act=aqGrade]').nth(2).click(); await page.waitForSelector('#sheet [data-act=aqSave]:not([disabled])'); await page.click('#sheet [data-act=aqSave]');
    await page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.pTools(); }); await page.click('#sheet [data-act=pBlocs]'); await page.waitForSelector('#sheet [data-act=ascEdit]');
    assert.equal(await page.locator('#sheet [data-act=ascEdit]').count(), 1);
    await page.click('#sheet [data-act=ascEdit]'); await page.waitForSelector('#sheet [data-act=aqSave]'); await page.locator('#sheet [data-act=aqGrade]').nth(4).click(); await page.click('#sheet [data-act=aqSave]');
    assert.ok(await page.locator('#player').count(), 'la séance est restée ouverte');
  });
  await step('fin de séance : le journal garde les valeurs corrigées', async () => {
    await page.waitForSelector('#player [data-act=pGo]'); await page.click('#player [data-act=pGo]');
    await page.waitForSelector('#player [data-act=pWorkDone], #player [data-act=pSave]');
    if (await page.locator('#player [data-act=pWorkDone]').count()) await page.click('#player [data-act=pWorkDone]');
    await page.waitForSelector('#player [data-act=pSave]'); await page.click('#player [data-act=pSave]');
    await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.history.length === 1; });
    const ex = await page.evaluate(async () => { const { S } = await import('/state.js'); return S.history[0].data.exercises.find((e) => e.name === 'Développé couché').sets.map((s) => [s.reps, s.load]); });
    assert.deepEqual(ex, [[10, 37.5], [8, 37.5]]);
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes corriger une série E2E OK`);
} catch (error) { await page.screenshot({ path: '/tmp/setedit-fail.png', fullPage: true }).catch(() => {}); throw error; } finally { await browser.close(); await new Promise((resolve) => srv.server.close(resolve)); }
