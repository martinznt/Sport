// views-jour.js — « Ma séance du jour » et « Ma semaine » (27/12, maquette choisie par Martin) : une proposition prête à
// lancer en un toucher, « Autre idée » pour en changer, et la semaine d'un coup d'œil. Tout vient de tes données et du
// générateur local (aucune IA) : ce qui est prévu aujourd'hui passe toujours en premier.
import { h, toast, ymd } from './ui.js';
import { S, ACT, ctx, item, render } from './state.js';
import { todayOptions, entryActivity } from './brain.js';
import { SKILLS, CAPACITIES } from './model.js';
import { agendaEvents } from './agenda.js';
import { agendaDayCards } from './views-agenda.js';
import { activeProgram, programCard } from './views-program.js';
import { programStatus } from './program.js';
import { startPlayer } from './player.js';
import { tip } from './tips.js';

const today = () => ymd(new Date());
const isClimb = (id) => /^climbing/.test(id);
const FORCE = ['strength', 'calisthenics', 'conditioning'];
/** Sport qui travaille le mieux une capacité, parmi ceux de la personne (jamais un sport qu'elle n'a pas choisi, sauf le renforcement). */
export function sportForCap(cap, acts) {
  const has = (list) => acts.find((a) => list.includes(a));
  if (/escalade|doigts|pieds|lecture|dynamique/.test(cap)) return acts.find(isClimb) || has(FORCE) || 'conditioning';
  if (/endurance_aerobie|seuil|vo2/.test(cap)) return has(['running', 'cycling', 'hiking']) || has(['conditioning']) || acts[0] || 'conditioning';
  return has(FORCE) || 'conditioning';
}
/** Les idées du jour, dans l'ordre : { id, title, reason, minutes, sport, … }. Le repos n'est pas une séance : il est dit à part. */
export function dayIdeas(c, options) {
  const acts = Object.keys(c.activities || {}), main = (c.history.length && entryActivity(c.history[0], c)) || '', first = acts.includes(main) ? main : acts[0] || 'conditioning';
  return options.filter((o) => o.kind !== 'event' && o.kind !== 'rest').map((o) => {
    const goal = o.goalId ? c.goals.find((g) => g.id === o.goalId) : null;
    const sport = goal ? goal.activityId || SKILLS[goal.skillId]?.activity || first : o.capId ? sportForCap(o.capId, acts) : o.kind === 'express' && acts.length ? (acts.includes('conditioning') ? 'conditioning' : first) : first;
    return { id: o.id, title: o.capId ? CAPACITIES[o.capId]?.label || o.title : o.title, reason: o.capId ? 'Tu l’as peu travaillé ces temps-ci.' : o.reason, minutes: o.minutes || 30, sport, goalIds: goal ? [goal.id] : [], capId: o.capId || '', light: !!o.light };
  });
}
const ideasNow = () => { const c = ctx(), t = todayOptions(c, {}); return { ideas: dayIdeas(c, t.options), rest: t.options.find((o) => o.kind === 'rest') || null }; };
/** Ce qui est prévu aujourd'hui (agenda, puis programme), s'il y en a. */
function planned() {
  const cards = agendaDayCards(today()); if (cards.length) return h`${cards[0]}${cards.length > 1 ? h`<button class="btn sm ghost" data-act="topCal">📅 Planning (${cards.length - 1} de plus aujourd’hui)</button>` : ''}`;
  return activeProgram() ? programCard() : '';
}
export function dayCard() {
  const plan = planned(), n = S.dayIdea ?? (plan ? -1 : 0);
  const head = h`<span class="kicker jour-k">Ma séance du jour</span>`;
  if (n < 0) return h`<section class="card stack jour" data-jour="prevu">${head}${plan}<button class="btn" data-act="dayNext">Autre idée</button></section>`;
  const { ideas, rest } = ideasNow(); if (!ideas.length) return h`<section class="card stack jour" data-jour="repos">${head}<h2 style="margin:0">${rest?.title || 'Repos'}</h2><p class="small muted">${rest?.reason || ''}</p></section>`;
  const i = n % ideas.length, o = S.dayShown = ideas[i], c = ctx(), act = c.activities[o.sport];
  return h`<section class="card stack jour" data-jour="${o.id}">${head}<h2 class="jour-t">${o.title}</h2>
    <p class="jour-d"><span class="jour-min"><b>${o.minutes}</b> min</span>${act ? h`<span class="small muted">${act.emoji || ''} ${act.label}</span>` : ''}</p><p class="jour-r">${o.reason}</p>
    <button class="btn pri big" data-act="dayGo" data-id="${o.id}">▶ Lancer</button>
    <div class="duo">${ideas.length > 1 || plan ? h`<button class="btn" data-act="dayNext">Autre idée (${i + 1}/${ideas.length})</button>` : ''}<button class="btn" data-act="todayDo" data-id="${o.id}" aria-label="Voir et changer la séance avant de commencer">Voir avant</button></div>
    ${rest ? h`<p class="tiny muted" style="margin:0">${rest.reason}</p>` : ''}</section>`;
}
ACT.dayNext = () => { const plan = !!String(planned()), len = ideasNow().ideas.length, n = S.dayIdea ?? (plan ? -1 : 0); S.dayIdea = n + 1 >= len ? (plan ? -1 : 0) : n + 1; render(); };
/** Le bouton lance ce qui est écrit au-dessus de lui, même si les idées ont changé depuis (synchronisation, autre séance notée). */
const shownIdea = (id) => (S.dayShown?.id === id ? S.dayShown : ideasNow().ideas.find((x) => x.id === id));
ACT.dayGo = async (el) => {
  const o = shownIdea(el.dataset.id); if (!o) return render();
  const { expressSession } = await import('./views-climbplan.js'), c = ctx();
  const focus = o.capId ? { label: CAPACITIES[o.capId]?.label || '', caps: { [o.capId]: 1 } } : null;
  const s = expressSession({ sport: o.sport, minutes: o.minutes, envId: c.defEnv?.id || (c.envs.some((e) => !e.archived) ? '' : 'none'), goalIds: o.goalIds, focus, forme: o.light ? 'tired' : '' });
  if (!s?.exercises?.length) { toast('Impossible de préparer cette séance ici. Touche « Voir avant » pour changer le lieu ou la durée.', 5000, 'bad'); return; }
  startPlayer(s, { fromGenerator: true });
};

