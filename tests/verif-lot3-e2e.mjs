// V7 lot 3 (17/12/2026) — rangement validé par Martin (V3, Q4 « tout tout de suite »). Constats de
// docs/verification/CONSTATS.md : C-10 à C-13, C-15, C-17 à C-21, C-22 à C-25, C-26, C-09, C-30.
// Vrais écrans, vrai serveur, téléphone 360 px. Chaque étape échoue sur la branche du lot 2.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' }), member = new Client(env), admin = new Client(env);
await member.register('LotTrois');
await admin.register('ChefTrois'); assert.equal((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
async function open(name, isAdmin = false) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' });
  const page = await ctx.newPage(), errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', name); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async (a) => { const { S } = await import('/state.js'); return S.loaded && (!a || (S.sync === 'ok' && S.user?.isAdmin)); }, isAdmin);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; });
  return { ctx, page, errors };
}
/** Va à une adresse et attend l'adresse finale (une ancienne adresse mène à la nouvelle). */
const goTo = async (page, from, to = from) => { await page.evaluate((x) => { location.hash = x; }, from); await page.waitForFunction((x) => location.hash === x, to, { timeout: 5000 }); await page.waitForTimeout(250); };
const text = (page) => page.locator('main').innerText();
const rows = (page) => page.locator('main .setrow b, main .tile b').allInnerTexts();

try {
  const { ctx, page, errors } = await open('LotTrois');
  await step('C-10, C-23 : « Records et mesures » est dans le menu de Profil (S23) ; l’ancienne adresse de Progrès y mène', async () => {
    await goTo(page, '#/progress/summary', '#/profile/training');
    await goTo(page, '#/profile/activities', '#/profile/activities'); assert.ok((await rows(page)).some((x) => /Records et mesures/.test(x)), 'entrée dans Mes sports (27/12 : un sujet, tout dedans)');
    await page.click('main [data-act=profSub][data-id=perfs]'); await page.waitForFunction(() => location.hash === '#/profile/perfs'); await page.waitForTimeout(250);
    assert.match(await page.locator('main h1').textContent(), /Records et mesures/);
    await goTo(page, '#/progress/records', '#/profile/perfs');
    assert.equal(await page.locator('nav.tabs [data-id=progress]').count(), 0, 'plus d’onglet Progrès');
  });
  await step('ancienne adresse de Progrès : un redessin au même moment (synchronisation) ne change pas la page d’arrivée', async () => {
    for (const [de, vers] of [['records', 'perfs'], ['bilan', 'bilan'], ['analyse', 'analyse']]) {
      const fin = await page.evaluate(async (x) => {
        const { render } = await import('/state.js');
        // La synchronisation redessine la page entre l'arrivée sur l'ancienne adresse et le départ vers la nouvelle.
        await new Promise((ok) => { addEventListener('hashchange', () => { render(); render(); ok(); }, { once: true }); location.hash = `#/progress/${x}`; });
        await new Promise((ok) => setTimeout(ok, 400)); return location.hash;
      }, de);
      assert.equal(fin, `#/profile/${vers}`);
    }
  });
  await step('C-24, C-13 : le bilan physique et ses tests guidés sont dans « Profil et progrès », à une seule adresse', async () => {
    await goTo(page, '#/progress/bilan', '#/profile/bilan'); await page.waitForSelector('main [data-act=bilanRun]');
    assert.ok(await page.locator('main .medical-note').isVisible(), 'avertissement de santé');
    await goTo(page, '#/profile/perfs'); assert.doesNotMatch(await text(page), /Faire les tests guidés|tests simples pour connaître ton niveau/, 'pas de 2e bouton de tests dans Records');
    assert.equal(await page.locator('main [data-act=progSub][data-id=bilan]').count(), 1, 'un lien vers le bilan depuis Records');
    await goTo(page, '#/profile/body'); assert.equal(await page.locator('main [data-sujet=bilan]').count(), 1, 'le bilan est dans Mon corps');
  });
  await step('C-25 : « Mon analyse », « Mes capacités » et « Pourquoi ces conseils » sont dans « Profil et progrès » ; les anciennes adresses y mènent', async () => {
    await goTo(page, '#/progress/analyse', '#/profile/analyse'); await goTo(page, '#/progress/map', '#/profile/map'); await goTo(page, '#/progress/understand', '#/profile/understand');
    await goTo(page, '#/progress/analyses', '#/profile/analyses'); assert.equal(await page.locator('main .subhead [data-act=profSub][data-id=analyse]').count(), 1, 'Tendances revient vers Mon analyse');
    await goTo(page, '#/profile/home'); assert.equal(await page.locator('main .sujet[data-id=analyse]').count(), 1, 'une seule entrée dans Profil');
  });
  await step('C-11 : « Mes phases » est seulement dans Séances', async () => {
    await goTo(page, '#/profile/phases', '#/library/phases'); assert.match(await page.locator('main h1').textContent(), /Mes phases/);
    await goTo(page, '#/library/moments', '#/library/phases');
    await goTo(page, '#/library/seances'); assert.equal(await page.locator('#main [data-act=libSub][data-id=phases]').count(), 1, 'entrée dans Séances › Mes séances'); assert.doesNotMatch(await text(page), /Profil › Mes phases/);
    await goTo(page, '#/profile/home'); assert.ok(!(await rows(page)).some((x) => /Mes phases/.test(x)), 'plus dans Profil');
  });
  await step('C-12 : le Journal a une seule adresse (historique et frise y mènent)', async () => {
    await goTo(page, '#/progress/history', '#/profile/journal'); await goTo(page, '#/progress/timeline', '#/profile/journal');
  });
  await step('C-15 : « Mettre à jour mon profil sportif » est dans Profil › Mes sports, plus sur l’accueil du Profil', async () => {
    await goTo(page, '#/profile/home'); assert.equal(await page.locator('main [data-act=setupAgain]').count(), 0);
    await goTo(page, '#/profile/activities'); assert.equal(await page.locator('main [data-act=setupAgain]').count(), 1);
  });
  await step('C-19, C-20 : noms clairs dans les Paramètres, le Profil et Séances (C-18)', async () => {
    await goTo(page, '#/settings/main'); const s = await rows(page);
    assert.ok(s.includes('Nouveautés et aide'), s.join(' | ')); assert.ok(s.includes('Mes données'), s.join(' | ')); await goTo(page, '#/settings/news'); assert.ok((await rows(page)).includes('Partager le site'));
    await goTo(page, '#/profile/journal'); assert.ok((await rows(page)).includes('Partager'));
    await goTo(page, '#/library/home'); const l = await rows(page);
    assert.ok(l.includes('Séances toutes prêtes'), l.join(' | ')); await goTo(page, '#/library/catalog'); for (const k of ['common', 'search']) assert.equal(await page.locator(`#main [data-act=libSub][data-id=${k}]`).count(), 1, k);
  });
  await step('C-22 : « Importer une activité » se fait dans Paramètres › Données ; Records n’a qu’un raccourci', async () => {
    await goTo(page, '#/profile/perfs'); assert.equal(await page.locator('main [data-act=importOpen]').count(), 0, 'pas de 2e fenêtre d’import');
    await goTo(page, '#/library/calculs'); assert.equal(await page.locator('main [data-act=importOpen]').count(), 0); await page.click('main [data-act=allGo][data-to="settings/integrations"]'); await page.waitForFunction(() => location.hash === '#/settings/integrations');
  });
  assert.deepEqual(errors, []); await ctx.close();

  const A = await open('ChefTrois', true);
  await step('C-17, C-21 et « Suspendre ou ouvrir le site » : noms sans doublon dans l’Administration', async () => {
    await goTo(A.page, '#/settings/aAI'); const ai = await A.page.locator('main nav.adm-toc .chip').allInnerTexts();
    assert.ok(ai.some((x) => /Essais de l’assistant/.test(x)) && !ai.some((x) => /Laboratoire/.test(x)), ai.join(' | '));
    await goTo(A.page, '#/settings/aEdit'); const t = await A.page.locator('main nav.adm-toc .chip').allInnerTexts();
    assert.ok(t.some((x) => /Annonces de mise à jour/.test(x)) && !t.some((x) => /Notifications de mise à jour/.test(x)), t.join(' | '));
    await goTo(A.page, '#/settings/aPeople'); assert.ok((await A.page.locator('main nav.adm-toc .chip').allInnerTexts()).some((x) => /Suspendre ou ouvrir le site/.test(x)));
  });
  await step('C-26 : l’icône de l’appli se règle dans Administration › Modifier le site', async () => {
    await goTo(A.page, '#/settings/aEdit'); assert.equal(await A.page.locator('main section#adm-siteicon').count(), 1);
    await goTo(A.page, '#/settings/display'); assert.doesNotMatch(await text(A.page), /icône de l’appli/i);
  });
  await step('C-09 : un administrateur renomme un bloc d’une page pour tout le monde', async () => {
    await goTo(A.page, '#/library/home'); await A.page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.layEditAt({ dataset: { to: 'library/home' } }); });
    await A.page.waitForSelector('[data-act=layName][data-id=r-catalog]');
    await A.page.click('[data-act=layName][data-id=r-catalog]'); await A.page.fill('#dialog.open #dlg-in', 'Mon livre de séances'); await A.page.click('#dialog.open [data-dlg="1"]');
    await A.page.click('[data-act=layPreview]'); await A.page.click('[data-act=laySave]');
    await A.page.click('[data-act=scopePick][data-id=all]');
    await A.page.waitForFunction(async () => { const { globalLayout } = await import('/global.js'); return globalLayout().pages?.library?.some((e) => e.id === 'r-catalog' && e.name === 'Mon livre de séances'); }, null, { timeout: 8000 });
    const m = await open('LotTrois'); await goTo(m.page, '#/library/home');
    assert.ok((await rows(m.page)).includes('Mon livre de séances'), 'le membre voit le nouveau nom'); await m.ctx.close();
  });
  await step('C-30 : « Remettre la mise en page d’origine pour tout le monde », avec confirmation', async () => {
    await goTo(A.page, '#/library/home'); await A.page.evaluate(async () => { const { ACT } = await import('/state.js'); ACT.layEditAt({ dataset: { to: 'library/home' } }); });
    await A.page.click('[data-act=layResetAll]');
    await A.page.click('#dialog.open [data-dlg="1"]'); await A.page.click('#dialog.open [data-dlg="1"]');
    await A.page.waitForFunction(async () => { const { globalLayout } = await import('/global.js'); return !Object.keys(globalLayout().pages || {}).length; }, null, { timeout: 8000 });
    const m = await open('LotTrois'); await goTo(m.page, '#/library/home');
    assert.ok(!(await rows(m.page)).includes('Mon livre de séances') && (await rows(m.page)).includes('Séances toutes prêtes'), 'nom d’origine revenu'); await m.ctx.close();
  });
  assert.deepEqual(A.errors, []); await A.ctx.close();
  console.log(`\n${count} étapes rangement (lot 3) E2E OK`);
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
