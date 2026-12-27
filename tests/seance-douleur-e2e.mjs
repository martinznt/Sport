// tests/seance-douleur-e2e.mjs — 27/12 : « 🩹 J’ai mal » reste accessible et entier à chaque moment de la séance
// (prêt, effort, repos, pause, premier et dernier exercice), en clair et en sombre, au téléphone (360 px) et sur ordinateur.
// La fenêtre n'est jamais coupée ; choisir une zone la ferme, note la douleur ; la séance continue. Reprise après fermeture.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { startServer, makeEnv } from './server.mjs';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const srv = await startServer(makeEnv({}));
const browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let n = 0, u = 0; const errors = [];
try {
  for (const [vp, scheme] of [[{ width: 360, height: 780 }, 'light'], [{ width: 360, height: 780 }, 'dark'], [{ width: 1280, height: 800 }, 'light'], [{ width: 1280, height: 800 }, 'dark']]) {
    const ctx = await browser.newContext({ viewport: vp, colorScheme: scheme, serviceWorkers: 'block' }), p = await ctx.newPage();
    p.on('pageerror', (e) => errors.push(e.message));
    assert.equal((await ctx.request.post(srv.base + '/api/auth/register', { headers: { Origin: srv.base }, data: { username: 'Douleur' + (++u), password: 'motdepasse1' } })).status(), 200);
    await p.goto(srv.base); await p.waitForSelector('.create-card');
    const tap = async (s) => { await p.click(s); await p.waitForTimeout(250); };
    await tap('.create-card [data-act=newChoose]'); await tap('#sheet [data-act=xpChoose]'); await tap('#sheet [data-act=xpSport][data-id=conditioning]'); await tap('#sheet [data-act=xpGo]');
    await p.waitForSelector('#player.open');
    const act = (a) => p.evaluate(async (a) => { const { ACT } = await import('/state.js'); await ACT[a](); }, a);
    const hurt = async (moment) => {
      await p.click('#player .ptools [data-act=pHurt]'); await p.waitForSelector('#sheet [data-act=pHurtZone]'); await p.waitForTimeout(450);
      const r = await p.evaluate(() => { const s = document.querySelector('#sheet .panel'); const q = (x) => document.querySelector(x).getBoundingClientRect(); const bad = [...document.querySelectorAll('#sheet [data-act=pHurtZone], #sheet [data-act=pHurtStop]')].filter((b) => { const r = b.getBoundingClientRect(); return r.bottom > innerHeight + 1 || r.top < 0 || r.right > innerWidth + 1 || r.left < 0; }).length; return { zones: document.querySelectorAll('#sheet [data-act=pHurtZone]').length, stop: !!document.querySelector('#sheet [data-act=pHurtStop]'), horsEcran: bad, sheetBas: Math.round(s.getBoundingClientRect().bottom), h: innerHeight, defile: s.scrollHeight > s.clientHeight }; });
      assert.ok(r.zones >= 5 && r.stop, `${moment} ${scheme} ${vp.width} : zones/arrêt absents ${JSON.stringify(r)}`);
      if (!r.defile) assert.equal(r.horsEcran, 0, `${moment} ${scheme} ${vp.width} : boutons coupés ${JSON.stringify(r)}`);
      else { await p.evaluate(() => { const s = document.querySelector('#sheet .panel'); s.scrollTop = s.scrollHeight; }); const b = await p.evaluate(() => { const r = document.querySelector('#sheet [data-act=pHurtStop]').getBoundingClientRect(); return r.bottom <= innerHeight + 1; }); assert.ok(b, `${moment} ${scheme} ${vp.width} : « Arrêter » inaccessible en faisant défiler`); }
      await p.evaluate(() => { document.querySelector('#sheet .panel').scrollTop = 0; });
      await p.click('#sheet [data-act=pHurtZone]'); await p.waitForTimeout(300);
      assert.equal(await p.locator('#sheet [data-act=pHurtZone]').count(), 0, `${moment} : la fenêtre se ferme`);
      assert.ok(await p.evaluate(async () => { const { S } = await import('/state.js'); return !!S.player && S.player.phase !== 'done'; }), `${moment} : la séance continue`);
      n++;
    };
    const st = () => p.evaluate(async () => { const { S } = await import('/state.js'); return { i: S.player.i, phase: S.player.phase, n: S.player.s.exercises.length }; });
    await hurt('prêt, premier exercice');
    // effort : un exercice avec chrono si présent, sinon on valide une série
    await act('pGo'); await p.waitForTimeout(300);
    const a = await st();
    if (a.phase === 'work') await hurt('effort'); else if (a.phase === 'rest') await hurt('repos');
    if ((await st()).phase === 'work') await act('pWorkDone');
    await p.waitForTimeout(300);
    if ((await st()).phase === 'rest') { await hurt('repos'); await act('pPause'); await hurt('pause'); await act('pPause'); }
    else { await act('pPause'); await hurt('pause'); await act('pPause'); }
    // dernier exercice
    await p.evaluate(async () => { const { S, ACT } = await import('/state.js'); const p = S.player; if (p.phase === 'rest') ACT.pRestSkip?.(); p.i = p.s.exercises.length - 1; p.set = 0; p.phase = 'ready'; ACT.pRedraw(); });
    await p.waitForTimeout(300); await hurt('dernier exercice');
    // fermeture puis reprise : la séance revient avec ses séries, et « J’ai mal » y est encore
    const avant = await p.evaluate(async () => { const { S } = await import('/state.js'); return { i: S.player.i, sets: S.player.log.reduce((s, l) => s + l.sets.length, 0) }; });
    await p.reload(); await p.waitForSelector('[data-act=pResume]'); await p.click('[data-act=pResume]'); await p.waitForSelector('#player.open'); await p.waitForTimeout(300);
    const apres = await p.evaluate(async () => { const { S } = await import('/state.js'); return { i: S.player.i, sets: S.player.log.reduce((s, l) => s + l.sets.length, 0) }; });
    assert.deepEqual(apres, avant, `reprise ${scheme} ${vp.width} : rien de perdu`);
    await hurt('séance reprise');
    const nu = await p.evaluate(() => { const b = document.querySelector('#player .pnext'), r = b.getBoundingClientRect(); return { pos: getComputedStyle(b).position, bas: Math.round(r.bottom), h: innerHeight, large: Math.round(r.width), w: innerWidth }; });
    assert.equal(nu.pos, 'fixed'); assert.equal(nu.bas, nu.h, `barre du bas collée en bas ${JSON.stringify(nu)}`);
    await ctx.close();
  }
  assert.deepEqual(errors, []);
} catch (e) { console.error(e); process.exit(1); } finally { await browser.close(); await srv.close?.(); }
console.log(`\n${n} contrôles « J’ai mal » E2E OK`); process.exit(0);
