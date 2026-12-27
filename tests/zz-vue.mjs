import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
const env = makeEnv(), a = new Client(env); await a.register('Vue');
await a.post('/api/items', { changes: [{ c: 'config', id: 'main', u: Date.now(), d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } }] });
const srv = await startServer(env), b = await chromium.launch({ executablePath: process.env.PW_EXEC });
const ctx = await b.newContext({ viewport: { width: 360, height: 780 }, serviceWorkers: 'block' }), page = await ctx.newPage(); page.on('pageerror', (e) => console.log('ERR', e.message)); page.on('console', (m) => m.type() === 'error' && console.log('CONS', m.text().slice(0, 300)));
await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Vue'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
if (!process.env.VIDE) await page.evaluate(async () => { const demo = await import('/demo.js'); demo.seedDemo(); const { go } = await import('/state.js'); go('home', 'dash'); });
await page.waitForTimeout(600);
for (const r of (process.env.R || 'home/dash,profile/home,profile/body,profile/activities,profile/journal,profile/analyse,library/home').split(',')) { await page.evaluate((x) => { location.hash = '#/' + x; }, r); await page.waitForTimeout(500); console.log(r, await page.evaluate(() => document.documentElement.scrollHeight)); await page.screenshot({ path: `/tmp/v_${r.replace('/', '_')}.png`, fullPage: true }); }
await b.close(); process.exit(0);
