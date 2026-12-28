// tests/items-e2e.mjs — 25/12 : « Modifier le site » : poser un réglage, un texte et un schéma, pour qui on veut (360 px).
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' });
const admin = new Client(env); await admin.register('ChefItem');
const member = new Client(env); await member.register('MembreItem');
assert.equal((await admin.post('/api/admin/activate', { password: 'secret-admin-de-test' })).status, 200);
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const DEF = 8000; let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const login = async (page, user) => {
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', user); await page.fill('[name=password]', 'motdepasse1'); await page.click('form [type=submit], form .btn.pri');
  await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'level', 'equip', 'name', 'weight', 'height', 'age', 'sex', 'hr', 'injuries', 'sleep', 'tips', 'notify'] }); });
};
try {
  const mk = async () => { const c = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block', hasTouch: true }), p = await c.newPage(); p.setDefaultTimeout(DEF); p.errors = []; p.on('pageerror', (e) => p.errors.push(e.message)); return p; };
  const page = await mk(), mem = await mk(); await login(page, 'ChefItem'); await login(mem, 'MembreItem');
  const shot = (p, n) => (process.env.SHOT ? p.screenshot({ path: `${process.env.SHOT}/${n}.png`, fullPage: true }) : null), fits = async (p, n) => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= 360), n);
  const fresh = async () => { await mem.evaluate(async () => { location.hash = '#/home/dash'; await (await import('/content.js')).loadGlobal(); (await import('/state.js')).render(); }); await mem.waitForSelector('[data-block^="home."]'); };
  const menu = async () => { await page.click('#adminbar [data-act=editMenu]'); await page.click('#eltbar [data-act=editMore]'); await page.waitForSelector('[data-edit-menu]'); };
  await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('#penentry [data-act=editHere]'); await page.click('#penentry [data-act=editHere]'); await page.waitForSelector('#eltbar'); await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#adminbar');
  await step('un réglage « choix dans une liste » : refus clairs, puis posé en essai', async () => {
    await menu(); await page.click('[data-act=addItem][data-id=reglage]'); await page.waitForSelector('[data-add-form][data-item-kind=reglage]');
    await page.fill('[data-add-label]', 'Taille du texte'); await page.check('[name=type][value=choix]'); await page.fill('[data-item-options]', 'Petit'); await page.click('[data-save-item]');
    await page.waitForFunction(() => /deux possibilités/.test(document.body.innerText)); assert.equal(await page.inputValue('[data-add-label]'), 'Taille du texte', 'rien de perdu');
    await page.fill('[data-item-options]', 'Petit\nMoyen\nGrand'); await page.fill('[name=defIndex]', '2'); assert.equal(await page.locator('[name=level]:checked').inputValue(), 'admin', 'un essai d’abord');
    await page.check('[name=level][value=choisis]'); await page.waitForSelector('[data-who-list]:not([hidden]) b:has-text("Personnes")'); await shot(page, 'items-form'); await fits(page, 'formulaire réglage');
    await page.check('[name=level][value=comptes]'); await page.click('[data-save-item]'); await page.waitForSelector('.site-reglage:has-text("Taille du texte")');
  });
  await step('un texte et un schéma', async () => {
    await menu(); await page.click('[data-act=addItem][data-id=texte]'); await page.fill('[data-item-body]', 'Pense à boire de l’eau.'); await page.selectOption('[name=tone]', 'attention'); await page.check('[name=level][value=comptes]'); await page.click('[data-save-item]'); await page.waitForSelector('.site-texte.tone-attention');
    await menu(); await page.click('[data-act=addItem][data-id=schema]'); await page.fill('[data-add-label]', 'Ma séance type'); await page.fill('[data-item-steps]', 'Échauffement | 10 min\nTravail\nRetour au calme'); await page.selectOption('[name=dir]', 'droite'); await page.check('[name=level][value=comptes]'); await page.click('[data-save-item]');
    await page.waitForSelector('.site-schema li:has-text("Retour au calme")'); assert.equal(await page.locator('.site-schema li').count(), 3); await shot(page, 'items-admin'); await fits(page, 'page avec éléments');
  });
  await step('le membre les voit, règle le sien ; la valeur reste après rechargement et pose un attribut', async () => {
    await fresh(); await mem.waitForSelector('.site-reglage'); assert.equal(await mem.locator('.site-texte, .site-schema').count(), 2); assert.equal(await mem.locator('.site-add.essai').count(), 0);
    assert.equal(await mem.locator('select.site-reglage-ctl').inputValue(), '1', 'départ choisi par l’administrateur'); await mem.locator('.site-reglage').scrollIntoViewIfNeeded(); await shot(mem, 'items-membre'); await fits(mem, 'membre');
    const attr = await mem.evaluate(() => [...document.documentElement.attributes].find((x) => x.name.startsWith('data-aj-'))?.name); assert.match(attr, /^data-aj-i-[a-z0-9]{8,10}$/);
    const saved = mem.waitForResponse((r) => r.url().endsWith('/api/site-adds/valeur')); await mem.selectOption('select.site-reglage-ctl', '2'); await saved;
    assert.equal(await mem.evaluate((n) => document.documentElement.getAttribute(n), attr), '2');
    await mem.reload(); await mem.waitForSelector('nav.tabs'); await mem.waitForSelector('.site-reglage'); assert.equal(await mem.locator('select.site-reglage-ctl').inputValue(), '2');
    assert.equal(await page.locator('select.site-reglage-ctl').inputValue(), '1', 'le réglage de l’un n’est pas celui de l’autre');
  });
  await step('l’administrateur change le réglage, puis le retire', async () => {
    await menu(); await page.click('[data-act=closeSheet] >> nth=-1'); await page.waitForFunction(() => !document.querySelector('#sheet.open')); await page.click('#adminbar [data-act=editMenu]'); await page.waitForSelector('#eltbar'); await page.locator('.site-reglage b').click(); await page.waitForSelector('[data-item-kind=reglage]');
    assert.equal(await page.inputValue('[data-add-label]'), 'Taille du texte'); await page.click('[data-remove-item]'); await page.click('#dialog .btn.pri, #dialog [data-ok]');
    await page.waitForSelector('.site-reglage', { state: 'detached' }); await fresh(); assert.equal(await mem.locator('.site-reglage').count(), 0);
    assert.equal(await mem.evaluate(() => [...document.documentElement.attributes].some((x) => x.name.startsWith('data-aj-'))), false, 'plus d’attribut');
  });
  await step('un texte dans une rubrique des Paramètres : il n’apparaît que là', async () => {
    await page.evaluate(() => { location.hash = '#/settings/display'; }); await page.waitForSelector('#adminbar'); await menu(); await page.click('[data-act=addItem][data-id=texte]');
    assert.match(await page.locator('[data-add-form] .small').first().innerText(), /Page :/); await page.fill('[data-item-body]', 'Mot pour la rubrique Affichage.'); await page.check('[name=level][value=comptes]'); await page.click('[data-save-item]');
    await page.waitForSelector('.site-texte:has-text("rubrique Affichage")'); await page.evaluate(() => { location.hash = '#/settings/account'; }); await page.waitForSelector('#adminbar');
    assert.equal(await page.locator('.site-texte:has-text("rubrique Affichage")').count(), 0, 'pas dans une autre rubrique'); await page.evaluate(() => { location.hash = '#/settings/display'; }); await page.waitForSelector('.site-texte:has-text("rubrique Affichage")');
  });
  await step('monter un ajout, et cacher un élément du site à des personnes choisies', async () => {
    await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('[data-block^="home."]');
    for (const t of ['Premier mot', 'Deuxième mot']) { await menu(); await page.click('[data-act=addItem][data-id=texte]'); await page.fill('[data-item-body]', t); await page.check('[name=level][value=comptes]'); await page.click('[data-save-item]'); await page.waitForSelector(`.site-texte:has-text("${t}")`); }
    const firstMot = () => page.evaluate(() => [...document.querySelectorAll('.site-texte')].find((x) => /mot/.test(x.textContent))?.textContent || '');
    assert.match(await firstMot(), /Premier/); await menu(); await page.click('[data-act=closeSheet] >> nth=-1'); await page.waitForFunction(() => !document.querySelector('#sheet.open')); await page.click('#adminbar [data-act=editMenu]'); await page.locator('.site-texte:has-text("Deuxième")').click(); await page.waitForSelector('[data-item-kind=texte]');
    await page.click('[data-move-up]'); await page.waitForFunction(() => /Deuxième/.test([...document.querySelectorAll('.site-texte')].find((x) => /mot/.test(x.textContent))?.textContent || '')); await page.click('#sheet [data-act=closeSheet]:visible >> nth=-1');
    await fresh(); await mem.waitForFunction(() => /Deuxième/.test([...document.querySelectorAll('.site-texte')].find((x) => /mot/.test(x.textContent))?.textContent || ''));
    await page.locator('[data-block="home.create"]').locator('[data-act=newChoose]').click(); await page.click('#radial [data-id=plus]'); await page.waitForSelector('[data-elt-sheet]'); if (await page.locator('[data-act=eltBlock]').count()) await page.click('[data-act=eltBlock]');
    await page.check('[name=who][value=choisis]'); await page.waitForSelector('[data-see-choisis] [data-who-list] b:has-text("Personnes")'); await page.click('[data-save-see]');
    await page.waitForFunction(async () => (await import('/views-adds.js')).adds().see['bloc:home.create']?.level === 'choisis'); await fresh();
    assert.equal(await mem.locator('[data-block="home.create"]').count(), 0, 'caché : personne nommée'); assert.equal(await page.locator('[data-block="home.create"]').count(), 1, 'l’administrateur le voit toujours');
  });
  await step('un bouton qui lance une action sûre', async () => {
    if (await page.locator('#sheet.open').count()) await page.click('#sheet [data-act=closeSheet]:visible >> nth=-1'); if (await page.locator('#eltbar').count()) await page.click('#eltbar [data-act=eltOff]');
    await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('[data-block^="home."]'); await menu(); await page.click('[data-act=addNew]'); await page.waitForSelector('[data-add-form]');
    await page.fill('[data-add-form] [name=label]', 'Copier le lien'); await page.selectOption('[data-add-form] [name=to]', 'do:copier', { force: true }); await page.check('[name=level][value=comptes]'); await page.click('[data-add-form] .btn.pri');
    await page.waitForSelector('button.site-add-do[data-id=copier]'); await fresh(); await mem.waitForSelector('button.site-add-do[data-id=copier]');
    await mem.click('button.site-add-do[data-id=copier]'); await mem.waitForFunction(() => /Lien copié|Copie impossible/.test(document.querySelector('.site-add-do b')?.textContent || '')); assert.equal(await mem.evaluate(() => location.hash), '#/home/dash');
  });
  await step('séance en cours : un texte posé est dans « Notes du site » (replié), un réglage est refusé', async () => {
    const no = await admin.post('/api/admin/site-adds', { op: 'element', item: { kind: 'reglage', page: 'player', label: 'Grand écran', type: 'onoff', level: 'tous' } });
    assert.equal(no.status, 400); assert.match(JSON.stringify(no.data), /texte ou un schéma/);
    const ok = await admin.post('/api/admin/site-adds', { op: 'element', item: { kind: 'texte', page: 'player', where: 'haut', body: 'Boire entre les séries.', tone: 'astuce', level: 'tous' } });
    assert.equal(ok.status, 200);
    await fresh();
    const id = await mem.evaluate(async () => { const { saveSeance } = await import('/state.js'); const { normalizeSession } = await import('/shared.js'); const s = saveSeance(normalizeSession({ id: 'sx-notes-1', name: 'Séance notes', emoji: '🏋️', exercises: [{ name: 'Squat', mode: 'reps', sets: 3, repsMin: 8, repsMax: 8 }] })); return s.id; });
    await mem.evaluate((x) => { location.hash = `#/library/seance/${x}`; }, id); await mem.click('#main [data-act=play]'); await mem.waitForSelector('#player.open');
    await mem.waitForSelector('#player details[data-player-notes]'); assert.equal(await mem.locator('#player details[data-player-notes]').evaluate((d) => d.open), false, 'replié');
    assert.equal(await mem.locator('#player [data-player-notes] .site-texte').isVisible(), false, 'rien devant l’exercice');
    await mem.click('#player [data-player-notes] summary'); await mem.waitForSelector('#player .site-texte:has-text("Boire entre")'); await fits(mem, 'séance avec notes');
  });
  await step('le ✏️ est au début des outils de droite, comme dans Recettes (pas collé au ✕), sans déborder', async () => {
    await page.evaluate(() => { location.hash = '#/home/dash'; }); await page.waitForSelector('#adminbar .ab.pen');
    const x = await page.evaluate(() => { const l = (e) => document.querySelector(e).getBoundingClientRect().left; return { quit: l('#adminbar .ab:not(.pen)'), pen: l('#adminbar .pen'), tools: l('.topicons') }; });
    assert.ok(x.pen > x.quit + 80, 'le crayon n’est plus à côté du ✕ ' + JSON.stringify(x)); assert.ok(x.pen < x.tools, 'le crayon précède les autres outils'); await fits(page, 'barre du haut');
  });
  assert.deepEqual([...page.errors, ...mem.errors], []); console.log(`${count} étapes OK`);
} finally { await browser.close(); await srv.close?.(); }
process.exit(0);
