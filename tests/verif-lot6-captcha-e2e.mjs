// V7 lot 6 (17/12/2026) — S-4 : vérification anti-robot (Cloudflare Turnstile) sur l'écran de connexion, vrai serveur,
// téléphone 360 px. Le vrai script de Cloudflare n'est pas joignable ici : il est remplacé par un faux qui fait comme le
// widget documenté (il ajoute le champ caché « cf-turnstile-response »), et siteverify est imité selon la clé de test
// officielle (1x… passe). Ce test ne prouve donc pas que le vrai widget s'affiche : seulement que l'app le branche bien.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';

const PASS_SECRET = '1x0000000000000000000000000000000AA', PASS_SITEKEY = '1x00000000000000000000AA';
const realFetch = globalThis.fetch, seen = [];
globalThis.fetch = async (input, init) => {
  if (String(input?.url || input) === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') {
    const b = Object.fromEntries(init.body); seen.push(b);
    return new Response(JSON.stringify({ success: String(b.secret).startsWith('1x') && b.response === 'XXXX.DUMMY.TOKEN.XXXX' }), { headers: { 'Content-Type': 'application/json' } });
  }
  return realFetch(input, init);
};
const FAKE_WIDGET = `window.turnstile = { render(el, o) { if (o.sitekey !== ${JSON.stringify(PASS_SITEKEY)}) throw new Error('clé'); const i = document.createElement('input'); i.type = 'hidden'; i.name = 'cf-turnstile-response'; i.value = 'XXXX.DUMMY.TOKEN.XXXX'; el.append(i); window.__rendered = (window.__rendered || 0) + 1; } };`;

const browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
async function open(env) {
  const srv = await startServer(env), ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [], cf = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('https://challenges.cloudflare.com/**', (r) => { cf.push(r.request().url()); return r.fulfill({ contentType: 'text/javascript', body: FAKE_WIDGET }); });
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=register]');
  return { srv, ctx, page, errors, cf };
}
try {
  await step('éteint (pas de secret) : aucun widget, aucun appel à Cloudflare, inscription normale', async () => {
    const { srv, ctx, page, errors, cf } = await open(makeEnv());
    await page.fill('[name=username]', 'SansRobot'); await page.fill('[name=password]', 'motdepasse1');
    await page.waitForTimeout(300);
    assert.equal(await page.locator('[data-turnstile]').count(), 0);
    await page.click('form[data-submit=register] button[type=submit]'); await page.waitForSelector('nav.tabs');
    assert.equal(cf.length, 0); assert.equal(seen.length, 0); assert.deepEqual(errors, []);
    await ctx.close(); srv.server.close();
  });
  await step('allumé : le widget est affiché sur l’inscription, son jeton est envoyé et vérifié, le compte est créé', async () => {
    const { srv, ctx, page, errors, cf } = await open(makeEnv({ TURNSTILE_SECRET: PASS_SECRET, TURNSTILE_SITEKEY: PASS_SITEKEY }));
    await page.waitForSelector('form[data-submit=register] [data-turnstile] input[name=cf-turnstile-response]', { state: 'attached' });
    assert.ok(cf.some((u) => u.startsWith('https://challenges.cloudflare.com/turnstile/v0/api.js')));
    await page.fill('[name=username]', 'Humain'); await page.fill('[name=password]', 'motdepasse1');
    await page.click('form[data-submit=register] button[type=submit]'); await page.waitForSelector('nav.tabs');
    assert.equal(seen.at(-1).response, 'XXXX.DUMMY.TOKEN.XXXX'); assert.equal(seen.at(-1).secret, PASS_SECRET);
    assert.deepEqual(errors, []);
    await ctx.close(); srv.server.close();
  });
  await step('allumé : après une erreur (pseudo pris), un nouveau widget est affiché (jeton à usage unique)', async () => {
    const env = makeEnv({ TURNSTILE_SECRET: PASS_SECRET, TURNSTILE_SITEKEY: PASS_SITEKEY });
    const { srv, ctx, page } = await open(env);
    await page.waitForSelector('[data-turnstile] input[name=cf-turnstile-response]', { state: 'attached' });
    await page.fill('[name=username]', 'Double'); await page.fill('[name=password]', 'motdepasse1');
    await page.click('form[data-submit=register] button[type=submit]'); await page.waitForSelector('nav.tabs');
    const p2 = await ctx.newPage(); await p2.route('https://challenges.cloudflare.com/**', (r) => r.fulfill({ contentType: 'text/javascript', body: FAKE_WIDGET }));
    await p2.context().clearCookies(); await p2.goto(srv.base);
    await p2.evaluate(() => localStorage.clear()); await p2.reload(); await p2.click('[data-act=authPick][data-id=register]');
    await p2.waitForSelector('[data-turnstile] input[name=cf-turnstile-response]', { state: 'attached' });
    await p2.fill('[name=username]', 'Double'); await p2.fill('[name=password]', 'motdepasse1');
    await p2.click('form[data-submit=register] button[type=submit]');
    await p2.waitForFunction(() => /déjà utilisé/.test(document.querySelector('.err')?.textContent || ''));
    await p2.waitForFunction(() => window.__rendered >= 2);
    await ctx.close(); srv.server.close();
  });
  console.log(`\n${count} étapes anti-robot (lot 6) OK`);
} finally { globalThis.fetch = realFetch; await browser.close(); }
