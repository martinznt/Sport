// Rangement n° 2, étape 3 (plan docs/verification/RANGEMENT_2.md, validé par Martin le 17/12) :
// §3.4 Progrès en 3 groupes (Mon suivi · Comprendre · Me motiver), et « Progrès » ouvre toujours cet accueil (H-14) ;
// §3.3 Séances en 3 groupes ; Carnet : d'abord le sport, puis le niveau, puis la liste, filtres fermés, un seul nombre.
// §5 : au plus 7 choix visibles par groupe, à 360 px. Vrai serveur, vrais écrans, téléphone 360 × 800.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv();
await new Client(env).register('Rangeur3');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };

/** §5 : tous les choix visibles de la page (hors « ‹ Retour » et « Visite de cette page ») sont rangés dans un groupe,
 *  et chaque groupe en a au plus 7. */
const audit = (page) => page.evaluate(() => {
  const SEL = 'button, a[href], input:not([type=hidden]), select, textarea, summary, [role=button]';
  const vis = (x) => { const b = x.getBoundingClientRect(), st = getComputedStyle(x); return b.width > 0 && b.height > 0 && st.visibility !== 'hidden'; };
  const main = document.querySelector('#main'), choices = [...main.querySelectorAll(SEL)].filter(vis).filter((x) => !x.closest('.subhead, .pagetour'));
  const loose = choices.filter((x) => !x.closest('[data-choice-group]')).map((x) => (x.textContent || x.name || x.outerHTML).trim().replace(/\s+/g, ' ').slice(0, 60));
  const groups = [...main.querySelectorAll('[data-choice-group]')].map((g) => [g.dataset.choiceGroup, [...g.querySelectorAll(SEL)].filter(vis).filter((x) => x.closest('[data-choice-group]') === g).length]);
  return { loose, groups };
});
const checkPage = async (page, label) => {
  const r = await audit(page);
  assert.deepEqual(r.loose, [], `${label} : choix hors groupe`);
  for (const [g, n] of r.groups) assert.ok(n <= 7, `${label} › ${g} : ${n} choix visibles`);
};
// S23 (suite) : Journal, Records, Bilan et Analyse sont dans le menu de Profil ; ici il ne reste que le suivi propre et « Me motiver ».
// 27/12 : les photos et l'avant / après sont dans Profil › Mon corps (rangement2-etape2-e2e).
// 27/12 : « Mon année en affiche » est dans le Journal.
const PROGRESS = [['Me motiver', ['seasonOpen', 'letterOpen', 'yearOpen', 'reportOpen']]];
// 27/12 (maquette choisie par Martin) : six portes dessinées, puis une courte liste d'outils.
const LIBRARY = [['Je veux faire…', ['catDoor/climbing', 'catDoor/conditioning', 'catDoor/running', 'libSub/stretch', 'libSub/gym', 'progNew']], ['Mes outils', ['seances', 'catalog', 'cal', 'exercises', 'timer', 'calculs'].map((k) => 'libSub/' + k)]];

