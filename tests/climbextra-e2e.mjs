// S01–S05 — vrais clics : lecture de la voie, bloc qui disparaît, ma méthode en cartes, test d'endurance, deux essais côte à côte.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv(), account = new Client(env); await account.register('Grimpeur');
assert.equal((await account.post('/api/items', { changes: [{ c: 'config', id: 'main', u: Date.now(), d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } }] })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const context = await browser.newContext({ viewport: { width: 320, height: 760 }, serviceWorkers: 'block' }), page = await context.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const noOverflow = async () => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'débordement horizontal');
const proj = () => page.evaluate(async () => (await import('/state.js')).item('project', 'p-x1'));
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Grimpeur'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
  await page.evaluate(async () => { const st = await import('/state.js'); await import('/views-climb.js'); const D = 86400000;
    st.putItem('project', 'p-x1', { kind: 'bloc', name: 'Dévers jaune', gradeText: '6b', place: 'Salle', status: 'active', openedAt: Date.now() - 25 * D, closesAt: Date.now() + 5 * D, sector: 'Dévers' });
    st.putItem('project', 'p-x2', { kind: 'bloc', name: 'Mur bleu', gradeText: '6a', place: 'Salle', status: 'active', openedAt: Date.now() - 2 * D, closesAt: Date.now() + 30 * D }); });
  const open = () => page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.projOpen({ dataset: { id: 'p-x1' } }); });
  await step('S02 : le carnet montre les blocs qui risquent de disparaître, le plus pressé en premier', async () => {
    await page.evaluate(async () => { const st = await import('/state.js'); st.go('profile', 'climbing'); }); await page.waitForSelector('#urgent');
    const t = await page.locator('#urgent').innerText(); assert.ok(t.indexOf('Dévers jaune') < t.indexOf('Mur bleu')); assert.match(t, /encore ~5 jours/); await noOverflow();
  });
  await step('S01 : je prévois, puis je dis ce qui s’est passé ; « tu avais vu juste »', async () => {
    await open(); await page.waitForSelector('#sheet.open .projd'); await page.locator('#sheet summary:has-text("Lire la voie")').click();
    await page.click('#sheet [data-act=readPlan][data-f=planHard][data-v=haut]'); await page.click('#sheet [data-act=readPlan][data-f=planRest][data-v=milieu]'); await page.click('#sheet [data-act=readSave]');
    await page.waitForSelector('#sheet [data-act=readReal]'); await page.click('#sheet [data-act=readReal][data-f=realHard][data-v=haut]');
    await page.waitForFunction(() => /1 fois sur 1/.test(document.querySelector('#readscore')?.innerText || '')); const p = await proj(); assert.equal(p.reads[0].planHard, 'haut'); assert.equal(p.reads[0].realHard, 'haut');
  });
  await step('S01 : le chrono accepte la durée que je veux', async () => {
    await page.fill('#rdMin', '7'); await page.click('#sheet [data-act=readStart]');
    await page.waitForFunction(() => /^0?7:0\d|^06:5\d/.test(document.getElementById('rdClock')?.textContent || '')); 
  });
  await step('S03 : je range ma méthode en cartes, je marque où je tombe, je la relis', async () => {
    await open(); await page.waitForSelector('#sheet .projd'); await page.locator('#sheet summary:has-text("Ma méthode")').click();
    await page.fill('#mvText', 'Départ assis, main droite réglette, talon gauche sur l’arête'); await page.click('#sheet [data-act=mvAdd]');
    await page.waitForFunction(async () => ((await import('/state.js')).item('project', 'p-x1').moves || []).length === 3);
    await page.click('#sheet [data-act=mvFall][data-i="1"]');
    const p = await proj(); assert.deepEqual(p.moves.map((m) => m.kind), ['depart', 'main', 'pied']); assert.equal(p.moves[1].fall, true);
    await page.click('#sheet [data-act=mvReplay]'); await page.waitForSelector('#sheet .replay'); assert.match(await page.locator('#sheet .replay').innerText(), /1 \/ 3/);
    await noOverflow(); await page.click('#sheet [data-act=rpNext]'); assert.match(await page.locator('#sheet .replay').innerText(), /2 \/ 3/);
  });
  await step('S04 : test d’endurance avec dynamomètre, force de fin enregistrée', async () => {
    await page.evaluate(async () => { (await import('/ui.js')).closeSheet(); const { ACT } = await import('/state.js'); ACT.endoOpen(); }); await page.waitForSelector('#endoV');
    for (const v of [40, 38, 36, 30, 26, 22, 20, 19, 19]) { await page.fill('#endoV', String(v)); await page.click('#sheet [data-act=endoAdd]'); }
    await page.click('#sheet [data-act=endoSave]'); const t = await page.evaluate(async () => (await import('/state.js')).itemsOf('fingertest'));
    assert.equal(t.length, 1); assert.equal(t[0].endKg, 19.3); assert.equal(t[0].mode, 'dyn');
  });
  await step('S05 : deux vidéos, côte à côte puis superposées, rien n’est envoyé', async () => {
    let sent = 0; page.on('request', (r) => { if (/video|blob/.test(r.url()) === false && r.method() === 'POST' && /duo|video/i.test(r.url())) sent++; });
    await page.evaluate(async () => { (await import('/state.js')).ACT.twoVideosOpen(); }); await page.waitForSelector('#sheet .duo');
    const mp4 = { name: 'a.mp4', mimeType: 'video/mp4', buffer: Buffer.from('00') };
    await page.setInputFiles('#sheet input[data-change=duoFile][data-k=a]', mp4); await page.waitForSelector('#sheet input[data-k=b]', { state: 'attached' }); await page.setInputFiles('#sheet input[data-change=duoFile][data-k=b]', mp4);
    await page.waitForSelector('#sheet #duostage.side'); assert.equal(await page.locator('#sheet #duostage video').count(), 2);
    await page.click('#sheet [data-act=duoMode][data-v=over]'); await page.waitForSelector('#sheet #duostage.over'); await page.click('#sheet [data-act=duoLine]'); assert.equal(await page.locator('.duoline').count(), 1);
    await page.click('#sheet [data-act=duoRate][data-v="0.25"]'); assert.equal(await page.evaluate(() => document.getElementById('vA').playbackRate), 0.25); assert.equal(sent, 0); await noOverflow();
  });
  await step('SP5 : en « livres et miles », la saisie du test d’endurance se fait en lb et s’enregistre en kg', async () => {
    await page.evaluate(async () => { const { S } = await import('/state.js'); S.settings.units = 'imperial'; (await import('/state.js')).saveSettings(); (await import('/ui.js')).closeSheet(); const { ACT } = await import('/state.js'); ACT.endoOpen(); }); await page.waitForSelector('#endoV');
    assert.match(await page.locator('#sheet').innerText(), /en lb/);
    for (const v of [88, 84, 80, 66, 57, 48, 44, 42, 42]) { await page.fill('#endoV', String(v)); await page.click('#sheet [data-act=endoAdd]'); }
    await page.click('#sheet [data-act=endoSave]'); const t = await page.evaluate(async () => (await import('/state.js')).itemsOf('fingertest').sort((a, b) => b.date - a.date)[0]);
    assert.ok(Math.abs(t.endKg - 19.3) < 0.3, 'force de fin ≈ 19,3 kg, reçu ' + t.endKg);
  });
  await step('SP5 : test de doigts avec lest, 22 lb saisies = 10 kg enregistrés', async () => {
    const v = await page.evaluate(async () => { const { SUBMIT, itemsOf } = await import('/state.js'); await import('/views-climb.js'); const f = document.createElement('form'); f.innerHTML = '<input name="kg" value="22">'; SUBMIT.fingerLoadSave(f); return itemsOf('perf').filter((p) => p.metricId === 'suspension_lestee').map((p) => p.value); });
    assert.equal(v.length, 1); assert.ok(Math.abs(v[0] - 9.98) < 0.05, 'reçu ' + v[0]);
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes escalade (S01–S05) E2E OK`);
} finally { await browser.close(); }

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
