// Rangement n° 2, étape 2 (plan docs/verification/RANGEMENT_2.md, validé par Martin le 17/12) :
// §3.6 Paramètres › Affichage en 6 rubriques, une page chacune ; §3.5 Profil › Mon corps en 5 rubriques, une seule liste
// de muscles par page ; §5 : au plus 7 choix visibles par groupe, à 360 px ; anciennes adresses toujours valables.
// Vrai serveur, vrais écrans, téléphone 360 × 800.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv();
await new Client(env).register('Rangeuse');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const DISPLAY = [['dTheme', 'Clair ou sombre et taille du texte'], ['dA11y', 'Accessibilité'], ['dColors', 'Couleurs et ambiance'], ['dMien', 'À ma façon'], ['dHelp', 'Aide et unités'], ['session', 'Pendant la séance'], ['dLayout', 'Organiser mes écrans']];
// 27/12 (maquette choisie par Martin) : les rubriques s'ouvrent sur place, dans Mon corps ; « Mes préférences » garde son adresse.
const BODY = [['bMeasures', 'Mesures et courbes'], ['photos', 'Photos et avant / après'], ['bForm', 'Ma forme'], ['bPain', 'Douleurs à ménager'], ['bChange', 'Ce que je veux changer'], ['bilan', 'Bilan et tests guidés']];

/** §5 : tous les choix visibles de la page (hors « ‹ Retour » et « Visite de cette page », en haut de chaque écran) sont rangés dans un groupe, et chaque groupe en a au plus 7. */
const audit = (page) => page.evaluate(() => {
  const SEL = 'button, a[href], input:not([type=hidden]), select, textarea, summary, [role=button]';
  const vis = (x) => { const b = x.getBoundingClientRect(), st = getComputedStyle(x); return b.width > 0 && b.height > 0 && st.visibility !== 'hidden'; };
  const main = document.querySelector('#main'), choices = [...main.querySelectorAll(SEL)].filter(vis).filter((x) => !x.closest('.subhead, .pagetour'));
  const loose = choices.filter((x) => !x.closest('[data-choice-group]')).map((x) => (x.textContent || x.name || x.outerHTML).trim().slice(0, 60));
  const groups = [...main.querySelectorAll('[data-choice-group]')].map((g) => [g.dataset.choiceGroup, [...g.querySelectorAll(SEL)].filter(vis).filter((x) => x.closest('[data-choice-group]') === g).length]);
  return { loose, groups, total: choices.length };
});
const checkPage = async (page, label) => {
  const r = await audit(page);
  assert.deepEqual(r.loose, [], `${label} : choix hors groupe`);
  for (const [g, n] of r.groups) assert.ok(n <= 7, `${label} › ${g} : ${n} choix visibles`);
  return r;
};

