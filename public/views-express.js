// views-express.js — « ⚡ Séance express » en haut de l'accueil (SPT-010, 011, 013, 014) : une séance en moins d'une
// minute. 1) un toucher sur le sport ; 2) « ▶ Commencer » (durée et lieu déjà choisis : ta dernière fois). Les détails
// (durée, lieu) se changent d'un toucher, rien d'autre n'est demandé. « Refaire ma dernière séance » et tes séances
// types se relancent aussi en un toucher.
import { tip } from './tips.js';
import { h, openSheet, closeSheet, toast, chip, relDate } from './ui.js';
import { S, ACT, ctx, getSeance, own } from './state.js';
import { ACTIVITIES } from './model.js';
import { entryActivity } from './brain.js';
import { sessionFromHistory } from './live.js';
import { startPlayer } from './player.js';
import { EXPRESS_MINUTES, expressSports, expressDefaults, rememberExpress, sessionTypes } from './express-core.js';

const MEM = 'sea:express';
const memory = () => { const m = own.get(MEM, {}); return m && typeof m === 'object' ? m : {}; }; // propre au compte (téléphone partagé)
const label = (id) => { const a = ctx().activities[id] || ACTIVITIES[id]; return a ? `${a.emoji || ''} ${a.label || id}`.trim() : id; };
const short = (id) => ({ climbing_boulder: 'Bloc', climbing_route: 'Voie', running: 'Course', conditioning: 'Renfo', strength: 'Muscu' }[id] || label(id));

/** Carte de l'accueil : les sports en gros boutons (≥ 44 px). */
export function expressCard() {
  if (S.user?.guest === undefined && !S.user) return '';
  const sports = expressSports(ctx().activities);
  return h`<section class="card express" aria-label="Séance express"><div class="row between"><h3 style="margin:0">⚡ Séance express${tip('express', 'la séance express')}</h3></div>
    <p class="tiny muted">Moins d’une minute : touche ton sport, puis « Commencer ». Durée et lieu : ceux de ta dernière fois.</p>
    <div class="xsports">${sports.map((id) => h`<button class="btn xsport" data-act="xpSport" data-id="${id}"><span class="xe" aria-hidden="true">${(ctx().activities[id] || ACTIVITIES[id])?.emoji || '🏅'}</span><span>${short(id)}</span></button>`)}</div></section>`;
}
/** Rangement n° 2 : « ⚡ Séance express » est dans « ＋ Créer une séance » › Vite : les mêmes gros boutons de sport. */
ACT.xpChoose = () => {
  const sports = expressSports(ctx().activities);
  openSheet(h`<div class="stack express" aria-label="Séance express"><div class="row"><button class="btn sm" data-act="newChoose" aria-label="Retour">‹</button><h2 style="margin:0">⚡ Séance express${tip('express', 'la séance express')}</h2></div>
    <p class="tiny muted">Moins d’une minute : touche ton sport, puis « Commencer ». Durée et lieu : ceux de ta dernière fois.</p>
    <div class="xsports">${sports.map((id) => h`<button class="btn xsport" data-act="xpSport" data-id="${id}"><span class="xe" aria-hidden="true">${(ctx().activities[id] || ACTIVITIES[id])?.emoji || '🏅'}</span><span>${short(id)}</span></button>`)}</div></div>`);
};
function lastOf(sport) { const c = ctx(); return c.history.find((x) => entryActivity(x, c) === sport) || null; }
function sheet() {
  const q = S.xp, c = ctx(), envs = c.envs.filter((e) => !e.archived).slice(0, 6), last = lastOf(q.sport);
  const types = sessionTypes(S.seances.items, c.history, q.sport).filter((t) => !last || t.id !== last.sessionId);
  openSheet(h`<div class="stack"><h2 style="margin:0">${label(q.sport)}</h2>
    <button class="btn pri big xgo" data-act="xpGo">▶ Commencer · ${q.minutes} min</button>
    <span class="small"><b>Durée</b></span><div class="chips">${[...new Set([...EXPRESS_MINUTES, q.minutes])].sort((a, b) => a - b).map((m) => chip(q.minutes === m, `${m} min`, `data-act="xpSet" data-k="minutes" data-v="${m}"`))}</div>
    <span class="small"><b>Où ?</b></span><div class="chips">${envs.map((e) => chip(q.envId === e.id, e.name, `data-act="xpSet" data-k="envId" data-v="${e.id}"`))}${chip(q.envId === 'none', '🧍 Sans matériel', 'data-act="xpSet" data-k="envId" data-v="none"')}</div>
    ${last ? h`<button class="btn xredo" data-act="xpRedo" data-id="${last.id}">↻ Refaire ma dernière séance : ${last.sessionName} <span class="tiny muted">(${relDate(last.startedAt)})</span></button>` : ''}
    ${types.length ? h`<span class="small"><b>Mes séances types</b> <span class="tiny muted">(enregistrées dans Mes séances)</span></span>${types.map((t) => h`<button class="btn xtype" data-act="play" data-id="${t.id}">▶ ${t.emoji} ${t.name} <span class="tiny muted">· ${t.exercises} exercice${t.exercises > 1 ? 's' : ''}</span></button>`)}` : ''}
    <p class="tiny muted">La séance est préparée par l’app d’après ton profil, sans IA. Tu peux tout changer pendant la séance.</p></div>`);
}
ACT.xpSport = (el) => {
  const sport = el.dataset.id, c = ctx();
  S.xp = { sport, ...expressDefaults(sport, { memory: memory(), defaultMinutes: Number(S.settings.defaultMinutes) || 0, envs: c.envs, defEnvId: c.defEnv?.id || '' }) };
  sheet();
};
ACT.xpSet = (el) => { const k = el.dataset.k; S.xp[k] = k === 'minutes' ? Number(el.dataset.v) : el.dataset.v; sheet(); };
ACT.xpGo = async () => {
  const q = S.xp; if (!q) return;
  own.set(MEM, rememberExpress(memory(), q.sport, q)); closeSheet();
  const { expressSession } = await import('./views-climbplan.js');
  const s = expressSession({ sport: q.sport, minutes: q.minutes, envId: q.envId });
  if (!s?.exercises?.length) { toast('Impossible de préparer cette séance ici : ouvre « Créer une séance » pour la régler.', 5000, 'bad'); return; }
  startPlayer(s, { fromGenerator: true });
};
ACT.xpRedo = (el) => {
  const x = ctx().history.find((e) => e.id === el.dataset.id); if (!x) return;
  const s = sessionFromHistory(x, x.sessionId ? getSeance(x.sessionId) : null);
  if (!s?.exercises?.length) { toast('Cette séance n’a pas d’exercice enregistré à refaire.', 4000); return; }
  closeSheet(); startPlayer(s, { fromGenerator: !getSeance(s.id) });
};
