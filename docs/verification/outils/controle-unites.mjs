// Étape V4/V5 (lecture seule) : réglage « Livres et miles » + données en kg/km, puis visite de toutes les pages
// connues : tout texte visible « nombre + kg / km » est un oubli de conversion. Usage : node docs/verification/outils/controle-unites.mjs <sortie.json>
import fs from 'node:fs';
import { chromium } from 'playwright';
import { makeEnv, startServer } from '../../../tests/server.mjs';
import { Client } from '../../../tests/helpers.mjs';
const out = process.argv[2] || '/tmp/unites.json';
const crawl = JSON.parse(fs.readFileSync(new URL('./donnees/crawl-user.json', import.meta.url), 'utf8'));
const routes = Object.entries(crawl.pages).filter(([, v]) => !v.alias).map(([k]) => k);
const env = makeEnv(), a = new Client(env); await a.register('Unites');
const now = Date.now(), day = 86400000;
const r = await a.post('/api/items', { changes: [
  { c: 'config', id: 'main', u: now, d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } },
  { c: 'activity', id: 'act-strength', u: now, d: { preset: 'strength', label: 'Musculation', archived: false } },
  { c: 'activity', id: 'act-running', u: now, d: { preset: 'running', label: 'Course', archived: false } },
  { c: 'perf', id: 'pw1', u: now, d: { metricId: 'body_weight', value: 70, date: new Date(now - 10 * day).toISOString().slice(0, 10) } },
  { c: 'perf', id: 'pw2', u: now, d: { metricId: 'body_weight', value: 71.5, date: new Date(now - day).toISOString().slice(0, 10) } },
] });
if (r.status !== 200) throw new Error('graines ' + r.status);
for (let i = 0; i < 4; i++) {
  await a.post('/api/history', { id: 'h-sq' + i, sessionName: 'Jambes', startedAt: now - (i * 3 + 1) * day, durationSeconds: 1800, data: { activity: 'strength', exercises: [{ name: 'Squat', sets: [{ reps: 5, load: 100 + i * 2.5 }] }] } });
  await a.post('/api/history', { id: 'h-run' + i, sessionName: 'Footing', startedAt: now - (i * 3 + 2) * day, durationSeconds: 1800, data: { activity: 'running', distanceKm: 5 + i, exercises: [{ name: 'Course', sets: [{ seconds: 1800, distance: 5 + i }] }] } });
}
await a.post('/api/settings', { settings: { units: 'imperial' } }).catch(() => {});
const srv = await startServer(env), browser = await chromium.launch();
const p = await (await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' })).newPage();
await p.goto(srv.base); await p.click('[data-act=authPick][data-id=login]'); await p.fill('[name=username]', 'Unites'); await p.fill('[name=password]', 'motdepasse1'); await p.click('form[data-submit=login] button[type=submit]');
await p.waitForSelector('nav.tabs');
await p.evaluate((x) => { location.hash = x; }, '#/settings/display'); await p.waitForSelector('select[name=units]');
await p.selectOption('select[name=units]', 'imperial');
await p.waitForFunction(async () => (await import('/state.js')).S.settings.units === 'imperial');
const res = [];
for (const route of routes) {
  await p.evaluate((h) => { location.hash = h; }, route); await p.waitForTimeout(300);
  await p.evaluate(() => document.querySelectorAll('#main details').forEach((d) => { d.open = true; })); await p.waitForTimeout(80);
  const hits = await p.evaluate(() => { const t = (document.querySelector('#main') || document.body).innerText; return [...t.matchAll(/[^\n]{0,50}\d\s?(kg|km)\b[^\n]{0,30}/g)].map((m) => m[0].trim()); });
  if (hits.length) res.push({ route, hits: [...new Set(hits)].slice(0, 12) });
}
fs.writeFileSync(out, JSON.stringify(res, null, 1));
console.log('pages avec kg/km restants :', res.length); for (const x of res) console.log(x.route, '→', x.hits.slice(0, 4).join(' | '));
await browser.close(); await srv.close?.(); process.exit(0);
