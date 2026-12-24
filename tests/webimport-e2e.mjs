// Lire une séance sur une page web (24/12) : vrais écrans, vrai serveur, page web simulée, téléphone 360 px.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const HTML = '<h1>Séance jambes</h1><h2>Échauffement</h2><li>Corde à sauter 5 min</li><h3>Squats</h3><p>4 séries de 8 répétitions, repos 2 min</p><li>Gainage 3 x 30 s</li>';
let served = HTML;
const env = makeEnv({ __URL_FETCH: async () => new Response(served, { headers: { 'Content-Type': 'text/html' } }), __DNS_FETCH: async (u) => Response.json({ Answer: /type=A$/.test(u) ? [{ type: 1, data: '93.184.216.34' }] : [] }) });
await new Client(env).register('LitPage');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, deviceScaleFactor: 2, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'LitPage'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; (await import('/ui.js')).closeSheet(); });
  const openImport = () => page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.openImport(); });
  await step('adresse → lignes trouvées, à relire ; rien n’est enregistré avant « Enregistrer »', async () => {
    await openImport(); await page.fill('#imp-url', 'https://exemple.fr/jambes'); await page.click('form[data-submit=impUrl] button');
    await page.waitForFunction(() => /Squats 4 séries/.test(document.querySelector('[data-input=impText]')?.value || ''));
    assert.equal(await page.evaluate(async () => (await import('/state.js')).S.seances.items.length), 0);
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/sport-page-web.png` });
    await page.click('[data-act=impParse]'); await page.waitForSelector('[data-act=impSave]');
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/sport-page-web2.png`, fullPage: true });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'rien ne dépasse');
    await page.click('[data-act=impSave]'); await page.waitForFunction(() => /library\/seance/.test(location.hash));
    const s = await page.evaluate(async () => (await import('/state.js')).S.seances.items[0]); assert.equal(s.exercises.length, 3); assert.equal(s.notes.at(-1).text, 'https://exemple.fr/jambes');
  });
  await step('page sans exercice : c’est dit, la zone de texte reste vide', async () => {
    served = '<h1>Bonjour</h1><p>Une page sans séance.</p>'; await openImport(); await page.fill('#imp-url', 'https://exemple.fr/rien'); await page.click('form[data-submit=impUrl] button');
    await page.waitForFunction(() => /Aucune ligne d’exercice reconnue/.test(document.body.innerText)); assert.equal(await page.inputValue('[data-input=impText]'), '');
  });
  await step('adresse refusée : message en français', async () => {
    await page.fill('#imp-url', 'https://localhost/x'); await page.click('form[data-submit=impUrl] button'); await page.waitForFunction(() => /interne ou réservé/.test(document.body.innerText));
  });
  assert.deepEqual(errors, []); console.log(`webimport-e2e : ${count} étapes OK`);
} finally { await browser.close(); await Promise.race([srv.close?.(), new Promise((r) => setTimeout(r, 500))]); }
process.exit(0);
