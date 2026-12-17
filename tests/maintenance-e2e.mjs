// Mode maintenance dans un vrai navigateur : écran pour un visiteur, entrée administrateur, ouverture des réglages, arrêt.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'Adm1n-Secret!' });
const adm = new Client(env); await adm.register('chefadmin'); await adm.post('/api/admin/activate', { password: 'Adm1n-Secret!' });
await adm.post('/api/items', { changes: [{ c: 'config', id: 'main', u: Date.now(), d: { setupDone: true, tourDone: true, asked: ['acts','place','minutes','perWeek','goal','avoid'] } }] });
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const context = await browser.newContext({ viewport: { width: 360, height: 700 }, serviceWorkers: 'block' }), page = await context.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
const step = async (n, f) => { await f(); console.log('  ✓', n); };
assert.equal((await adm.post('/api/admin/maintenance-mode', { action: 'start', message: 'Mise à jour en cours, retour vite.' })).status, 200);
await step('un visiteur voit l’écran de maintenance, sans le site', async () => {
  await page.goto(srv.base + '/'); await page.waitForSelector('text=Mise à jour en cours');
  assert.ok(await page.locator('text=Mise à jour en cours, retour vite.').count());
  assert.ok(await page.locator('text=Me prévenir quand le site est disponible').count());
  assert.equal(await page.locator('text=Créer mon compte gratuit').count(), 0);
  assert.equal(await page.locator('details.how').evaluate((d) => d.open), false, 'le bloc administrateur reste fermé tant qu’on ne l’ouvre pas');
});
// 8.47.0 (décision de Martin du 16/12, A1) : un compte administrateur entre en se connectant, sans mot de passe
// administrateur ; ce mot de passe n'est plus demandé qu'à un compte connecté qui n'est pas administrateur.
await step('mauvais mot de passe du compte : refusé, message clair ; plus de champ « mot de passe administrateur » à la connexion', async () => {
  await page.locator('summary:has-text("Je suis administrateur")').click();
  assert.equal(await page.locator('input[name=admin]').count(), 0);
  await page.fill('input[name=username]', 'chefadmin'); await page.fill('input[name=password]', 'faux-mdp');
  await page.click('button:has-text("Entrer")'); await page.waitForSelector('text=Pseudo ou mot de passe incorrect');
  assert.equal(await page.inputValue('input[name=username]'), 'chefadmin', 'le pseudo tapé reste après l’erreur');
});
await step('bon mot de passe du compte : le site s’ouvre et les réglages de maintenance sont accessibles', async () => {
  await page.fill('input[name=password]', 'motdepasse1'); await page.click('button:has-text("Entrer")');
  await page.waitForFunction(() => document.querySelector('main') && !document.body.innerText.includes('Mise à jour en cours'), null, { timeout: 15000 });
  await page.evaluate(() => { location.hash = '#/settings/maintMode'; });
  await page.waitForSelector('text=Maintenance EN COURS');
  await page.screenshot({ path: process.env.SHOT || '/tmp/maint-admin.png' });
});
await step('A1 : le même administrateur déjà connecté sur un autre appareil entre directement, sans rien saisir', async () => {
  const other = await browser.newContext({ viewport: { width: 360, height: 700 }, serviceWorkers: 'block' });
  const p0 = await other.newPage(); await p0.goto(srv.base + '/'); await p0.waitForSelector('text=Mise à jour en cours');
  assert.equal(await p0.evaluate(async () => (await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: 'chefadmin', password: 'motdepasse1' }) })).status), 200); await p0.close();
  const p2 = await other.newPage(); p2.on('pageerror', (e) => errors.push(e.message)); await p2.goto(srv.base + '/');
  await p2.waitForSelector('nav.tabs'); assert.equal(await p2.locator('text=Mise à jour en cours').count(), 0);
  await other.close();
});
await step('arrêt depuis les réglages', async () => {
  await page.click('button:has-text("Arrêter sans notification")'); await page.waitForSelector('text=Site ouvert à tous');
  assert.equal((await new Client(env).get('/api/maintenance/status')).data.on, false);
});
assert.deepEqual(errors, []);
await browser.close(); await srv.close?.(); console.log('\n5 étapes navigateur OK'); process.exit(0);