try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Rangeur3'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; (await import('/ui.js')).closeSheet(); });
  const goTo = async (hash, ready) => { await page.evaluate(async (hs) => { (await import('/ui.js')).closeSheet(); location.hash = hs; }, hash); await page.waitForSelector(ready); };
  /** Les groupes d'une page : [titre, [actions des lignes]]. */
  const groupsOf = (attr) => page.locator(`#main [${attr}]`).evaluateAll((gs, a) => gs.map((g) => [g.getAttribute(a), [...g.querySelectorAll('[data-act]')].filter((b) => b.dataset.act !== 'tipToggle').map((b) => b.dataset.act + (b.dataset.id ? '/' + b.dataset.id : ''))]), attr);

  for (const who of ['sans séance', 'avec des séances']) {
    await step(`Progrès (${who}) : « Me motiver », au plus 7 choix par groupe`, async () => {
      if (who === 'avec des séances') await page.evaluate(async () => { const st = await import('/state.js'); st.addHistory({ id: 'r3-h1', sessionId: 'x', sessionName: 'Séance test', startedAt: Date.now() - 864e5, durationSeconds: 1800, data: { exercises: [] } }); });
      await goTo('#/progress/summary', '#main [data-progress-group]');
      assert.deepEqual(await groupsOf('data-progress-group'), PROGRESS);
      await checkPage(page, `Progrès ${who}`);
    });
  }
  await step('Profil › Ce que l’app sait de moi : « Pourquoi ces conseils » est dedans', async () => {
    await page.click('nav.tabs [data-id=profile]'); await page.click('#main [data-act=profSub][data-id=analyse]'); await page.waitForSelector('#main [data-act=profSub][data-id=understand]');
  });
  await step('H-14 : #/progress ouvre toujours Volume et progrès (S23), même après une sous-page', async () => {
    await goTo('#/progress/records', '#main .subhead');
    await page.evaluate(() => { location.hash = '#/progress'; }); await page.waitForSelector('#main [data-progress-group]');
    assert.equal((await page.locator('#main h1').textContent()).trim(), '🏋️ Volume et progrès');
  });
  let line;
  await step('Séances : « Je veux faire… » en six portes, puis « Mes outils »', async () => {
    await goTo('#/library/home', '#main [data-library-group]');
    assert.deepEqual(await groupsOf('data-library-group'), LIBRARY); // les mêmes, qu'on ait déjà des séances ou non
    await page.click('#main [data-act=catDoor][data-id=climbing]'); await page.waitForSelector('#main [data-cat-step=level]'); await goTo('#/library/home', '#main [data-library-group]');
    for (const [porte, ici] of [['catalog', ['common', 'search']], ['seances', ['phases']]]) { await goTo('#/library/' + porte, '#main .subhead'); for (const k of ici) assert.equal(await page.locator(`#main [data-act=libSub][data-id=${k}]`).count(), 1, `${k} est dans ${porte}`); }
    await page.evaluate(async () => { (await import('/state.js')).S.catF = null; }); await goTo('#/library/home', '#main [data-library-group]');
    await checkPage(page, 'Séances');
    line = (await page.locator('#main [data-act=libSub][data-id=catalog] small').innerText()).trim();
    assert.match(line, /^\d+ séances pour toi · \d+ en tout$/, 'le carnet annonce le même nombre que ce qu’il montre');
  });
  await step('Carnet : filtres fermés, un seul nombre, d’abord le choix du sport (5 tuiles, natation cachée)', async () => {
    await page.click('#main [data-act=libSub][data-id=catalog]'); await page.waitForSelector('#main [data-cat-step=sport]');
    assert.equal((await page.locator('#main [data-cat-count]').innerText()).trim(), line, 'même phrase que sur Séances');
    assert.equal(await page.locator('#main [data-act=catF]').count(), 0, 'filtres fermés');
    assert.equal((await page.locator('#main').innerText()).match(/\d+\s+séances?\b/g)?.length, 1, 'un seul nombre de séances à l’écran');
    assert.equal(await page.locator('#main [data-cat-step=sport] [data-act=catPick][data-k=sport]').count(), 5); // la natation est cachée pour l'instant (8.68.0)
    await checkPage(page, 'Carnet › sport');
  });
  await step('Carnet : puis le niveau (3, ou tous), puis la liste ; « ‹ Autre sport » revient au choix', async () => {
    await page.click('#main [data-act=catPick][data-k=sport][data-v=running]'); await page.waitForSelector('#main [data-cat-step=level]');
    assert.equal(await page.locator('#main [data-cat-step=level] [data-act=catPick][data-k=level]').count(), 4, '3 niveaux + tous les niveaux');
    assert.equal(await page.locator('#main [data-act=catOpen]').count(), 0, 'pas encore de liste');
    await checkPage(page, 'Carnet › niveau');
    await page.click('#main [data-act=catPick][data-k=level][data-v="0"]'); await page.waitForSelector('#main [data-act=catOpen]');
    const t = await page.locator('#main').innerText();
    assert.match(t, /Course à pied/); assert.doesNotMatch(t, /🌿 Intermédiaire ·|🌳 Avancé ·/, 'seulement le niveau choisi');
    assert.match((await page.locator('#main [data-cat-count]').innerText()).trim(), /^\d+ séances? pour toi · \d+ en tout$/);
    await page.click('#main [data-act=catPick][data-k=sport][data-v=""]'); await page.waitForSelector('#main [data-cat-step=sport]');
  });
  await step('Carnet : les filtres s’ouvrent en un toucher, et restent les mêmes', async () => {
    await page.click('#main [data-act=catFToggle]'); await page.waitForSelector('#main [data-act=catF][data-k=sport]');
    for (const k of ['sport', 'level', 'goal', 'time', 'mine']) assert.ok(await page.locator(`#main [data-act=catF][data-k=${k}]`).count() > 0, k);
    await page.click('#main [data-act=catFToggle]'); await page.waitForFunction(() => !document.querySelector('#main [data-act=catF]'));
  });
  assert.deepEqual(errors, [], 'aucune erreur JavaScript');
  console.log(`rangement2-etape3-e2e : ${count} étapes OK`);
} finally { await browser.close(); srv.server.close(); }
