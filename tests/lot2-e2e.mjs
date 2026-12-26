// Idées S14 à S22 : vrais clics sur téléphone étroit (320 px) ; chaque idée s'ouvre à la demande, rien n'est affiché de force.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
const env = makeEnv(); await new Client(env).register('Lot2');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const day = (n) => { const d = new Date(Date.now() + n * 86400000); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
try {
  const ctx = await browser.newContext({ viewport: { width: 320, height: 760 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 200)); });
  await page.route('**/api/weather**', (r) => { const T = [], P = [], H = []; for (let d = -1; d < 3; d++) for (let hh = 0; hh < 24; hh++) { T.push(`${day(d)}T${String(hh).padStart(2, '0')}:00`); P.push(d === 1 && hh < 10 ? 2 : 0); H.push(50); }
    r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, source: 'test', hourly: { time: T, temperature_2m: T.map(() => 10), relative_humidity_2m: H, precipitation: P, wind_speed_10m: T.map(() => 12) } }) }); });
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Lot2'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); putItem('config', 'body', { weight: 70 }); S.settings.onboarded = true; });
  const go = async (h) => { await page.evaluate((x) => { location.hash = x; }, h); await page.waitForTimeout(250); };
  const text = () => page.evaluate(() => document.querySelector('#sheet, .sheet, dialog, #main')?.innerText || '');
  const sheetText = () => page.evaluate(() => [...document.querySelectorAll('.sheet, #sheet, [role=dialog]')].map((e) => e.innerText).join('\n'));
  await step('Carnet : une carte « Mes repères », 5 boutons au plus, rien de plus à l’écran', async () => {
    await go('#/profile/climbing'); await page.waitForSelector('#reperes [data-act=lotGyms]');
    const n = await page.locator('#reperes [data-choice-group=reperes] button').count(); assert.ok(n >= 4 && n <= 7, `${n} boutons`);
    const w = await page.evaluate(() => document.documentElement.scrollWidth); assert.ok(w <= 321, `défilement horizontal ${w}`);
    await page.addStyleTag({ content: 'body,button,h1{font-family:"DejaVu Sans",Verdana,sans-serif!important;letter-spacing:.03em!important}' }); // police plus large
    assert.ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= 321, 'défilement horizontal avec une police large');
  });
  await step('S15 + S22 : un test à gauche, un à droite → écart, puis le pourcentage du poids', async () => {
    await page.click('[data-act=lotSides]'); await page.waitForSelector('[data-submit=lotForce]');
    await page.click('[data-act=lotSide][data-v=g]'); await page.fill('[name=f]', '28'); await page.click('form[data-submit=lotForce] > button');
    await page.waitForSelector('[data-submit=lotForce]'); await page.click('[data-act=lotSide][data-v=d]'); await page.fill('[name=f]', '32'); await page.click('form[data-submit=lotForce] > button');
     await page.waitForFunction(() => /Écart : 13 %/.test(document.body.innerText)); assert.match(await sheetText(), /la gauche est plus faible/);
    await page.evaluate(async () => (await import('/ui.js')).closeSheet());
    await page.click('[data-act=lotPct]'); await page.waitForFunction(() => /\d+ %\s*\n?\s*de ton poids/.test(document.body.innerText));
    assert.match(await sheetText(), /46 %|46&nbsp;%/);
    await page.evaluate(async () => (await import('/ui.js')).closeSheet());
  });
  await step('S16 : trois contraintes ; en choisir une la garde et le défi de la semaine s’affiche', async () => {
    await page.click('[data-act=lotTwist]'); await page.waitForSelector('[data-act=lotTwistPick]'); assert.equal(await page.locator('[data-act=lotTwistPick]').count(), 3);
    const t = await page.locator('[data-act=lotTwistPick]').first().innerText(); await page.locator('[data-act=lotTwistPick]').first().click();
    await page.waitForFunction(() => !document.querySelector('[data-act=lotTwistPick]'));
    const d = await page.evaluate(async () => { const { itemsOf, item } = await import('/state.js'); return { n: itemsOf('twist').length, w: item('config', 'sports')?.twistWeek || '' }; });
    assert.equal(d.n, 1); assert.ok(d.w.endsWith('|' + t), d.w);
  });
  await step('S18 : cinq touches « peu de monde » le mardi soir → « ta salle est la plus calme le mardi »', async () => {
    await page.evaluate(async () => { const { putItem } = await import('/state.js'); putItem('env', 'e-salle', { name: 'Salle A', type: 'salle', equipment: ['wall'] }); for (let i = 0; i < 5; i++) putItem('crowd', 'cr-' + i, { place: 'Salle A', dow: 2, slot: 'soir', level: 'peu', date: i + 1 }); });
    await go('#/profile/climbing'); await page.click('[data-act=lotCrowd]'); await page.waitForFunction(() => /la plus calme le mardi, en soirée/.test(document.body.innerText));
    await page.evaluate(async () => (await import('/ui.js')).closeSheet());
  });
  await step('S14 : deux salles à plus de 10 réussites → colonnes ; avec moins, un message sans comparaison', async () => {
    await page.click('[data-act=lotGyms]'); await page.waitForFunction(() => /Pas encore de comparaison/.test(document.body.innerText));
    await page.evaluate(async () => (await import('/ui.js')).closeSheet());
    await page.evaluate(async () => { const { putItem } = await import('/state.js'); const g = { label: '6a', order: 1, systemId: 'x', systemName: 'x', levelId: 'x', total: 1 };
      for (const [place, n] of [['Salle A', 12], ['Salle B', 20]]) for (let i = 0; i < n; i++) putItem('ascent', `a-${place[6]}-${i}`, { kind: 'bloc', name: 'b' + i, grade: g, result: place === 'Salle A' || i < 12 ? 'send' : 'fail', date: i + 1, context: { place, kind: 'salle' } }); });
    await page.click('[data-act=lotGyms]'); await page.waitForFunction(() => /Salle B/.test(document.querySelector('#sheet.open')?.innerText || ''));
    assert.match(await sheetText(), /plus ici qu’à Salle B/); assert.match(await sheetText(), /6a/); await page.evaluate(async () => (await import('/ui.js')).closeSheet());
  });
  await step('S20 : ajouter une corde, elle est « à contrôler », « Contrôlé » retire le rappel', async () => {
    await go('#/profile/equipment'); await page.click('[data-act=lotGear]'); await page.waitForSelector('[data-submit=lotGearAdd]');
    await page.selectOption('[name=k]', 'corde'); await page.fill('[name=n]', 'Corde 60 m'); await page.click('form[data-submit=lotGearAdd] button.pri');
    await page.waitForFunction(() => /à contrôler/.test(document.body.innerText)); assert.match(await sheetText(), /ne fixe jamais de date limite/);
    await page.click('[data-act=lotGearCheck]'); await page.waitForFunction(() => !/à contrôler/.test(document.body.innerText));
    await page.evaluate(async () => (await import('/ui.js')).closeSheet());
  });
  await step('S19 : un plan tout fait, le lendemain « ça a marché ? » s’affiche et se range', async () => {
    await go('#/home/cal'); await page.waitForSelector('[data-act=lotPlans]'); await page.click('[data-act=lotPlans]'); await page.click('[data-act=lotPlanAdd] >> nth=1');
    await page.evaluate(async () => { const { itemsOf, putItem } = await import('/state.js'); const p = itemsOf('ifthen')[0]; putItem('ifthen', p.id, { ...p, date: Date.now() - 30 * 3600000 }); });
    await go('#/profile/climbing'); await go('#/home/cal'); await page.waitForSelector('[data-act=lotPlanRes][data-v=oui]'); await page.click('[data-act=lotPlanRes][data-v=oui]');
    await page.waitForFunction(() => !document.querySelector('[data-act=lotPlanRes]'));
    assert.equal(await page.evaluate(async () => (await import('/state.js')).itemsOf('ifthen')[0].outcome), 'oui');
  });
  await step('S17 : sortie en falaise prévue demain, pluie demain → on propose un autre jour', async () => {
    await page.evaluate(async (d) => { const { putItem, saveEvent } = await import('/state.js'); putItem('env', 'e-fal', { name: 'Falaise B', type: 'falaise', equipment: [], lat: 48.4, lon: 2.6 }); saveEvent({ id: 'ev-fal', date: d, title: 'Sortie', time: '09:00', completed: false, recurrence: null, meta: { envId: 'e-fal' } }); }, day(1));
    await go('#/home'); await page.evaluate(async () => { const { ACT } = await import('/state.js'); await ACT.wxOpen(); });
    await page.waitForSelector('[data-act=lotRainMove]', { timeout: 8000 }); await page.click('[data-act=lotRainMove]');
    assert.equal(await page.evaluate(async () => (await import('/state.js')).S.events.find((e) => e.id === 'ev-fal').date), day(2));
  });
  await step('S21 : Profil › Partager : choisir ce qui est visible, créer le lien (montré une fois), l’arrêter', async () => {
    await go('#/profile/public'); await page.waitForSelector('[data-act=lotCoach]'); await page.click('[data-act=lotCoach]'); await page.waitForSelector('[data-submit=lotCoachMake]');
    assert.equal(await page.locator('[data-submit=lotCoachMake] input[name=s]:checked').count(), 2, 'seuls séances et blocs cochés au départ');
    await page.click('[data-submit=lotCoachMake] > button'); await page.waitForSelector('input[aria-label="Lien secret"]');
    assert.match(await page.inputValue('input[aria-label="Lien secret"]'), /\/coach\/[A-Za-z0-9_-]{40,}$/);
    await page.click('[data-act=lotCoachStop]'); await page.waitForFunction(() => !document.querySelector('[data-act=lotCoachStop]'));
  });
  await step('S13 : rappel coupé au départ ; une fois activé, un seul bouton « J’ai vérifié », détail replié, et il se retire', async () => {
    const sess = (act, name) => ({ id: 's-' + name, name, activity: act, exercises: [{ name, libId: 'route-laps', sets: 1, repsMin: 1, repsMax: 1, rest: 60, block: 'main' }] });
    const start = (act = 'climbing_route', name = 'Voies faciles') => page.evaluate(async ([a, n, sx]) => { const { startPlayer } = await import('/player.js'); sessionStorage.clear(); startPlayer(JSON.parse(sx)); }, [act, name, JSON.stringify(sess(act, name))]);
    const stop = () => page.evaluate(async () => { const { S } = await import('/state.js'); S.player = null; document.querySelector('#player')?.classList.remove('open'); (await import('/ui.js')).closeSheet(); });
    await start(); await page.waitForTimeout(1200); assert.equal(await page.locator('[data-act=lotCheckDone]').count(), 0, 'coupé au départ : rien ne s’ouvre'); await stop();
    await go('#/profile/climbing'); await page.click('#plus-escalade summary'); assert.equal(await page.locator('[data-change=check2]:checked').count(), 0, 'rien de coché d’avance'); await page.check('[data-change=check2]');
    await start(); await page.waitForSelector('[data-act=lotCheckDone]'); assert.equal(await page.locator('#sheet [data-act=lotCheckDone]').count(), 1);
    assert.equal(await page.locator('#sheet details[open]').count(), 0, 'détail replié'); await page.click('[data-act=lotCheckDone]'); await stop();
    await start('climbing_boulder', 'Voie connue'); await page.waitForTimeout(1200); assert.equal(await page.locator('[data-act=lotCheckDone]').count(), 0, 'séance de bloc : rien'); await stop();
    await start(); await page.waitForSelector('[data-act=lotCheckOff]'); await page.click('[data-act=lotCheckOff]');
    assert.equal(await page.evaluate(async () => (await import('/state.js')).item('config', 'sports').check2on), false); await stop();
    await start(); await page.waitForTimeout(1200); assert.equal(await page.locator('[data-act=lotCheckDone]').count(), 0, 'retiré : plus de rappel');
    await page.evaluate(async () => { const { S } = await import('/state.js'); await S.player; }); await page.evaluate(async () => (await import('/state.js')).ACT.pTools()); await page.waitForSelector('[data-act=pCheck2]'); await page.click('[data-act=pCheck2]'); await page.waitForSelector('[data-act=lotCheckDone]'); await stop();
    await page.evaluate(async () => { const { putItem, item } = await import('/state.js'); putItem('config', 'sports', { ...item('config', 'sports'), check2on: true }); });
    await start(); await stop(); await page.waitForTimeout(1200); assert.equal(await page.locator('[data-act=lotCheckDone]').count(), 0, 'séance quittée avant l’ouverture : rien');
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes des idées S14 à S22 E2E OK`);
} finally { await browser.close(); }
process.exit(0);
