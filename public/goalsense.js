// goalsense.js — S11 : « Cette séance sert à ton objectif … » (une phrase, sans DOM, testée).
// Tout vient des vraies données : les capacités des exercices de la séance et celles de l'objectif. Rien n'est inventé.
import { exCaps, activeGoals, goalCaps, goalLabel } from './brain.js';
import { CAPACITIES } from './model.js';
import { exerciseSources } from './sources.js';

const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' et ' + a.at(-1));
/** Part (0 à 1) de l'objectif que la séance fait travailler, et les capacités communes (les plus fortes d'abord). */
export function overlap(session, goal, ctx) {
  const w = {}; for (const e of (session.exercises || []).filter((x) => x.block !== 'warmup' && x.block !== 'cool')) for (const [k, v] of Object.entries(exCaps(e, ctx) || {})) w[k] = (w[k] || 0) + v * (e.sets || 1);
  const gc = goalCaps(goal, ctx), tot = gc.reduce((t, x) => t + x.w, 0); if (!tot) return { share: 0, caps: [] };
  const hit = gc.filter((x) => w[x.id] > 0).sort((a, b) => w[b.id] * b.w - w[a.id] * a.w);
  return { share: hit.reduce((t, x) => t + x.w, 0) / tot, caps: hit.map((x) => x.id) };
}
/** La phrase : { text, goal, ids } — ids = sources qui appuient les règles des exercices de la séance (peut être vide : pratique de terrain). */
export function goalSentence(session, ctx) {
  if (!session?.exercises?.length) return null;
  let best = null;
  for (const g of activeGoals(ctx)) { const o = overlap(session, g, ctx); if (o.share >= 0.25 && (!best || o.share > best.o.share)) best = { g, o }; }
  if (!best) return null;
  const labels = best.o.caps.filter((k) => CAPACITIES[k]).slice(0, 3).map((k) => CAPACITIES[k].label.toLowerCase());
  const part = best.o.share >= 0.7 ? 'Elle travaille l’essentiel de' : 'Elle travaille une partie de';
  const text = `Cette séance sert ton objectif « ${goalLabel(best.g)} ». ${part} ce qu’il demande${labels.length ? ` : ${list(labels)}` : ''}.`;
  const ids = [...new Set(session.exercises.flatMap((e) => exerciseSources({ ...e, caps: exCaps(e, ctx) }).flatMap((x) => x.ids)))].slice(0, 4);
  return { text, goal: best.g.id || '', ids, share: Math.round(best.o.share * 100), practice: !ids.length };
}
