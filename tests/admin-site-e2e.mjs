// tests/admin-site-e2e.mjs — 23/12/2026 : « site admin » (entrer depuis les Paramètres, réglages par défaut, barre ✏️, aller-retour avec le Plan), 360 px.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' });
const admin = new Client(env); await admin.register('ChefEdit');
const member = new Client(env); await member.register('MembreEdit');
assert.equal((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const login = async (page, user) => {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', user); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] [type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.helpLevel = 'expert'; });
};
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', hasTouch: true }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => { new MutationObserver(() => { const m = document.documentElement.innerText?.match(/Action impossible[^\n]*/); if (m) console.error('[toast]' + m[0]); }).observe(document, { childList: true, subtree: true }); });
  page.on('console', (m) => { if (m.text().startsWith('[toast]')) errors.push(m.text()); });
  await login(page, 'ChefEdit');
  const root = () => page.evaluate(() => ({ ...document.documentElement.dataset })), hash = (h) => page.evaluate((x) => { location.hash = x; }, h);
  const mine = () => page.evaluate(async () => { const { S } = await import('/state.js'); return JSON.stringify([localStorage.getItem('sea:appearance'), S.settings, S.items.get('config/layout')?.d, S.items.get('config/appearance')?.d]); });
  await step('réglages personnels : grand texte, aide coupée, blocs masqués sur l’accueil', async () => {
    await page.evaluate(async () => {
      const { S, putItem, render, saveSettings } = await import('/state.js'); const { layout } = await import('/layout.js');
      window.__sea.save({ ...window.__sea.load(), size: 'xl', tint: 'marron', mode: 'dark', _t: Date.now(), _owner: S.user.id });
      S.settings.helpLevel = 'none'; saveSettings();
      putItem('config', 'layout', { lay: JSON.stringify({ home: layout('home').map((e) => ({ id: e.id, as: e.id === 'gen' ? 'off' : e.as })) }) }); location.hash = '#/home/dash'; render();
    });
    const d = await root(); assert.equal(d.size, 'xl'); assert.equal(d.tint, 'marron'); assert.equal(d.help, 'none');
    assert.equal(await page.evaluate(async () => (await import('/layout.js')).layout('home').find((e) => e.id === 'gen').as), 'off');
  });
  // Le rechargement complète les réglages (valeurs vides) : la photo « avant » est prise après, pour comparer ce qui est comparable.
  await page.waitForTimeout(1500); await page.reload(); await page.waitForSelector('header.top'); await page.waitForFunction(() => document.documentElement.dataset.size === 'xl');
  const before = await mine();
  await step('Paramètres › « Entrer dans le site admin » : ton affichage reste le tien, mise en page de base, barre en haut', async () => {
    await hash('#/settings/main'); await page.click('#penentry [data-act=editHere]'); await page.waitForSelector('#eltbar'); await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#adminbar');
    const d = await root(); assert.equal(d.size, 'xl', 'ton affichage à toi reste'); assert.equal(d.tint, 'marron', 'ta teinte reste'); assert.equal(d.help, 'none', 'ton niveau d’aide reste');
    assert.notEqual(await page.evaluate(async () => (await import('/layout.js')).layout('home').find((e) => e.id === 'gen').as), 'off');
    const b = await page.locator('#adminbar .ab').first().boundingBox(); assert.ok(b.y < 60, `barre en haut (${b.y})`);
    assert.ok(await page.evaluate(() => { const t = document.querySelector('.topicons'); return t.scrollWidth <= t.clientWidth + 1; }), 'les icônes habituelles ne sont pas coupées');
    const inTop = await page.evaluate(() => { const a = document.getElementById('adminbar'), t = document.querySelector('header.top'), bs = [...a.querySelectorAll('button')], r = bs.map((x) => x.getBoundingClientRect()); return { inside: !!a.closest('header.top .wrap'), h: t.offsetHeight, over: [...t.querySelectorAll('button')].some((x) => !a.contains(x) && r.some((q) => x.getBoundingClientRect().left < q.right - 1 && x.getBoundingClientRect().right > q.left + 1)) }; });
    assert.ok(inTop.inside && inTop.h <= 70 && !inTop.over, `une seule barre, rien de recouvert ${JSON.stringify(inTop)}`);
    if (process.env.SHOT) { await page.waitForTimeout(4500); await page.screenshot({ path: `${process.env.SHOT}/1-accueil.png` }); }
  });
  await step('la barre reste en haut sur chaque page (même en bas de page), sans déborder, et après un rechargement', async () => {
    await page.reload(); await page.waitForSelector('#adminbar'); assert.equal((await root()).size, 'xl');
    for (const h of ['#/profile/training', '#/library/home', '#/library/exercises', '#/profile/home', '#/settings/display', '#/home/cal']) {
      await hash(h); await page.waitForTimeout(250); await page.evaluate(() => scrollTo(0, 9999)); await page.waitForTimeout(100);
      const b = await page.locator('#adminbar [data-act=editMenu]').boundingBox(); assert.ok(b && b.y >= 0 && b.y < 130 && b.x + b.width <= 360 && b.height >= 44, `${h} ${JSON.stringify(b)}`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 360), h);
    }
  });
  await step('Plan : ✏️ d’une ligne entre dans la vraie page ; « ← Plan » en haut à gauche revient sur la même carte', async () => {
    await hash('#/settings/admin'); await page.click('main [data-act=setSub][data-id=aEdit]'); await page.click('main [data-act=setSub][data-id=plan]'); await page.waitForSelector('[data-plan-list]');
    assert.equal(await page.locator('#adminbar [data-act=siteLeave]').count(), 1);
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/2-plan.png` });
    await page.locator('.plan-rub:not([open])').filter({ hasText: 'R-04' }).first().locator('> summary').click();
    const row = page.locator('.plan-line:visible', { hasText: 'Records' }).first(), id = await row.locator('.plan-enter').getAttribute('data-id');
    await row.locator('.plan-enter').click(); await page.waitForFunction(() => /#\/profile\/perfs/.test(location.hash));
    const b = await page.locator('#adminbar [data-act=sitePlanBack]').boundingBox(); assert.ok(b.x < 40 && b.y < 130, 'flèche en haut à gauche');
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/3-page.png` });
    await page.click('[data-act=sitePlanBack]'); await page.waitForSelector(`.plan-row.sel[data-id="${id}"]`); assert.ok(await page.locator(`.plan-row.sel[data-id="${id}"]`).isVisible(), 'la rubrique est restée ouverte');
    await page.click('.plan-panel [data-act=planEnter]'); await page.waitForSelector('[data-act=sitePlanBack]'); await page.click('[data-act=sitePlanBack]'); await page.waitForSelector('[data-plan-list]');
  });
  await step('mise en page depuis ✏️ : enregistrée pour tout le monde, celle de l’administrateur ne change pas', async () => {
    await hash('#/home/dash'); await page.click('#adminbar [data-act=editMenu]'); await page.click('#eltbar [data-act=editMore]'); await page.waitForSelector('[data-edit-menu]');
    if (process.env.SHOT) { await page.waitForTimeout(400); await page.screenshot({ path: `${process.env.SHOT}/4-menu.png` }); }
    await page.click('[data-act=closeSheet] >> nth=-1'); await page.waitForFunction(() => !document.querySelector('#sheet.open')); await page.click('#adminbar [data-act=editMenu]'); await page.locator('[data-block^="home."]').first().click({ force: true, position: { x: 8, y: 8 } }); await page.waitForSelector('#radial [data-id=miseenpage]'); await page.click('#radial [data-id=miseenpage]'); await page.waitForSelector('[data-act=laySave]');
    await page.evaluate(async () => { const { S, render } = await import('/state.js'); S.lay.list.find((e) => e.id === 'timer').as = 'off'; render(); });
    await page.click('[data-act=laySave]'); await page.click('[data-dlg="1"]');
    let g; for (let i = 0; i < 40; i++) { g = (await member.get('/api/global')).data; if (/"layout"/.test(JSON.stringify(g))) break; await page.waitForTimeout(250); }
    assert.match(JSON.stringify(g), /"off":\{"home":\[[^\]]*"timer"/, 'un membre reçoit le changement');
  });
  await step('changer de page pendant l’enregistrement : on reste sur la nouvelle page', async () => {
    await page.waitForFunction(() => !document.querySelector('[data-act=laySave]')); await page.click('#adminbar [data-act=editMenu]'); await page.locator('[data-block^="home."]').first().click({ force: true, position: { x: 8, y: 8 } }); await page.click('#radial [data-id=miseenpage]'); await page.waitForSelector('[data-act=laySave]');
    // La page change à l'instant précis où la réponse du serveur arrive.
    await page.evaluate(() => { const f = window.fetch; let put = false; window.fetch = async (u, o) => { const r = await f(u, o); if (o?.method === 'PUT' && /admin.global/.test(u)) put = true; else if (put && /api.global/.test(u)) { put = false; window.fetch = f; for (const k of ['json', 'text']) { const g = r[k].bind(r); r[k] = async () => { const v = await g(); location.hash = '#/profile/training'; window.__moved = true; return v; }; } } return r; }; });
    await page.click('[data-act=laySave]'); await page.click('[data-dlg="1"]'); await page.waitForFunction(() => window.__moved); await page.waitForTimeout(500);
    assert.equal(await page.evaluate(() => location.hash), '#/profile/training'); assert.equal(await page.locator('[data-act=laySave]').count(), 0);
  });
  await step('pendant une séance : réécrire un texte sans arrêter la séance', async () => {
    await page.evaluate(async () => { const { saveSeance } = await import('/state.js'); const { normalizeSession } = await import('/shared.js'); saveSeance(normalizeSession({ id: 'sx-site-1', name: 'Séance test', emoji: '🏋️', exercises: [{ name: 'Squat', mode: 'reps', sets: 3, repsMin: 8, repsMax: 8 }] })); });
    await hash('#/library/seance/sx-site-1'); await page.click('#main [data-act=play]'); await page.waitForSelector('#player.open'); await page.waitForSelector('#player .ptools [data-act=editMenu]');
    const e = await page.locator('#player .ptools [data-act=editMenu]').boundingBox(), fixed = await page.evaluate(() => getComputedStyle(document.querySelector('#player .ptools [data-act=editMenu]')).position);
    assert.ok(e.y < 130, `✏️ en haut de la séance (${e.y})`); assert.equal(fixed, 'static', 'il ne flotte pas sur la séance');
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/5a-seance.png` });
    await page.click('#player .ptools [data-act=editMenu]'); await page.waitForSelector('#eltbar'); // 27/12 : les textes se changent par le cercle (outil « texte »), plus par un menu
    const btn = page.locator('#player .pl h1:visible, #player .pl h2:visible, #player .pl h3:visible, #player .pl p:visible').filter({ hasText: /\p{L}{4}/u }).first(), was = (await btn.innerText()).trim();
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/5-seance.png` });
    await btn.click({ force: true }); await page.waitForSelector('#radial [data-id=texte]'); await page.click('#radial [data-id=texte]'); await page.waitForSelector('form[data-submit=textSave]'); await page.fill('form[data-submit=textSave] textarea', 'Texte réécrit ici'); await page.click('form[data-submit=textSave] .btn.pri');
    await page.waitForFunction(() => /Texte réécrit ici/.test(document.getElementById('player').innerText));
    assert.equal(await page.locator('#player.open').count(), 1, `séance toujours ouverte (« ${was} »)`);
    await page.click('#player .ptools [data-act=editMenu]'); assert.ok(await page.evaluate(async () => !!(await import('/state.js')).S.player));
    await page.evaluate(async () => { const { S } = await import('/state.js'); document.getElementById('player').classList.remove('open'); S.player = null; document.body.classList.remove('noscroll'); });
  });
  await step('« Quitter » : l’administrateur retrouve exactement ses réglages', async () => {
    await hash('#/home/dash'); await page.click('[data-act=siteLeave]'); await page.waitForFunction(() => !document.getElementById('adminbar'));
    const d = await root(); assert.equal(d.size, 'xl'); assert.equal(d.tint, 'marron'); assert.equal(d.help, 'none');
const [a, s, l] = JSON.parse(await mine()), [a0, s0, l0] = JSON.parse(before), look = (x) => { const o = JSON.parse(x); return ['size', 'tint', 'mode', 'palette', 'vibe', 'density', 'accent'].map((k) => o[k]); };
    assert.deepEqual(look(a), look(a0)); assert.deepEqual(s, s0, 'réglages'); assert.deepEqual(JSON.parse(l.lay), JSON.parse(l0.lay), 'mise en page personnelle');
    await page.waitForTimeout(900); assert.equal(await page.locator('[data-act=editMenu]:visible').count(), 0);
  });
  assert.deepEqual(errors, [], 'aucune erreur JavaScript');
} catch (e) { console.error(e); process.exit(1); } finally { await browser.close(); await srv.close?.(); }
console.log(`\n${count} étapes site admin E2E OK`); process.exit(0);
