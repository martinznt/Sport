// Étape V5 (lecture seule) : une capture par écran de l'inventaire (type « Écran »), à 360 × 800, thème clair et
// sombre choisis dans Affichage, nommée par le numéro d'inventaire : captures/S-0001-clair.jpg, S-0001-sombre.jpg.
// Écrans « administrateur » pris avec un compte administrateur. Usage : node docs/verification/outils/captures-ecrans.mjs <dossier>
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer } from '../../../tests/server.mjs';
const dir = process.argv[2] || 'docs/verification/captures'; fs.mkdirSync(dir, { recursive: true });
const inv = JSON.parse(fs.readFileSync(new URL('./inventaire.json', import.meta.url), 'utf8')).elements.filter((e) => e.type === 'Écran' && e.chemin.startsWith('#/') && !e.chemin.includes('<'));
const srv = await startServer(), browser = await chromium.launch(); let n = 0; const manque = [];
for (const [scheme, nom] of [['light', 'clair'], ['dark', 'sombre']]) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, timezoneId: 'Europe/Paris' }), p = await ctx.newPage();
  await p.goto(srv.base); await p.click('[data-act=authPick][data-id=register]'); await p.fill('input[name=username]', 'Captures' + nom); await p.fill('input[name=password]', 'motdepasse1'); await p.click('button[type=submit]'); await p.waitForSelector('nav.tabs');
  await p.evaluate(async () => { const m = await import('/state.js'); m.putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); });
  const sk = await p.$('[data-act=setupSkip]'); if (sk) await sk.click();
  await p.evaluate(async () => { await fetch('/api/admin/activate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: 'secret-admin-de-test' }) }); }); await p.reload(); await p.waitForSelector('nav.tabs');
  await p.evaluate((x) => { location.hash = x; }, '#/settings/display'); await p.waitForSelector('[data-act=appear][data-k=mode]');
  await p.click(`[data-act=appear][data-k=mode][data-v=${scheme}]`); await p.waitForFunction((m) => document.documentElement.dataset.mode === m, scheme);
  for (const e of inv) {
    await p.evaluate((h) => { location.hash = h; }, e.chemin); await p.waitForTimeout(300);
    if (!(await p.evaluate(() => !!document.querySelector('#main')))) { manque.push(e.id); continue; }
    await p.screenshot({ path: `${dir}/${e.id}-${nom}.jpg`, type: 'jpeg', quality: 45 }); n++;
  }
  await ctx.close();
}
console.log('captures', n, 'écrans', inv.length, 'manquants', manque.join(' '));
await browser.close(); srv.server.close(); process.exit(0);
