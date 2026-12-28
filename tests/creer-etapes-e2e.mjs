// tests/creer-etapes-e2e.mjs — 28/12 : « Créer une séance » pas à pas : le compteur n'affiche plus de total qui change en route
// (le nombre d'étapes dépend des choix), la barre ne recule jamais, et un vrai compte qui parcourt les étapes n'a aucune action refusée par le serveur.
// (Le message « Action refusée… Identifiant déjà utilisé » vu avec les données d'exemple vient des identifiants fixes « demo-h0… » écrits sur un compte réel.)
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { startServer, makeEnv } from './server.mjs';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const srv = await startServer(makeEnv({}));
const browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let n = 0; const step = async (t, f) => { await f(); n++; console.log('  ✓', t); };
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, serviceWorkers: 'block' }), p = await ctx.newPage(), errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  assert.equal((await ctx.request.post(srv.base + '/api/auth/register', { headers: { Origin: srv.base }, data: { username: 'EtapesA', password: 'motdepasse1' } })).status(), 200);
  await p.goto(srv.base); await p.waitForSelector('.create-card');
  await p.evaluate(() => { location.hash = '#/library/climbplan'; }); await p.waitForSelector('.steps');
  const lire = () => p.evaluate(() => ({ t: document.querySelector('.steps b').textContent.trim(), w: parseFloat(document.querySelector('.steps .meter i').style.width) }));
  await step('le compteur dit « Étape n · nom », sans total qui change', async () => {
    const a = await lire(); assert.match(a.t, /^Étape 1 · /); assert.doesNotMatch(a.t, /\d\/\d/);
    await p.click('#main [data-act=cpStepTo]:visible >> nth=-1'); await p.waitForTimeout(500);
    const b = await lire(); assert.match(b.t, /^Étape 2 · /); assert.doesNotMatch(b.t, /\d\/\d/); assert.ok(b.w > a.w, `la barre avance (${a.w} → ${b.w})`);
  });
  await step('un vrai compte qui parcourt les étapes : aucune action refusée, aucun message d’erreur', async () => {
    for (let i = 0; i < 4; i++) { const s = p.locator('#main [data-act=cpStep][data-d="1"]:visible'); if (!(await s.count())) break; await s.first().click(); await p.waitForTimeout(400); }
    await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => { const { S } = await import('/state.js'); return { failed: S.failed.length, toast: document.querySelector('.toast')?.textContent || '' }; });
    assert.equal(r.failed, 0, 'aucune action refusée'); assert.doesNotMatch(r.toast, /refusée/);
  });
  assert.deepEqual(errors, []);
} catch (e) { console.error(e); process.exit(1); } finally { await browser.close(); await srv.close?.(); }
console.log(`\n${n} étapes « Créer une séance » E2E OK`); process.exit(0);
