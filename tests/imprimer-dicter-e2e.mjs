// 26/12 : imprimer une séance (fiche papier) et dicter ses exercices ou ses notes. Vrais clics, 360 px. La voix est simulée.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
const env = makeEnv(); await new Client(env).register('Papier');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const open = async (voice) => {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 760 }, serviceWorkers: 'block' }), page = await ctx.newPage();
  page.errors = []; page.on('pageerror', (e) => page.errors.push(e.message));
  await page.addInitScript((v) => {
    window.print = () => { window.printed = document.getElementById('printzone').innerText; window.printClass = document.documentElement.className; window.printHTML = document.getElementById('printzone').innerHTML; dispatchEvent(new Event('afterprint')); };
    delete window.SpeechRecognition; delete window.webkitSpeechRecognition;
    window.SpeechRecognition = undefined; window.webkitSpeechRecognition = undefined;
    if (v) window.SpeechRecognition = class { start() { window.rec = this; } stop() { this.onend(); } say(t) { this.onresult({ results: [[{ transcript: t }]] }); this.onend(); } fail(error) { this.onerror({ error }); this.onend(); } };
  }, voice);
  await page.setDefaultTimeout(8000); await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Papier'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit], form[data-submit=login] button.pri');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  const id = await page.evaluate(async () => {
    const { putItem, saveSeance } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] });
    const { normalizeSession } = await import('/shared.js');
    return saveSeance(normalizeSession({ name: 'Séance jambes', emoji: '🦵', exercises: [{ name: 'Montées de genoux', block: 'warmup', mode: 'time', sets: 1, secMin: 60, secMax: 60 }, { name: 'Squats', block: 'main', sets: 4, repsMin: 8, repsMax: 8, load: '60 kg', rest: 120 }] })).id;
  });
  await page.evaluate((x) => { location.hash = `#/library/seance/${x}`; }, id); await page.waitForSelector('[data-change=sNotes]');
  return { ctx, page, id };
};
try {
  const { page } = await open(true);
  await step('dicter ses exercices : ajoutés sur une nouvelle ligne, l’aperçu les comprend', async () => {
    await page.click('[data-act=exWrite]'); await page.fill('#sheet [name=text]', '3 × 10 pompes');
    const b = page.locator('#sheet [data-act=dictate]'); assert.ok((await b.boundingBox()).height >= 44, 'bouton facile à toucher');
    await b.click(); assert.equal(await b.getAttribute('aria-pressed'), 'true'); assert.match(await b.innerText(), /écoute/);
    await page.evaluate(() => window.rec.say('4 fois 8 tractions'));
    assert.equal(await page.inputValue('#sheet [name=text]'), '3 × 10 pompes\n4 fois 8 tractions');
    assert.equal(await b.getAttribute('aria-pressed'), 'false');
    await page.waitForFunction(() => /2 exercices/i.test(document.querySelector('#exWritePrev').innerText));
    await b.click(); await page.evaluate(() => window.rec.fail('not-allowed'));
    await page.getByText('Micro refusé').waitFor(); assert.equal(await page.inputValue('#sheet [name=text]'), '3 × 10 pompes\n4 fois 8 tractions', 'une erreur n’efface rien');
    await page.click('#sheet button.btn[data-act=closeSheet]');
  });
  await step('dicter ses notes : enregistrées avec la séance', async () => {
    await page.locator('[data-act=dictate]').first().click(); await page.evaluate(() => window.rec.say('genou à surveiller'));
    await page.waitForFunction(async () => { const { S, getSeance } = await import('/state.js'); return getSeance(location.hash.split('/').pop())?.notes.some((n) => n.text === 'genou à surveiller') && S; });
  });
  await step('imprimer : exercices, une case par série, deux unités, rien du reste du site', async () => {
    await page.locator('summary', { hasText: 'Imprimer' }).click(); await page.click('[data-act=sPrint]');
    const { t, c, x } = await page.evaluate(() => ({ t: window.printed, c: window.printClass, x: window.printHTML }));
    assert.match(c, /printing/); assert.match(t, /Séance jambes/); assert.match(t, /Squats/); assert.match(t, /60 kg \(132(,\d)? lb\)/); assert.match(t, /genou à surveiller/);
    const row = x.split('<tr>').find((r) => r.includes('Squats')); assert.equal((row.match(/☐/g) || []).length, 4, '4 séries, 4 cases');
    assert.ok(t.indexOf('Montées de genoux') < t.indexOf('Squats'));
    assert.equal(await page.evaluate(() => document.documentElement.classList.contains('printing')), false, 'le site revient après');
    assert.ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= 361);
    assert.deepEqual(page.errors, []);
  });
  await step('sans reconnaissance vocale : aucun bouton « Dicter » qui ne marcherait pas', async () => {
    const { page: p2 } = await open(false);
    assert.equal(await p2.locator('[data-act=dictate]').count(), 0); await p2.click('[data-act=exWrite]'); assert.equal(await p2.locator('#sheet [data-act=dictate]').count(), 0);
  });
  if (process.env.SHOT) { await page.evaluate(() => { window.print = () => {}; }); if (!(await page.isVisible('[data-act=sPrint]'))) await page.locator('summary', { hasText: 'Imprimer' }).click(); await page.screenshot({ path: '/tmp/sp.png', fullPage: true }); await page.click('[data-act=sPrint]'); await page.emulateMedia({ media: 'print' }); await page.setViewportSize({ width: 794, height: 700 }); await page.screenshot({ path: '/tmp/sprint.png' }); }
  console.log(`OK ${count} étapes`);
} finally { await browser.close(); srv.server.close(); }
