// tests/affichage-couleurs-e2e.mjs — 23/12/2026 : 12 couleurs nommées, lisibles en clair et en sombre, retour à l'affichage d'origine, 360 px.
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
  const go = (h) => page.evaluate((x) => { location.hash = x; }, h), mode = (m) => page.evaluate((x) => window.__sea.save({ ...window.__sea.load(), mode: x }), m);
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const probe = () => page.evaluate(() => { const d = document.createElement('div'), rgb = (v) => { d.style.color = `var(${v})`; return getComputedStyle(d).color.match(/\d+/g).slice(0, 3).map(Number); }; document.body.append(d); const o = { accent: rgb('--accent'), on: rgb('--on-accent'), bg: rgb('--bg'), card: rgb('--card') }; d.remove(); return o; });
  const palette = async () => { if (!await page.locator('.macouleur[open]').count()) await page.click('.macouleur > summary'); await page.locator('.palette .swb').first().waitFor(); };
  await step('28/12 : « Ma couleur » est un seul bouton fermé, qui dit la couleur en cours', async () => {
    await go('#/settings/dColors'); await page.waitForSelector('.macouleur > summary');
    assert.equal(await page.locator('.palette .swb').first().isVisible(), false); assert.match(await page.locator('.macouleur > summary').innerText(), /Ma couleur\s+Or/);
  });
  await step('12 couleurs avec leur nom, assez grandes, sans déborder', async () => {
    await palette(); const names = await page.locator('.palette .swb small').allInnerTexts();
    assert.equal(names.length, 12); assert.equal(new Set(names).size, 12); assert.ok(names.every((n) => n.length > 1));
    for (const b of await page.locator('.palette .swb').all()) { const x = await b.boundingBox(); assert.ok(x.height >= 44 && x.width >= 44 && x.x >= 0 && x.x + x.width <= 360); }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 360));
  });
  await step('chaque couleur s’applique, une seule est cochée, et reste lisible (4,5 pour 1) en clair et en sombre', async () => {
    const seen = { light: new Set(), dark: new Set() };
    for (const m of ['light', 'dark']) { await mode(m); for (let i = 0; i < 12; i++) {
      await page.locator('.palette .swb').nth(i).click(); await page.waitForFunction((k) => document.querySelectorAll('.palette .swb')[k].classList.contains('on'), i);
      assert.equal(await page.locator('.palette .swb.on').count(), 1); const c = await probe(); seen[m].add(c.accent.join());
      for (const [n, x] of [['texte du bouton', c.on], ['fond', c.bg], ['carte', c.card]]) assert.ok(ratio(c.accent, x) >= 4.5, `couleur ${i} en ${m}, ${n} : ${ratio(c.accent, x).toFixed(2)}`);
    } }
    assert.equal(seen.light.size, 12); assert.equal(seen.dark.size, 12);
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/c1.png` });
  });
  await step('la couleur choisie est gardée après rechargement', async () => {
    await page.locator('.palette .swb', { hasText: 'Turquoise' }).click(); await page.reload(); await page.waitForSelector('.macouleur > summary'); assert.match(await page.locator('.macouleur > summary').innerText(), /Turquoise/); await palette(); assert.match(await page.locator('.palette .swb.on').innerText(), /Turquoise/);
  });
  await step('palette libre : une couleur trop foncée ou trop pâle reste lisible, en clair et en sombre', async () => {
    for (const m of ['light', 'dark']) { await mode(m); for (const c of ['#101040', '#ffffcc', '#808080']) {
      await palette(); await page.locator('[data-change=appearColorFree]').evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('change', { bubbles: true })); }, c);
      await page.waitForFunction((v) => window.__sea.load().accent === v, c); const x = await probe();
      for (const [n, y] of [['texte du bouton', x.on], ['fond', x.bg], ['carte', x.card]]) assert.ok(ratio(x.accent, y) >= 4.5, `${c} en ${m}, ${n} : ${ratio(x.accent, y).toFixed(2)}`);
      assert.match(await page.locator('.macouleur > summary').innerText(), /À moi/);
    } }
  });
  await step('taille du texte (28/12) : « Normal » vaut l’ancien « Petit », « Grand » et « Très grand » ne changent pas', async () => {
    const px = async (s) => { await page.evaluate((v) => window.__sea.save({ ...window.__sea.load(), size: v }), s); return page.evaluate(() => getComputedStyle(document.documentElement).fontSize); };
    assert.deepEqual([await px('s'), await px('l'), await px('xl'), await px('m')], ['13px', '18px', '20px', '14.5px']);
  });
  await step('« Revenir à l’affichage d’origine » demande avant, puis garde l’accessibilité', async () => {
    await page.evaluate(() => window.__sea.save({ ...window.__sea.load(), size: 'xl', big: 'on', vibe: 'neon' })); await go('#/settings/dTheme');
    await page.click('[data-act=appearReset]'); await page.waitForSelector('#dialog.open'); assert.equal(await page.evaluate(() => window.__sea.load().size), 'xl', 'rien avant la confirmation');
    await page.click('[data-dlg="1"]'); await page.waitForFunction(() => window.__sea.load().size === 'm');
    const a = await page.evaluate(() => window.__sea.load()); assert.deepEqual([a.mode, a.palette, a.accent, a.vibe, a.big], ['auto', 'gres', '', 'classique', 'on']);
    if (process.env.SHOT) { await page.waitForTimeout(300); await page.screenshot({ path: `${process.env.SHOT}/c2.png` }); }
  });
  await step('dans le site admin : l’affichage du compte reste celui du compte (couleurs, thème), sans note', async () => {
    await go('#/settings/main'); const look = () => page.evaluate(() => { const c = getComputedStyle(document.documentElement); const d = document.documentElement.dataset; return JSON.stringify([c.getPropertyValue('--accent'), c.getPropertyValue('--bg'), d.theme, d.vibe, d.size, d.contrast]); });
    const before = await look(); await page.click('#penentry [data-act=editHere]'); await page.waitForSelector('#eltbar'); await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#adminbar'); await page.waitForTimeout(300);
    assert.equal(await look(), before, 'rien ne change d’aspect en entrant dans le site admin');
    await go('#/settings/dColors'); await page.waitForSelector('[data-act=appearColor], [data-act=appear][data-k=vibe]'); assert.equal(await page.locator('[data-own-look]').count(), 0); assert.equal(await look(), before);
  });
  assert.deepEqual(errors, [], 'aucune erreur JavaScript');
} catch (e) { console.error(e); process.exit(1); } finally { await browser.close(); await srv.close?.(); }
console.log(`\n${count} étapes affichage E2E OK`); process.exit(0);
