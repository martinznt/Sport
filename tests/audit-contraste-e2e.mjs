// 17/12/2026 — Audit utilisateur : contraste ≥ 4,5:1 (axe-core, WCAG 1.4.3) dans chaque ambiance (vibe) clair ET sombre, et pour les
// boutons « danger » du thème clair (administration). L'audit avait trouvé : Chaleureux et Grand air en clair (étiquette de l'onglet
// actif, 4,34 et 4,28), Salle de muscu en sombre (texte blanc sur rouge, 3,54), rouge d'erreur en clair (3,02 à 3,56).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const axeSrc = fs.readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const env = makeEnv(), account = new Client(env); await account.register('Contraste', 'motdepasse1');
await account.post('/api/items', { changes: [{ c: 'config', id: 'main', u: Date.now(), d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid', 'physique', 'climbPerWeek'] } }] });
await account.post('/api/admin/activate', { password: 'secret-admin-de-test' });
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const errors = [];
async function contrastes(page, scope) {
  if (!(await page.evaluate(() => !!window.axe))) await page.evaluate(axeSrc);
  return page.evaluate(async () => (await window.axe.run(document, { runOnly: ['color-contrast'] })).violations.flatMap((v) => v.nodes.map((n) => `${n.target.join(' ').slice(0, 60)} ${n.any[0] && n.any[0].data ? n.any[0].data.contrastRatio : ''}`)));
}
try {
  for (const mode of ['light', 'dark']) {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', bypassCSP: true, colorScheme: mode });
    await ctx.addCookies([{ name: 'session', value: account.jar.session, url: srv.base, httpOnly: true, sameSite: 'Lax' }]);
    const page = await ctx.newPage(); page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(srv.base + '/#/home/dash'); await page.waitForSelector('nav.tabs'); await page.waitForTimeout(500);
    for (const vibe of ['classique', 'kraft', 'chaleureux', 'muscu', 'nature', 'minimal', 'neon']) {
      await page.evaluate(([v, m]) => { const a = { ...window.__sea.load(), vibe: v, mode: m, accent: '' }; window.__sea.save(a); }, [vibe, mode]);
      for (const route of ['home/dash', 'library/seances']) {
        await page.evaluate((r) => { location.hash = '#/' + r; }, route); await page.waitForTimeout(500);
        assert.deepEqual(await contrastes(page), [], `ambiance ${vibe}, ${mode}, ${route}`);
      }
    }
    if (mode === 'light') {
      await page.evaluate(() => { window.__sea.save({ ...window.__sea.load(), vibe: 'classique', mode: 'light' }); });
      for (const route of ['settings/users', 'settings/aPeople']) { await page.evaluate((r) => { location.hash = '#/' + r; }, route); await page.waitForTimeout(700); assert.deepEqual(await contrastes(page), [], `administration ${route} en clair`); }
    }
    await ctx.close();
  }
  assert.deepEqual(errors, []);
  console.log('  ✓ six ambiances × clair/sombre et boutons danger : contraste ≥ 4,5:1\n\n1 étape contraste des ambiances E2E OK');
} finally { await browser.close(); await srv.server?.close?.(); }
process.exit(0);
