// S4-2 (Martin 25/12 : « oui, ranger aussi » les étapes 2 à 6 de « Pas à pas ») : comme l'étape 1, chaque choix est dans un groupe de 7 au plus.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
const env = makeEnv(); await new Client(env).register('PasAPas');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const audit = (page) => page.evaluate(() => {
  const SEL = 'button, a[href], input:not([type=hidden]), select, textarea, summary, [role=button]';
  const vis = (x) => { const b = x.getBoundingClientRect(), st = getComputedStyle(x); return b.width > 0 && b.height > 0 && st.visibility !== 'hidden'; };
  const main = document.querySelector('#main'), choices = [...main.querySelectorAll(SEL)].filter(vis).filter((x) => !x.closest('.subhead, .pagetour') && x.getAttribute('data-act') !== 'tipToggle');
  const loose = choices.filter((x) => !x.closest('[data-choice-group]')).map((x) => (x.getAttribute('data-act') || x.tagName) + ':' + (x.textContent || '').trim().slice(0, 20));
  const big = [...main.querySelectorAll('[data-choice-group]')].map((g) => [g.dataset.choiceGroup, [...g.querySelectorAll(SEL)].filter(vis).filter((x) => x.closest('[data-choice-group]') === g).length]).filter(([, n]) => n > 7);
  return { loose, big };
});
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'PasAPas'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; putItem('activity', 'act-climbing_boulder', { preset: 'climbing_boulder', label: 'Bloc', emoji: '🧗', archived: false }); });
  await page.evaluate(() => { location.hash = '#/library/climbplan'; }); await page.waitForSelector('.steps');
  const goStep = async (n) => { await page.evaluate(async (k) => { const { ACT } = await import('/state.js'); const b = document.createElement('button'); b.dataset.id = String(k); ACT.cpStepTo(b); }, n); await page.waitForTimeout(300); };
  const check = async (label) => { const r = await audit(page); assert.deepEqual(r.loose, [], `${label} : choix hors groupe`); assert.deepEqual(r.big, [], `${label} : groupes de plus de 7 choix`); };
  for (const n of [1, 2, 3, 4, 5, 6]) await step(`étape ${n} : tous les choix sont rangés, 7 au plus par groupe`, async () => { await goStep(n); await check('étape ' + n); });
  await step('étape 2, mode « Réussir une cotation » : cotations et styles en groupes de 7 au plus', async () => {
    await goStep(2); await page.evaluate(async () => { const { ACT, S } = await import('/state.js'); ACT.cpAim({ dataset: { id: 'grade' } }); }); await page.waitForTimeout(300); await check('cotation');
    assert.ok((await page.locator('[data-act=cpTarget]').count()) + (await page.locator('select[data-change=cpTargetSel]').count()) > 0, 'cotations proposées');
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes « Pas à pas » rangées E2E OK`);
} finally { await browser.close(); }

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
