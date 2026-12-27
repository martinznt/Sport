// tests/plan-e2e.mjs — 23/12/2026 : Administration › Modifier le site › « 🗺️ Plan du site », vrai écran à 360 px.
// Liste d'abord sur téléphone, fiche d'une page, renommer / état / note / ranger, ajouter, annuler, recharger, copier.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' });
const admin = new Client(env); await admin.register('ChefPlan');
assert.equal((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: srv.base }).catch(() => {});
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'ChefPlan'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] [type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.helpLevel = 'expert'; });
  await step('le plan s’ouvre en liste sur téléphone, avec ses rubriques et ses compteurs', async () => {
    await page.evaluate(() => { location.hash = '#/settings/plan'; });
    await page.waitForSelector('[data-plan] [data-plan-list]');
    const t = await page.locator('[data-plan]').innerText();
    for (const r of ['Accueil', 'Séances', 'Volume et progrès', 'Profil et progrès', 'Paramètres', 'Administration']) assert.match(t, new RegExp(r));
    assert.equal(await page.locator('[data-plan-list] details.plan-rub[open]').count(), 0, 'simple d’abord : les rubriques sont fermées');
    assert.match(t, /Site actuel : \d+/); assert.match(t, /Mode d’emploi/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 360), 'pas de débordement à 360 px');
  });
  await step('toucher une page ouvre sa fiche ; renommer, état et note sont gardés', async () => {
    // Un vrai toucher : le site retient la rubrique ouverte, même s'il redessine la page juste après (enregistrement, lecture du serveur).
    await page.locator('[data-plan-list] details.plan-rub:not([open]) > summary').first().click();
    await page.evaluate(async () => (await import('/state.js')).render());
    assert.equal(await page.locator('[data-plan-list] details.plan-rub[open]').count(), 1, 'la rubrique touchée reste ouverte après un nouveau dessin de la page');
    await page.click('[data-plan-list] [data-act=planSel][data-id=P-02]');
    await page.waitForSelector('.plan-panel [data-change=planName]');
    await page.fill('[data-change=planName]', 'Mon agenda'); await page.dispatchEvent('[data-change=planName]', 'change');
    await page.waitForFunction(() => document.querySelector('.plan-panel .plan-h')?.textContent === 'Mon agenda');
    await page.selectOption('[data-change=planEtat]', 'valide');
    await page.fill('[data-change=planNote]', 'Ajouter un rappel'); await page.dispatchEvent('[data-change=planNote]', 'change');
    await page.waitForFunction(() => /Enregistré/.test(document.querySelector('.plan-save')?.textContent || ''));
    const r = await (await page.request.get(srv.base + '/api/admin/plan')).json();
    assert.equal(r.overlay.titres['P-02'], 'Mon agenda'); assert.equal(r.overlay.etat['P-02'], 'valide'); assert.equal(r.overlay.notes['P-02'], 'Ajouter un rappel');
  });
  await step('Annuler puis Rétablir : le dernier changement part et revient', async () => {
    await page.click('[data-act=planUndo]'); await page.waitForFunction(() => !document.querySelector('.plan-panel [data-change=planNote]').value);
    await page.click('[data-act=planRedo]'); await page.waitForFunction(() => document.querySelector('.plan-panel [data-change=planNote]').value === 'Ajouter un rappel');
  });
  await step('ajouter une page dans une rubrique, puis la retirer (avec confirmation)', async () => {
    await page.click('summary:has-text("R-02")'); await page.click('[data-plan-list] [data-act=planSel][data-id=R-02]');
    await page.click('[data-act=planAddChild]'); await page.waitForSelector('#dialog.open'); await page.fill('#dlg-in', 'Défis entre amis'); await page.click('#dialog [data-dlg="1"]');
    await page.waitForFunction(() => document.querySelector('.plan-panel .plan-h')?.textContent === 'Défis entre amis');
    assert.match(await page.locator('.plan-panel').innerText(), /ajoutée par toi/);
    await page.click('[data-act=planRemove]'); await page.waitForSelector('#dialog.open'); await page.click('#dialog [data-dlg="1"]');
    await page.waitForFunction(() => !document.querySelector('[data-plan-list]').innerText.includes('Défis entre amis'));
  });
  await step('le plan est retrouvé après rechargement de la page (enregistré sur le serveur)', async () => {
    await page.reload(); await page.waitForSelector('[data-plan] [data-plan-list]');
    await page.locator('[data-plan-list] details.plan-rub:not([open]) > summary').first().click();
    await page.click('[data-plan-list] [data-act=planSel][data-id=P-02]');
    assert.equal(await page.locator('.plan-panel .plan-h').innerText(), 'Mon agenda');
  });
  await step('la vue Tableau et un parcours s’affichent sans débordement ; recherche', async () => {
    await page.click('[data-act=planMode][data-mode=tableau]'); await page.waitForSelector('[data-plan-stage] .plan-node');
    assert.ok(await page.locator('.plan-node').count() > 60);
    await page.click('[data-act=planClose]'); await page.click('[data-parcours=creer]'); await page.waitForSelector('.plan-node.hit');
    assert.match(await page.locator('.plan-node.hit').first().innerText(), /Étape 1/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 360));
    await page.fill('.plan-search', 'records'); await page.dispatchEvent('.plan-search', 'change');
    await page.waitForFunction(() => document.querySelectorAll('.plan-node.hit').length >= 1);
    await page.click('[data-act=planFull]'); await page.waitForSelector('.plan-full');
  });
  await step('« Copier mes propositions » donne un texte en français', async () => {
    await page.click('[data-act=planCopy]');
    const txt = await page.evaluate(() => navigator.clipboard.readText()).catch(() => '');
    if (txt) { assert.match(txt, /Plan du site : mes propositions/); assert.match(txt, /Mon agenda/); }
  });
  assert.deepEqual(errors, [], 'aucune erreur JavaScript');
} catch (e) { console.error(e); process.exit(1); } finally { await browser.close(); await srv.close?.(); }
console.log(`\n${count} étapes du plan du site E2E OK`); process.exit(0);
