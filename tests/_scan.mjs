import fs from 'node:fs';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
const PAGES = fs.readFileSync('docs/verification/recontrole/pages-v1.txt', 'utf8').split('\n').filter(Boolean);
const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' });
const member = new Client(env), admin = new Client(env);
await member.register('ScanM'); await admin.register('ScanA');
await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' });
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const out = {};
for (const who of ['ScanM', 'ScanA']) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await ctx.newPage();
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', who); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; });
  for (const h of PAGES) {
    await page.evaluate(async () => { (await import('/ui.js')).closeSheet?.(); });
    await page.evaluate((x) => { location.hash = x; }, h); await page.waitForTimeout(300);
    out[who + ' ' + h] = await page.evaluate(() => {
      const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
      const m = document.querySelector('main');
      const txt = (e) => (e.innerText || e.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 90);
      return { url: location.hash, h1: txt(document.querySelector('main h1, main h2') || document.body),
        heads: [...m.querySelectorAll('h2,h3,.kicker,summary')].filter(vis).map(txt),
        ctrls: [...m.querySelectorAll('button,a,[data-act]')].filter(vis).map((e) => ({ t: txt(e), a: e.dataset.act || e.getAttribute('href') || '', id: e.dataset.id || e.dataset.v || '' })) };
    });
  }
  await ctx.close();
}
fs.writeFileSync('/tmp/scan/pages.json', JSON.stringify(out, null, 1));
await browser.close(); await srv.close?.(); process.exit(0);
