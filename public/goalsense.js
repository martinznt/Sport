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
/** S11 « un fil » : cette séance → ce mois → l'objectif. Le mois compte seulement les séances vraiment faites qui travaillent le même objectif. */
export function goalThread(session, goalId, ctx, now = Date.now()) {
  const g = activeGoals(ctx).find((x) => x.id === goalId); if (!g) return null;
  const d = new Date(now), from = new Date(d.getFullYear(), d.getMonth(), 1).getTime();
  const done = (ctx.history || []).filter((x) => x.startedAt >= from && x.startedAt <= now && overlap({ exercises: (x.data?.exercises || []).map((e) => ({ ...e, sets: Array.isArray(e.sets) ? e.sets.length || 1 : e.sets })) }, g, ctx).share >= 0.25).length;
  const end = /^\d{4}-\d{2}-\d{2}$/.test(g.deadline || '') ? new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(g.deadline + 'T12:00:00')) : '';
  return [{ k: 'Cette séance', t: session.name || 'Ma séance' }, { k: 'Ce mois', t: done ? `${done} séance${done > 1 ? 's' : ''} faite${done > 1 ? 's' : ''} pour cet objectif` : 'Ce sera la première pour cet objectif' }, { k: 'Mon objectif', t: goalLabel(g) + (end ? `, avant le ${end}` : '') }];
}
