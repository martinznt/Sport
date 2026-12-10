// express-core.js — « Séance express » (SPT-010, SPT-011) : logique pure, testée sous Node.
// Une séance en moins d'une minute : un toucher sur le sport, puis « Commencer ». La durée et le lieu sont repris de la
// dernière séance express de ce sport (sinon la durée par défaut du profil). Les « séances types » sont tes séances
// enregistrées de ce sport, la plus récemment faite d'abord (inspiré de Hevy/Strong et Crimpd, voir
// docs/passation/SOURCES_ET_ANALYSE.md).
import { V1_SPORTS } from './v1.js';

export const EXPRESS_MINUTES = [20, 30, 45, 60, 90, 120];
const clampMin = (m) => Math.max(10, Math.min(300, Math.round(Number(m) || 0)));

/** Sports proposés : ceux du profil qui sont dans la v1 ; si aucun, les sports v1 (rien n'est imposé). */
export function expressSports(activities = {}) {
  const mine = V1_SPORTS.filter((id) => activities[id]);
  return mine.length ? mine : [...V1_SPORTS];
}
/** Réglages préremplis pour un sport : la dernière fois > réglage par défaut > 45 min ; lieu encore existant seulement. */
export function expressDefaults(sport, { memory = {}, defaultMinutes = 0, envs = [], defEnvId = '' } = {}) {
  const last = memory[sport] || {};
  const minutes = clampMin(last.minutes || defaultMinutes || 45);
  const known = (id) => id === 'none' || envs.some((e) => e.id === id && !e.archived);
  const envId = last.envId && known(last.envId) ? last.envId : defEnvId && known(defEnvId) ? defEnvId : 'none';
  return { minutes, envId };
}
/** Retient les réglages d'une séance express (sans rien d'autre : pas de donnée personnelle). */
export function rememberExpress(memory = {}, sport, { minutes, envId }) {
  return { ...memory, [sport]: { minutes: clampMin(minutes), envId: String(envId || 'none').slice(0, 80) } };
}
/** Séances types d'un sport : séances enregistrées, la plus récemment faite d'abord, puis la plus récente. */
export function sessionTypes(seances = [], history = [], sport, limit = 3) {
  const lastDone = {};
  for (const x of history) if (x?.sessionId && (x.startedAt || 0) > (lastDone[x.sessionId] || 0)) lastDone[x.sessionId] = x.startedAt;
  return seances.filter((s) => s && !s.archived && (s.exercises || []).length && (s.activity === sport || s.activityId === sport || (s.sports || []).includes(sport)))
    .sort((a, b) => (lastDone[b.id] || 0) - (lastDone[a.id] || 0) || (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0))
    .slice(0, limit).map((s) => ({ id: s.id, name: s.name, emoji: s.emoji || '', lastDone: lastDone[s.id] || 0, exercises: s.exercises.length }));
}
