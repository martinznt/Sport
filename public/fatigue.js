// fatigue.js — S09 : depuis quand chaque zone a travaillé (doigts, épaules, jambes). Pur, testé. Repère, pas un avis médical.
import { ZONE_OF } from './coachbrain.js';
import { DAY } from './brain.js';
import { byId } from './library.js';

export const FATIGUE_ZONES = [['fingers', 'Doigts'], ['shoulders', 'Épaules'], ['elbows', 'Coudes'], ['back', 'Dos et ventre'], ['knees', 'Jambes']];
/** Zones d'un exercice : celles du coach + coudes (tirage) et dos/ventre (gainage). Rattachement par famille d'exercice : pratique de terrain, non prouvé. */
export function zonesOf(e) {
  const z = new Set(ZONE_OF(e)), lib = byId(e.libId) || {};
  if (lib.group === 'tirer' || ['pull', 'lock'].includes(lib.kind)) z.add('elbows');
  if (lib.group === 'gainage' || lib.kind === 'core') z.add('back');
  return [...z];
}
const HOUR = 3600000;
/** Pour chaque zone : heures depuis la dernière séance qui l'a fait travailler, séries des 7 jours, état. */
export function zoneRecency(history = [], now = Date.now()) {
  return FATIGUE_ZONES.map(([zone, label]) => {
    let last = 0, sets = 0;
    for (const h of history) for (const e of h.data?.exercises || []) {
      if (!zonesOf(e).includes(zone)) continue; const n = (e.sets || []).filter((s) => s.done !== false).length; if (!n) continue;
      if (h.startedAt > last) last = h.startedAt; if (now - h.startedAt <= 7 * DAY) sets += n;
    }
    const hours = last ? Math.max(0, Math.round((now - last) / HOUR)) : null;
    const state = hours == null ? 'repose' : hours < 48 ? 'charge' : hours < 96 ? 'repos' : 'repose';
    const text = hours == null ? 'rien noté' : hours < 24 ? 'aujourd’hui' : hours < 48 ? 'hier' : `il y a ${Math.round(hours / 24)} jours`;
    return { zone, label, hours, sets, state, text, pct: hours == null ? 0 : Math.max(0, Math.min(100, Math.round(100 - (hours / (5 * 24)) * 100))) };
  });
}
export const loadedZones = (list) => list.filter((z) => z.state === 'charge').map((z) => z.zone);
