// V8 : contrôles à l'écran (360 × 800) des constats marqués « corrigé », avec des valeurs différentes de celles des
// tests des lots. Base de test en mémoire, faux comptes, aucune donnée réelle. Usage : node constats.mjs <dossier-captures>
import fs from 'node:fs'; import path from 'node:path';
import { chromium } from 'playwright';
import { makeEnv, startServer } from '../../../tests/server.mjs';
import { Client } from '../../../tests/helpers.mjs';

const shots = process.argv[2]; fs.mkdirSync(shots, { recursive: true });
const PAGES = fs.readFileSync(new URL('./pages-v1.txt', import.meta.url), 'utf8').split('\n').filter(Boolean);
const env = makeEnv({ EDIT_PASSWORD: 'secret-admin-de-test' });
const m = new Client(env), a = new Client(env); await m.register('ControleV8'); await a.register('ChefCtrl');
await a.post('/api/admin/activate', { password: 'secret-admin-de-test' });
const srv = await startServer(env), browser = await chromium.launch();
const res = []; const note = (id, ok, detail) => { res.push({ id, ok, detail }); console.log(ok ? '  OK ' : '  ÉCHEC', id, '—', detail); };
async function open(name, mode = 'dark') {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' });
  await ctx.addInitScript((x) => localStorage.setItem('sea:appearance', JSON.stringify({ mode: x })), mode);
  const page = await ctx.newPage(), errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', name); await page.fill('[name=password]', 'motdepasse1');
  await page.click('form[data-submit=login] button[type=submit]'); await page.waitForSelector('nav.tabs');
  await page.waitForFunction(async () => (await import('/state.js')).S.loaded);
  await page.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.onboarded = true; });
  return { ctx, page, errors };
}
const go = async (page, h) => { await page.evaluate(async () => (await import('/ui.js')).closeSheet?.()); await page.evaluate((x) => { location.hash = x; }, h); await page.waitForTimeout(350); };
const shot = (page, n) => page.screenshot({ path: path.join(shots, n + '.png') });
try {
  // C-04, C-31, C-32 : « Livres et miles » avec des mesures et records ; aucune page ne doit montrer « … kg » de mesure.
  { const { ctx, page, errors } = await open('ControleV8');
    await page.evaluate(async () => { const { S, putItem, saveSettings } = await import('/state.js'); S.settings.units = 'imperial'; saveSettings();
      putItem('perf', 'p1', { metricId: 'body_weight', value: 80, unit: 'kg', date: Date.now() - 864e5 * 20, source: 'measured' });
      putItem('perf', 'p2', { metricId: 'body_weight', value: 82.3, unit: 'kg', date: Date.now() - 864e5 * 2, source: 'measured' });
      putItem('perf', 'p3', { metricId: 'bench_1rm', value: 60, unit: 'kg', date: Date.now() - 864e5 * 3, source: 'measured' }); });
    const withKg = [];
    for (const h of PAGES) { await go(page, h); await page.evaluate(() => document.querySelectorAll('main details').forEach((d) => { d.open = true; }));
      const t = await page.locator('main').innerText().catch(() => ''); const hits = t.match(/[^\n]{0,40}\d+(?:[.,]\d+)?\s?kg\b[^\n]{0,30}/g) || [];
      if (hits.length) withKg.push(`${h} : ${hits.slice(0, 2).join(' | ')}`); }
    await go(page, '#/profile/body'); const body = await page.locator('main').innerText(); await shot(page, 'C-04-mon-corps-lb');
    note('C-04 (pesée 82,3 kg → 181,4 lb, « dernière pesée » = la plus récente)', /181,4 lb/.test(body) && !/176,4 lb/.test(body.split('Dernière')[1]?.slice(0, 40) || ''), (body.match(/[^\n]*181[^\n]*/) || ['181,4 lb absent'])[0].slice(0, 90));
    await go(page, '#/progress/records'); const rec = await page.locator('main').innerText(); await shot(page, 'C-04-records-lb');
    note('C-04/C-31 (record 60 kg → 132,3 lb, virgule)', /132,3 lb/.test(rec), (rec.match(/[^\n]*132[^\n]*/) || ['132,3 lb absent'])[0].slice(0, 90));
    note('C-04/C-32 balayage des 83 pages en « Livres et miles »', withKg.length === 0, withKg.length ? `${withKg.length} page(s) avec « kg » : ${withKg.slice(0, 6).join(' ; ')}` : 'aucune page ne montre de kg');
    note('aucune erreur JavaScript (balayage)', errors.length === 0, errors.slice(0, 2).join(' | ') || '0');
    await ctx.close(); }
  // C-06, C-07, C-52 : avertissement médical et nom « Assistant » ; thème clair cette fois.
  { const { ctx, page } = await open('ControleV8', 'light');
    await go(page, '#/home'); await page.click('header [data-act=coachOpen]'); await page.waitForSelector('#sheet.open .chat'); await page.waitForTimeout(900); await shot(page, 'C-06-C-52-assistant-clair');
    const t = await page.locator('#sheet.open').innerText();
    note('C-06 avertissement médical dans la fenêtre Assistant', /avis médical/i.test(t), (t.match(/[^\n]*avis médical[^\n]*/i) || ['absent'])[0].slice(0, 100));
    note('C-52 la fenêtre s’appelle « Assistant » (plus « Coach »)', /Assistant/.test(t.split('\n').slice(0, 4).join(' ')) && !/\bCoach\b/.test(t), t.split('\n').slice(0, 2).join(' / ').slice(0, 80));
    await go(page, '#/library/catalog'); const n = await page.locator('[data-act=catOpen]').count(); await page.locator('[data-act=catOpen]').nth(Math.min(40, n - 1)).click();
    await page.waitForSelector('#sheet.open'); await page.waitForTimeout(900); await shot(page, 'C-07-detail-seance-prete-clair');
    const d = await page.locator('#sheet.open').innerText(); note('C-07 avertissement dans le détail d’une séance prête (41e séance)', /avis médical/i.test(d), (d.match(/[^\n]*avis médical[^\n]*/i) || ['absent'])[0].slice(0, 100));
    await go(page, '#/settings/display'); await shot(page, 'C-51-affichage-langue');
    note('C-51 pas de choix « English »', (await page.locator('main option[value=en]').count()) === 0, `options de langue : ${(await page.locator('main select[name=lang] option').allInnerTexts().catch(() => [])).join(', ') || 'aucune liste'}`);
    await ctx.close(); }
  // C-09, C-30 : éditeur « Organiser » de l'administrateur.
  { const { ctx, page } = await open('ChefCtrl');
    await go(page, '#/progress/summary'); await page.evaluate(async () => (await import('/state.js')).ACT.layEditAt({ dataset: { to: 'progress/summary' } }));
    await page.waitForTimeout(400); await shot(page, 'C-09-C-30-organiser-admin');
    note('C-09 bouton « ✎ Nom » dans l’éditeur (page Progrès)', (await page.locator('[data-act=layName]').count()) > 0, `${await page.locator('[data-act=layName]').count()} bouton(s)`);
    note('C-30 bouton « Remettre … pour tout le monde »', (await page.locator('[data-act=layResetAll]').count()) === 1, (await page.locator('[data-act=layResetAll]').first().innerText().catch(() => 'absent')).slice(0, 80));
    await ctx.close(); }
  { const { ctx, page } = await open('ControleV8');
    await go(page, '#/progress/summary'); await page.evaluate(async () => (await import('/state.js')).ACT.layEditAt({ dataset: { to: 'progress/summary' } })); await page.waitForTimeout(400);
    note('C-30 le bouton « pour tout le monde » n’apparaît pas pour un membre', (await page.locator('[data-act=layResetAll]').count()) === 0, `${await page.locator('[data-act=layResetAll]').count()} bouton(s)`);
    await ctx.close(); }
} finally { await browser.close(); srv.server.close(); }
fs.writeFileSync(path.join(shots, '..', 'constats-resultats.json'), JSON.stringify(res, null, 1));
console.log(`\n${res.filter((r) => r.ok).length} sur ${res.length} contrôles OK`);
