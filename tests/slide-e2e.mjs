// S08 — vrais clics : « Je n'ai pas pu » → choix → semaine avant / après → « Prendre la nouvelle » déplace la séance.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), account = new Client(env); await account.register('SemaineGlisse');
assert.equal((await account.post('/api/items', { changes: [{ c: 'config', id: 'main', u: Date.now(), d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } }] })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const context = await browser.newContext({ viewport: { width: 320, height: 760 }, serviceWorkers: 'block' }), page = await context.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'SemaineGlisse'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
  const ds = await page.evaluate(async () => { const { S, saveEvent } = await import('/state.js'); const { dayInZone, shiftDay } = await import('/agenda.js'); const d = shiftDay(dayInZone(Date.now(), 'Europe/Paris'), 2);
    saveEvent({ id: 'ev-s08', date: d, title: 'Bloc du soir', time: '18:00', completed: false, recurrence: null, meta: {} }); return d; });
  const dayOf = () => page.evaluate(async () => { const { S } = await import('/state.js'); const { agendaEvents, shiftDay } = await import('/agenda.js'); const e = agendaEvents(S.events, '2026-01-01', '2027-12-31'); return e.map((x) => [x.title, x.on, x.meta?.status || 'planned', x.meta?.minutes || 0]); });
  await step('« Je n’ai pas pu » ouvre les trois choix', async () => {
    await page.evaluate(async (d) => { const { ACT } = await import('/state.js'); await import('/views-agenda.js'); ACT.agendaSlide({ dataset: { id: 'ev-s08', date: d } }); }, ds);
    await page.waitForSelector('#sheet.open [data-act=slideChoice]'); assert.equal(await page.locator('#sheet [data-act=slideChoice]').count(), 3);
  });
  await step('« Décaler d’un jour » montre avant / après et ne change rien tant qu’on n’a pas dit oui', async () => {
    await page.click('#sheet [data-act=slideChoice][data-k=shift]'); await page.waitForSelector('#sheet .slidecols');
    assert.match(await page.locator('#sheet').innerText(), /Avant[\s\S]*Après/); assert.equal((await dayOf())[0][1], ds);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  });
  await step('« Prendre la nouvelle » décale la séance d’un jour', async () => {
    await page.click('#sheet [data-act=slideApply]'); await page.waitForFunction(() => !document.querySelector('#sheet.open'));
    await page.waitForFunction(() => /agenda du téléphone/.test(document.querySelector('#toast')?.textContent || ''), null, { timeout: 15000 }); // S08 agenda : on dit si l'abonnement suit le changement
    const [t, d] = (await dayOf())[0]; assert.equal(t, 'Bloc du soir'); assert.equal(d, await page.evaluate(async (x) => (await import('/agenda.js')).shiftDay(x, 1), ds));
  });
  await step('« Version de 20 min » garde le jour et règle 20 min', async () => {
    const d1 = (await dayOf())[0][1];
    await page.evaluate(async (d) => { const { ACT } = await import('/state.js'); ACT.agendaSlide({ dataset: { id: 'ev-s08', date: d } }); }, d1);
    await page.click('#sheet [data-act=slideChoice][data-k=short]'); await page.click('#sheet [data-act=slideApply]');
    await page.waitForFunction(() => !document.querySelector('#sheet.open')); const r = (await dayOf())[0]; assert.equal(r[1], d1); assert.equal(r[3], 20);
  });
  await step('« Laisser tomber » la marque « pas faite »', async () => {
    const d1 = (await dayOf())[0][1];
    await page.evaluate(async (d) => { const { ACT } = await import('/state.js'); ACT.agendaSlide({ dataset: { id: 'ev-s08', date: d } }); }, d1);
    await page.click('#sheet [data-act=slideChoice][data-k=drop]'); await page.click('#sheet [data-act=slideApply]');
    await page.waitForFunction(() => !document.querySelector('#sheet.open')); assert.equal((await dayOf())[0][2], 'missed');
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes semaine qui glisse E2E OK`);
} finally { await browser.close(); }

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
