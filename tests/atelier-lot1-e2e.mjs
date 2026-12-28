// tests/atelier-lot1-e2e.mjs — 23/12/2026 : idée en 2 touches, idée → carte du Plan, fiche du plan en bas et zoom à deux doigts (360 px).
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
  await login(page, 'ChefEdit');
  await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('#penentry [data-act=editHere]'); await page.click('#penentry [data-act=editHere]'); await page.waitForSelector('#eltbar'); await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#adminbar');
  await step('une idée en deux touches : ✏️ puis écrire et « Noter »', async () => {
    await page.evaluate(() => { location.hash = '#/profile/training'; }); await page.locator('#adminbar [data-act=editMenu]').click(); await page.click('#eltbar [data-act=editMore]'); await page.waitForSelector('[data-edit-quick]');
    await page.fill('[data-edit-quick] input[name=note]', 'Voir mes records sur une seule ligne'); await page.click('[data-edit-quick] .btn.pri');
    await page.waitForFunction(() => !document.querySelector('#sheet.open'));
    const list = (await admin.get('/api/admin/comments')).data.comments.list;
    assert.equal(list.length, 1); assert.equal(list[0].tag, 'idee'); assert.equal(list[0].page, '#/profile/training'); assert.match(list[0].note, /records/);
  });
  await step('« Toutes les pages » : « En faire une carte du Plan » ajoute une proposition rangée dans la bonne page, une seule fois', async () => {
    await page.locator('#adminbar [data-act=editMenu]').click(); await page.click('#eltbar [data-act=editMore]'); await page.click('[data-act=editCommentsOpen]'); await page.click('[data-act=editCommentsAll]'); await page.waitForSelector('[data-edit-comments] [data-comment]');
    await page.click('[data-act=editCommentToPlan]');
    for (let i = 0; i < 40 && (await admin.get('/api/admin/plan')).data.overlay.added.length < 1; i++) await page.waitForTimeout(250);
    const a = (await admin.get('/api/admin/plan')).data.overlay.added[0];
    assert.equal(a.etat, 'proposition'); assert.match(a.note, /records/); assert.match(a.parent || '', /^P-\d+$/, 'rangée dans la page Progrès');
    await page.locator('#adminbar [data-act=editMenu]').click(); await page.click('#eltbar [data-act=editMore]'); await page.click('[data-act=editCommentsOpen]'); await page.click('[data-act=editCommentsAll]'); await page.click('[data-act=editCommentToPlan]'); await page.waitForTimeout(600);
    assert.equal((await admin.get('/api/admin/plan')).data.overlay.added.length, 1, 'pas de doublon');
  });
  await step('sur téléphone, la fiche choisie reste visible et ne cache pas les boutons du haut', async () => {
    await page.evaluate(() => { location.hash = '#/settings/plan'; }); await page.waitForSelector('[data-plan-list]');
    await page.locator('[data-plan-list] details.plan-rub:not([open]) > summary').first().click(); 
    await page.locator('.plan-row:visible').first().click();
    await page.waitForSelector('.plan.has-sel .plan-panel');
    const b = await page.locator('.plan-panel').boundingBox();
    assert.ok(b.y >= 0 && b.y + b.height <= 800, 'fiche dans l’écran');
    assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.plan-panel')).position), 'sticky', 'fiche collante');
    await page.click('[data-act=planUndo]', { trial: true }); // les boutons du haut restent atteignables
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 360));
  });
  await step('tableau : le zoom à deux doigts agrandit puis réduit', async () => {
    await page.click('[data-act=planClose]'); await page.click('[data-act=planMode][data-mode=tableau]'); await page.waitForSelector('[data-plan-stage]');
    const z0 = Number(await page.locator('[data-plan-stage]').getAttribute('data-zoom'));
    const pinch = (a, b) => page.evaluate(([from, to]) => {
      const st = document.querySelector('[data-plan-stage]'), mk = (d) => [new Touch({ identifier: 1, target: st, clientX: 180 - d, clientY: 400 }), new Touch({ identifier: 2, target: st, clientX: 180 + d, clientY: 400 })];
      const fire = (type, d) => st.dispatchEvent(new TouchEvent(type, { touches: mk(d), targetTouches: mk(d), changedTouches: mk(d), bubbles: true, cancelable: true }));
      fire('touchstart', from); fire('touchmove', to); fire('touchend', to);
    }, [a, b]);
    await pinch(40, 80); const z1 = Number(await page.locator('[data-plan-stage]').getAttribute('data-zoom'));
    assert.ok(z1 > z0 * 1.5, `zoom avant ${z0} → ${z1}`);
    await pinch(80, 40); const z2 = Number(await page.locator('[data-plan-stage]').getAttribute('data-zoom'));
    assert.ok(z2 < z1 * 0.7, `zoom arrière ${z1} → ${z2}`);
  });
  await step('copies datées : garder, comparer (une ajoutée), revenir en arrière', async () => {
    await page.click('[data-act=planCopyKeep]'); await page.fill('#dlg-in', 'Avant mes idées'); await page.click('[data-dlg="1"]');
    await page.waitForSelector('[data-plan-copies] li'); assert.match(await page.locator('[data-plan-copies]').innerText(), /Avant mes idées/);
    assert.match(await page.locator('[data-plan-compare]').innerText(), /aucune différence/);
    await page.click('[data-act=planAddRub]'); await page.fill('#dlg-in', 'Rubrique de test'); await page.click('[data-dlg="1"]');
    await page.click('[data-act=planClose]');
    await page.click('[data-act=planCopyCompare]'); if (!(await page.locator('[data-plan-compare]').count())) await page.click('[data-act=planCopyCompare]');
    assert.match(await page.locator('[data-plan-compare]').innerText(), /Ajoutée : « Rubrique de test »/);
    await page.click('[data-act=planCopyRestore]'); await page.click('[data-dlg="1"]');
    for (let i = 0; i < 60; i++) { const o = (await admin.get('/api/admin/plan')).data.overlay; if (o.copies.length === 1 && !o.added.some((a) => a.titre === 'Rubrique de test')) break; await page.waitForTimeout(250); }
    const ov = (await admin.get('/api/admin/plan')).data.overlay;
    assert.ok(!ov.added.some((a) => a.titre === 'Rubrique de test'), 'rubrique retirée par le retour à la copie'); assert.equal(ov.copies.length, 1, 'la copie reste');
  });
  await step('glisser une carte à la souris : position gardée, « Remettre à sa place » la retire', async () => {
    const node = page.locator('.plan-node').first(); await node.scrollIntoViewIfNeeded(); const b = await node.boundingBox();
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); await page.mouse.move(b.x + b.width / 2 + 60, b.y + b.height / 2 + 40, { steps: 6 }); await page.mouse.up();
    for (let i = 0; i < 40 && !Object.keys((await admin.get('/api/admin/plan')).data.overlay.pos).length; i++) await page.waitForTimeout(250);
    const pos = (await admin.get('/api/admin/plan')).data.overlay.pos; assert.equal(Object.keys(pos).length, 1);
    const [id] = Object.keys(pos); await page.locator(`.plan-node[data-id="${id}"]`).click({ force: true }).catch(() => {}); await page.evaluate((x) => document.querySelector(`[data-act=planSel][data-id="${x}"]`)?.click(), id);
    await page.click('[data-act=planResetPos]');
    for (let i = 0; i < 40 && Object.keys((await admin.get('/api/admin/plan')).data.overlay.pos).length; i++) await page.waitForTimeout(250);
    assert.equal(Object.keys((await admin.get('/api/admin/plan')).data.overlay.pos).length, 0);
  });
  assert.deepEqual(errors, [], 'aucune erreur JavaScript');
} catch (e) { console.error(e); process.exit(1); } finally { await browser.close(); await srv.close?.(); }
console.log(`\n${count} étapes atelier (lot 1) E2E OK`); process.exit(0);