try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Rangeuse'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'], goals: ['muscle'] }); S.settings.onboarded = true; (await import('/ui.js')).closeSheet(); });
  const goTo = async (hash, ready) => { await page.evaluate(async (hs) => { (await import('/ui.js')).closeSheet(); location.hash = hs; }, hash); await page.waitForSelector(ready); };
  const rows = (sel) => page.locator(sel).evaluateAll((bs) => bs.map((b) => [b.dataset.id, b.querySelector('b').textContent.trim()]));

  await step('Affichage : 6 rubriques, dans l’ordre du plan, et rien d’autre à toucher', async () => {
    await page.evaluate(async () => { const g = (await import('/global.js')).globalItems(); let l = g.find((x) => x.kind === 'layout' && x.id === 'default'); if (!l) { l = { kind: 'layout', id: 'default', data: { pages: {}, off: {} } }; g.push(l); } l.data = { ...l.data, pages: { ...(l.data.pages || {}), formes: [{ id: 'display', as: 'big' }] } }; }); await goTo('#/settings/display', '#main [data-display-band] [data-act=dispBand][data-id=dTheme]');
    assert.deepEqual(await page.locator('#main [data-display-band] [data-act=dispBand]').evaluateAll((bs) => bs.map((b) => [b.dataset.id, b.querySelector('b').textContent.trim()])), DISPLAY, 'bandeau : les 7 rubriques dans l’ordre');
    assert.ok(await page.locator('#main [data-display-band-body=dTheme] [data-act=a11ySize]').count() >= 1, 'le réglage s’ouvre sous le bandeau');
  });
  await step('Affichage : chaque rubrique ouvre sa page, avec « ‹ Affichage » pour revenir, au plus 7 choix par groupe', async () => {
    const want = { dMien: ['[data-mien=dessins]', '[data-mien=moments]'], dTheme: ['[data-act=appear][data-k=mode]', '[data-act=a11ySize]'], dA11y: ['[data-act=a11ySet][data-k=easy]', '[data-act=a11ySet][data-k=cb]'], dColors: ['[data-act=appear][data-k=vibe]', '[data-act=appearColor]', 'input[name=season]'],
      dHelp: ['select[name=helpLevel]', 'select[name=units]', 'select[name=pace]'], session: ['input[name=voice]', 'input[name=defaultRest]'], dLayout: ['[data-act=layEditAt]', '[data-act=layReset]'] };
    for (const [id, title] of DISPLAY) {
      await goTo('#/settings/display', `#main [data-act=dispBand][data-id=${id}]`); await page.click(`#main [data-act=dispBand][data-id=${id}]`);
      await page.waitForSelector(`#main [data-display-band-body=${id}]`);
      for (const s of want[id]) assert.ok(await page.locator(`#main ${s}`).count() >= 1, `${id} : ${s}`);
      await checkPage(page, title);
    }
  });
  await step('Affichage : les réglages marchent toujours (thème clair, gros boutons, unités)', async () => {
    await goTo('#/settings/dTheme', '#main [data-act=appear][data-k=mode][data-v=light]'); await page.click('#main [data-act=appear][data-k=mode][data-v=light]');
    assert.equal(await page.evaluate(() => window.__sea.load().mode), 'light');
    await goTo('#/settings/dA11y', '#main [data-act=a11ySet][data-k=big]'); await page.click('#main [data-act=a11ySet][data-k=big]');
    assert.equal(await page.evaluate(() => window.__sea.load().big), 'on');
    await goTo('#/settings/dHelp', '#main select[name=units]'); await page.selectOption('#main select[name=units]', 'imperial');
    assert.equal(await page.evaluate(async () => (await import('/state.js')).S.settings.units), 'imperial');
    await page.selectOption('#main select[name=units]', 'metric');
  });
  await step('Mon corps : 6 rubriques, dans l’ordre du plan, au plus 7 choix par groupe', async () => {
    await goTo('#/profile/body', '#main [data-sujet=bMeasures]');
    assert.deepEqual(await page.locator('#main details[data-sujet]').evaluateAll((ds) => ds.map((d) => [d.dataset.sujet, d.querySelector('summary b').textContent.trim()])), BODY);
    assert.equal(await page.locator('#main details[data-sujet][open]').count(), 0, 'simple d’abord : tout est fermé');
    await checkPage(page, 'Mon corps');
  });
  await step('Mon corps : chaque rubrique s’ouvre sur place, une seule liste de muscles à la fois', async () => {
    const want = { photos: ['[data-act=baOpen]', '[data-act=photosOpen]'], bilan: ['[id^=bilan-]', '[data-act=perfAdd]'], bMeasures: ['[data-k=age]', '[data-k=weight]', '[data-act=weighIn]'], bForm: ['[data-k=fitness]', '[data-k=breath]', '[data-k=daily]'], bChange: ['[data-k=physique]'], bPain: ['form[data-submit=avoidSave]', '[data-act=painNew]'] };
    for (const [id, title] of BODY) {
      const box = `#main details[data-sujet=${id}]`;
      await goTo('#/profile/body', box); if (!await page.locator(`${box}[open]`).count()) await page.click(`${box} > summary`);
      await page.waitForSelector(`${box}[open]`); assert.equal(await page.locator('#main details[data-sujet][open]').count(), 1, 'une seule rubrique ouverte à la fois');
      for (const s of want[id]) assert.ok(await page.locator(`${box} ${s}`).count() >= 1, `${id} : ${s}`);
      const lists = await page.locator('#main [data-k=muscled], #main [data-k=physique]').evaluateAll((bs) => new Set(bs.filter((b) => b.checkVisibility()).map((b) => b.dataset.k)).size);
      assert.ok(lists <= 1, `${title} : ${lists} listes de muscles sur la même page`);
      await checkPage(page, title);
    }
  });
  await step('Mon corps : un choix touché est enregistré comme avant (aucune donnée ne change de forme)', async () => {
    await goTo('#/profile/bChange', '#main [data-k=physique][data-v=bras]'); await page.click('#main [data-k=physique][data-v=bras]');
    assert.deepEqual(await page.evaluate(async () => (await import('/state.js')).item('config', 'body')?.physique), ['bras']);
    await goTo('#/profile/bForm', '#main [data-k=muscled][data-v=dos]'); await page.click('#main [data-k=muscled][data-v=dos]');
    assert.deepEqual(await page.evaluate(async () => (await import('/state.js')).item('config', 'body')?.muscled), ['dos']);
  });
  await step('anciennes adresses : Préférences mène à « Mes préférences », Affichage et Mon corps s’ouvrent', async () => {
    await goTo('#/profile/prefs', '#main [data-act=saitTab][data-id=corrections]');
    assert.match(await page.locator('#main').innerText(), /Mes préférences d’exercices/); assert.match(await page.locator('#main h1').textContent(), /Ce que l’app sait de moi/); // 27/12, maquette : ses préférences sont dans « Corrections »
    await goTo('#/settings/display', '#main [data-act=dispBand][data-id=dColors]'); await goTo('#/profile/body', '#main [data-sujet=bPain]');
    for (const [id] of BODY.filter(([k]) => k !== 'photos')) { await goTo(`#/profile/${id}`, '#main .subhead'); assert.equal(await page.evaluate(() => location.hash), `#/profile/${id}`, 'l’ancienne adresse marche toujours'); }
  });
  await step('Notifications : le lien « Icône des notifications » ne mène plus à une page où elle n’est pas', async () => {
    await goTo('#/settings/notifs', '#main [data-act=notifOpen]');
    assert.equal(await page.locator('#main [data-spot="#notification-icons"][data-to="settings/display"]').count(), 0);
  });
  assert.deepEqual(errors, [], 'aucune erreur JavaScript');
  console.log(`rangement2-etape2-e2e : ${count} étapes OK`);
} finally { await browser.close(); srv.server.close(); }
