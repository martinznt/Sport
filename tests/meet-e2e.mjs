// S12 — vrais clics : « Quand se retrouver ? » montre les créneaux communs, « Proposer » met la séance dans l'agenda.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), A = new Client(env), B = new Client(env); await A.register('Alice12'); await B.register('Bruno12');
const cfg = { c: 'config', id: 'main', u: Date.now(), d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } };
assert.equal((await A.post('/api/items', { changes: [cfg, { c: 'config', id: 'availability', u: Date.now(), d: { slots: [{ d: 1, from: '18:00', to: '20:00', envId: '' }, { d: 5, from: '09:00', to: '11:30', envId: '' }] } }] })).status, 200);
const AV_B = '0'.repeat(1 * 3 + 2) + '1' + '0'.repeat(21 - 6); // mardi soir seulement
const prof = (c, share) => c.post('/api/social/profile', { visibility: 'public', bio: '', shareStats: false, shareRecords: false, shareSessions: false, share });
await prof(B, { avail: AV_B, place: 'Bloc Club' }); await A.post('/api/social/follow', { username: 'Bruno12' });
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const context = await browser.newContext({ viewport: { width: 320, height: 760 }, serviceWorkers: 'block' }), page = await context.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Alice12'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
  await step('sans partage de mes créneaux, la carte explique comment faire (rien n’est deviné)', async () => {
    await page.evaluate(async () => (await import('/state.js')).go('profile', 'public')); await page.waitForSelector('#meet'); assert.match(await page.locator('#meet').innerText(), /Partage tes créneaux libres/);
  });
  await step('je partage « libre / pris » : le créneau commun apparaît (mardi soir, 2 sur 2) et la salle du groupe', async () => {
    await page.click('#partage-reglages summary'); await page.locator('summary:has-text("Mes créneaux libres")').click(); await page.check('input[name=shareAvail]'); await page.click('form[data-submit=socSave] button[type=submit]');
    await page.waitForFunction(() => /mardi soir/.test(document.querySelector('#meet')?.innerText || '')); const t = await page.locator('#meet').innerText();
    assert.match(t, /2 sur 2/); assert.match(t, /Bruno12/); assert.ok(!/samedi matin/.test(t.split('La semaine')[0]), 'samedi matin : seule Alice est libre, pas un créneau commun');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  });
  await step('le serveur n’a gardé que 21 cases 0/1 (pas d’heure exacte)', async () => {
    const me = (await A.get('/api/social/me')).data.profile.share; assert.match(me.avail, /^[01]{21}$/); assert.equal(me.avail[1 * 3 + 2], '1'); assert.ok(!JSON.stringify(me).includes('18:00'));
  });
  await step('« Proposer » met la séance dans mon agenda', async () => {
    await page.click('#meet [data-act=meetPropose]'); await page.waitForSelector('#sheet [data-act=meetSend]'); assert.equal(await page.locator('#sheet [name=meetTo]:checked').count(), 0, 'personne de coché d’avance'); await page.click('#sheet [data-act=meetSend]'); await page.waitForFunction(async () => (await import('/state.js')).S.events.some((e) => e.title === 'Séance à plusieurs'));
    const e = await page.evaluate(async () => (await import('/state.js')).S.events.find((x) => x.title === 'Séance à plusieurs')); assert.equal(e.time, '18:30'); assert.equal(new Date(e.date + 'T12:00:00Z').getUTCDay(), 2);
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes « quand se retrouver » E2E OK`);
} finally { await browser.close(); }

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
