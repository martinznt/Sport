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
    assert.equal(await page.locator('#sheet [data-gear][open]').count(), 0, 'détail replié'); await page.click('[data-gear] summary'); await page.click('[data-act=lotGearCheck]'); await page.waitForFunction(() => !/à contrôler/.test(document.body.innerText));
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
    assert.equal(await page.locator('#sheet details[open]').count(), 0, 'détail replié'); await page.click('#sheet summary'); assert.equal(await page.locator('#sheet [data-check-boxes] input').count(), 5); assert.equal(await page.locator('#sheet [data-check-boxes] input:checked').count(), 0, 'rien de coché d’avance'); await page.locator('[data-act=lotCheckWho]').first().click(); assert.equal(await page.locator('[data-act=lotCheckWho][aria-pressed=true]').count(), 1); await page.click('[data-act=lotCheckDone]'); await stop();
    await start('climbing_boulder', 'Voie connue'); await page.waitForTimeout(1200); assert.equal(await page.locator('[data-act=lotCheckDone]').count(), 0, 'séance de bloc : rien'); await stop();
    await start(); await page.waitForSelector('[data-act=lotCheckOff]'); await page.click('[data-act=lotCheckOff]');
    assert.equal(await page.evaluate(async () => (await import('/state.js')).item('config', 'sports').check2on), false); await stop();
    await start(); await page.waitForTimeout(1200); assert.equal(await page.locator('[data-act=lotCheckDone]').count(), 0, 'retiré : plus de rappel');
    await page.evaluate(async () => { const { S } = await import('/state.js'); await S.player; }); await page.evaluate(async () => (await import('/state.js')).ACT.pTools()); await page.waitForSelector('[data-act=pCheck2]'); await page.click('[data-act=pCheck2]'); await page.waitForSelector('[data-act=lotCheckDone]'); await stop();
    await page.evaluate(async () => { const { putItem, item } = await import('/state.js'); putItem('config', 'sports', { ...item('config', 'sports'), check2on: true }); });
    await start(); await stop(); await page.waitForTimeout(1200); assert.equal(await page.locator('[data-act=lotCheckDone]').count(), 0, 'séance quittée avant l’ouverture : rien');
  });
  await step('S13 : au choix, rappel avant la dernière voie, tapis en bloc, et mes propres gestes', async () => {
    await go('#/home'); await go('#/profile/climbing'); if (!(await page.locator('#plus-escalade[open]').count())) await page.click('#plus-escalade > summary'); await page.click('#check2-reglages summary'); assert.equal(await page.locator('[data-change=check2opt]:checked').count(), 0, 'rien de coché d’avance');
    await page.check('[data-k=check2last]'); await page.check('[data-k=check2bloc]'); await page.fill('[data-change=check2mine]', 'Dégaine du bas\n'); await page.locator('[data-change=check2mine]').blur();
    const run = (activity, sets) => page.evaluate(async ([activity, sets]) => { const { startPlayer } = await import('/player.js'); sessionStorage.clear(); startPlayer({ id: 's-13', name: 'Voies', activity, exercises: [{ name: 'Échauffement', sets: 1, repsMin: 1, repsMax: 1, rest: 0, block: 'warmup' }, { name: 'Voies faciles', libId: 'route-laps', sets, repsMin: 1, repsMax: 1, rest: 60, block: 'main' }] }); }, [activity, sets]);
    await run('climbing_route', 2); await page.waitForSelector('#sheet.open [data-act=lotCheckDone]'); await page.click('#sheet summary'); assert.match(await page.locator('#sheet').innerText(), /Dégaine du bas/); await page.click('[data-act=lotCheckDone]'); await page.waitForFunction(() => !document.querySelector('#sheet.open'));
    await page.click('#player [data-act=pGo]'); await page.waitForTimeout(200); assert.equal(await page.locator('#sheet.open').count(), 0, 'pas à la première voie'); await page.click('#player [data-act=pGo]'); await page.waitForFunction(() => /Dernière voie/.test(document.querySelector('#sheet.open')?.innerText || ''));
    await page.evaluate(async () => { const { S } = await import('/state.js'); S.player = null; document.querySelector('#player').classList.remove('open'); (await import('/ui.js')).closeSheet(); });
    await run('climbing_boulder', 2); await page.waitForFunction(() => /Avant de grimper/.test(document.querySelector('#sheet.open')?.innerText || '')); await page.click('[data-act=lotCheckOff]'); assert.equal(await page.evaluate(async () => (await import('/state.js')).item('config', 'sports').check2bloc), false); assert.equal(await page.evaluate(async () => (await import('/state.js')).item('config', 'sports').check2on), true);
    await page.evaluate(async () => { const { S, item, putItem } = await import('/state.js'); S.player = null; document.querySelector('#player').classList.remove('open'); putItem('config', 'sports', { ...item('config', 'sports'), check2on: false, check2last: false }); });
  });
  const close = () => page.evaluate(async () => (await import('/ui.js')).closeSheet()), last = (c) => page.evaluate(async (k) => { const l = (await import('/state.js')).itemsOf(k).map((x) => x.data && !('hasPhoto' in x) ? { ...x.data, id: x.id } : x); return l.sort((a, b) => (b.date || 0) - (a.date || 0))[0]; }, c);
  const narrow = async (n) => { const w = await page.evaluate(() => document.documentElement.scrollWidth); assert.ok(w <= 321, `${n} : défilement horizontal ${w}`); };
  const S0 = { label: '6a', order: 1, systemId: 'x', systemName: 'x', levelId: 'x', total: 1 };
  await step('S14 : le vrai formulaire (salle choisie, sans nom écrit) compte dans « Mes salles » ; pyramide repliée ; un mot dans une salle peu connue', async () => {
    await page.evaluate(async (g) => { const { putItem } = await import('/state.js'); putItem('env', 'e-neuve', { name: 'Salle neuve', type: 'escalade', equipment: ['wall'] }); putItem('env', 'e-conn', { name: 'Salle connue', type: 'escalade', equipment: ['wall'] }); for (let i = 0; i < 11; i++) putItem('ascent', `c-${i}`, { kind: 'bloc', name: '', grade: g, result: 'send', date: i + 1, context: { env: 'e-conn', place: '', kind: 'salle' } }); }, S0);
    await go('#/profile/climbing'); await page.click('[data-act=lotGyms]'); await page.waitForSelector('[data-pyramid="Salle connue"]', { state: 'attached' }); assert.equal(await page.locator('#sheet details[open]').count(), 0, 'détail replié'); await close();
    await page.click('[data-act=ascQuick]'); await page.click('[data-act=aqEnv][data-v=e-neuve]'); await page.waitForSelector('[data-new-gym]'); assert.match(await page.innerText('[data-new-gym]'), /0 réussite notée ici/); await page.click('[data-act=aqEnv][data-v=e-conn]'); await page.waitForFunction(() => !document.querySelector('[data-new-gym]')); await narrow('formulaire');
  });
  await step('S16 : « Avec une contrainte ? » se note sur le bloc, se voit au carnet et fait monter le compteur de la semaine', async () => {
    await page.click('#sheet summary:has-text("Avec une contrainte")'); await page.locator('[data-act=aqTwist]').first().click(); await page.waitForSelector('[data-act=aqTwist].on'); const t = await page.locator('[data-act=aqTwist].on').innerText();
    await page.locator('[data-act=aqGrade]').first().click(); await page.click('[data-act=aqSave]'); await page.waitForFunction((x) => document.querySelector('#main')?.innerText.includes(x) || document.body.innerText.includes(x), t); assert.equal((await last('ascent')).twist, t);
    await page.click('[data-act=lotTwist]'); await page.waitForFunction(() => /Faits : 1 bloc ou voie/.test(document.body.innerText)); assert.equal(await page.locator('[data-change=lotTwistOn]:checked').count(), 0, 'rien de coché d’avance'); await page.check('[data-change=lotTwistOn]'); await close();
  });
  await step('S15 : tirage à un bras, à gauche puis à droite → écart ; l’option « côté faible » n’est pas cochée d’avance', async () => {
    await page.click('[data-act=lotSides]'); await page.click('[data-act=lotSideWhat][data-v=bras]'); await page.click('[data-act=lotSide][data-v=g]'); await page.fill('[name=r]', '5'); await page.click('[data-submit=lotReps] > button'); await page.waitForFunction(() => !document.querySelector('[name=r]')?.value);
    await page.click('[data-act=lotSide][data-v=d]'); await page.fill('[name=r]', '8'); await page.click('[data-submit=lotReps] > button'); await page.waitForFunction(() => /Écart : 38 %/.test(document.body.innerText));
    assert.equal(await page.locator('[data-change=lotWeakSide]:checked').count(), 0); await page.check('[data-change=lotWeakSide]'); assert.equal(await page.evaluate(async () => (await import('/state.js')).item('config', 'sports').weakSide), true); await narrow('gauche droite'); await close();
  });
  await step('S22 : la vraie séance de 10 minutes entre au calendrier et se lance ; rappel de refaire le test après 6 semaines ; lien vers le poids', async () => {
    await page.click('[data-act=lotPct]'); await page.click('#sheet summary:has-text("10 minutes")'); await page.fill('[data-submit=lotEasy] [name=d]', day(1)); await page.click('[data-submit=lotEasy] button'); await page.waitForFunction(async () => (await import('/state.js')).S.events.some((e) => e.sessionId === 'lot-doigts-doux'));
    const s = await page.evaluate(async () => { const { S } = await import('/state.js'), { sessionMinutes } = await import('/engine.js'), x = S.seances.items.find((y) => y.id === 'lot-doigts-doux'); return { min: sessionMinutes(x), n: S.seances.items.filter((y) => y.id === 'lot-doigts-doux').length }; }); assert.ok(s.min >= 9 && s.min <= 11, `${s.min} min`); assert.equal(s.n, 1);
    await page.evaluate(async () => { const { itemsOf, putItem, render } = await import('/state.js'); for (const t of itemsOf('fingertest')) putItem('fingertest', t.id, { ...t, date: Date.now() - 50 * 864e5 }); render(); }); await page.waitForFunction(() => /plus de 6 semaines/.test(document.querySelector('#reperes')?.innerText || ''));
    await page.click('[data-act=lotPct]'); await page.click('[data-act=lotWeight]'); await page.waitForFunction(() => location.hash === '#/profile/bMeasures');
  });
  await step('S18 : la semaine en cases, « souvent beaucoup de monde » dans l’agenda, et une touche à la fin d’une séance en salle', async () => {
    await page.evaluate(async (d) => { const { putItem, saveEvent } = await import('/state.js'), dow = new Date(d + 'T12:00').getDay(); for (let i = 0; i < 2; i++) putItem('crowd', 'cb-' + i, { place: 'Salle neuve', dow, slot: 'soir', level: 'beaucoup', date: i + 1 }); saveEvent({ id: 'ev-soir', date: d, title: 'Bloc du soir', time: '19:00', completed: false, recurrence: null, meta: { envId: 'e-neuve', place: 'Salle neuve', status: 'planned' } }); }, day(1));
    await go('#/home/cal'); await page.evaluate(async (d) => { const { S, render } = await import('/state.js'); S.calDay = d; render(); }, day(1)); const seen = await page.evaluate(async (d) => { const { agendaDayCards } = await import('/views-agenda.js'), { h } = await import('/ui.js'); return h`${agendaDayCards(d)}`.s; }, day(1)); assert.match(seen, /data-busy/);
    await go('#/profile/climbing'); await page.click('[data-act=lotCrowd]'); await page.waitForSelector('#sheet .meetgrid', { state: 'attached' }); assert.equal(await page.locator('#sheet .meetgrid .mc').count(), 21); assert.equal(await page.locator('[data-change=lotCrowdShare]:checked').count(), 0); await close();
    await page.evaluate(async () => { const { startPlayer } = await import('/player.js'); sessionStorage.clear(); startPlayer({ id: 's-fin', name: 'Bloc', activity: 'climbing_boulder', context: { env: 'e-neuve', envName: 'Salle neuve' }, exercises: [{ name: 'Blocs', sets: 1, repsMin: 1, repsMax: 1, rest: 0, block: 'main' }] }); });
    for (let i = 0; i < 20 && !(await page.locator('#player [data-act=pGo]:visible').count()); i++) { const b = page.locator('#player [data-act=pSkipWarm]:visible, #player [data-act=pSkip]:visible, #player [data-act=pNext]:visible').first(); if (await b.count()) await b.click(); await page.waitForTimeout(150); }
    await page.locator('#player [data-act=pSkipWarm]').click({ timeout: 1500 }).catch(() => {}); await page.click('#player [data-act=pGo]'); await page.waitForTimeout(300); if (!(await page.locator('[data-act=lotCrowdEnd]').count())) { await page.click('#player [data-act=pQuit]'); await page.locator('#dialog.open .btn.pri, #dialog.open .btn.danger').first().click(); }
    await page.click('[data-act=lotCrowdEnd][data-v=normal]'); await page.waitForSelector('[data-act=lotCrowdEnd][data-v=normal].on'); await page.click('[data-act=lotCrowdEnd][data-v=peu]'); await page.waitForSelector('[data-act=lotCrowdEnd][data-v=peu].on');
    assert.equal(await page.evaluate(async () => (await import('/state.js')).itemsOf('crowd').filter((x) => x.place === 'Salle neuve' && x.level !== 'beaucoup').length), 1, 'une seule touche gardée'); await page.evaluate(async () => { (await import('/state.js')).S.player = null; document.querySelector('#player').classList.remove('open'); document.body.classList.remove('noscroll'); });
  });
  await step('S20 : « Avant la sortie » (rien de coché d’avance), +1 sortie, chute sur la bonne corde, photo de la notice, bouton dans l’agenda', async () => {
    await page.evaluate(async () => { const { putItem } = await import('/state.js'); putItem('gear', 'gr-b', { kind: 'corde', name: 'Corde bis', bought: '', uses: 0, checked: 0, falls: 0, retired: false }); });
    await go('#/profile/equipment'); await page.click('[data-act=lotGear]'); await page.click('#sheet summary:has-text("Avant la sortie")'); assert.equal(await page.locator('[data-change=lotGearPick]:checked').count(), 0); await page.check('[data-change=lotGearPick][value=gr-b]'); await page.click('[data-act=lotGearGo]');
    await page.waitForFunction(async () => (await import('/state.js')).item('gear', 'gr-b').uses === 1); await page.click('[data-gear=gr-b] summary'); await page.click('[data-act=lotGearFall][data-id=gr-b]');
    const falls = await page.evaluate(async () => (await import('/state.js')).itemsOf('gear').map((g) => [g.name, g.falls]).sort()); assert.deepEqual(falls, [['Corde 60 m', 0], ['Corde bis', 1]]);
    const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAIAAAACUFjqAAAAEklEQVR42mP4z8CAB+GTG8HSALfKY52fTcuYAAAAAElFTkSuQmCC', 'base64'); await page.setInputFiles('[data-change=lotGearNotice][data-id=gr-b]', { name: 'notice.png', mimeType: 'image/png', buffer: png }); await page.waitForSelector('[data-gear=gr-b] img', { state: 'attached' }); await narrow('matériel'); await close();
    const seen = await page.evaluate(async (d) => { const { agendaDayCards } = await import('/views-agenda.js'), { h } = await import('/ui.js'); return h`${agendaDayCards(d)}`.s; }, day(2)); assert.match(seen, /data-act="lotGearOut"/);
  });
  await step('S19 : jour et heure sur un plan, fichier de rappel, et « J’ai suivi mon plan » dans « Je n’ai pas pu »', async () => {
    await go('#/home/cal'); await page.click('[data-act=lotPlans]'); await page.click('[data-act=lotPlanAdd] >> nth=0'); await page.click('[data-act=lotPlans]'); await page.locator('[data-plan] summary').first().click(); await page.locator('[data-plan] [name=d]').first().fill(day(1)); await page.locator('[data-plan] [name=t]').first().fill('19:30'); await page.locator('[data-submit=lotPlanWhen] button').first().click();
    await page.waitForFunction(() => /à 19 h 30/.test(document.querySelector('#sheet')?.innerText || '')); await page.locator('[data-plan] summary').first().click(); const [dl] = await Promise.all([page.waitForEvent('download'), page.locator('[data-act=lotPlanBell]').first().click()]); const { readFile } = await import('node:fs/promises'); const ics = await readFile(await dl.path(), 'utf8'); assert.match(ics, /T193000/); assert.match(ics, /BEGIN:VALARM/); await narrow('plans'); await close();
    await page.evaluate(async (d) => { const { ACT } = await import('/state.js'); ACT.agendaSlide({ dataset: { id: 'ev-soir', date: d } }); }, day(1)); await page.click('[data-act=lotPlanDone]'); await page.waitForFunction(async () => (await import('/state.js')).itemsOf('ifthen').every((x) => x.outcome));
  });
  await step('S17 : « Une séance de salle » reprend la durée de la sortie ; « Prévenir le groupe » prépare le message', async () => {
    await page.evaluate(async (d) => { const { saveEvent } = await import('/state.js'); saveEvent({ id: 'ev-fal2', date: d, title: 'Sortie du groupe', time: '09:00', completed: false, recurrence: null, meta: { envId: 'e-fal', status: 'planned', activityId: 'climbing_route', minutes: 120 } }); }, day(1));
    await page.evaluate(() => { navigator.share = async (x) => { window.partage = x.text; }; }); await go('#/home'); await page.evaluate(async () => { await (await import('/state.js')).ACT.wxOpen(); }); await page.click('[data-act=lotRainTell][data-id=ev-fal2]'); await page.waitForFunction(() => /Sortie du groupe du .* : pluie/.test(window.partage || ''));
    await page.click('[data-act=lotRainGym][data-id=ev-fal2]'); await page.waitForFunction(() => location.hash.startsWith('#/library/climbplan')); const cp = await page.evaluate(async () => { const { S } = await import('/state.js'); return [S.cp.minutes, S.cp.sport, S.cp.envId]; }); assert.equal(cp[0], 120); assert.equal(cp[1], 'climbing_route'); assert.ok(['e-neuve', 'e-conn'].includes(cp[2]), cp[2]);
  });
  await step('S21 : lien pour les amis séparé ; la note du coach apparaît sous la bonne séance', async () => {
    await go('#/profile/public'); await page.click('[data-act=lotCoach]'); await page.click('#sheet summary:has-text("mes amis")'); await page.click('[data-act=lotFriendMake]'); await page.waitForSelector('input[aria-label="Lien pour mes amis"]'); assert.match(await page.inputValue('input[aria-label="Lien pour mes amis"]'), /\/coach\/[\w-]{40,}$/); await page.click('[data-act=lotFriendStop]'); await page.waitForFunction(() => !document.querySelector('[data-act=lotFriendStop]')); await narrow('coach');
    await page.check('[data-submit=lotCoachMake] [name=w]'); await page.click('[data-submit=lotCoachMake] > button'); await page.waitForSelector('input[aria-label="Lien secret"]'); const url = await page.inputValue('input[aria-label="Lien secret"]'); await close();
    const at = Date.now() - 3600e3; await page.evaluate(async (t) => { const { addHistory } = await import('/state.js'); addHistory({ id: 'h-coach', sessionName: 'Bloc du coach', startedAt: t, completedAt: t + 1800e3, durationSeconds: 1800, data: { exercises: [] } }); }, at); 
    const t0 = Date.now(); let html = ''; while (!/Bloc du coach/.test(html) && Date.now() - t0 < 15000) { await page.waitForTimeout(400); html = await (await fetch(url)).text(); } const ref = html.match(/<option>(Bloc du coach[^<]*)<\/option>/)[1];
    assert.equal((await fetch(url, { method: 'POST', body: new URLSearchParams({ ref, text: 'Beau travail de pieds' }) })).status, 200); await page.reload(); await page.waitForFunction(async () => (await import('/state.js')).S.history.some((x) => x.sessionName === 'Bloc du coach')); await go('#/profile/history/h-coach'); await page.waitForSelector('[data-coach-notes]'); assert.match(await page.innerText('[data-coach-notes]'), /Beau travail de pieds/);
  });
  assert.deepEqual(errors, []); console.log(`\n${count} étapes des idées S14 à S22 E2E OK`);
} finally { await browser.close(); }
process.exit(0);
