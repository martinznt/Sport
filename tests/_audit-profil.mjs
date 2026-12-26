import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
const env = makeEnv(); await new Client(env).register('Aud');
const srv = await startServer(env), browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await (await browser.newContext({ viewport: { width: 320, height: 640 }, serviceWorkers: 'block' })).newPage();
await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Aud'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true }); S.settings.onboarded = true; (await import('/demo.js')).seedDemo(); });
const subs = ['goals','body','bilan','activities','equipment','climbing','perfs','training','journal','analyse','public','mine','analyses','annee','map','understand','memory'];
for (const s of subs) {
  await page.evaluate((x) => { location.hash = '#/profile/' + x; }, s); await page.waitForTimeout(500);
  const r = await page.evaluate(() => { const m = document.querySelector('#main'), open = (e) => !e.closest('details:not([open])');
    const vis = (e) => e.getClientRects().length && open(e);
    return { h: Math.round(m.scrollHeight), cards: [...m.querySelectorAll('.card,section')].filter(vis).length, charts: [...m.querySelectorAll('svg:not(.ico):not([class*=icon]),canvas,table,.bars,.cbar,.track,.kpis')].filter((e) => vis(e) && e.getBoundingClientRect().height > 40).length, btn: [...m.querySelectorAll('button,[data-act]')].filter(vis).length }; });
  console.log(s.padEnd(11), JSON.stringify(r));
}
process.exit(0);
