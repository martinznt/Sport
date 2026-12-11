// Vrais essais du bouton « ⚡ Proposer ma séance » (8.38) : 6 sports × 5 buts × 5 durées, avec tout le matériel,
// avec un tapis seul et sans matériel. Chaque séance tient sa durée (±20 %, au moins ±6 min), n'a aucun exercice
// répété dans une même phase, a un échauffement, et aucun nom « voies modérés ». Avant 8.38 : 80 séances sur 150 fausses
// (ex. muscu endurance 90 min → 24 min, renfo 90 min avec 4× le même exercice).
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';
for (const EQ of [null, 'mat', '']) {
const env = makeEnv(), account = new Client(env); await account.register('Essai');
const now = Date.now();
await account.post('/api/items', { changes: [
  { c: 'config', id: 'main', u: now, d: { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] } },
  ...['strength','running','conditioning','climbing_boulder','calisthenics','climbing_route'].map((p) => ({ c: 'activity', id: 'act-' + p, u: now, d: { preset: p, label: '', archived: false } })),
  { c: 'env', id: 'env-salle', u: now, d: { name: 'Salle', type: 'salle', equipment: EQ != null ? EQ.split(',').filter(Boolean) : ['mat','dumbbells','barbell','rack','bench','machines','cable','pullup_bar','kettlebell','bands','wall','hangboard'], isDefault: true } },
] });
const srv = await startServer(env), browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Essai'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
const out = [];
for (const sport of ['strength','running','conditioning','climbing_boulder','calisthenics','climbing_route']) for (const fam of ['', 'force', 'endurance', 'technique', 'puissance']) for (const minutes of [20, 45, 60, 90, 120]) {
  const r = await page.evaluate(async ({ sport, fam, minutes }) => {
    const { S, ACT, go } = await import('/state.js'); const { sessionMinutes } = await import('/engine.js');
    S.cp = null; localStorage.removeItem && 0; go('library', 'climbplan'); await new Promise((r) => setTimeout(r, 60));
    ACT.cpRestart(); await new Promise((r) => setTimeout(r, 30));
    ACT.cpSport({ dataset: { id: sport } }); ACT.cpMin({ dataset: { id: String(minutes) } });
    const c = S.cp;
    c.aims = []; if (fam) { const btn = document.querySelector(`[data-act=cpAimAdd][data-k="fam:${fam}@${sport}"]`); if (!btn) return { skip: 'pas de but ' + fam }; ACT.cpAimAdd(btn); }
    try { ACT.cpQuick(); } catch (e) { return { err: e.message }; }
    await new Promise((r) => setTimeout(r, 80));
    const s = S.cp.result; if (!s) return { err: 'pas de séance', step: S.cp.step };
    const ids = s.exercises.map((e) => e.phase + '|' + (e.libId || e.name)), dup = ids.filter((x, i) => ids.indexOf(x) !== i);
    return { min: sessionMinutes(s), n: s.exercises.length, dup, warm: s.exercises.some((e) => e.block === 'warmup' || /chauff/i.test(e.name)), names: s.exercises.map((e) => e.name) };
  }, { sport, fam, minutes });
  out.push({ sport, fam, minutes, ...r });
}
const bad = out.filter((r) => r.err || r.skip || (r.min != null && Math.abs(r.min - r.minutes) > Math.max(6, r.minutes * 0.2)) || r.dup?.length || (r.min != null && r.minutes >= 20 && !r.warm) || r.names?.some((n) => /voies? (modérés|soutenus)/i.test(n)));
console.log(`matériel ${EQ == null ? 'complet' : EQ || 'aucun'} : ${out.length} séances, ${bad.length} à problème`);
for (const b of bad.slice(0, 15)) console.log(JSON.stringify({ s: b.sport, f: b.fam, m: b.minutes, got: b.min, err: b.err || b.skip, dup: b.dup }));
assert.equal(out.length, 150);
assert.deepEqual(bad.map((b) => `${b.sport}/${b.fam || 'sans but'}/${b.minutes} → ${b.min ?? b.err ?? b.skip}`), []);
assert.deepEqual(errors, []);
await browser.close(); await srv.close?.();
}
console.log('OK creation-ui-essais-e2e'); process.exit(0);
