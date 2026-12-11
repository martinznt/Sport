// Vrais clics à 360 × 800 : étape 1 du créateur allégée (11/12, docs/passation/GRANDE_ANALYSE_2026-12-11.md §2 et §7).
// Sport, « but du jour », durée, forme et lieu visibles ; le reste (autres sports, horaires, choix détaillés) replié
// dans « Plus de réglages » ; « ⚡ Proposer ma séance » arrive avant ce repli et donne une séance qui suit le but choisi.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), account = new Client(env); await account.register('Createur');
const now = Date.now();
assert.equal((await account.post('/api/items', { changes: [
  { c: 'config', id: 'main', u: now, d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } },
  { c: 'activity', id: 'act-strength', u: now, d: { preset: 'strength', label: 'Musculation', archived: false } },
] })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const context = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await context.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const cp = () => page.evaluate(async () => { const { S } = await import('/state.js'); return JSON.parse(JSON.stringify(S.cp || {})); });
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Createur'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
  await page.evaluate(async () => { const m = await import('/views-climbplan.js'); m.openWizard({ sport: 'strength', auto: false }); });
  await page.waitForSelector('#main [data-act=cpQuick]');
  await step('l’essentiel est visible ; les réglages rares sont repliés et le bouton passe avant eux', async () => {
    for (const sel of ['[data-act=cpSport][data-id=strength]', '[data-act=cpAimAdd]', '[data-act=cpMin]', '[data-act=cpForme]', '[data-change=cpEnv]']) assert.ok(await page.locator(`#main ${sel}`).first().isVisible(), sel);
    assert.equal(await page.locator('#cp-more').evaluate((d) => d.open), false, '« Plus de réglages » replié');
    assert.equal(await page.locator('input[data-change=cpChoose]').first().isVisible(), false);
    const order = await page.evaluate(() => { const b = document.querySelector('#main [data-act=cpQuick]'), m = document.querySelector('#cp-more'); return !!(b.compareDocumentPosition(m) & Node.DOCUMENT_POSITION_FOLLOWING); });
    assert.ok(order, '« Proposer ma séance » avant « Plus de réglages »');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'rien ne dépasse à 360 px');
    // 8.41 : jamais de bouton ou de titre « Plus … » / « Voir plus » (demande de Martin du 11/12).
    const plus = await page.evaluate(() => [...document.querySelectorAll('#main button, #main summary, #main a')].map((e) => e.textContent.trim()).filter((t) => /^(Plus\b|Voir plus)/.test(t)));
    assert.deepEqual(plus, []);
  });
  await step('un toucher sur « Force » l’ajoute au but du jour, un second le retire', async () => {
    const force = page.locator('#main [data-act=cpAimAdd][data-k^="fam:force@"]');
    await force.click(); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return (S.cp?.aims || []).some((a) => a.family === 'force'); });
    assert.equal(await page.locator('#main [data-act=cpAimAdd][data-k^="fam:force@"]').getAttribute('aria-pressed'), 'true');
    await page.locator('#main [data-act=cpAimAdd][data-k^="fam:force@"]').click(); await page.waitForTimeout(150);
    assert.equal((await cp()).aims.some((a) => a.family === 'force'), false);
  });
  await step('« Plus de réglages » s’ouvre et reste ouvert ; les choix détaillés y sont', async () => {
    await page.click('#cp-more > summary'); await page.waitForSelector('input[data-change=cpChoose][data-id=aims]', { state: 'visible' });
    assert.equal((await cp()).moreOpen, true);
  });
  await step('but « Force » + « Proposer ma séance » → séance prête qui mentionne la force', async () => {
    await page.locator('#main [data-act=cpAimAdd][data-k^="fam:force@"]').click(); await page.waitForTimeout(150);
    await page.click('#main [data-act=cpQuick]'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return !!S.cp?.result?.exercises?.length; }, null, { timeout: 15000 });
    const r = (await cp()).result; assert.match(JSON.stringify(r.name || '') + JSON.stringify(r.goal || ''), /Force/i);
  });
  await step('« 🔎 Vérifier ma séance » sur la séance proposée, puis sur la séance enregistrée, avec ses sources', async () => {
    await page.waitForSelector('#main .checkcard'); await page.click('#main .checkcard > summary');
    const t = await page.locator('#main .checkcard').innerText();
    assert.match(t, /Échauffement/); assert.match(t, /sans IA/); assert.match(t, /📚/);
    await page.click('#main [data-act=cpSave]'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.seances.items.length > 0; });
    const id = await page.evaluate(async () => { const { S } = await import('/state.js'); return S.seances.items[0].id; });
    await page.evaluate((i) => { location.hash = `#/library/seance/${i}`; }, id); await page.waitForSelector('#main .checkcard');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'rien ne dépasse à 360 px');
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes Créateur, étape 1 allégée E2E OK`);
} catch (error) { await page.screenshot({ path: '/tmp/creator-fail.png', fullPage: true }).catch(() => {}); throw error; } finally { await browser.close(); await new Promise((resolve) => srv.server.close(resolve)); }
