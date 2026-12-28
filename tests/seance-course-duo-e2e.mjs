// tests/seance-course-duo-e2e.mjs — 27/12 : séance de course suivie en entier, et séance à deux (deux comptes), en sombre, 360 px.
// Barre du bas fixe et rien de coupé à chaque écran ; « J’ai mal » ouvert ; à deux : le code se partage, l'autre rejoint, le passage au suivant est partagé.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { startServer, makeEnv } from './server.mjs';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const srv = await startServer(makeEnv({}));
const browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let n = 0; const errors = []; const shots = process.env.SHOTS;
const mk = async (name) => { const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, colorScheme: 'dark', serviceWorkers: 'block' }), p = await ctx.newPage(); p.on('pageerror', (e) => errors.push(name + ' ' + e.message));
  assert.equal((await ctx.request.post(srv.base + '/api/auth/register', { headers: { Origin: srv.base }, data: { username: name, password: 'motdepasse1' } })).status(), 200); await p.goto(srv.base); await p.waitForSelector('.create-card'); return { ctx, p }; };
const start = async (p, sport) => { const tap = async (s) => { await p.click(s); await p.waitForTimeout(250); }; await tap('.create-card [data-act=newChoose]'); await tap('#sheet [data-act=xpChoose]'); await tap(`#sheet [data-act=xpSport][data-id=${sport}]`); await tap('#sheet [data-act=xpGo]'); await p.waitForSelector('#player.open'); };
const act = (p, a) => p.evaluate(async (a) => { const { ACT } = await import('/state.js'); await ACT[a](); }, a);
const st = (p) => p.evaluate(async () => { const { S } = await import('/state.js'); return { i: S.player.i, phase: S.player.phase, n: S.player.s.exercises.length, nom: S.player.s.exercises[S.player.i]?.name }; });
const verif = async (p, lieu) => { await p.waitForTimeout(450); const r = await p.evaluate(() => { const b = document.querySelector('#player .pnext'); if (!b) return null; const q = b.getBoundingClientRect(), pl = document.querySelector('#player'); const kids = [...document.querySelector('#player .pl').children].filter((c) => !c.matches('.pnext') && c.offsetParent); pl.scrollTop = pl.scrollHeight; const last = kids.at(-1)?.getBoundingClientRect().bottom ?? 0, top = document.querySelector('#player .pnext').getBoundingClientRect().top; return { pos: getComputedStyle(b).position, bas: Math.round(q.bottom), h: innerHeight, cache: Math.round(last) > Math.round(top), sx: document.documentElement.scrollWidth - innerWidth, pl: document.querySelector('#player').scrollWidth - document.querySelector('#player').clientWidth, bad: [...document.querySelectorAll('#player *')].filter((e) => e.offsetParent && e.getBoundingClientRect().right > document.querySelector('#player').clientWidth + 0.5).slice(0, 5).map((e) => e.tagName + '.' + e.className + ' ' + Math.round(e.getBoundingClientRect().right) + ' ' + (e.textContent || '').slice(0, 40)) }; });
  assert.ok(r, lieu + ' : barre du bas présente'); assert.equal(r.pos, 'fixed'); assert.equal(r.bas, r.h, lieu); assert.equal(r.cache, false, `${lieu} : contenu caché par la barre ${JSON.stringify(r)}`); assert.ok(r.sx <= 0 && r.pl <= 0, `${lieu} : débordement ${JSON.stringify(r)}`); n++; };
try {
  const A = await mk('CourseA');
  await start(A.p, 'running');
  let vues = 0, guard = 0;
  while (guard++ < 60) {
    const s = await st(A.p); if (s.phase === 'done') break;
    await verif(A.p, `course ${s.i + 1}/${s.n} ${s.phase}`); vues++;
    if (shots) await A.p.screenshot({ path: `${shots}/course-${s.i}-${s.phase}.png` });
    if (s.phase === 'ready') await act(A.p, 'pGo'); else if (s.phase === 'work') await act(A.p, 'pWorkDone'); else if (s.phase === 'rest') await act(A.p, 'pRestSkip'); else await act(A.p, 'pNext');
    await A.p.waitForTimeout(150);
    const t = await st(A.p).catch(() => null); if (t && t.phase === 'ready' && t.i === s.i && s.phase === 'ready') await act(A.p, 'pNext');
  }
  assert.ok(vues >= 3, 'plusieurs écrans suivis');
  await A.p.waitForTimeout(300); const fin = await A.p.evaluate(async () => { const { S } = await import('/state.js'); return S.player.phase; }); assert.equal(fin, 'done', 'la séance de course arrive à la fin');
  n++; console.log('  ✓ course suivie en entier,', vues, 'écrans');
  // à deux
  const B = await mk('DuoB'), C = await mk('DuoC');
  await start(B.p, 'strength');
  await B.p.click('#player .ptools [data-act=pTools]'); await B.p.waitForSelector('#sheet [data-act=duoOpen]'); await B.p.click('#sheet [data-act=duoOpen]'); await B.p.waitForSelector('#sheet .duocode');
  const code = (await B.p.textContent('#sheet .duocode')).trim(); assert.equal(code.length, 6);
  if (shots) await B.p.screenshot({ path: `${shots}/duo-code.png` });
  const ok = await B.p.evaluate(() => { const q = document.querySelector('#sheet .panel').getBoundingClientRect(); return q.top >= 0 && q.bottom <= innerHeight + 1; }); assert.ok(ok, 'fenêtre du code entière');
  await B.p.click('#sheet .panel .btn.pri[data-act=closeSheet]'); await B.p.waitForTimeout(300);
  await C.p.evaluate(async (c) => { const m = await import('/duo.js'); await m.duoJoin(c); }, code); await C.p.waitForSelector('#player.open'); await C.p.waitForTimeout(800);
  await verif(C.p, 'à deux, invité'); await verif(B.p, 'à deux, hôte');
  const avant = (await st(C.p)).i; await act(B.p, 'pNext'); await C.p.waitForFunction(async (a) => (await import('/state.js')).S.player.i !== a, avant, { timeout: 8000 }).catch(() => {});
  const apres = (await st(C.p)).i; assert.notEqual(apres, avant, 'le passage au suivant est partagé avec le partenaire');
  if (shots) await C.p.screenshot({ path: `${shots}/duo-invite.png` });
  await C.p.click('#player .ptools [data-act=pHurt]'); await C.p.waitForSelector('#sheet [data-act=pHurtZone]'); n++;
  console.log('  ✓ à deux : code, invité, barre, partage du suivant, J’ai mal');
  assert.deepEqual(errors, []);
} catch (e) { console.error(e); process.exit(1); } finally { await browser.close(); await srv.close?.(); }
console.log(`\n${n} contrôles course et à deux E2E OK`); process.exit(0);
