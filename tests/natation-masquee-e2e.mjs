// Martin 25/12 : « enlève la natation pour l'instant » → plus aucune trace à l'écran, mais rien n'est supprimé et tout revient d'un toucher.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
const env = makeEnv(), account = new Client(env); await account.register('SansNage');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const RE = /natation|🏊|piscine|(?<![\p{L}])nage(?![\p{L}])|nageur|crawl/iu;
const ROUTES = ['home', 'home/cal', 'library', 'library/catalog', 'library/exercises', 'library/common', 'library/seances', 'library/climbplan', 'library/stretch', 'progress', 'progress/records', 'progress/analyse', 'profile/training', 'profile', 'profile/goals', 'profile/body'];
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'SansNage'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; putItem('activity', 'act-climbing_boulder', { preset: 'climbing_boulder', label: 'Bloc', emoji: '🧗', archived: false }); });
  const scan = (route) => page.evaluate(async ([r, src]) => { location.hash = '#/' + r; await new Promise((ok) => setTimeout(ok, 450)); const re = new RegExp(src, 'iu'), main = document.querySelector('#main'), out = [];
    for (const l of main.innerText.split('\n')) if (re.test(l) && !/^Bonjour/.test(l)) out.push(l.trim().slice(0, 80)); for (const o of main.querySelectorAll('option')) if (re.test(o.textContent)) out.push('OPTION ' + o.textContent.trim()); return out; }, [route, RE.source]);
  await step('par défaut : aucune trace de natation sur les écrans principaux', async () => { for (const r of ROUTES) assert.deepEqual(await scan(r), [], r); });
  await step('ni dans le créateur de séance (étapes) ni dans les capacités', async () => {
    await page.evaluate(() => { location.hash = '#/library/climbplan'; }); await page.waitForSelector('.steps');
    assert.equal(await page.locator('[data-act=cpSport][data-id=swimming]').count(), 0);
    assert.ok(!RE.test(await page.locator('#main').innerText()));
  });
  await step('rien n’est supprimé : les séances et exercices de natation sont toujours dans les données', async () => {
    const n = await page.evaluate(async () => { const m = await import('/catalog.js'); return m.CATALOG.filter((e) => e.activity === 'swimming').length; }); assert.ok(n >= 3);
  });
  await step('« Afficher aussi la natation… » la remet, et décocher la cache de nouveau', async () => {
    await page.evaluate(async () => (await import('/sportprefs.js')).setShowAllSports(true));
    await scan('home'); assert.ok((await scan('library/catalog')).length > 0, 'natation revenue dans le catalogue');
    await page.evaluate(async () => (await import('/sportprefs.js')).setShowAllSports(false));
    await scan('home'); assert.deepEqual(await scan('library/catalog'), []);
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes natation masquée OK`);
} finally { await browser.close(); }

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
