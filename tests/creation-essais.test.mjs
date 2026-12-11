// tests/creation-essais.test.mjs — vrais essais de création (11/12/2026) : des centaines de séances générées
// (6 sports × 4 lieux × 6 durées × niveaux × mode léger) doivent tenir la durée, sans exercice répété ni matériel absent.
import assert from 'node:assert/strict';
import * as G from '../public/generator.js';
import { sessionMinutes } from '../public/engine.js';
import { byId } from '../public/library.js';
import { it, act, env, ctxOf } from './fixtures.mjs';
let n = 0; const ok = (name, fn) => { fn(); n++; console.log('  ✓', name); };
const ACTS = ['climbing_boulder', 'climbing_route', 'strength', 'conditioning', 'calisthenics', 'running'];
const EQS = { rien: [], maison: ['mat', 'dumbbells', 'pullup_bar', 'bands'], salle: ['mat', 'dumbbells', 'barbell', 'rack', 'bench', 'machines', 'cable', 'pullup_bar', 'kettlebell', 'bands'], grimpe: ['mat', 'hangboard', 'pullup_bar', 'wall'] };
const runs = [];
for (const a of ACTS) for (const [en, eq] of Object.entries(EQS)) for (const minutes of [10, 20, 30, 45, 60, 90]) for (const lv of [null, 0, 2]) for (const light of [false, true]) {
  const items = [act(a), env(en, eq)];
  if (lv != null) for (const capId of ['tirage_vertical', 'gainage_anterieur', 'force_jambes']) items.push(it('capdecl', { capId, level: lv }));
  runs.push({ tag: `${a} · ${en} · ${minutes} min · niveau ${lv ?? '?'}${light ? ' · léger' : ''}`, minutes, eq, light, s: G.generateUniversal({ activityId: a, minutes, light, seed: 2 }, ctxOf({ items })).session });
}
console.log(`Essais de création (${runs.length} séances)`);
ok('chaque séance tient la durée demandée (écart ≤ 20 %, ≥ 5 min toléré)', () => {
  const off = runs.filter((r) => Math.abs(sessionMinutes(r.s) - r.minutes) > Math.max(5, r.minutes * 0.2)).map((r) => `${r.tag} → ${sessionMinutes(r.s)} min`);
  assert.deepEqual(off, []);
});
ok('aucun exercice répété dans une même séance (échauffement et retour au calme compris)', () => {
  const dup = runs.flatMap((r) => { const ids = r.s.exercises.map((e) => e.libId).filter(Boolean); return ids.filter((x, i) => ids.indexOf(x) !== i).map((x) => `${r.tag} : ${x}`); });
  assert.deepEqual(dup, []);
});
ok('jamais de matériel absent, jamais de séance vide, échauffement dès 20 min', () => {
  for (const r of runs) {
    assert.ok(r.s.exercises.length, r.tag);
    for (const e of r.s.exercises) { const L = e.libId && byId(e.libId); if (L) assert.ok(L.needs.every((x) => r.eq.includes(x)), `${r.tag} : ${L.name}`); }
    if (r.minutes >= 20) assert.ok(r.s.exercises.some((e) => e.block === 'warmup'), r.tag);
  }
});
ok('mode léger : aucun exercice de niveau avancé', () => {
  for (const r of runs.filter((r) => r.light)) for (const e of r.s.exercises) assert.ok(!((byId(e.libId)?.minLevel || 0) >= 2), `${r.tag} : ${e.name}`);
});
console.log(`\n${n} contrôles d'essais de création OK`);
