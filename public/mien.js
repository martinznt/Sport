// mien.js — « À ma façon » : ce que chacun règle pour soi (25/12/2026). MÊME FICHIER dans Sport et Recettes, page et serveur.
// Un seul document par compte : mes dessins, mes écritures, la teinte des photos, une main, l'accueil selon le moment, l'autre site.
// Chaque morceau porte sa date : deux appareils se réunissent sans rien perdre. Aucune photo ici, seulement des contours et des choix.
import { traitOk } from './mien-trait.js';
import { LETTRES } from './mien-police.js';

export const LIMITES = { dessins: 200, ecritures: 8, nom: 30, octets: 900000 };
export const MOMENTS = [['fais', 'Je fais'], ['prepare', 'Je prépare'], ['regarde', 'Je regarde']];
/** Les réglages simples : [clé, valeurs permises]. La première valeur est celle de départ : rien n'est changé d'avance. */
export const CHOIX = {
  main: ['non', 'droite', 'gauche'], mainEnCours: ['non', 'oui'], tirer: ['non', 'oui'], // une main ; aussi pendant la cuisine ou la séance ; tirer la page vers le bas
  ecritureOu: ['notes', 'titres'], cadre: ['oui', 'non'],
  moments: ['non', 'choisir', 'heure'], moment: ['', 'fais', 'prepare', 'regarde'], retenir: ['non', 'oui'],
  journee: ['ligne', 'colonnes'], affiche: ['timbres', 'carte'],
};
const isObj = (o) => !!o && typeof o === 'object' && !Array.isArray(o), at = (v) => Math.max(0, Math.min(9e15, Math.floor(Number(v) || 0)));
const CLE = /^[a-z0-9][a-z0-9-]{0,39}$/, ID = /^e[a-z0-9]{4,14}$/, JETON = /^https:\/\/[a-z0-9.-]{4,120}\/(ical|agenda)\/[A-Za-z0-9_-]{40,64}\.ics$/;
const nom = (v) => String(v ?? '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, LIMITES.nom);
/** L'adresse secrète de l'agenda de l'autre site, ou ''. */
export const lienOk = (u) => (typeof u === 'string' && JETON.test(u.trim()) ? u.trim() : '');

/** Un document propre : aucun champ inconnu, rien de trop long. Un élément supprimé garde sa date (del). */
export function sain(o) {
  const s = isObj(o) ? o : {}, out = { dessins: {}, ecritures: {}, choix: {} };
  for (const [k, d] of Object.entries(isObj(s.dessins) ? s.dessins : {})) {
    if (!CLE.test(k) || !isObj(d) || Object.keys(out.dessins).length >= LIMITES.dessins) continue;
    if (d.del) out.dessins[k] = { at: at(d.at), del: 1 }; else if (traitOk(d.d)) out.dessins[k] = { at: at(d.at), d: d.d, ...(/^#[0-9a-f]{6}$/.test(d.c || '') ? { c: d.c } : {}) };
  }
  for (const [k, e] of Object.entries(isObj(s.ecritures) ? s.ecritures : {})) {
    if (!ID.test(k) || !isObj(e) || Object.keys(out.ecritures).length >= LIMITES.ecritures * 2) continue;
    if (e.del) { out.ecritures[k] = { at: at(e.at), del: 1 }; continue; }
    const l = {}; for (const c of LETTRES) if (isObj(e.l) && traitOk(e.l[c])) l[c] = e.l[c]; if (Object.keys(l).length) out.ecritures[k] = { at: at(e.at), n: nom(e.n) || 'Mon écriture', l };
  }
  for (const [k, v] of Object.entries(isObj(s.choix) ? s.choix : {})) {
    if (!isObj(v)) continue;
    if (CHOIX[k]?.includes(v.v)) out.choix[k] = { v: v.v, at: at(v.at) };
    else if (k === 'teinte' && Number.isInteger(v.v) && v.v >= 0 && v.v <= 100) out.choix[k] = { v: v.v, at: at(v.at) };
    else if (k === 'ecriture' && (v.v === '' || ID.test(v.v))) out.choix[k] = { v: v.v, at: at(v.at) };
    else if (k === 'autre' && (v.v === '' || lienOk(v.v))) out.choix[k] = { v: lienOk(v.v), at: at(v.at) };
  }
  return out;
}
/** Réunit deux copies : pour chaque morceau, le plus récent. */
export function reunir(a, b) {
  const x = sain(a), y = sain(b), out = {};
  for (const k of ['dessins', 'ecritures', 'choix']) { out[k] = { ...x[k] }; for (const [i, v] of Object.entries(y[k])) if (!out[k][i] || v.at > out[k][i].at) out[k][i] = v; }
  return sain(out);
}
const quand = (vieux, now) => Math.max(now, (vieux?.at || 0) + 1);
export const choix = (s, k) => (s?.choix?.[k] ? s.choix[k].v : k === 'teinte' ? 0 : k === 'ecriture' || k === 'autre' ? '' : CHOIX[k][0]);
export function choisir(s, k, v, now = Date.now()) { const x = sain(s); x.choix[k] = { v, at: quand(x.choix[k], now) }; return sain(x); }
/** Mon dessin à la place de `cle` ; null : revenir au dessin du site. */
export function mettreDessin(s, cle, d, now = Date.now()) { const x = sain(s); x.dessins[cle] = d ? { ...d, at: quand(x.dessins[cle], now) } : { del: 1, at: quand(x.dessins[cle], now) }; return sain(x); }
export function mettreEcriture(s, id, e, now = Date.now()) { const x = sain(s); x.ecritures[id] = e ? { ...e, at: quand(x.ecritures[id], now) } : { del: 1, at: quand(x.ecritures[id], now) }; return sain(x); }
export const dessins = (s) => Object.entries(s?.dessins || {}).filter(([, d]) => !d.del).map(([k, d]) => ({ k, ...d }));
export const ecritures = (s) => Object.entries(s?.ecritures || {}).filter(([, e]) => !e.del).map(([id, e]) => ({ id, ...e }));
export const nouvelId = (r = Math.random) => 'e' + Array.from({ length: 8 }, () => '0123456789abcdefghijklmnopqrstuvwxyz'[Math.floor(r() * 36)]).join('');

/** Le moment proposé selon l'heure. `prevu` : minutes avant la prochaine chose prévue (null : rien), `encours` : quelque chose est commencé. */
export function momentPropose({ heure, prevu = null, encours = false }) {
  if (encours) return { m: 'fais', pourquoi: 'Quelque chose est commencé.' };
  if (prevu !== null && prevu > -30 && prevu <= 60) return { m: 'fais', pourquoi: prevu > 0 ? `C’est prévu dans ${prevu} min.` : 'C’est l’heure prévue.' };
  if (heure >= 21 || heure < 6) return { m: 'regarde', pourquoi: 'C’est le soir : photos et idées.' };
  if (prevu !== null && prevu > 60 && prevu <= 24 * 60) return { m: 'prepare', pourquoi: 'Quelque chose est prévu bientôt.' };
  return heure >= 17 && heure < 21 ? { m: 'fais', pourquoi: `Il est ${heure} h.` } : { m: 'prepare', pourquoi: `Il est ${heure} h.` };
}
