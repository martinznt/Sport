// tests/seance-lecteur-e2e.mjs — 27/12 (Martin) : la séance suit les règles du mode cuisine.
// Barre du bas fixe (‹ Précédent · schéma · Suivant ›), rien de caché derrière, haut allégé, outils utiles visibles,
// ressenti replié pendant le repos, aucune série faite n'est perdue en revenant en arrière. Téléphone 360 px.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { startServer, makeEnv } from './server.mjs';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const srv = await startServer(makeEnv({}));
const browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let n = 0; const step = async (name, fn) => { await fn(); n++; console.log('  ✓', name); };
const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, serviceWorkers: 'block' }), p = await ctx.newPage(), errors = [];
p.on('pageerror', (e) => errors.push(e.message));
try {
  assert.equal((await ctx.request.post(srv.base + '/api/auth/register', { headers: { Origin: srv.base }, data: { username: 'LecteurA', password: 'motdepasse1' } })).status(), 200);
  await p.goto(srv.base); await p.waitForSelector('nav.tabs'); await p.waitForSelector('.create-card');
  const tap = async (s) => { await p.click(s); await p.waitForTimeout(250); };
  await tap('.create-card [data-act=newChoose]'); await tap('#sheet [data-act=xpChoose]'); await tap('#sheet [data-act=xpSport][data-id=conditioning]'); await tap('#sheet [data-act=xpGo]');
  await p.waitForSelector('#player.open');
  const etat = () => p.evaluate(async () => { const { S } = await import('/state.js'); return { i: S.player.i, set: S.player.set, phase: S.player.phase, n: S.player.s.exercises.length, exSets: S.player.s.exercises[S.player.i]?.sets, sets: S.player.log.map((l) => l.sets.length) }; });
  await step('barre du bas : fixe, collée en bas, avec Précédent (grisé au début), Suivant et le schéma', async () => {
    const r = await p.evaluate(() => { const b = document.querySelector('#player .pnext'), q = b.getBoundingClientRect(); return { pos: getComputedStyle(b).position, bas: Math.round(q.bottom), h: innerHeight, prec: document.querySelector('#player [data-act=pPrev]').disabled, suiv: !!document.querySelector('#player [data-act=pNext]'), pastilles: document.querySelectorAll('#player .pschema .psd i').length, parties: [...document.querySelectorAll('#player .pschema .psl')].map((x) => x.textContent) }; });
    assert.equal(r.pos, 'fixed'); assert.equal(r.bas, r.h); assert.equal(r.prec, true); assert.equal(r.suiv, true);
    assert.equal(r.pastilles, (await etat()).n, 'une pastille par exercice'); assert.ok(r.parties.length >= 2, JSON.stringify(r.parties));
  });
  await step('rien de caché : en bas de page, la dernière ligne de la consigne est au-dessus de la barre', async () => {
    const r = await p.evaluate(() => { const pl = document.querySelector('#player'); pl.scrollTop = pl.scrollHeight; const bar = document.querySelector('#player .pnext').getBoundingClientRect().top, kids = [...document.querySelector('#player .pl').children].filter((c) => !c.matches('.pnext') && c.offsetParent); const last = kids.at(-1).getBoundingClientRect().bottom; return { last: Math.round(last), bar: Math.round(bar) }; });
    assert.ok(r.last <= r.bar, `contenu caché par la barre : ${JSON.stringify(r)}`);
  });
  await step('haut allégé : Terminer seul à gauche ; ni Coach, ni Grand, ni À deux, ni Passer sur l’écran', async () => {
    const r = await p.evaluate(() => { const o = (s) => [...document.querySelectorAll('#player ' + s)].filter((x) => x.offsetParent).length; return { coach: o('[data-act=pVoice]'), grand: o('[data-act=pBig]'), duo: o('[data-act=duoOpen]'), passer: o('[data-act=pSkip]'), haut: o('.row.between button') }; });
    assert.deepEqual(r, { coach: 0, grand: 0, duo: 0, passer: 0, haut: 1 });
  });
  await step('outils utiles visibles, sur une seule ligne de 44 px : J’ai mal, Remplacer, Mes séries, Plus', async () => {
    const b = await p.evaluate(() => [...document.querySelectorAll('#player .ptools .btn')].map((e) => { const r = e.getBoundingClientRect(); return [e.dataset.act, Math.round(r.y), Math.round(r.height)]; }));
    assert.deepEqual(b.map((x) => x[0]), ['pHurt', 'pSwap', 'pSets', 'pTools']); assert.ok(b.every((x) => x[1] === b[0][1] && x[2] >= 44), JSON.stringify(b));
  });
  await step('« ⚙️ Réglages » garde Coach, Grand affichage et À deux, et le coach se règle de là', async () => {
    assert.match(await p.locator('#player [data-act=pTools]').innerText(), /Réglages/); await tap('#player [data-act=pTools]');
    assert.deepEqual(await p.locator('#sheet .kicker').allInnerTexts(), ['Ma séance', 'Pendant l’effort', 'À plusieurs'], 'les réglages sont rangés par sujet');
    for (const a of ['pVoice', 'pBig', 'duoOpen']) assert.equal(await p.locator(`#sheet [data-act=${a}]`).count(), 1, a);
    await tap('#sheet [data-act=pVoice]'); assert.equal(await p.evaluate(async () => (await import('/state.js')).S.settings.voice), true);
    assert.equal(await p.locator('#sheet.open').count(), 0, 'la fenêtre se ferme'); await tap('#player [data-act=pTools]'); await tap('#sheet [data-act=pVoice]');
  });
  await step('Suivant, puis Précédent : on revient au même exercice, rien n’est effacé', async () => {
    // fait 1 série sur l'exercice 1 (échauffement chronométré : on passe par « Suivant » jusqu'à un exercice à répétitions)
    for (let i = 0; i < 30; i++) { const e = await etat(), go = await p.locator('#player [data-act=pGo]').first().textContent().catch(() => ''); if (e.exSets >= 2 && /Série faite/.test(go)) break; await tap('#player [data-act=pNext]'); }
    const avant = await etat(); await tap('#player [data-act=pGo]'); const apres = await etat(); assert.equal(apres.sets[avant.i], 1, 'une série est enregistrée');
    await tap('#player [data-act=pNext]'); const suiv = await etat(); assert.equal(suiv.i, avant.i + 1);
    await tap('#player [data-act=pPrev]'); const retour = await etat(); assert.equal(retour.i, avant.i); assert.equal(retour.sets[avant.i], 1, 'la série faite est gardée'); assert.equal(retour.set, 1, 'on reprend à la série suivante');
    assert.equal(await p.locator('#player [data-act=pPrev]:disabled').count(), 0);
  });
  await step('repos : le ressenti est replié (« Comment c’était ? »), il s’ouvre d’un toucher', async () => {
    while (!(await p.locator('#player .feelrow').count())) { const go = p.locator('#player [data-act=pGo]'); if (await go.count()) await tap('#player [data-act=pGo]'); else await tap('#player [data-act=pNext]'); if ((await etat()).phase === 'done') break; }
    assert.equal(await p.evaluate(() => !document.querySelector('#player details.feelrow').open), true); assert.equal(await p.locator('#player [data-act=pFeel]:visible').count(), 0, 'rien à choisir tant que c’est fermé'); await tap('#player details.feelrow summary'); assert.equal(await p.locator('#player [data-act=pFeel]:visible').count(), 4);
  });
  await step('au dernier exercice, Suivant devient « Terminer » et mène à la fin de séance', async () => {
    for (let i = 0; i < 40 && (await p.evaluate(() => !/Terminer ›/.test(document.querySelector('#player [data-act=pNext]')?.textContent || ''))); i++) await tap('#player [data-act=pNext]');
    await tap('#player [data-act=pNext]'); await p.waitForSelector('#dialog.open'); assert.match(await p.locator('#dialog.open').innerText(), /Terminer la séance maintenant/); await tap('#dialog.open .btn.pri'); await p.waitForSelector('#player [data-act=pSave]');
  });
  await step('aucune erreur dans la page', async () => assert.deepEqual(errors, []));
} catch (e) { console.error(e); process.exit(1); } finally { await browser.close(); await srv.close?.(); }
console.log(`\n${n} étapes lecteur de séance E2E OK`); process.exit(0);