/** La semaine du lundi au dimanche : fait, prévu, ou rien. */
export function weekDays(now, history, isPlanned) {
  const monday = new Date(now); monday.setHours(12, 0, 0, 0); monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const done = new Set(history.map((x) => ymd(new Date(x.startedAt))));
  return ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'].map((name, i) => { const d = new Date(monday); d.setDate(d.getDate() + i); const date = ymd(d); return { name, letter: name[0].toUpperCase(), date, done: done.has(date), planned: !done.has(date) && isPlanned(date), today: date === ymd(new Date(now)) }; });
}
export function weekCard() {
  const p = activeProgram(), prog = new Set(p ? programStatus(p, S.history).list.filter((x) => x.status !== 'done').map((x) => x.date) : []);
  const days = weekDays(Date.now(), ctx().history, (d) => prog.has(d) || agendaEvents(S.events, d).some((e) => !['missed', 'cancelled'].includes(e.meta?.status)));
  return h`<section class="card stack ma-semaine"><h3 style="margin:0">Ma semaine${tip('week', 'ma semaine')}</h3><div class="semaine" data-date-grid="1" role="group" aria-label="Ma semaine : touche un jour pour planifier">${days.map((d) => h`<button type="button" class="${d.done ? 'fait' : d.planned ? 'prevu' : ''}${d.today ? ' auj' : ''}" data-act="calDay" data-id="${d.date}" aria-label="${d.name}${d.today ? ', aujourd’hui' : ''} : ${d.done ? 'séance faite' : d.planned ? 'séance prévue' : 'rien de prévu'}"><b>${d.letter}</b><span aria-hidden="true">${d.done ? '✓' : d.planned ? '•' : ''}</span></button>`)}</div>
    <p class="small muted" style="margin:0">Touche un jour pour planifier.</p><div class="duo"><button class="btn sm" data-act="topCal">📅 Planning</button><button class="btn sm" data-act="topJour">🕒 Ma journée</button></div><button class="btn sm ghost" data-act="homeDetails">Tout l’accueil ›</button></section>`;
}
