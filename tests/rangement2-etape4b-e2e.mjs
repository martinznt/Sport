// Rangement n° 2, étape 4, suite (plan docs/verification/RANGEMENT_2.md §3.8, validé par Martin le 17/12) :
// les 4 écrans longs (Planning, Séance sur mesure, Pas à pas, Étirements) rangés en groupes de 7 choix au plus.
// §5 : au plus 7 choix visibles par groupe, à 360 px, aucun choix hors groupe. Vrai serveur, vrais écrans, 360 × 800.
// Règles de comptage (les mêmes pour tous les écrans) : un choix caché (rubrique fermée) ne compte pas ; la bulle d'aide
// « ? » n'est pas un choix ; la grille du mois du Planning est un sélecteur de date et compte pour 1.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv();
await new Client(env).register('Rangeur4');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };

const audit = (page) => page.evaluate(() => {
  const SEL = 'button, a[href], input:not([type=hidden]), select, textarea, summary, [role=button]';
  const vis = (x) => { const b = x.getBoundingClientRect(), st = getComputedStyle(x); return b.width > 0 && b.height > 0 && st.visibility !== 'hidden' && x.checkVisibility() && !x.classList.contains('help-bubble'); };
  const main = document.querySelector('#main'), choices = [...main.querySelectorAll(SEL)].filter(vis).filter((x) => !x.closest('.subhead, .pagetour'));
  const loose = choices.filter((x) => !x.closest('[data-choice-group]')).map((x) => (x.textContent || x.name || x.outerHTML).trim().replace(/\s+/g, ' ').slice(0, 60));
  const groups = [...main.querySelectorAll('[data-choice-group]')].map((g) => {
    const own = [...g.querySelectorAll(SEL)].filter(vis).filter((x) => x.closest('[data-choice-group]') === g);
    const n = g.dataset.dateGrid ? own.filter((x) => !x.closest('.cal')).length + (g.querySelector('.cal') ? 1 : 0) : own.length;
    return [g.dataset.choiceGroup, n];
  });
  return { loose, groups, total: choices.length };
});
const checkPage = async (page, label) => {
  const r = await audit(page);
  assert.deepEqual(r.loose, [], `${label} : choix hors groupe`);
  for (const [g, n] of r.groups) assert.ok(n <= 7, `${label} › ${g} : ${n} choix visibles`);
  assert.ok(r.total > 0, `${label} : écran vide`);
  return r;
};

