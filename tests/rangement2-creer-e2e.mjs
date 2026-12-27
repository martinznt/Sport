// Rangement n° 2, étape 1 (plan docs/verification/RANGEMENT_2.md, validé par Martin le 17/12 : « oui c bien ») :
// §3.1 UN bouton « ＋ Créer une séance », le même choix en 4 groupes depuis l'Accueil, Séances et le Journal ;
// §3.2 Accueil : une seule carte pour créer, au plus 7 blocs ; §5 : au plus 7 choix visibles par groupe, à 360 px.
// Vrai serveur, vrais écrans, téléphone 360 × 800.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv();
await new Client(env).register('Rangeur');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const GROUPS = ['Vite', 'Avec l’app', 'Partir d’une séance', 'Moi-même'];
const OLD_NAMES = /Nouvelle séance|Créer ma séance|Faire la séance du jour|Me proposer une séance/;

/** §5 : les choix visibles d'une zone (boutons, liens, champs) : ceux qui ont une taille à l'écran. */
const visibleChoices = (page, sel) => page.locator(sel).evaluateAll((roots) => roots.map((r) => [...r.querySelectorAll('button, a[href], input:not([type=hidden]), select, textarea, summary, [role=button]')]
  .filter((x) => { const b = x.getBoundingClientRect(), st = getComputedStyle(x); return b.width > 0 && b.height > 0 && st.visibility !== 'hidden' && !x.closest('[data-date-grid]'); }).length)); // les 7 jours de « Ma semaine » sont un calendrier, pas une liste de choix

try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Rangeur'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; (await import('/ui.js')).closeSheet(); });
  const goTo = async (hash, ready) => { await page.evaluate(async (hs) => { (await import('/ui.js')).closeSheet(); location.hash = hs; }, hash); await page.waitForSelector(ready); };
  /** Ouvre le choix depuis l'écran courant et le décrit : groupes, choix de chaque groupe. */
  const openChoice = async () => {
    const btn = page.locator('#main [data-act=newChoose]', { hasText: '＋ Créer une séance' });
    assert.equal(await btn.count(), 1, 'un seul bouton « ＋ Créer une séance » sur l’écran');
    await btn.click(); await page.waitForSelector('#sheet [data-create-group]');
    return page.locator('#sheet [data-create-group]').evaluateAll((gs) => gs.map((g) => [g.dataset.createGroup, [...g.querySelectorAll('[data-create-choice]')].map((b) => `${b.dataset.act}${b.dataset.id ? '/' + b.dataset.id : ''} ${b.querySelector('b').textContent}`)]));
  };
  const seen = {};
  await step('Accueil : « ＋ Créer une séance » ouvre le choix en 4 groupes (au plus 7 choix chacun)', async () => {
    await goTo('#/home/dash', '#main [data-home-block]');
    seen.home = await openChoice();
    assert.deepEqual(seen.home.map(([g]) => g), GROUPS);
    for (const [g, rows] of seen.home) assert.ok(rows.length >= 2 && rows.length <= 7, `${g} : ${rows.length} choix`);
    for (const n of (await visibleChoices(page, '#sheet [data-create-group]'))) assert.ok(n <= 7, `${n} choix visibles dans un groupe`);
    const all = seen.home.flatMap(([, r]) => r).join(' | ');
    for (const w of ['Séance express', 'Séance du jour', 'Pas à pas', 'Je règle chaque étape', 'Décrire mon envie', 'Séance toute prête', 'Séance partagée', 'Fusionner deux séances', 'Page blanche', 'Coller un texte', 'Séance à plusieurs']) assert.ok(all.includes(w), w);
  });
  await step('Séances et Journal : le même bouton ouvre exactement le même choix', async () => {
    await goTo('#/library/home', '#main [data-act=newChoose]'); seen.library = await openChoice();
    await goTo('#/progress/journal', '#main form[data-submit=jnote]'); seen.journal = await openChoice();
    assert.deepEqual(seen.library, seen.home); assert.deepEqual(seen.journal, seen.home);
    await goTo('#/library/seances', '#main [data-act=newChoose]'); assert.deepEqual(await openChoice(), seen.home, 'Mes séances : le même choix');
  });
  await step('aucun des anciens noms (« Nouvelle séance », « Créer ma séance »…) sur ces écrans', async () => {
    for (const [hash, ready] of [['#/home/dash', '#main [data-home-block]'], ['#/library/home', '#main [data-act=newChoose]'], ['#/library/seances', '#main [data-act=newChoose]'], ['#/progress/journal', '#main form[data-submit=jnote]']]) {
      await goTo(hash, ready); assert.doesNotMatch(await page.locator('#main').innerText(), OLD_NAMES, hash);
    }
  });
  await step('Accueil : au plus 7 blocs, une seule carte pour créer, au plus 7 choix par bloc', async () => {
    await goTo('#/home/dash', '#main [data-home-block]');
    const blocks = await page.locator('#main [data-home-block]').evaluateAll((bs) => bs.filter((b) => b.getBoundingClientRect().height > 0).map((b) => b.dataset.homeBlock));
    assert.ok(blocks.length <= 7, `${blocks.length} blocs : ${blocks}`);
    assert.equal(blocks.filter((b) => b === 'create').length, 1);
    assert.equal(await page.locator('#main .express').count(), 0, 'la séance express est dans le choix, plus une 2e carte');
    for (const n of (await visibleChoices(page, '#main [data-home-block]'))) assert.ok(n <= 7, `${n} choix dans un bloc`);
    assert.ok(blocks.includes('shortcuts') && blocks.includes('next'), String(blocks));
    assert.equal(await page.locator('#main [data-home-block=shortcuts] [data-act=homeDetails]').count(), 1, '« Tout l’accueil » dans les raccourcis');
  });
  await step('Vite › « Séance express » : les gros boutons de sport (≥ 44 px), puis « Commencer »', async () => {
    await openChoice(); await page.click('#sheet [data-create-choice][data-act=xpChoose]');
    await page.waitForSelector('#sheet .express [data-act=xpSport]');
    for (const hgt of await page.locator('#sheet [data-act=xpSport]').evaluateAll((b) => b.map((x) => x.getBoundingClientRect().height))) assert.ok(hgt >= 44, `bouton de ${hgt} px`);
    await page.locator('#sheet [data-act=xpSport]').first().click(); await page.waitForSelector('#sheet [data-act=xpGo]');
  });
  await step('les anciennes adresses mènent toujours au bon écran ; « Tout l’accueil » garde le reste', async () => {
    await goTo('#/library/climbplan', '#main .steps');
    await goTo('#/home/dash', '#main [data-act=homeDetails]'); await page.click('#main [data-act=homeDetails]');
    await page.waitForSelector('#main [data-act=homeSimple]');
    await page.click('#main [data-act=homeSimple]'); await page.waitForSelector('#main [data-home-block=create]');
  });
  assert.deepEqual(errors, []);
  console.log(`\n${count} étapes rangement n° 2 (créer une séance, accueil) OK`);
} finally { await browser.close(); srv.server.close(); }
