// S8 (11/12/2026) — vrais clics : l'admin coupe l'assistant pour un membre et règle les nouveaux comptes, sans IA ni code.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' }), admin = new Client(env), member = new Client(env);
await admin.register('ChefS8'); assert.equal((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const M = (await member.register('MembreS8')).data.user.id;
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const page = await (await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' })).newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'ChefS8'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok' && S.user?.isAdmin; });
  await step('Comptes et rôles : couper l’assistant pour un membre en une case', async () => {
    await page.evaluate(() => { location.hash = '#/settings/users'; });
    const box = page.locator(`#user-blocks input[data-id="${M}"][data-k=ai]`); await box.waitFor();
    assert.equal(await box.isChecked(), false); await box.check();
    // Attendre la fin de l'enregistrement (message affiché) : la page est redessinée juste après.
    await page.waitForFunction(async (id) => (await import('/global.js')).globalItems().some((g) => g.kind === 'block' && g.id === id && g.data?.ai), M);
    await page.waitForFunction((id) => document.querySelector(`#user-blocks input[data-id="${id}"][data-k=ai]`)?.checked, M);
    const r = await member.post('/api/ai/chat', { messages: [{ role: 'user', content: 'Bonjour' }] });
    assert.equal(r.status, 403); assert.match(r.data.error, /désactivé l’assistant/);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, 'rien ne dépasse à 360 px');
  });
  await step('Réglages des nouveaux comptes : enregistrés puis reçus par un compte créé ensuite', async () => {
    await page.click('nav.adm-toc [data-id=defaults]'); await page.waitForSelector('#adm-defaults details[open]'); // la section est un bandeau à dérouler
    await page.selectOption('#new-account-defaults select[name=units]', 'imperial'); await page.fill('#new-account-defaults input[name=defaultMinutes]', '50');
    await page.click('#new-account-defaults button[type=submit]');
    await page.waitForFunction(async () => (await import('/global.js')).globalItems().some((g) => g.kind === 'defaults' && g.data?.settings?.units === 'imperial'));
    const fresh = new Client(env); await fresh.register('NouveauS8');
    const s = (await fresh.get('/api/settings')).data.settings; assert.equal(s.units, 'imperial'); assert.equal(s.defaultMinutes, 50);
  });
  assert.deepEqual(errors, []);
  console.log(`\n${count} étapes administration sans IA (S8) E2E OK`);
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
