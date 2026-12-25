// repas.js — le repas qui va avec la séance (25/12/2026, idée C04). MÊME FICHIER dans Sport et Recettes.
// Des idées pratiques, jamais une consigne médicale. Aucune donnée n'est échangée : seulement une adresse, quand la personne touche le lien.
export const ADRESSES = { recettes: 'https://livre-de-recettes.martin-zannet22.workers.dev', sport: 'https://seances-sport.pages.dev' };
const p2 = (n) => String(n).padStart(2, '0');
export const champ = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}T${p2(d.getHours())}:${p2(d.getMinutes())}`;

/** Aliments simples, sans recette. m : minutes ; s : styles (complet, leger, froid) ; q : avant et/ou après ; l : lourd à digérer. */
export const SIMPLES = [
  { id: 'banane', t: 'Une banane', r: 'plus', m: 0, s: ['leger', 'froid', 'complet'], q: ['avant', 'apres'] }, { id: 'compote', t: 'Une compote', r: 'plus', m: 0, s: ['leger', 'froid'], q: ['avant', 'apres'] },
  { id: 'fruits-secs', t: 'Une poignée de fruits secs', r: 'plus', m: 0, s: ['froid', 'complet'], q: ['apres'] }, { id: 'crudites', t: 'Des crudités', r: 'plus', m: 5, s: ['complet', 'froid'], q: ['apres'] }, { id: 'soupe', t: 'Une soupe', r: 'plus', m: 15, s: ['complet', 'leger'], q: ['avant', 'apres'] },
  { id: 'riz-poulet', t: 'Riz et poulet', r: 'plat', m: 25, s: ['complet'], q: ['avant', 'apres'] }, { id: 'pates-tomate', t: 'Pâtes à la tomate', r: 'plat', m: 15, s: ['complet', 'leger'], q: ['avant'] }, { id: 'omelette', t: 'Omelette aux herbes et pain', r: 'plat', m: 10, s: ['leger', 'complet'], q: ['apres'] },
  { id: 'tartines', t: 'Tartines de pain et miel', r: 'plat', m: 3, s: ['leger'], q: ['avant'] }, { id: 'sandwich', t: 'Sandwich au poulet ou à l’œuf', r: 'plat', m: 10, s: ['froid', 'leger'], q: ['apres', 'avant'] }, { id: 'salade-riz', t: 'Salade de riz, thon et maïs', r: 'plat', m: 20, s: ['froid', 'complet'], q: ['apres', 'avant'] }, { id: 'lentilles', t: 'Lentilles, œuf et légumes', r: 'plat', m: 30, s: ['complet'], q: ['apres'], l: 1 },
  { id: 'yaourt', t: 'Un yaourt et du miel', r: 'fin', m: 0, s: ['leger', 'froid', 'complet'], q: ['apres', 'avant'] }, { id: 'riz-lait', t: 'Un riz au lait', r: 'fin', m: 0, s: ['complet', 'froid'], q: ['avant', 'apres'] }, { id: 'fromage-blanc', t: 'Du fromage blanc et des fruits', r: 'fin', m: 3, s: ['froid', 'complet', 'leger'], q: ['apres'] }, { id: 'pain-epices', t: 'Une tranche de pain d’épices', r: 'fin', m: 0, s: ['leger', 'froid'], q: ['avant'] },
];
export const PARTS = [['plus', 'Pour commencer'], ['plat', 'Le plat'], ['fin', 'Pour finir']];
export const STYLES = [['complet', 'Le complet', 'un vrai repas à table'], ['leger', 'Le léger', 'facile à digérer'], ['froid', 'À emporter', 'froid, dans une boîte']];
export const RAPIDE = 15;

/**
 * Trois compositions, trois parts chacune. `plats` : les recettes de la personne, au même format que SIMPLES ({ id, t, r, m, s, q, l, rid, note }).
 * Une recette de la personne passe avant une idée simple. `autres` : ce qu'on peut mettre à la place, pour la même part.
 */
export function compositions({ plats = [], moment = 'apres', dans = null, rapide = false } = {}) {
  const proche = moment === 'avant' && dans !== null && dans < 90, pris = new Set();
  const bons = [...plats.map((p) => ({ ...p, sien: 1 })), ...SIMPLES].filter((x) => x.q.includes(moment) && !(moment === 'avant' && x.l) && (!rapide || (x.m !== null && x.m <= RAPIDE)));
  return STYLES.map(([cle, nom, quoi]) => {
    const parts = PARTS.map(([r, dit]) => {
      const l = bons.filter((x) => x.r === r).map((x) => ({ x, n: (x.s.includes(cle) ? 4 : 0) + (x.sien ? 2 : 0) + (x.note || 0) - (pris.has(x.id) ? 3 : 0) - (proche && x.s.length === 1 && x.s[0] === 'complet' ? 5 : 0) })).sort((a, b) => b.n - a.n || String(a.x.t).localeCompare(String(b.x.t), 'fr')).map((o) => o.x);
      const choix = l[0] || null; if (choix) pris.add(choix.id); return { r, dit, choix, autres: l.filter((x) => x !== choix).slice(0, 6) };
    });
    return { cle, nom, quoi, parts, minutes: Math.max(0, ...parts.map((p) => p.choix?.m || 0)) };
  });
}
/** Deux idées à montrer sous une séance : quoi manger avant, quoi manger après. Changent d'un jour à l'autre, jamais au hasard. */
export function deuxPlats({ debut, minutes = 60, now = new Date() }) {
  const n = Math.floor(debut.getTime() / 864e5), dans = Math.round((debut - now) / 60000), un = (m, f) => { const l = SIMPLES.filter((x) => x.q.includes(m) && f(x)); return l[n % l.length]; }, proche = dans < 90, fin = new Date(+debut + minutes * 60000);
  const avant = proche ? un('avant', (x) => x.r === 'plus' && x.m === 0) : un('avant', (x) => x.r === 'plat' && !x.l), h = new Date(+debut - (proche ? 30 : 150) * 60000);
  return [...(dans > 0 ? [{ m: 'avant', t: avant.t, quand: proche ? 'une collation légère, la séance est proche' : `vers ${h.getHours()} h ${p2(h.getMinutes())}, 2 à 3 h avant` }] : []), { m: 'apres', t: un('apres', (x) => x.r === 'plat').t, quand: `après ${fin.getHours()} h ${p2(fin.getMinutes())}` }];
}
/** L'adresse de « Manger autour du sport », séance déjà remplie. */
export function versRecettes({ activite, minutes, intensite, debut, moment }, base = ADRESSES.recettes) {
  const p = new URLSearchParams(); if (activite) p.set('activite', activite); if (minutes) p.set('duree', String(Math.round(minutes))); if (intensite) p.set('intensite', intensite); if (debut) p.set('debut', champ(debut)); if (moment) p.set('moment', moment); return `${base}/#/sport?${p}`;
}
/** Le chemin du retour : « je mange à telle heure, quelle séance ? » */
export const versSport = (debut, base = ADRESSES.sport) => `${base}/#/home/repas/${champ(debut)}`;
export function heureRepas(t, now = new Date()) { const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(String(t || '')); if (!m) return null; const d = new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]); return Number.isNaN(+d) || Math.abs(d - now) > 40 * 864e5 ? null : d; }
/** Quelle séance avant ce repas ? Le temps qui reste, moins 30 min pour se changer et cuisiner. `cuisine` : minutes de cuisine connues. */
export function seanceAvant(repas, { now = new Date(), cuisine = 30 } = {}) {
  const reste = Math.round((repas - now) / 60000) - Math.max(20, cuisine);
  if (reste < 15) return { minutes: 0, intensite: '', dit: 'Le repas est trop proche pour une séance avant. Après le repas, attends 2 à 3 h, ou fais seulement une marche ou de la mobilité douce.' };
  const minutes = Math.min(90, Math.floor(reste / 15) * 15), tard = repas.getHours() >= 21 || repas.getHours() < 5;
  return { minutes, intensite: tard ? 'douce' : minutes >= 45 ? 'moyenne' : 'forte', dit: tard ? `Tu manges tard : une séance de ${minutes} min au plus, plutôt calme, pour bien dormir ensuite.` : `Il y a la place pour ${minutes} min de séance avant de cuisiner.` };
}
