// 11/12/2026 — chaque résultat de la recherche (🔍) mène vraiment à sa page et à son réglage, même après les
// rangements (Compte simplifié, Profil en 3 groupes, icône dans Administration). Compte administrateur : tout est visible.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
import { FEATURE_INDEX, SETTINGS_INDEX } from '../public/finder.js';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' }), account = new Client(env); await account.register('Chercheur');
assert.equal((await account.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const now = Date.now();
assert.equal((await account.post('/api/items', { changes: [
  { c: 'config', id: 'main', u: now, d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } },
  { c: 'activity', id: 'act-strength', u: now, d: { preset: 'strength', label: 'Musculation', archived: false } },
  { c: 'activity', id: 'act-climbing_boulder', u: now, d: { preset: 'climbing_boulder', label: 'Bloc', archived: false } },
] })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Chercheur'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
  const broken = [], entries = [...SETTINGS_INDEX, ...FEATURE_INDEX].filter((e) => e.to && e.sel);
  for (const e of entries) {
    const [tab, sub] = e.to.split('/');
    await page.evaluate(async ([t, s]) => { const { go, closeSheet } = { ...(await import('/state.js')), ...(await import('/ui.js')) }; closeSheet?.(); go(t, s); }, [tab, sub]);
    const found = await page.waitForFunction((sel) => { const el = document.querySelector('#main ' + sel); if (!el) return false; el.closest('details')?.setAttribute('open', ''); return true; }, e.sel, { timeout: 2500 }).then(() => true, () => false);
    // Notifications : la case n'existe que si le navigateur gère les notifications (Chromium sans affichage : non).
    const pushMissing = e.sel.includes('remOn') && await page.evaluate(() => !('PushManager' in window) || Notification.permission === 'denied' || !!document.querySelector('#main .card')?.textContent.match(/ne gère pas|bloquées/));
    if (!found && !pushMissing) broken.push(`${e.title} → ${e.to} ${e.sel}`);
  }
  assert.deepEqual(broken, [], 'résultats de recherche qui ne mènent nulle part');
  assert.deepEqual(errors, []);
  console.log(`  ✓ ${entries.length} résultats de recherche vérifiés : chacun mène à son réglage`);
  console.log('\n1 étape recherche → bon endroit E2E OK');
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
