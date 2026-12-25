import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
const env = makeEnv({ EDIT_PASSWORD: 'Adm1n-Secret!' }), c = new Client(env); await c.register('Martin'); await c.post('/api/admin/activate', { password: 'Adm1n-Secret!' });
const now = Date.now();
await c.post('/api/items', { changes: [
  { c: 'config', id: 'main', u: now, d: { setupDone: true, tourDone: true, asked: ['acts','place','minutes','perWeek','goal','avoid'] } },
  { c: 'activity', id: 'act-strength', u: now, d: { preset: 'strength', label: 'Musculation', archived: false } },
  { c: 'activity', id: 'act-boulder', u: now, d: { preset: 'climbing_boulder', label: 'Bloc', archived: false } },
] });
const srv = await startServer(env), b = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {}), p = await (await b.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' })).newPage();
await p.goto(srv.base); await p.click('[data-act=authPick][data-id=login]'); await p.fill('[name=username]', 'Martin'); await p.fill('[name=password]', 'motdepasse1'); await p.click('form[data-submit=login] button[type=submit]');
await p.waitForSelector('nav.tabs'); await p.waitForTimeout(1500);
const dump = async (hash) => { await p.evaluate((x) => { location.hash = x; }, hash); await p.waitForTimeout(700);
  const t = await p.evaluate(() => { const hd = [...document.querySelectorAll('header.top button, header.top a')].map((x) => (x.getAttribute('aria-label') || x.title || x.innerText).trim()).filter(Boolean);
    const main = document.querySelector('main')?.innerText || ''; return { hd, main }; });
  console.log(`\n######## ${hash}\nEN-TÊTE: ${t.hd.join(' | ')}\n${t.main.replace(/\n{2,}/g, '\n').slice(0, 2500)}`); };
for (const h of process.argv.slice(2)) await dump(h);
await b.close(); process.exit(0);
