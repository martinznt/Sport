// tests/radial-e2e.mjs — 26/12 (Martin) : ✏️ active tout de suite la modification de la page ; toucher un élément montre un cercle d'outils ;
// retoucher ✏️ en sort. L'affichage du compte reste celui du compte dans le site admin. 360 px.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' });
const admin = new Client(env); await admin.register('ChefCercle');
const member = new Client(env); await member.register('MembreCercle');
assert.equal((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const login = async (page, user) => {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', user); await page.fill('[name=password]', 'motdepasse1'); await page.click('form [type=submit], form .btn.pri');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'level', 'equip', 'name', 'weight', 'height', 'age', 'sex', 'avoid'], goals: ['muscle'] }); S.settings.onboarded = true; (await import('/ui.js')).closeSheet(); });
};
try {
  const mk = async () => { const c = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', hasTouch: true }), p = await c.newPage(); p.setDefaultTimeout(8000); p.errors = []; p.on('pageerror', (e) => p.errors.push(e.message)); return p; };
  const page = await mk(), mem = await mk(); await login(page, 'ChefCercle'); await login(mem, 'MembreCercle');
  await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('#penentry [data-act=editHere]'); await page.click('#penentry [data-act=editHere]'); await page.waitForSelector('#eltbar'); await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#adminbar');
  await step('✏️ active tout de suite la modification, sans menu à choisir ; retoucher ✏️ en sort', async () => {
    await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('[data-block^="home."]');
    await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#eltbar');
    assert.equal(await page.locator('#adminbar [data-act=editMenu]').getAttribute('aria-pressed'), 'true'); assert.equal(await page.locator('[data-edit-menu]').count(), 0, 'pas de menu entre les deux');
    await page.click('#adminbar [data-act=editMenu]'); await page.waitForFunction(() => !document.getElementById('eltbar'));
    assert.equal(await page.locator('#adminbar [data-act=editMenu]').getAttribute('aria-pressed'), 'false');
  });
  await step('toucher un élément : un cercle d’outils apparaît, dans l’écran, avec « Qui y a accès » et « Cacher »', async () => {
    await page.click('#adminbar [data-act=editMenu]'); await page.locator('[data-block="home.create"]').locator('[data-act=newChoose]').click(); await page.waitForSelector('#radial');
    const r = await page.evaluate(() => [...document.querySelectorAll('#radial button')].map((b) => { const x = b.getBoundingClientRect(); return { id: b.dataset.id || 'x', ok: x.left >= 0 && x.right <= innerWidth && x.top >= 0 && x.bottom <= innerHeight, w: x.width }; }));
    assert.ok(r.length >= 4, 'au moins quatre outils'); assert.ok(r.every((b) => b.ok && b.w >= 36), `tout tient dans l’écran, assez grand : ${JSON.stringify(r)}`);
    for (const id of ['acces', 'cacher', 'ajouter', 'plus']) assert.equal(await page.locator(`#radial [data-id=${id}]`).count(), 1, id);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 360), 'pas de débordement');
  });
  await step('« Cacher » demande, puis le membre ne le voit plus ; l’administrateur le voit encore ; rien n’est effacé', async () => {
    await page.click('#radial [data-id=cacher]'); await page.click('#dialog [data-dlg="1"]');
    await page.waitForFunction(async () => Object.keys((await import('/views-adds.js')).adds().see).length > 0);
    await mem.evaluate(async () => { location.hash = '#/home/dash'; await (await import('/content.js')).loadGlobal(); (await import('/state.js')).render(); }); await mem.waitForSelector('[data-block^="home."]');
    assert.equal(await mem.locator('[data-block="home.create"] [data-act=newChoose]:visible').count(), 0, 'le bouton est caché pour le membre'); assert.equal(await page.locator('[data-block="home.create"] [data-act=newChoose]').count(), 1, 'toujours là pour l’administrateur');
  });
  await step('« Voir toutes les actions » ouvre la fiche complète ; fermer le cercle ne change rien', async () => {
    await page.locator('[data-block="home.create"]').locator('[data-act=newChoose]').click(); await page.waitForSelector('#radial'); await page.click('#radial [data-id=plus]'); await page.waitForSelector('[data-elt-sheet]'); assert.equal(await page.locator('#radial').count(), 0);
    await page.click('#sheet [data-act=closeSheet]:visible >> nth=-1'); await page.locator('[data-block="home.create"]').locator('[data-act=newChoose]').click(); await page.waitForSelector('#radial'); await page.click('#radial [data-act=radialOff]'); assert.equal(await page.locator('#radial').count(), 0);
  });
  const pickBlock = async (detail) => {
    await page.evaluate(async (d) => { location.hash = '#/home/dash'; const { S, render } = await import('/state.js'); S.homeDetails = d; render(); }, !!detail); await page.waitForSelector('[data-block^="home."]');
    const id = await page.evaluate(async (d) => { const { FEATURES, foldable } = await import('/layout.js'); return [...document.querySelectorAll('[data-block^="home."]')].map((b) => b.dataset.block.split('.')[1]).find((x) => d ? foldable(FEATURES.home[x]) : x === 'shortcuts' && document.querySelector(`[data-block="home.${x}"] [data-act]`)); }, !!detail);
    if (!id) console.log(JSON.stringify(await page.evaluate(async () => { const { FEATURES } = await import('/layout.js'); return [...document.querySelectorAll('[data-block^="home."]')].map((b) => b.dataset.block + ':' + (FEATURES.home[b.dataset.block.split('.')[1]]?.k.length) + ':' + b.querySelectorAll('[data-act]').length); }))); assert.ok(id, 'un bloc de l’accueil avec un bouton'); if (!(await page.locator('#eltbar').count())) await page.click('#adminbar [data-act=editMenu]');
    const t = detail ? page.locator(`[data-block="home.${id}"]`).first() : page.locator(`[data-block="home.${id}"] [data-act]:visible`).first(); await t.scrollIntoViewIfNeeded(); await t.click(); await page.waitForSelector('#radial', { timeout: 4000 }).catch(async () => { console.log(JSON.stringify(await page.evaluate(async () => ({ elt: (await import('/state.js')).S.eltMode, bar: !!document.getElementById('eltbar'), sheet: document.getElementById('sheet')?.className, hash: location.hash })))); throw new Error('pas de cercle'); }); return id;
  };
  await step('accueil : monter et descendre agissent tout de suite sur le bloc touché (pour tout le monde), et le cercle revient', async () => {
    const id = await pickBlock(false); const order = () => page.evaluate(() => [...document.querySelectorAll('[data-home-block]')].map((b) => b.dataset.homeBlock));
    for (const t of ['monter', 'descendre']) assert.equal(await page.locator(`#radial [data-id=${t}]`).count(), 1, t); assert.equal(await page.locator('#radial [data-id=forme]').count(), 1, 'la forme est possible aussi sur l’accueil simple (bandeau à dérouler)');
    const o0 = await order(), i0 = o0.indexOf(id); await page.click('#radial [data-id=descendre]'); await page.waitForFunction((x) => [...document.querySelectorAll('[data-home-block]')].map((b) => b.dataset.homeBlock).indexOf(x) > 0, id); await page.waitForSelector('#radial');
    assert.equal((await order()).indexOf(id), i0 + 1, 'descendu d’un cran');
    await page.click('#radial [data-id=monter]'); await page.waitForFunction(([x, i]) => [...document.querySelectorAll('[data-home-block]')].map((b) => b.dataset.homeBlock).indexOf(x) === i, [id, i0]); await page.waitForSelector('#radial');
    assert.ok((await page.evaluate(async () => (await import('/global.js')).globalLayout())).pages?.homesimple, 'enregistré pour tout le monde');
    const m = await mem.evaluate(async () => { await (await import('/content.js')).loadGlobal(); return (await import('/layout.js')).homeSimpleOrder(); }); assert.equal(m.length, 7);
  });
  await step('accueil complet : « Changer la forme » change la forme du bloc touché tout de suite', async () => {
    const id = await pickBlock(true); const form = () => page.evaluate(async (x) => (await import('/layout.js')).layout('home').find((e) => e.id === x).as, id);
    assert.equal(await page.locator('#radial [data-id=forme]').count(), 1); const f0 = await form(); await page.click('#radial [data-id=forme]');
    await page.waitForFunction(async ([x, f]) => (await import('/layout.js')).layout('home').find((e) => e.id === x).as !== f, [id, f0]);
    await page.evaluate(async (x) => { const { layQuick } = await import('/layout.js'); await layQuick('home', x, 'forme'); }, id); await page.waitForFunction(async ([x, f]) => (await import('/layout.js')).layout('home').find((e) => e.id === x).as === f, [id, f0]);
    // Deux touchers très rapprochés comptent tous les deux ; et une lecture lancée pendant l'enregistrement ne laisse pas l'ancienne mise en page (26/12).
    await page.evaluate(async (x) => { const { layQuick } = await import('/layout.js'); await Promise.all([layQuick('home', x, 'forme'), layQuick('home', x, 'forme')]); }, id); assert.equal(await form(), f0, 'deux changements de suite, aucun perdu');
    const apres = await page.evaluate(async (x) => {
      const { layQuick, layout } = await import('/layout.js'), { loadGlobal } = await import('/content.js'), vrai = window.fetch; let n = 0;
      window.fetch = async (u, o) => { if (!/\/api\/global$/.test(String(u?.url || u))) return vrai(u, o); n++; if (n === 1) { loadGlobal(); return vrai(u, o); } await new Promise((r) => setTimeout(r, 300)); return vrai(u, o); };
      try { await layQuick('home', x, 'forme'); return { n, as: layout('home').find((e) => e.id === x).as }; } finally { window.fetch = vrai; }
    }, id);
    assert.ok(apres.n >= 2, 'une deuxième lecture a bien doublé la première'); assert.notEqual(apres.as, f0, 'le changement est là dès que l’enregistrement est fini');
    await page.evaluate(async (x) => { const { layQuick } = await import('/layout.js'); await layQuick('home', x, 'forme'); }, id); assert.equal(await form(), f0);
    await page.evaluate(async () => { const { S, render } = await import('/state.js'); S.homeDetails = false; render(); }); await page.evaluate(() => document.getElementById('radial')?.remove());
  });
  await step('accueil complet : un bloc à forme unique peut devenir un bandeau à dérouler', async () => {
    await page.evaluate(async () => { location.hash = '#/home/dash'; const { S, render } = await import('/state.js'); S.homeDetails = true; render(); }); await page.waitForSelector('[data-block^="home."]');
    const id = await page.evaluate(async () => { const { FEATURES, foldable } = await import('/layout.js'); return [...document.querySelectorAll('[data-block^="home."]')].map((b) => b.dataset.block.split('.')[1]).find((x) => FEATURES.home[x] && FEATURES.home[x].k.length === 1 && foldable(FEATURES.home[x])); });
    assert.ok(id, 'un bloc à forme unique à l’accueil complet'); if (!(await page.locator('#eltbar').count())) await page.click('#adminbar [data-act=editMenu]');
    const t = page.locator(`[data-block="home.${id}"]`).first(); await t.evaluate((n) => n.scrollIntoView({ block: 'center' })); await t.click({ position: { x: 8, y: 8 } }); await page.waitForSelector('#radial [data-id=forme]'); await page.click('#radial [data-id=forme]');
    await page.waitForSelector(`[data-acc-block="home.${id}"] .acc-head`); assert.equal(await page.locator(`[data-acc-block="home.${id}"] .acc-body, [data-acc-block="home.${id}"] > :not(.acc-head)`).count(), 0, 'replié au départ');
    await page.evaluate(async (x) => { const { layQuick } = await import('/layout.js'); await layQuick('home', x, 'forme'); }, id); await page.waitForFunction((x) => !document.querySelector(`[data-acc-block="home.${x}"]`), id);
    await page.evaluate(async () => { const { S, render } = await import('/state.js'); S.homeDetails = false; render(); }); await page.evaluate(() => document.getElementById('radial')?.remove());
  });
  await step('toute carte d’une page : monter, descendre, supprimer, remettre (pages de profil)', async () => {
    if (!(await page.locator('#eltbar').count())) await page.click('#adminbar [data-act=editMenu]');
    let info = null; const pick = () => page.evaluate(() => { const z = [...document.querySelectorAll('main .card[data-zone]')].filter((n) => [...n.parentElement.children].filter((x) => x.dataset?.zone).length > 1 && n.querySelector(':scope > h2, :scope > h3, :scope > .row > h3')); const n = z[0]; return n ? { id: n.dataset.zone, idx: [...n.parentElement.children].filter((x) => x.dataset?.zone).indexOf(n) } : null; null; });
    for (const r of ['#/profile/bilan', '#/profile/objectifs', '#/profile/corps', '#/profile/sports', '#/settings/display', '#/library']) { await page.evaluate((x) => { location.hash = x; }, r); await page.waitForTimeout(700); info = await pick(); if (info) break; }
    assert.ok(info, 'une carte avec une voisine'); const sel = `[data-zone="${info.id}"]`, order = () => page.evaluate((x) => { const n = document.querySelector(`[data-zone="${x}"]`); return [...n.parentElement.children].filter((y) => y.dataset?.zone).map((y) => y.dataset.zone); }, info.id);
    const head = page.locator(`${sel} :is(h2, h3)`).first(); await head.evaluate((n) => n.scrollIntoView({ block: 'center' })); await head.click(); await page.waitForSelector('#radial [data-id=descendre]');
    const o0 = await order(); await page.click(info.idx === o0.length - 1 ? '#radial [data-id=monter]' : '#radial [data-id=descendre]');
    await page.waitForFunction(async (x) => ((await import('/global.js')).globalLayout().pages?.zones || []).length > 0, info.id); await page.waitForFunction(([x, o]) => JSON.stringify([...document.querySelector(`[data-zone="${x}"]`).parentElement.children].filter((y) => y.dataset?.zone).map((y) => y.dataset.zone)) !== o, [info.id, JSON.stringify(o0)]);
    const m = await mem.evaluate(async () => { await (await import('/content.js')).loadGlobal(); return ((await import('/global.js')).globalLayout().pages?.zones || []).map((e) => e.id); }); assert.ok(m.includes(info.id), 'tout le monde reçoit l’ordre');
    const o1 = await order(), hashNow = await page.evaluate(() => location.hash), ordM = () => mem.evaluate((x) => { const n = document.querySelector(`[data-zone="${x}"]`); return n ? [...n.parentElement.children].filter((y) => y.dataset?.zone).map((y) => y.dataset.zone) : null; }, info.id);
    await mem.evaluate((x) => { location.hash = x; }, hashNow); await mem.reload(); await mem.waitForFunction(async () => (await import('/state.js')).S.loaded); await mem.waitForSelector(sel).catch(() => {}); await mem.waitForTimeout(600);
    assert.deepEqual(await ordM(), o1, 'un membre, après rechargement, voit le nouvel ordre'); assert.notDeepEqual(o1, o0, 'et il a bien changé');
    await page.waitForSelector('#radial'); await page.click('#radial [data-id=cacher]'); await page.click('#dialog [data-dlg="1"]');
    await page.waitForFunction(async (k) => !!(await import('/views-adds.js')).adds().see[k], `zone:${info.id}`);
    await mem.evaluate(async () => { location.hash = '#/profile/bilan'; await (await import('/content.js')).loadGlobal(); (await import('/state.js')).render(); }); await mem.waitForSelector('main [data-zone]');
    assert.equal(await mem.locator(`${sel}:visible`).count(), 0, 'le membre ne la voit plus'); assert.equal(await page.locator(`${sel}:visible`).count(), 1, 'l’administrateur la voit encore');
    await page.locator(`${sel} :is(h2, h3)`).first().click(); await page.waitForSelector('#radial [data-id=remettre]'); await page.click('#radial [data-id=remettre]');
    await page.waitForFunction(async (k) => !(await import('/views-adds.js')).adds().see[k], `zone:${info.id}`);
    await page.evaluate(() => document.getElementById('radial')?.remove());
  });
  await step('l’élément touché est entouré, son nom est dans la barre ; le cercle suit l’élément quand on défile', async () => {
    await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('[data-block^="home."]'); await page.evaluate(() => scrollTo(0, 0));
    const t = page.locator('[data-block^="home."] [data-act]:visible').first(); await t.evaluate((n) => n.scrollIntoView({ block: 'center' })); await t.click(); await page.waitForSelector('#radial');
    assert.equal(await page.locator('.radial-on').count(), 1, 'un seul élément est entouré'); assert.match(await page.locator('#eltbar [data-elt-name]').innerText(), /Tu modifies/);
    assert.equal(await page.locator('#radial .radial-name').count(), 0, 'plus de nom au centre du cercle');
    const gap = () => page.evaluate(() => { const r = document.querySelector('.radial-on').getBoundingClientRect(), b = document.getElementById('radial'); return b ? b.getBoundingClientRect().top - r.top : null; });
    await page.waitForTimeout(400); const g0 = await gap(); await page.evaluate(() => scrollBy(0, 30)); await page.waitForTimeout(300); const g1 = await gap();
    assert.ok(g1 === null || Math.abs(g1 - g0) <= 45, `le cercle suit l’élément (${g0} → ${g1})`);
    await page.evaluate(() => scrollBy(0, 3000)); await page.waitForTimeout(300); assert.equal(await page.locator('#radial').count(), 0, 'élément sorti de l’écran : le cercle se ferme');
    assert.equal(await page.locator('.radial-on').count(), 0);
  });
  await step('l’outil ✏️ ouvre le texte touché, puis revient au cercle', async () => {
    await page.evaluate(() => scrollTo(0, 0)); const t = page.locator('[data-block^="home."] [data-act]:visible').first(); await t.click(); await page.waitForSelector('#radial'); await page.click('#radial [data-id=texte]');
    await page.waitForSelector('form[data-submit=textSave]'); assert.equal(await page.locator('#radial').count(), 0);
    await page.click('[data-act=textCancel]'); await page.waitForSelector('#radial'); assert.equal(await page.locator('#eltbar').count(), 1, 'toujours en modification');
  });
  await step('changer de page ferme le cercle : il ne reste pas par-dessus les boutons de la page suivante', async () => {
    await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('#main h1'); await page.locator('#main h1').first().click(); await page.waitForSelector('#radial [data-id]');
    await page.evaluate(() => { location.hash = '#/library/home'; }); await page.waitForSelector('#main .porte'); assert.equal(await page.locator('#radial').count(), 0);
  });
  await step('toucher marche aussi dans les réglages et dans l’administration', async () => {
    for (const hash of ['#/settings/main', '#/settings/display', '#/settings/acces', '#/settings/plan']) {
      await page.evaluate((x) => { location.hash = x; }, hash); await page.waitForTimeout(700); if (!(await page.locator('#eltbar').count())) await page.click('#adminbar [data-act=editMenu]');
      await page.evaluate(() => scrollTo(0, 0)); const t = page.locator('main [data-act]:visible, main h2:visible, main .card:visible').first(); await t.click({ force: true }); await page.waitForSelector('#radial', { timeout: 4000 }).catch(() => { throw new Error(`pas de cercle sur ${hash}`); });
      assert.ok(await page.locator('#radial button').count() >= 3, hash); await page.click('#radial [data-act=radialOff]');
    }
  });
  await step('Affichage : tout sur une page, chaque rubrique est un bandeau qui se déroule sur place (forme de départ), sans changer l’affichage du compte', async () => {
    if (await page.locator('#eltbar').count()) await page.click('#adminbar [data-act=editMenu]');
    await page.evaluate(() => { location.hash = '#/settings/display'; }); await page.waitForSelector('[data-forme=deroule] .acc-head'); const n = await page.locator('.acc-head').count(); assert.ok(n >= 4, 'plusieurs rubriques, l’une sous l’autre');
    assert.equal(await page.locator('.acc-body').count(), 0, 'tout est replié au départ'); assert.equal(await page.locator('.band-chip').count(), 0, 'pas de rubriques qui défilent en haut');
    await page.locator('.acc-head').nth(0).click(); await page.locator('.acc-head').nth(1).click(); assert.equal(await page.locator('.acc-body').count(), 2, 'deux rubriques ouvertes sur place, l’une sous l’autre');
    await page.locator('.acc-head').nth(0).click(); assert.equal(await page.locator('.acc-body').count(), 1);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 360), 'pas de débordement');
  });
  await step('le cercle change la forme de la page (dérouler, bandeau, liste) pour tout le monde', async () => {
    if (!(await page.locator('#eltbar').count())) await page.click('#adminbar [data-act=editMenu]');
    const pickForme = async (id) => { await page.locator('main h1').first().click(); await page.waitForSelector('#radial [data-id=organisation]'); await page.click('#radial [data-id=organisation]'); await page.click(`#sheet [data-act=formePick][data-id=${id}]`); await page.waitForSelector('#radial', { timeout: 5000 }).catch(() => {}); };
    await pickForme('liste'); await page.waitForFunction(() => !document.querySelector('.acc') && !document.querySelector('[data-display-band]') && document.querySelectorAll('main .setrow').length > 3);
    const m = await mem.evaluate(async () => { await (await import('/content.js')).loadGlobal(); return (await import('/rubriques.js')).formeOf('display'); }); assert.equal(m, 'liste', 'tout le monde reçoit le choix');
    await pickForme('bandeau'); await page.waitForSelector('[data-forme=bandeau] .band-chip'); await pickForme('deroule'); await page.waitForSelector('[data-forme=deroule] .acc-head');
  });
  await step('supprimer une rubrique entière : le membre ne la voit plus, l’administrateur la voit marquée ; « Remettre » la rend', async () => {
    const head = page.locator('.acc-head').nth(1), id = await head.getAttribute('data-id'); await head.click(); if (!(await page.locator('#eltbar').count())) await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector(`[data-display-band-body="${id}"]`);
    const inner = page.locator(`[data-display-band-body="${id}"] :is(h3, label, p, b, span):visible`).first(); await inner.evaluate((n) => n.scrollIntoView({ block: 'center' })); await inner.click(); await page.waitForSelector('#radial').catch(() => {}); await page.waitForSelector('#radial [data-id=rubrique]'); await page.click('#radial [data-id=rubrique]'); await page.click('#dialog [data-dlg="1"]');
    await page.waitForFunction(async () => Object.keys((await import('/views-adds.js')).adds().see).length > 1);
    await mem.evaluate(async () => { location.hash = '#/settings/display'; await (await import('/content.js')).loadGlobal(); (await import('/state.js')).render(); }); await mem.waitForSelector('[data-forme=deroule] .acc-head');
    assert.equal(await mem.locator(`.acc-head[data-id="${id}"]`).count(), 0, 'le membre ne voit plus la rubrique'); assert.equal(await page.locator(`.acc-head[data-id="${id}"]`).count(), 1, 'l’administrateur la voit encore'); assert.match(await page.locator(`.acc-head[data-id="${id}"]`).innerText(), /supprimée/);
    await page.click('#adminbar [data-act=editMenu]'); await page.waitForFunction((x) => !document.querySelector(`.acc-head[data-id="${x}"]`), id); assert.equal(await page.locator('[data-rub-away]').count(), 0, 'hors modification, elle a disparu aussi pour l’administrateur');
    await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector(`.acc-head[data-id="${id}"]`);
    await page.locator(`[data-rub-away] [data-act=rubBack][data-id="${id}"]`).scrollIntoViewIfNeeded(); await page.click(`[data-rub-away] [data-act=rubBack][data-id="${id}"]`);
    await page.waitForFunction(async (x) => { return !(await import("/views-adds.js")).adds().see[`btn:dispBand:${x}`]; }, id);
  });
  await step('toucher le titre d’une rubrique : un seul bouton « Supprimer », il supprime vraiment ; la visite n’en parle plus ; la liste de pages non plus', async () => {
    const see = () => page.evaluate(async () => Object.keys((await import('/views-adds.js')).adds().see)), reload = () => mem.evaluate(async () => { location.hash = '#/settings/display'; await (await import('/content.js')).loadGlobal(); (await import('/state.js')).render(); });
    await page.evaluate(() => { location.hash = '#/settings/display'; }); await page.waitForSelector('[data-forme=deroule] .acc-head[data-id=dA11y]'); if (!(await page.locator('#eltbar').count())) await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#eltbar');
    const head = page.locator('.acc-head[data-id=dA11y]'); await head.evaluate((n) => n.scrollIntoView({ block: 'center' })); await head.click(); await page.waitForSelector('#radial [data-id=rubrique]');
    assert.equal(await page.locator('#radial [data-id=cacher]').count(), 0, 'un seul bouton pour supprimer'); await page.click('#radial [data-id=rubrique]'); await page.click('#dialog [data-dlg="1"]'); await page.waitForSelector('[data-rub-away] [data-id=dA11y]');
    assert.ok((await see()).includes('btn:dispBand:dA11y'), 'la clé porte la rubrique'); assert.equal((await admin.post('/api/admin/site-adds', { op: 'voir', key: 'btn:dispBand', level: 'admin' })).status >= 400, true, 'une clé sans rubrique est refusée');
    await reload(); await mem.waitForSelector('.acc-head[data-id=dColors]'); assert.equal(await mem.locator('.acc-head[data-id=dA11y]').count(), 0);
    await mem.evaluate(async () => { const gl = (await import('/global.js')).globalLayout(), keep = gl.pages; window.__p = keep; gl.pages = { ...(keep || {}), formes: [{ id: 'display', as: 'icon' }] }; (await import('/state.js')).render(); }); await mem.waitForSelector('main .setmenu [data-id=dColors]');
    assert.equal(await mem.locator('main .setmenu [data-id=dA11y]').count(), 0, 'supprimée aussi en liste de pages'); await mem.evaluate(async () => { (await import('/global.js')).globalLayout().pages = window.__p; (await import('/state.js')).render(); }); await mem.waitForSelector('.acc-head[data-id=dColors]');
    const intro = await mem.evaluate(async () => (await import('/pagetour.js')).pageSteps()[0][4]); assert.match(intro, /Couleurs et ambiance/); assert.doesNotMatch(intro, /ccessibilité/, 'la visite n’annonce pas une rubrique supprimée');
    await mem.evaluate(async () => (await import('/tour.js')).startTour({ stay: true, steps: [['settings', 'display', '#main h1', 'Début', 'Un'], ['settings', 'display', '[data-act=a11ySet]', 'Lecture', 'Dans la rubrique supprimée'], ['settings', 'display', '#main h1', 'Accessibilité', 'Nommée'], ['settings', 'display', '[data-act=vibe], .vibes', 'Ambiances', 'Dans une rubrique repliée']] }));
    await mem.waitForFunction(() => document.querySelector('#tour h3')?.textContent === 'Début'); await mem.click('#tour [data-act=tourNext]'); await mem.waitForFunction(() => document.querySelector('#tour h3')?.textContent !== 'Début');
    assert.equal(await mem.locator('#tour h3').innerText(), 'Ambiances', 'les étapes de la rubrique supprimée sont passées'); assert.ok(await mem.locator('.vibes').first().isVisible(), 'la rubrique repliée s’ouvre pour être montrée'); assert.ok((await mem.locator('.tour-spot').boundingBox()).height > 20, 'pas de cadre vide');
    await mem.click('#tour .tour-skip');
    assert.equal((await admin.post('/api/admin/site-adds', { op: 'voir', key: 'btn:dispBand:dA11y', name: 'Accessibilité', level: 'tous' })).status, 200); await reload(); await mem.waitForSelector('.acc-head[data-id=dA11y]');
    await page.evaluate(async () => { await (await import('/content.js')).loadGlobal(); (await import('/state.js')).render(); });
  });
  await step('une page d’administration prend aussi la forme choisie ; l’accueil : un bloc devient un bandeau à dérouler', async () => {
    await page.evaluate(() => { location.hash = '#/settings/aPeople'; }); await page.waitForSelector('main h1, main .pagehelp'); assert.equal(await page.locator('main details').count(), await page.locator('main section.adm-sec > details.adm-fold').count(), 'au départ, seules les sections sont des bandeaux (28/12)'); assert.equal(await page.locator('[data-forme]').count(), 0, 'forme de départ');
    await page.locator('main .pagehelp').first().click(); await page.waitForSelector('#radial [data-id=organisation]'); await page.click('#radial [data-id=organisation]'); await page.click('#sheet [data-act=formePick][data-id=deroule]');
    await page.waitForSelector('[data-forme=deroule] .acc-head'); assert.ok(await page.locator('.acc-head').count() >= 2); await page.evaluate(async () => { const { layQuick } = await import('/layout.js'); await layQuick('formes', 'aPeople', 'liste'); });
    const id = await pickBlock(false); assert.equal(await page.locator('#radial [data-id=forme]').count(), 1, 'la forme est possible sur l’accueil simple'); await page.click('#radial [data-id=forme]');
    await page.waitForSelector(`[data-acc-home="${id}"] .acc-head`); if (await page.locator('#eltbar').count()) await page.click('#adminbar [data-act=editMenu]'); await page.locator(`[data-acc-home="${id}"] .acc-head`).click(); await page.waitForSelector(`[data-acc-home="${id}"] [data-act]:not(.acc-head)`);
    await page.evaluate(async (x) => { const { layQuick } = await import('/layout.js'); await layQuick('homesimple', x, 'forme'); }, id); await page.evaluate(() => document.getElementById('radial')?.remove());
  });
  await step('une carte qui contient un rappel de santé reste visible pour tous : l’outil l’explique, et une réserve forcée ne la cache pas', async () => {
    const key = 'zone:settings-hel-questions-frequen', sel = `[data-zone="${key.slice(5)}"]`;
    await page.evaluate(() => { location.hash = '#/settings/help'; }); await page.waitForSelector(`${sel}[data-alerte]`); if (!(await page.locator('#eltbar').count())) await page.click('#adminbar [data-act=editMenu]');
    const head = page.locator(`${sel} :is(h2, h3)`).first(); await head.evaluate((n) => n.scrollIntoView({ block: 'center' })); await head.click(); await page.waitForSelector('#radial [data-id=cacher]'); await page.click('#radial [data-id=cacher]'); await page.click('#dialog [data-dlg="1"]');
    await page.waitForSelector('#toast.show:has-text("rappel de santé")'); assert.equal(await page.evaluate(async (k) => !!(await import('/views-adds.js')).adds().see[k], key), false);
    await page.evaluate(async (k) => { await (await import('/state.js')).api('POST', '/api/admin/site-adds', { op: 'voir', key: k, name: 'x', level: 'admin' }); }, key);
    await mem.evaluate(async () => { location.hash = '#/settings/help'; await (await import('/content.js')).loadGlobal(); (await import('/state.js')).render(); }); await mem.waitForSelector(sel, { state: 'attached' });
    assert.equal(await mem.evaluate(async (k) => (await import('/views-adds.js')).adds().hide.includes(k), key), true, 'la réserve est bien arrivée'); assert.equal(await mem.locator(`${sel}:visible`).count(), 1, 'le rappel reste visible');
    const finger = await page.evaluate(async () => { const { layout } = await import('/layout.js'), g = await import('/global.js'), c = await import('/content.js'), cur = g.globalLayout(); const out = [];
      for (const d of [{ pages: { home: [{ id: 'hero', as: 'big' }] }, off: {} }, { pages: { home: [{ id: 'finger', as: 'off' }] }, off: { home: ['finger'] } }]) { await c.saveLayoutGlobal(d); await c.loadGlobal(); out.push(layout('home').find((e) => e.id === 'finger').as); }
      await c.saveLayoutGlobal({ pages: cur.pages || {}, off: cur.off || {} }); await c.loadGlobal(); return out; });
    assert.deepEqual(finger, ['big', 'big'], 'la mise en page de base ne peut pas éteindre l’alerte doigts');
    await page.evaluate(() => document.getElementById('radial')?.remove());
  });
  await step('un seul bouton ✏️ sur chaque page, sans « entrer dans le site admin » avant : il allume la modification là où l’on est ; absent pour un membre', async () => {
    const c2 = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', hasTouch: true }), p2 = await c2.newPage(); p2.setDefaultTimeout(8000); await login(p2, 'ChefCercle');
    for (const r of ['#/home/dash', '#/library/seances', '#/profile/bilan', '#/settings/main']) {
      await p2.evaluate((x) => { location.hash = x; }, r); await p2.waitForSelector('#penentry [data-act=editHere]');
    }
    await p2.evaluate(() => { location.hash = '#/profile/bilan'; }); await p2.waitForSelector('#penentry [data-act=editHere]'); await p2.click('#penentry [data-act=editHere]');
    await p2.waitForSelector('#eltbar'); assert.equal(await p2.evaluate(() => location.hash), '#/profile/bilan', 'reste sur la même page');
    await p2.locator('main .card').first().click({ position: { x: 10, y: 10 }, force: true }); await p2.waitForSelector('#radial [data-id]');
    await c2.close();
    assert.equal(await mem.locator('#penentry').count(), 0, 'pas de ✏️ pour un membre');
  });
  assert.deepEqual([...page.errors, ...mem.errors], []); console.log(`${count} étapes OK`);
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
