// tests/echauffement-escalade-e2e.mjs — 27/12 : une séance d'escalade commence par une montée progressive sur le mur,
// même quand le lieu n'a pas déclaré son mur (Han et coll., J Sports Sci Med 2025 : échauffement de 10 min sur le mur ;
// Jeffreys, 2007 : méthode RAMP). La montée en température dure ~2 min 30 pour lui laisser la place.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { startServer, makeEnv } from './server.mjs';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const srv = await startServer(makeEnv({}));
const browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, serviceWorkers: 'block' }), p = await ctx.newPage(), errors = [];
p.on('pageerror', (e) => errors.push(e.message));
let n = 0;
try {
  assert.equal((await ctx.request.post(srv.base + '/api/auth/register', { headers: { Origin: srv.base }, data: { username: 'EchaufA', password: 'motdepasse1' } })).status(), 200);
  await p.goto(srv.base); await p.waitForSelector('.create-card');
  for (const sport of ['climbing_boulder', 'climbing_route']) {
    await p.evaluate(() => { location.hash = '#/home/dash'; }); await p.waitForSelector('.create-card [data-act=newChoose]');
    for (const s of ['.create-card [data-act=newChoose]', '#sheet [data-act=xpChoose]', `#sheet [data-act=xpSport][data-id=${sport}]`, '#sheet [data-act=xpGo]']) { await p.click(s); await p.waitForTimeout(250); }
    await p.waitForSelector('#player.open');
    const w = await p.evaluate(async () => { const { S } = await import('/state.js'); return S.player.s.exercises.filter((e) => e.block === 'warmup').map((e) => ({ id: e.libId, sec: e.secMax, name: e.name })); });
    assert.ok(w.some((e) => e.id === 'wu-climb'), `${sport} : « Grimpe progressive » dans l’échauffement ${JSON.stringify(w)}`);
    assert.ok(w.find((e) => e.id === 'wu-pulse').sec <= 180, 'montée en température courte');
    assert.ok(w.findIndex((e) => e.id === 'wu-climb') > w.findIndex((e) => e.id === 'wu-pulse'), 'après la montée en température');
    n++; console.log('  ✓', sport, w.map((e) => e.name).join(' › '));
    await p.evaluate(async () => { const { S } = await import('/state.js'); S.player = null; document.getElementById('player').classList.remove('open'); document.body.classList.remove('noscroll'); });
  }
  assert.deepEqual(errors, []);
} catch (e) { console.error(e); process.exit(1); } finally { await browser.close(); await srv.close?.(); }
console.log(`\n${n} étapes échauffement d’escalade E2E OK`); process.exit(0);
