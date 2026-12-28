// S11 — vrais clics : la page d'une séance dit à quoi elle sert pour l'objectif, avec sa source ; « Masquer » la cache.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), account = new Client(env); await account.register('PhraseObjectif');
assert.equal((await account.post('/api/items', { changes: [
  { c: 'config', id: 'main', u: Date.now(), d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } },
] })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const context = await browser.newContext({ viewport: { width: 320, height: 760 }, serviceWorkers: 'block' }), page = await context.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'PhraseObjectif'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
  const open = () => page.evaluate(async () => { const st = await import('/state.js');
    if (!st.itemsOf('goal').length) st.putItem('goal', 'g-s11', { type: 'custom', label: 'Tenir 10 s de plus sur réglette', caps: [{ id: 'force_doigts', w: 1 }], status: 'active' });
    const s = st.saveSeance({ id: 's11-1', name: 'Poutre', emoji: '🧗', source: 'manual', activity: '', exercises: [{ name: 'Suspension réglette', block: 'main', mode: 'time', sets: 3, secMin: 10, secMax: 10, rest: 120, caps: { force_doigts: 1 } }] });
    st.go('library', 'seance', s.id); });
  await step('la page de la séance dit pour quel objectif, avec la source', async () => {
    await open(); await page.waitForSelector('.brief');
    await page.waitForFunction(() => /Pour mon objectif/.test(document.querySelector('.brief')?.innerText || ''));
    const txt = await page.locator('.brief').innerText(); assert.match(txt, /ton objectif « Tenir 10 s de plus sur réglette »/);
    assert.ok(await page.locator('.brief .srcbadge, .brief .tiny:has-text("Pratique de terrain")').count() > 0, 'source ou « pratique de terrain » visible');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  });
  await step('« Voir le fil » s’ouvre à la demande : séance, ce mois, objectif', async () => {
    assert.equal(await page.locator('.filgoal:visible').count(), 0); await page.click('summary:has-text("Voir le fil")'); assert.deepEqual(await page.locator('.filgoal li b').allInnerTexts(), ['Cette séance', 'Ce mois', 'Mon objectif']);
  });
  await step('S07 : le curseur « pareil … du neuf » change le plan proposé', async () => {
    await page.evaluate(async () => (await import('/state.js')).go('library', 'generate')); await page.waitForSelector('#main [data-act=genPlan]'); await page.click('#main [data-act=genPlan]'); await page.waitForSelector('[data-change=genVar]'); assert.equal(await page.inputValue('[data-change=genVar]'), '2');
    await page.locator('[data-change=genVar]').focus(); await page.keyboard.press('ArrowRight'); await page.waitForFunction(async () => (await import('/state.js')).S.gen.plan?.variety === 'more'); assert.equal(await page.innerText('#genVarOut'), 'Beaucoup de neuf');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)); await page.evaluate(async () => (await import('/state.js')).go('library', 'seance', 's11-1')); await page.waitForSelector('[data-act=goalLineOff]');
  });
  await step('« Masquer » cache la phrase et le garde en réglage', async () => {
    await page.click('[data-act=goalLineOff]'); await page.waitForFunction(() => !/Pour mon objectif/.test(document.querySelector('.brief')?.innerText || ''));
    assert.equal(await page.evaluate(async () => (await import('/state.js')).S.settings.goalLine), false);
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes phrase objectif E2E OK`);
} finally { await browser.close(); }

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
