// Étape V5 (lecture seule) : effet réel de « Espacement » (écart mesuré dans #main) et de la langue « English (bêta) » au rendu.
import { chromium } from 'playwright';
import { startServer } from '../../../tests/server.mjs';
const srv = await startServer(); const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 360, height: 800 } })).newPage();
await p.goto(srv.base); await p.click('[data-act=authPick][data-id=register]'); await p.fill('input[name=username]', 'Chk2'); await p.fill('input[name=password]', 'motdepasse1'); await p.click('button[type=submit]'); await p.waitForSelector('nav.tabs');
await p.evaluate(async () => { const m = await import('/state.js'); m.putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); });
const skip = await p.$('[data-act=setupSkip]'); if (skip) await skip.click();
const go = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(400); };
const gaps = () => p.evaluate(() => ({ varGap: getComputedStyle(document.documentElement).getPropertyValue('--gap'), wrap: [...document.querySelectorAll('.wrap')].map((w) => getComputedStyle(w).rowGap + (w.closest('#main') ? '(main)' : '')), homeGrid: document.querySelector('.home-grid') ? getComputedStyle(document.querySelector('.home-grid')).rowGap : null, density: document.documentElement.dataset.density }));
for (const d of ['compact', 'normal', 'airy']) { await go('#/settings/display'); await p.evaluate(() => document.querySelectorAll('#main details').forEach((x) => { x.open = true; })); await p.click(`[data-act=appear][data-k=density][data-v=${d}]`); await p.waitForTimeout(300); await go('#/home'); console.log(d, JSON.stringify(await gaps())); await p.screenshot({ path: `/tmp/captures-reglages/effet-espacement-${d}.jpg`, type: 'jpeg', quality: 55 }); }
await go('#/settings/display'); await p.evaluate(() => document.querySelectorAll('#main details').forEach((x) => { x.open = true; }));
await p.selectOption('select[name=lang]', 'en'); await p.waitForTimeout(800);
console.log('lang réglage', await p.evaluate(async () => (await import('/state.js')).S.settings.lang), 'html lang', await p.evaluate(() => document.documentElement.lang));
for (const h of ['#/home', '#/settings/display', '#/progress']) { await go(h); console.log(h, (await p.evaluate(() => document.querySelector('#main').innerText)).replace(/\s+/g, ' ').slice(0, 260)); }
await p.reload(); await p.waitForSelector('nav.tabs'); await go('#/home'); console.log('après rechargement', (await p.evaluate(() => document.querySelector('#main').innerText)).replace(/\s+/g, ' ').slice(0, 200));
await p.screenshot({ path: '/tmp/captures-reglages/effet-langue-en-accueil-recharge.jpg', type: 'jpeg', quality: 55 });
await b.close(); srv.server.close(); process.exit(0);
