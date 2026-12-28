// tests/release-e2e.mjs — 17/12/2026 : page Administration › Modifier le site › « 🚀 Mises en ligne », vrai écran
// à 360 px, GitHub simulé côté serveur. Rien n'est mis en ligne sans l'appui et la confirmation de l'admin.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const s = (c) => c.repeat(40);
const GH = { 'en-ligne': s('a'), main: s('c'), patches: [] };
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init = {}) => {
  const u = String(url); if (!u.startsWith('https://api.github.com/')) return realFetch(url, init);
  const j = (o) => new Response(JSON.stringify(o), { headers: { 'Content-Type': 'application/json' } }); let m;
  if ((m = u.match(/\/branches\/([\w-]+)$/))) return j({ commit: { sha: GH[m[1]], commit: { committer: { date: '2026-12-17T10:00:00Z' } } } });
  if (u.includes('/compare/')) return j({ ahead_by: 1, behind_by: 0, commits: [{ sha: s('c'), parents: [{}], commit: { message: 'Créer une séance en un seul bouton', committer: { date: '2026-12-17T11:00:00Z' } } }] });
  if (u.includes('/actions/runs?head_sha=')) return j({ workflow_runs: [{ path: '.github/workflows/tests.yml', status: 'completed', conclusion: 'success' }] });
  if (u.includes('/actions/workflows/tests.yml/runs')) return j({ workflow_runs: [{ id: 77, path: '.github/workflows/tests.yml', status: 'in_progress', conclusion: null, event: 'push', head_branch: 'main', head_sha: s('c'), run_started_at: '2026-12-25T09:00:00Z', pull_requests: [] }] });
  if (u.endsWith('/git/refs/heads/en-ligne')) { const b = JSON.parse(init.body); GH.patches.push(b); GH['en-ligne'] = b.sha; return j({}); }
  return new Response('{}', { status: 404 });
};
const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test', RELEASE_TOKEN: 'jeton-de-test' });
const admin = new Client(env); await admin.register('ChefRel');
assert.equal((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'ChefRel'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; (await import('/ui.js')).closeSheet(); });
  await step('la notification mène à la page : version en ligne, version prête, tests réussis, changement listé', async () => {
    await page.evaluate(() => { location.hash = '#/settings/release'; });
    await page.waitForSelector('[data-release-next]');
    // 28/12 (Martin) : les anciennes mises à jour sont ici, en quelques grosses étapes, sans visite.
    await page.click('[data-act=oldUpdates]'); await page.waitForSelector('#sheet.open [data-old-list]');
    assert.ok(await page.locator('[data-old-list] .upd').count() >= 6); assert.match(await page.locator('[data-old-list]').innerText(), /Les débuts/);
    assert.equal(await page.locator('[data-old-list] [data-act]:not([data-act=closeSheet])').count(), 0, 'plus aucune visite des anciennes');
    await page.click('[data-old-list] [data-act=closeSheet]'); await page.waitForSelector('#sheet.open', { state: 'detached' }).catch(() => page.waitForFunction(() => !document.querySelector('#sheet.open')));
    const t = await page.locator('[data-release]').innerText();
    assert.match(t, /En ligne maintenant/); assert.match(t, /Version aaaaaaa/); assert.match(t, /Nouvelle version prête : 1 changement/); assert.match(t, /Tests réussis/); assert.match(t, /Créer une séance en un seul bouton/);
    assert.equal(GH.patches.length, 0, 'rien de mis en ligne en ouvrant la page');
  });
  await step('les tests en cours ont leur lien exact, assez grand pour le doigt', async () => {
    const a = page.locator('[data-release-tests] a[data-test-state=running]');
    assert.equal(await a.getAttribute('href'), 'https://github.com/martinznt/Sport/actions/runs/77'); assert.match(await a.innerText(), /En cours/);
    assert.ok((await a.boundingBox()).height >= 44); assert.equal(await page.locator('[data-tests-all]').getAttribute('href'), 'https://github.com/martinznt/Sport/actions/workflows/tests.yml');
    if (process.env.SHOT) await page.locator('[data-release]').screenshot({ path: process.env.SHOT });
  });
  await step('« Mettre en ligne » demande une confirmation ; « Annuler » ne change rien', async () => {
    await page.click('[data-act=releasePublish]'); await page.waitForSelector('#dialog.open'); await page.click('#dialog [data-dlg="0"]');
    await page.waitForTimeout(300); assert.equal(GH.patches.length, 0);
  });
  await step('confirmer met en ligne ; le bouton « Annuler la dernière mise en ligne » apparaît', async () => {
    await page.click('[data-act=releasePublish]'); await page.waitForSelector('#dialog.open'); await page.click('#dialog [data-dlg="1"]');
    await page.waitForSelector('[data-act=releaseRollback]'); assert.deepEqual(GH.patches, [{ sha: s('c'), force: false }]);
    assert.match(await page.locator('[data-release]').innerText(), /Aucune nouvelle version en attente/);
  });
  await step('annuler (avec confirmation) remet la version d’avant', async () => {
    await page.click('[data-act=releaseRollback]'); await page.waitForSelector('#dialog.open'); await page.click('#dialog [data-dlg="1"]');
    await page.waitForSelector('[data-release-next]'); assert.deepEqual(GH.patches.at(-1), { sha: s('a'), force: true });
  });
  await step('la page est rangée dans Modifier le site, sans débordement à 360 px', async () => {
    await page.evaluate(() => { location.hash = '#/settings/aEdit'; }); await page.waitForSelector('[data-release]');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 360));
  });
  assert.deepEqual(errors, [], 'aucune erreur JavaScript');
} catch (e) { console.error(e); process.exit(1); } finally { globalThis.fetch = realFetch; await browser.close(); await srv.close?.(); }
console.log(`\n${count} étapes mises en ligne E2E OK`); process.exit(0);
