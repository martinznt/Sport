// Étape V5 (lecture seule) : effet RÉEL au rendu des réglages que la première mesure n'a pas pu voir :
// teinte du sombre (Noir / Marron / Ardoise) en thème sombre ; espacement ; daltonisme ; animations ; langue.
// Usage : node docs/verification/outils/controle-reglages-effets.mjs <sortie.json> <dossier-captures>
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer } from '../../../tests/server.mjs';
const [out, capDir] = [process.argv[2] || '/tmp/effets.json', process.argv[3] || '/tmp/captures-reglages'];
fs.mkdirSync(capDir, { recursive: true });
const srv = await startServer(); const browser = await chromium.launch();
const p = await (await browser.newContext({ viewport: { width: 360, height: 800 } })).newPage();
await p.goto(srv.base); await p.click('[data-act=authPick][data-id=register]'); await p.fill('input[name=username]', 'Effets'); await p.fill('input[name=password]', 'motdepasse1'); await p.click('button[type=submit]'); await p.waitForSelector('nav.tabs');
await p.evaluate(async () => { const m = await import('/state.js'); m.putItem('config', 'main', { tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); });
const skip = await p.$('[data-act=setupSkip]'); if (skip) await skip.click();
const go = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(350); };
const click = async (sel) => { await go('#/settings/display'); await p.evaluate(() => document.querySelectorAll('#main details').forEach((d) => { d.open = true; })); await p.click(sel); await p.waitForTimeout(300); };
const m = () => p.evaluate(() => { const g = (s, k) => { const e = document.querySelector(s); return e ? getComputedStyle(e)[k] : null; };
  const probe = document.createElement('span'); probe.className = 'ok-t'; document.body.append(probe); const ok = getComputedStyle(probe).color; probe.className = 'err'; const bad = getComputedStyle(probe).color; probe.remove();
  return { fond: g('body', 'backgroundColor'), carte: g('.card', 'backgroundColor'), ecart: g('.wrap', 'rowGap') || g('.wrap', 'gap'), vert: ok, rouge: bad, transition: g('.btn', 'transitionDuration'), lang: document.documentElement.lang }; });
const r = {};
await click('[data-act=appear][data-k=mode][data-v=dark]');
for (const t of ['noir', 'marron', 'ardoise']) { await click(`[data-act=appear][data-k=tint][data-v=${t}]`); await go('#/home'); r['teinte-' + t] = await m(); await p.screenshot({ path: `${capDir}/effet-teinte-${t}.jpg`, type: 'jpeg', quality: 55 }); }
await go('#/settings/display'); r.tintesVisiblesEnClair = null;
await click('[data-act=appear][data-k=mode][data-v=light]'); await go('#/settings/display');
r.tintesVisiblesEnClair = await p.evaluate(() => [...document.querySelectorAll('[data-act=appear][data-k=tint]')].filter((e) => e.getBoundingClientRect().height > 0).length);
await click('[data-act=appear][data-k=mode][data-v=dark]');
for (const d of ['compact', 'normal', 'airy']) { await click(`[data-act=appear][data-k=density][data-v=${d}]`); await go('#/home'); r['espacement-' + d] = await m(); }
r.daltonismeAvant = await m(); await click('[data-act=a11ySet][data-k=cb]'); r.daltonismeApres = await m();
await click('[data-act=appear][data-k=motion][data-v=off]'); r.animationsOff = await m(); await click('[data-act=appear][data-k=motion][data-v=on]'); r.animationsOn = await m();
// Langue : anglais (bêta). On compte les mots français restants sur 6 pages.
await go('#/settings/display'); await p.selectOption('select[name=lang]', 'en').catch(() => {}); await p.waitForTimeout(600);
r.langue = {};
for (const h of ['#/home', '#/library', '#/progress', '#/profile', '#/settings', '#/settings/display']) { await go(h); const t = await p.evaluate(() => document.querySelector('#main').innerText); const fr = (t.match(/\b(les|des|une|ton|ta|tes|pour|avec|séance|séances|mes|mon|ma)\b/gi) || []).length; const en = (t.match(/\b(the|your|with|and|session|sessions|my)\b/gi) || []).length; r.langue[h] = { motsFr: fr, motsEn: en }; await p.screenshot({ path: `${capDir}/effet-langue-en-${h.replace(/\W+/g, '_')}.jpg`, type: 'jpeg', quality: 50 }); }
await go('#/settings/display'); await p.selectOption('select[name=lang]', 'fr').catch(() => {});
fs.writeFileSync(out, JSON.stringify(r, null, 1)); console.log(JSON.stringify(r, null, 1));
await browser.close(); srv.server.close(); process.exit(0);
