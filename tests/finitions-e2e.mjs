// tests/finitions-e2e.mjs — 25/12/2026 : finitions de Sport face à Recettes (style « Carnet de montagne », haut de page, boutons d'une séance, tailles).
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
import { MEMBER_ROUTES } from './audit/routes.mjs';

const wrong = [], LARGE = 'body,button,h1{font-family:"DejaVu Sans",Verdana,sans-serif!important;letter-spacing:.03em!important}'; // certains téléphones ont une police plus large
const env = makeEnv(), c = new Client(env); await c.register('Finitions');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true, locale: 'fr-FR', timezoneId: 'Europe/Paris', serviceWorkers: 'block' }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message)); page.on('response', (r) => { if (r.status() >= 400 && !(r.status() === 401 && r.url().endsWith('/api/auth/me'))) errors.push(r.status() + ' ' + new URL(r.url()).pathname); });
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Finitions'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] [type=submit]');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => {
    const { S, putItem, saveSeance } = await import('/state.js'), { normalizeSession } = await import('/shared.js');
    putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.helpLevel = 'full';
    saveSeance(normalizeSession({ id: 'fin-1', name: 'Jambes', exercises: [{ name: 'Squat', sets: 3, repsMin: 8, repsMax: 10 }] }));
  });
  const go = async (r) => { await page.evaluate((x) => { location.hash = '#/' + x; }, r); await page.waitForTimeout(r.startsWith('settings/d') ? 150 : 90); };
  const look = async (a) => { await page.evaluate((x) => window.__sea.save({ ...window.__sea.load(), ...x }), a); await page.waitForTimeout(80); };
  const box = (sel) => page.evaluate((s) => { const e = [...document.querySelectorAll(s)].find((x) => x.offsetParent); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x, y: b.y + scrollY, r: b.right, w: b.width, h: b.height, b: b.bottom + scrollY }; }, sel);
  const ROUTES = [...MEMBER_ROUTES, 'library/seance/fin-1'];

  await step('pastille rouge des notifications : visible en entier, les icônes du haut ne sont pas coupées (3 largeurs)', async () => {
    for (const w of [320, 360, 412]) {
      await page.setViewportSize({ width: w, height: 800 }); await go('settings/main');
      const r = await page.evaluate(() => { const t = document.querySelector('.topicons'), b = t.querySelector('[data-act=notifOpen]'); if (!b.querySelector('.badge-dot')) b.insertAdjacentHTML('beforeend', '<i class="badge-dot">12</i>'); const p = b.querySelector('.badge-dot').getBoundingClientRect(), z = t.getBoundingClientRect(), n = t.nextElementSibling.getBoundingClientRect(); return { haut: p.top - z.top, droite: z.right - p.right, scroll: t.scrollWidth - t.clientWidth, dessus: p.right - n.left, y: p.top }; });
      assert.ok(r.haut >= 0 && r.droite >= 0 && r.scroll <= 1 && r.y >= 0 && r.dessus <= 0, `${w} ${JSON.stringify(r)}`);
    }
    await page.setViewportSize({ width: 360, height: 800 });
  });
  await step('retour et aide : deux vrais boutons sur la même ligne, le titre juste dessous', async () => {
    await go('settings/dColors'); const back = await box('.subhead .btn'), tour = await box('.pagetour .btn'), h1 = await box('main h1');
    for (const b of [back, tour]) assert.ok(b.h >= 44, JSON.stringify(b));
    assert.ok(Math.abs(back.y - tour.y) <= 2, `même ligne : ${back.y} / ${tour.y}`); assert.ok(back.r <= tour.x, 'pas de chevauchement'); assert.ok(h1.y >= back.b && h1.y - back.b < 30, `titre ${h1.y}, retour ${back.b}`);
  });
  await step('séance ouverte : retour et aide en haut, « Lancer » sur toute la largeur, puis les deux autres côte à côte', async () => {
    await go('library/seance/fin-1'); const T = '.seance-top ', back = await box(T + '.btn'), play = await box(T + '[data-act=play]'), others = await page.evaluate(() => [...document.querySelectorAll('.seance-top .btn:not(:first-child):not([data-act=play])')].map((e) => { const b = e.getBoundingClientRect(); return { y: b.y + scrollY, w: b.width, h: b.height }; }));
    const tour = await box('.pagetour .btn'), top = await box('.seance-top'); assert.ok(Math.abs(back.y - tour.y) <= 2, `${back.y} / ${tour.y}`);
    assert.ok(play.w >= top.w - 1 && play.h >= 54 && play.y >= back.b, JSON.stringify(play)); assert.equal(others.length, 2);
    assert.ok(others[0].y === others[1].y && others[0].y > play.y && Math.abs(others[0].w - others[1].w) < 2, JSON.stringify(others));
  });
  await step('Mes séances : « Lancer » en premier et en grand, les autres boutons de même largeur', async () => {
    await go('library/seances'); const w = await page.evaluate(() => [...document.querySelector('.seance-acts').querySelectorAll('.btn')].map((e) => Math.round(e.getBoundingClientRect().width)));
    assert.ok(w[0] > w[1] * 1.9, String(w)); assert.ok(w.slice(1).every((x) => Math.abs(x - w[1]) <= 1), String(w));
  });
  await step('un bouton atteint au clavier ne se cache pas sous la barre du haut', async () => {
    await page.setViewportSize({ width: 320, height: 568 }); await go('settings/help'); const y = await page.evaluate(() => { const b = document.querySelector('main .subhead .btn'); scrollTo(0, document.body.scrollHeight); b.focus(); b.scrollIntoView({ block: 'nearest' }); return [b.getBoundingClientRect().top, document.querySelector('header.top').getBoundingClientRect().bottom]; });
    assert.ok(y[0] >= y[1], String(y)); await page.setViewportSize({ width: 360, height: 800 });
  });
  await step('compte tout neuf : une séance prête et un programme en un toucher, les questions facultatives après', async () => {
    const neuf = new Client(env); await neuf.register('ToutNeuf'); const c2 = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', locale: 'fr-FR' }), p = await c2.newPage();
    await p.goto(srv.base); await p.click('[data-act=authPick][data-id=login]'); await p.fill('[name=username]', 'ToutNeuf'); await p.fill('[name=password]', 'motdepasse1'); await p.click('form[data-submit=login] [type=submit]'); await p.waitForSelector('[data-home-block=begin]');
    const ordre = await p.evaluate(() => [...document.querySelectorAll('#main [data-home-block]')].map((e) => e.dataset.homeBlock)); assert.ok(ordre.indexOf('create') < ordre.indexOf('shortcuts') && ordre.indexOf('shortcuts') < ordre.indexOf('begin'), String(ordre));
    assert.match(await p.locator('[data-home-block=begin]').innerText(), /sans rien remplir/);
    await p.click('[data-home-block=create] [data-act=progNew]'); await p.waitForSelector('#sheet [data-act=pwSave]:not([disabled])'); await p.keyboard.press('Escape'); // déjà rempli : un seul toucher suffit
    await p.evaluate(async () => (await import('/ui.js')).closeSheet()); await p.click('[data-home-block=create] [data-id=catalog]'); await p.waitForFunction(() => location.hash === '#/library/catalog'); await p.waitForSelector('#main .item, #main .card'); await c2.close();
  });
  await step('Affichage : le bandeau de rubriques garde sa place quand on touche une rubrique ou un réglage', async () => {
    await page.evaluate(async () => { const g = (await import('/global.js')).globalItems(); let l = g.find((x) => x.kind === 'layout' && x.id === 'default'); if (!l) { l = { kind: 'layout', id: 'default', data: { pages: {}, off: {} } }; g.push(l); } l.data = { ...l.data, pages: { ...(l.data.pages || {}), formes: [{ id: 'display', as: 'big' }] } }; }); await go('settings/display'); const pos = () => page.evaluate(() => { const b = document.querySelector('[data-display-band]'), o = b.querySelector('.on').getBoundingClientRect(); return { x: b.scrollLeft, vu: o.left >= 0 && o.right <= innerWidth + 1 }; });
    await page.locator('[data-display-band] .band-chip').last().scrollIntoViewIfNeeded(); await page.locator('[data-display-band] .band-chip').last().click(); await page.waitForTimeout(150);
    const a = await pos(); assert.ok(a.x > 50 && a.vu, JSON.stringify(a)); await page.evaluate(async () => (await import('/state.js')).render()); const b = await pos(); assert.ok(Math.abs(b.x - a.x) < 2 && b.vu, JSON.stringify([a, b]));
  });
  await step('onglet actif bien visible, raccourcis de l’accueil en tuiles', async () => {
    await go('home/dash'); const on = await page.evaluate(() => { const g = (s) => getComputedStyle(document.querySelector(s)).backgroundColor; return [g('nav.tabs button.on'), g('nav.tabs button:not(.on)')]; }); assert.notEqual(on[0], on[1]); assert.ok(!/, 0(\.\d+)?\)$/.test(on[0]), on[0]);
    const y = await page.evaluate(() => [...document.querySelectorAll('[data-home-block=shortcuts] .grid2 .btn')].map((e) => Math.round(e.getBoundingClientRect().y))); assert.equal(y.length, 5); assert.equal(y[0], y[1]); assert.equal(y[2], y[3]);
    const dernier = await page.evaluate(() => { const g = document.querySelector('[data-home-block=shortcuts] .grid2'), b = g.lastElementChild; return Math.round(g.getBoundingClientRect().width - b.getBoundingClientRect().width); }); assert.ok(dernier <= 2, `cinquième tuile (« Ma journée ») sur toute la ligne : ${dernier}`);
  });
  await step('boutons d’au moins 44 px, rien qui dépasse : 360 px, puis 320 px, puis texte très grand', async () => {
    for (const [w, size] of [[360, 'm'], [320, 'm'], [320, 'xl']]) {
      await page.setViewportSize({ width: w, height: 800 }); await look({ size });
      for (const r of ROUTES) {
        await go(r); const bad = await page.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth,
          small: [...document.querySelectorAll('main :is(.btn,.chip,summary)')].filter((e) => { const h = e.getBoundingClientRect().height; return h && h < 43.5; }).map((e) => e.className + ' ' + e.textContent.trim().slice(0, 30)),
          hid: [...document.querySelectorAll('main :is(.pagetour .btn)')].flatMap((t) => { const a = t.getBoundingClientRect(); return [...document.querySelectorAll('main :is(.subhead .btn,.seance-top .btn)')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1; }).map((e) => e.textContent.trim()); }),
          title: (() => { const h = document.querySelector('main .pagetour + h1'), t = document.querySelector('main .pagetour .btn'); if (!h || !t) return 0; const R = document.createRange(); R.selectNodeContents(h); const a = t.getBoundingClientRect(); return [...R.getClientRects()].filter((b) => b.width && b.right > a.left + 1 && b.top < a.bottom - 1 && b.bottom > a.top + 1).length; })() }));
        if (bad.over > 0 || bad.small.length || bad.hid.length || bad.title) wrong.push(`${r} ${w}/${size} ${JSON.stringify(bad)}`);
      }
    }
    await page.setViewportSize({ width: 360, height: 800 }); await look({ size: 'm' }); assert.deepEqual(wrong, []);
  });
  // GitHub, 25/12 : avec une police un peu plus large (chaque téléphone a la sienne), « Visite de cette page » passait sur le bouton retour.
  await step('police large du téléphone : retour, aide et titre ne se touchent pas, à 340 et 360 px', async () => {
    const css = await page.addStyleTag({ content: LARGE }), touche = [];
    for (const w of [340, 360]) {
      await page.setViewportSize({ width: w, height: 800 });
      for (const r of ['settings/help', 'settings/updates', 'settings/bug', 'settings/dColors', 'library/seance/fin-1', 'home/dash', 'progress/stats']) {
        await go(r); const bad = await page.evaluate(() => { const t = document.querySelector('main .pagetour .btn'); if (!t) return ''; const a = t.getBoundingClientRect(), hit = (b) => b.width && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
          const R = document.createRange(), h = document.querySelector('main .pagetour + h1'); if (h) R.selectNodeContents(h);
          return [[...document.querySelectorAll('main :is(.subhead .btn,.seance-top .btn)')].some((e) => hit(e.getBoundingClientRect())) && 'retour', h && [...R.getClientRects()].some(hit) && 'titre', t.scrollWidth > t.clientWidth + 1 && 'texte coupé', a.height < 43.5 && 'petit', document.documentElement.scrollWidth > innerWidth && 'dépasse'].filter(Boolean).join(); });
        if (bad) touche.push(`${r} ${w} : ${bad}`);
      }
    }
    await css.evaluate((e) => e.remove()); await page.setViewportSize({ width: 360, height: 800 }); assert.deepEqual(touche, []);
  });
  const style = () => page.evaluate(() => { const b = getComputedStyle(document.body, '::before'), h = getComputedStyle(document.querySelector('main h1')); return { map: b.content !== 'none' && b.display !== 'none' && /courbes/.test(b.maskImage || b.webkitMaskImage), font: /^"?Titres/.test(h.fontFamily) }; });
  await step('« Carnet de montagne » au départ ; « Sobre » le retire et reste choisi après rechargement', async () => {
    await go('settings/dColors'); assert.deepEqual(await style(), { map: true, font: true }); assert.ok(await page.evaluate(async () => { await document.fonts.load('600 20px Titres'); return document.fonts.check('600 20px Titres'); }));
    await page.click('[data-choice-group=vibe] > :nth-child(2)'); await page.waitForTimeout(100); assert.deepEqual(await style(), { map: false, font: false });
    await page.waitForFunction(async () => (await import('/state.js')).S.items.get('config/appearance')?.d?.vibe === 'sobre');
    await page.reload(); await page.waitForSelector('main h1'); assert.deepEqual(await style(), { map: false, font: false }); assert.ok(await page.locator('[data-choice-group=vibe] > :nth-child(2)').first().getAttribute('class').then((x) => /\bon\b/.test(x)));
    assert.ok(await page.locator('#main .palette').count(), 'les couleurs restent réglables en Sobre'); await look({ vibe: 'classique' });
  });
  await step('lecture facile : police lisible gardée ; contraste renforcé et couleurs « Contraste fort » : aucun dessin de fond', async () => {
    await look({ easy: 'on' }); assert.equal((await style()).font, false); await look({ easy: 'off', contrast: 'on' }); assert.equal((await style()).map, false);
    await look({ contrast: 'off', palette: 'contraste' }); assert.equal((await style()).map, false); await look({ palette: 'gres' });
  });
  await step('textes lisibles sur le nouveau fond (4,5 au moins), courbes comprises, clair et sombre', async () => {
    await go('settings/dColors'); const n = await page.locator('#main .palette button').count(); const low = []; assert.ok(n >= 12, 'les 12 couleurs : ' + n);
    for (const mode of ['light', 'dark']) for (let i = 0; i < n; i++) {
      await look({ mode }); await page.locator('#main .palette button').nth(i).click(); await page.waitForTimeout(60); const color = (await page.locator('#main .palette button').nth(i).innerText()).trim(); if (/Contraste/.test(color)) continue;
      const r = await page.evaluate(() => {
        const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), px = (...cs) => { cv.clearRect(0, 0, 1, 1); for (const [c, a] of cs) { cv.globalAlpha = a; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); } cv.globalAlpha = 1; return [...cv.getImageData(0, 0, 1, 1).data]; };
        const L = (p) => p.slice(0, 3).map((v) => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((t, v, i) => t + v * [.2126, .7152, .0722][i], 0), ratio = (a, b) => { const [x, y] = [L(a), L(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
        const v = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(), o = Number(getComputedStyle(document.body, '::before').opacity);
        const bgs = { fond: px([v('--bg'), 1]), courbe: px([v('--bg'), 1], [v('--accent'), o]), carte: px([v('--card'), 1]), bouton: px([v('--card2'), 1]) }, out = {};
        for (const t of ['--text', '--muted']) for (const [k, b] of Object.entries(bgs)) out[t + ' ' + k] = ratio(px([v(t), 1]), b);
        for (const k of ['fond', 'carte']) out['--accent ' + k] = ratio(px([v('--accent'), 1]), bgs[k]); const kc = document.querySelector('main').appendChild(Object.assign(document.createElement('div'), { className: 'kicker' })), kcol = getComputedStyle(kc).color; kc.remove(); out['titre de partie courbe'] = ratio(px([kcol, 1]), bgs.courbe); out.onglet = ratio(px([v('--on-accent'), 1]), px([v('--accent'), 1])); return out;
      });
      for (const [k, v] of Object.entries(r)) if (v < 4.5) low.push(`${mode} ${color} ${k} : ${v.toFixed(2)}`);
    }
    assert.deepEqual(low, []);
  });
  await step('séance en cours : les boutons du haut sur une seule ligne, 44 px', async () => {
    await go('library/seance/fin-1'); await page.click('.seance-top [data-act=play]'); await page.waitForSelector('.ptools .btn');
    const mesure = () => page.evaluate(() => [...document.querySelectorAll('.ptools .btn')].map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.y), r.height]; })), aligne = (b) => { assert.equal(b.length, 4); assert.ok(b.every(([y, h]) => y === b[0][0] && h >= 44), JSON.stringify(b)); };
    aligne(await mesure()); const css = await page.addStyleTag({ content: LARGE }); aligne(await mesure()); await css.evaluate((e) => e.remove()); // police large : un texte sur deux lignes ne décale pas son bouton
  });
  await step('fiche d’une séance : « Visite de cette page » se touche vraiment, rien ne la recouvre', async () => {
    await page.reload(); await page.waitForSelector('nav.tabs'); await go('library/seance/fin-1'); await page.waitForSelector('.pagetour .btn');
    const dessus = await page.evaluate(() => { scrollTo(0, 0); const b = document.querySelector('.pagetour .btn'), r = b.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return b.contains(t) ? '' : t?.className || 'autre'; });
    assert.equal(dessus, '', 'recouverte par : ' + dessus);
  });
  await step('aucune erreur dans la page', async () => assert.deepEqual(errors, []));
} catch (e) { console.error(e); process.exit(1); } finally { await browser.close(); await srv.close?.(); }
console.log(`\n${count} étapes finitions E2E OK`); process.exit(0);
