// Vrais essais du bouton « ⚡ Proposer ma séance » (8.38) : 6 sports × 5 buts × 5 durées, avec tout le matériel,
// avec un tapis seul et sans matériel ; en plus (8.39), deux sports dans une séance,
// la forme du jour, la séance express de l'accueil et la surprise ; en plus (8.40), objectif chiffré et cotation. Chaque séance tient sa durée (±20 %, au moins ±6 min), n'a aucun exercice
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
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(srv.base); await page.click('[data-act=authPick][data-id=login]'); await page.fill('[name=username]', 'Essai'); await page.fill('[name=password]', 'motdepasse1'); await page.click('form[data-submit=login] button[type=submit]');
await page.waitForSelector('nav.tabs'); await page.waitForFunction(async () => { const { S } = await import('/state.js'); return S.loaded && S.sync === 'ok'; });
const out = [];
const CASES = [];
for (const sport of ['strength','running','conditioning','climbing_boulder','calisthenics','climbing_route']) for (const fam of ['', 'force', 'endurance', 'technique', 'puissance']) for (const minutes of [20, 45, 60, 90, 120]) CASES.push({ sport, more: '', fam, minutes, forme: '' });
// Avec tout le matériel : deux sports dans la même séance, et la forme du jour (épuisé, fatigué, au top).
if (EQ == null) {
  for (const [sport, more] of [['strength','running'],['climbing_boulder','calisthenics'],['running','conditioning'],['climbing_route','strength'],['calisthenics','running']]) for (const fam of ['', 'force', 'endurance']) for (const minutes of [45, 60, 90, 120]) CASES.push({ sport, more, fam, minutes, forme: '' });
  for (const sport of ['strength','running','conditioning','climbing_boulder','calisthenics','climbing_route']) for (const forme of ['exhausted','tired','top']) for (const minutes of [20, 60, 120]) CASES.push({ sport, more: '', fam: 'endurance', minutes, forme });
}
for (const { sport, more, fam, minutes, forme } of CASES) {
  const r = await page.evaluate(async ({ sport, more, fam, minutes, forme }) => {
    const { S, ACT, go } = await import('/state.js'); const { sessionMinutes } = await import('/engine.js');
    S.cp = null; localStorage.removeItem && 0; go('library', 'climbplan'); await new Promise((r) => setTimeout(r, 60));
    ACT.cpRestart(); await new Promise((r) => setTimeout(r, 30));
    ACT.cpSport({ dataset: { id: sport } }); ACT.cpMin({ dataset: { id: String(minutes) } }); if (more) ACT.cpSport2({ dataset: { id: more } }); if (forme) ACT.cpForme({ dataset: { id: forme } });
    const c = S.cp;
    c.aims = []; if (fam) { const btn = document.querySelector(`[data-act=cpAimAdd][data-k="fam:${fam}@${sport}"]`); if (!btn) return { skip: 'pas de but ' + fam }; ACT.cpAimAdd(btn); }
    try { ACT.cpQuick(); } catch (e) { return { err: e.message }; }
    await new Promise((r) => setTimeout(r, 80));
    const s = S.cp.result; if (!s) return { err: 'pas de séance', step: S.cp.step };
    const ids = s.exercises.map((e) => e.phase + '|' + (e.libId || e.name)), dup = ids.filter((x, i) => ids.indexOf(x) !== i);
    return { min: sessionMinutes(s), n: s.exercises.length, dup, warm: s.exercises.some((e) => e.block === 'warmup' || /chauff/i.test(e.name)), names: s.exercises.map((e) => e.name) };
  }, { sport, more, fam, minutes, forme });
  out.push({ sport, more, forme, fam, minutes, ...r });
}
// Séance express (accueil) et « 🎲 Surprise », avec le lieu ou sans matériel (8.39).
if (EQ == null) for (const sport of ['strength','running','conditioning','climbing_boulder','calisthenics','climbing_route']) for (const minutes of [20, 30, 45, 60, 90, 120]) for (const where of ['env-salle', 'none']) for (const kind of ['express', 'surprise']) {
  const r = await page.evaluate(async ({ sport, minutes, where, kind }) => {
    const { S, ACT, go } = await import('/state.js'); const { sessionMinutes } = await import('/engine.js');
    let s;
    if (kind === 'express') { const { expressSession } = await import('/views-climbplan.js'); s = expressSession({ sport, minutes, envId: where }); }
    else { S.cp = null; go('library', 'climbplan'); await new Promise((r) => setTimeout(r, 60)); ACT.cpRestart(); await new Promise((r) => setTimeout(r, 30));
      ACT.cpSport({ dataset: { id: sport } }); ACT.cpMin({ dataset: { id: String(minutes) } }); ACT.cpAim({ dataset: { id: 'surprise' } });
      try { ACT.cpQuick(); } catch (e) { return { err: e.message }; } await new Promise((r) => setTimeout(r, 80)); s = S.cp.result; }
    if (!s) return { err: 'pas de séance' };
    const ids = s.exercises.map((e) => (e.phase || '') + '|' + (e.libId || e.name)), dup = ids.filter((x, i) => ids.indexOf(x) !== i);
    return { min: sessionMinutes(s), dup, warm: s.exercises.some((e) => e.block === 'warmup' || /chauff/i.test(e.name)), names: s.exercises.map((e) => e.name) };
  }, { sport, minutes, where, kind });
  out.push({ sport, minutes, more: where, forme: kind, ...r });
}
// Objectif chiffré (toutes les mesures de chaque sport) et objectif de cotation en escalade (8.40).
const tg = EQ == null ? await page.evaluate(async () => { const { sportTargets } = await import('/sportplan.js'); const { ctx } = await import('/state.js'); return Object.fromEntries(['strength','running','conditioning','calisthenics'].map((sp) => [sp, sportTargets(sp, ctx()).map((t) => [t.id, t.unit])])); }) : {};
const VAL = { kg: 80, min: 50, reps: 10, s: 60, m: 2000, km: 10 };
for (const sport of Object.keys(tg)) for (const [metric, unit] of tg[sport]) for (const minutes of [20, 45, 90]) {
  const r = await page.evaluate(async ({ sport, metric, value, minutes }) => {
    const { S, ACT, CHG, go } = await import('/state.js'); const { sessionMinutes } = await import('/engine.js');
    S.cp = null; go('library', 'climbplan'); await new Promise((r) => setTimeout(r, 60)); ACT.cpRestart(); await new Promise((r) => setTimeout(r, 30));
    ACT.cpSport({ dataset: { id: sport } }); ACT.cpMin({ dataset: { id: String(minutes) } }); ACT.cpAim({ dataset: { id: 'target' } });
    CHG.cpTMetric({ value: metric }); CHG.cpTValue({ value: String(value) });
    try { ACT.cpQuick(); if (!S.cp.result) ACT.cpQuickGo(); } catch (e) { return { err: e.message }; } await new Promise((r) => setTimeout(r, 80)); const s = S.cp.result;
    if (!s) return { err: 'pas de séance, étape ' + S.cp.step };
    const ids = s.exercises.map((e) => (e.phase || '') + '|' + (e.libId || e.name)), dup = ids.filter((x, i) => ids.indexOf(x) !== i);
    return { min: sessionMinutes(s), dup, warm: s.exercises.some((e) => e.block === 'warmup' || /chauff/i.test(e.name)), names: s.exercises.map((e) => e.name) };
  }, { sport, metric, value: VAL[unit] ?? 10, minutes });
  out.push({ sport, minutes, more: metric, forme: 'target', ...r });
}
if (EQ == null) for (const sport of ['climbing_boulder', 'climbing_route']) for (const t of [2, 5, 8]) for (const minutes of [20, 45, 90, 120]) {
  const r = await page.evaluate(async ({ sport, t, minutes }) => {
    const { S, ACT, go } = await import('/state.js'); const { sessionMinutes } = await import('/engine.js');
    S.cp = null; go('library', 'climbplan'); await new Promise((r) => setTimeout(r, 60)); ACT.cpRestart(); await new Promise((r) => setTimeout(r, 30));
    ACT.cpSport({ dataset: { id: sport } }); ACT.cpMin({ dataset: { id: String(minutes) } }); ACT.cpAim({ dataset: { id: 'grade' } }); ACT.cpTarget({ dataset: { id: String(t) } });
    try { ACT.cpQuick(); if (!S.cp.result) ACT.cpQuickGo(); } catch (e) { return { err: e.message }; } await new Promise((r) => setTimeout(r, 80)); const s = S.cp.result;
    if (!s) return { err: 'pas de séance, étape ' + S.cp.step };
    const ids = s.exercises.map((e) => (e.phase || '') + '|' + (e.libId || e.name)), dup = ids.filter((x, i) => ids.indexOf(x) !== i);
    return { min: sessionMinutes(s), dup, warm: s.exercises.some((e) => e.block === 'warmup' || /chauff/i.test(e.name)), names: s.exercises.map((e) => e.name) };
  }, { sport, t, minutes });
  out.push({ sport, minutes, more: 'cotation ' + t, forme: 'grade', ...r });
}
const bad = out.filter((r) => r.err || r.skip || (r.min != null && Math.abs(r.min - r.minutes) > Math.max(6, r.minutes * 0.2)) || r.dup?.length || (r.min != null && r.minutes >= 20 && !r.warm) || r.names?.some((n) => /voies? (modérés|soutenus)/i.test(n)));
console.log(`matériel ${EQ == null ? 'complet' : EQ || 'aucun'} : ${out.length} séances, ${bad.length} à problème`);
for (const b of bad.slice(0, 15)) console.log(JSON.stringify({ s: b.sport, f: b.fam, m: b.minutes, got: b.min, err: b.err || b.skip, dup: b.dup }));
assert.equal(out.length, EQ == null ? 264 + 144 + 501 : 150);
assert.deepEqual(bad.map((b) => `${b.sport}${b.more ? '+' + b.more : ''}/${b.fam || 'sans but'}/${b.forme || 'forme normale'}/${b.minutes} → ${b.min ?? b.err ?? b.skip}`), []);
assert.deepEqual(errors, []);
await browser.close(); await srv.close?.();
}
console.log('OK creation-ui-essais-e2e'); process.exit(0);
