// Étape V4/V5 (lecture seule) : ouvre l'« Assistant » (bouton du haut, coachOpen) et regarde : avertissement médical,
// sources, ce qui se passe sans IA configurée (serveur de test : aucune clé d'IA). Usage : node docs/verification/outils/controle-assistant.mjs
import { chromium } from 'playwright';
import { startServer } from '../../../tests/server.mjs';
const srv = await startServer(); const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 360, height: 800 } })).newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
await p.goto(srv.base); await p.click('[data-act=authPick][data-id=register]'); await p.fill('input[name=username]', 'Assist'); await p.fill('input[name=password]', 'motdepasse1'); await p.click('button[type=submit]'); await p.waitForSelector('nav.tabs');
await p.evaluate(async () => { const m = await import('/state.js'); m.putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); });
const skip = await p.$('[data-act=setupSkip]'); if (skip) await skip.click();
await p.evaluate(() => { location.hash = '#/profile'; }); await p.waitForTimeout(400);
const btn = await p.$('[data-act=coachOpen]'); console.log('bouton Assistant sur #/profile :', !!btn);
if (btn) { await btn.click(); await p.waitForTimeout(600);
  const where = await p.evaluate(() => ({ hash: location.hash, sheet: !!document.querySelector('#sheet.open') }));
  const root = where.sheet ? '#sheet' : '#main';
  const t = await p.evaluate((s) => document.querySelector(s).innerText, root);
  console.log('ouvre :', JSON.stringify(where)); console.log('avertissement médical :', /avis médical|professionnel de santé|médecin/i.test(t)); console.log('mot source :', /source/i.test(t));
  console.log('début du texte :', t.replace(/\s+/g, ' ').slice(0, 500));
  const field = await p.$(`${root} textarea, ${root} input[type=text]`);
  if (field) { await field.fill('J’ai mal au genou après la course, je fais quoi ?'); await p.keyboard.press('Enter'); await p.waitForTimeout(2500);
    const t2 = await p.evaluate((s) => document.querySelector(s).innerText, root);
    console.log('après une question (sans IA configurée) :', t2.replace(/\s+/g, ' ').slice(-600)); }
  await p.screenshot({ path: '/tmp/captures-fenetres/assistant.jpg', type: 'jpeg', quality: 55 });
}
console.log('erreurs JS', errs);
await b.close(); srv.server.close(); process.exit(0);
