// tests/propositions-e2e.mjs — 24/12/2026 : Administration › Modifier le site › « Propositions », vrai écran à 360 px.
// Quatre vues, choisir une version, une partie, commenter, voir dans la vraie page, sans réseau, copier et reprendre.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' });
const admin = new Client(env); await admin.register('ChefPlan');
assert.equal((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const serveur = async () => (await admin.get('/api/admin/propositions')).data.etat;
async function attendre(f, quoi) { for (let i = 0; i < 60; i++) { if (await f()) return; await new Promise((r) => setTimeout(r, 150)); } assert.fail(quoi); }
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: srv.base }).catch(() => {});
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'ChefPlan'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] [type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.helpLevel = 'expert'; });
  const large = async (n) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `débordement : ${n}`), shot = (n) => (process.env.SHOTS ? page.screenshot({ path: `${process.env.SHOTS}/s-${n}.png` }) : null);
  await step('s’ouvre depuis « Modifier le site », quatre vues sans débordement, boutons assez grands', async () => {
    await page.evaluate(() => { location.hash = '#/settings/aEdit'; }); await page.click('[data-act=setSub][data-id=propositions]'); await page.waitForSelector('[data-idee]');
    for (const v of ['une', 'liste', 'colonnes', 'carte']) {
      await page.click(`[data-vue="${v}"]`); await page.waitForSelector(`[data-propositions="${v}"]`); await large(v); await shot(v);
      assert.deepEqual(await page.locator('.prp button:visible').evaluateAll((l) => l.map((b) => [b.innerText, b.getBoundingClientRect().height, b.getBoundingClientRect().width]).filter(([, h, w]) => h < 31.5 || w < 40)), [], v);
    }
    await page.click('[data-vue="une"]');
  });
  await step('choisir une version, commenter, répondre : gardé sur le serveur et relu', async () => {
    const id = await page.locator('[data-idee]').getAttribute('data-idee'); await page.click('[data-choisir="B"]'); await page.fill('[data-champ="c"]', 'Garde <b>simple</b>'); await page.click('[data-rep="oui"]');
    await attendre(async () => (await serveur()).rep[id]?.c === 'Garde <b>simple</b>' && (await serveur()).rep[id].d === 'oui', 'réponse envoyée'); assert.equal((await serveur()).rep[id].v, 'B');
    await page.reload(); await page.waitForSelector('[data-idee]'); assert.match(await page.locator('[data-bilan]').innerText(), /^1 décidée/);
  });
  await step('garder seulement une partie, puis annuler', async () => {
    for (let i = 0; i < 12 && !(await page.locator('[data-part]').count()); i++) await page.click('[data-suivante]');
    await page.locator('[data-part]').first().click(); assert.equal(await page.locator('[data-rep="partie"]').getAttribute('aria-pressed'), 'true');
    await page.click('[data-outil="annuler"]'); assert.equal(await page.locator('[data-rep="partie"]').getAttribute('aria-pressed'), 'false');
  });
  await step('« Voir dans le vrai site » marche pour chaque idée, puis revient à la même idée', async () => {
    await page.click('[data-vue="liste"]'); const ids = await page.locator('[data-ligne]').evaluateAll((l) => l.map((x) => x.dataset.ligne)); assert.ok(ids.length >= 15);
    for (const id of ids) {
      await page.click('[data-vue="liste"]'); await page.locator(`[data-ligne="${id}"] > button`).click(); await page.locator('[data-essayer="A"]').click(); await page.waitForSelector(`[data-apercu="${id}"]`, { timeout: 8000 });
      assert.doesNotMatch(page.url(), /propositions$/, id); await large(`aperçu ${id}`); if (id === ids[0]) await shot('apercu');
      await page.evaluate(async () => { (await import('/state.js')).render(); }); await page.waitForSelector(`[data-apercu="${id}"]`); assert.equal(await page.locator('[data-apercu]').count(), 1, `${id} : un seul aperçu, même quand la page se redessine`);
      if (id === ids[1]) { await page.locator('[data-apercu] button:has-text("Version B")').click(); await page.click('[data-ap-rep="tard"]'); await page.waitForSelector(`[data-idee="${id}"]`); await attendre(async () => (await serveur()).rep[id]?.v === 'B', 'réponse donnée depuis la vraie page'); } else await page.click('[data-ap-retour]');
      await page.waitForSelector(`[data-idee="${id}"]`);
    }
  });
  await step('sans réseau : gardé sur l’appareil, envoyé au retour', async () => {
    const id = await page.locator('[data-idee]').getAttribute('data-idee'); await ctx.setOffline(true); await page.click('[data-rep="non"]'); await page.waitForSelector('[data-statut]:has-text("Gardé sur cet appareil")');
    await ctx.setOffline(false); await attendre(async () => (await serveur()).rep[id]?.d === 'non', 'envoyée au retour du réseau');
  });
  await step('ajouter mon idée, copier mes choix, les reprendre', async () => {
    await page.click('[data-outil="ajouter"]'); await page.fill('[data-mien-titre]', 'Un défi entre amis'); await page.click('[data-mien-ok]'); assert.equal(await page.locator('[data-idee] h2').innerText(), 'Un défi entre amis');
    await page.click('[data-outil="copier"]'); const t = await page.locator('[data-resume]').inputValue(); assert.match(t, /IDEES1:/);
    await page.click('[data-outil="reprendre"]'); await page.fill('[data-code]', t); await page.click('[data-code-ok]'); await page.waitForSelector('text=Choix repris');
  });
  assert.deepEqual(errors, [], 'aucune erreur dans la page');
  console.log(`Propositions : ${count} étapes réussies.`);
} catch (e) { console.error(e); process.exitCode = 1; } finally { await browser.close(); await srv.close?.(); }
process.exit(process.exitCode || 0);