try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Rangeur4'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; (await import('/ui.js')).closeSheet(); });
  const goTo = async (hash, ready) => { await page.evaluate(async (hs) => { (await import('/ui.js')).closeSheet(); location.hash = hs; }, hash); await page.waitForSelector(ready); };

  await step('Planning : calendrier, Organiser ma semaine, Agenda et partage, Programme ; au plus 7 choix par groupe', async () => {
    await goTo('#/home/cal', '#main .cal');
    const r = await checkPage(page, 'Planning');
    assert.deepEqual(r.groups.map(([g]) => g), ['calendrier', 'planifier', 'semaine', 'agenda', 'si-alors', 'programme']);
    assert.equal(await page.locator('#main .cal button.d').count() >= 28, true, 'le mois entier reste affiché');
  });
  await step('Étirements : zones en 2 groupes (haut du corps, tronc et jambes), aucune zone perdue', async () => {
    await goTo('#/library/stretch', '#main [data-act=stMake]');
    await checkPage(page, 'Étirements');
    assert.equal(await page.locator('#main [data-act=stZone]').count(), 13);
    assert.equal(await page.locator('#main [data-choice-group=zones-haut] [data-act=stZone]').count(), 6);
    assert.equal(await page.locator('#main [data-choice-group=zones-bas] [data-act=stZone]').count(), 7);
  });
  await step('Séance sur mesure (écran de départ) : au plus 7 choix par groupe', async () => {
    await goTo('#/library/generate', '#main [data-act=genPlan]');
    await checkPage(page, 'Séance sur mesure');
    assert.equal(await page.locator('#main [data-act=gDur]').count(), 7, 'les 7 durées restent');
  });
  await step('Séance sur mesure : format « Je compose », chaque partie est un groupe ; « Ajouter une partie » en 2 groupes', async () => {
    await page.click('#main [data-act=gFmt][data-v=custom]'); await page.waitForSelector('#main .partrow');
    await page.click('#main .how.mini > summary');
    await checkPage(page, 'Séance sur mesure, format composé');
    assert.equal(await page.locator('#main [data-act=gPartAdd]').count(), 9, 'les 9 types de partie restent');
  });
  await step('Séance sur mesure : faiblesses (9 choix) en 6 + « ＋ N autres », la suite s’ouvre et rien ne manque', async () => {
    await page.click('#main summary[data-k=weak]'); await page.waitForSelector('#main [data-choice-group=weak]');
    const shown = await page.locator('#main [data-act=gPick][data-k=weakCaps]').count();
    assert.ok(await page.locator('#main [data-act=gMore][data-k=weak]').isVisible(), 'bouton « autres » visible');
    const more = Number((await page.locator('#main [data-act=gMore][data-k=weak]').innerText()).match(/\d+/)[0]), all = shown + more;
    assert.equal(shown, 6); assert.ok(more >= 1);
    await checkPage(page, 'Séance sur mesure, faiblesses fermées');
    await page.click('#main [data-act=gMore][data-k=weak]'); await page.waitForSelector('#main [data-choice-group=weak-2]');
    await checkPage(page, 'Séance sur mesure, faiblesses ouvertes');
    assert.equal(await page.locator('#main [data-act=gPick][data-k=weakCaps]').count(), all);
    const visible = await page.locator('#main [data-act=gPick][data-k=weakCaps]').evaluateAll((l) => l.filter((x) => x.checkVisibility()).length);
    assert.equal(visible, all, 'toutes les faiblesses sont visibles une fois ouvertes');
    // Un choix fait dans la suite remonte en tête : il reste visible quand on referme.
    const last = page.locator('#main [data-choice-group=weak-2] [data-act=gPick]').last(), id = await last.getAttribute('data-v');
    await last.click(); await page.click('#main [data-act=gMore][data-k=weak]');
    assert.ok(await page.locator(`#main [data-choice-group=weak] [data-v="${id}"].on`).isVisible(), 'le choix fait reste visible');
  });
  await step('Séance sur mesure : muscles en 2 groupes (haut, tronc et jambes), les 10 restent', async () => {
    await page.click('#main summary[data-k=muscles]'); await page.waitForSelector('#main [data-choice-group=muscles-haut]');
    await checkPage(page, 'Séance sur mesure, muscles');
    assert.equal(await page.locator('#main [data-act=gPick][data-k=muscles]').count(), 10);
  });
  await step('Pas à pas, étape 1 : sport, but du jour, temps (2 groupes), forme, lieu ; au plus 7 choix par groupe', async () => {
    await goTo('#/library/climbplan', '#main [data-act=cpQuick]');
    await checkPage(page, 'Pas à pas');
    assert.equal(await page.locator('#main [data-act=cpMin]').count() >= 9, true, 'toutes les durées restent');
    assert.equal(await page.locator('#main [data-act=cpStepTo][data-id="2"]').count(), 1, 'Objectifs détaillés reste');
  });
  await step('Pas à pas : « Plusieurs sports, horaires et choix » ouvert, au plus 7 choix par groupe', async () => {
    if (!(await page.locator('#cp-more[open]').count())) await page.click('#cp-more > summary');
    await page.waitForSelector('#cp-more[open] [data-choice-group^=cp-autres-sports]');
    await checkPage(page, 'Pas à pas, plus de réglages');
  });
  assert.deepEqual(errors, [], 'aucune erreur JavaScript');
  console.log(`rangement2-etape4b-e2e : ${count} étapes OK`);
} finally { await browser.close(); srv.server.close(); }
