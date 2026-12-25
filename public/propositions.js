// propositions.js — les réponses aux idées (24/12/2026), sans page ni réseau. MÊME FICHIER dans Sport et Recettes (et dans le fichier interactif).
// Une réponse par idée : oui, oui en partie, plus tard, non ; la version choisie, les morceaux gardés, un commentaire, un texte réécrit.
// Rien ici ne change le site : ce sont des choix, à coder ensuite.

export const REPONSES = [['', 'À décider'], ['oui', 'Oui'], ['partie', 'Oui, seulement les morceaux cochés'], ['tard', 'Plus tard'], ['non', 'Non']];
export const REP_LABEL = Object.fromEntries(REPONSES);
export const EFFORTS = ['', 'Petit', 'Moyen', 'Gros'];
export const VUES = [['une', 'Une par une'], ['liste', 'Liste'], ['colonnes', 'Colonnes'], ['carte', 'Carte']];
export const LIMITES = { note: 1500, titre: 120, texte: 800, miennes: 100, lettres: 6 };
const isObj = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
const txt = (v, n) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').slice(0, n);
const ID = /^[A-Za-z][A-Za-z0-9-]{1,30}$/;
const KEYS = new Set(REPONSES.map(([k]) => k));

/** Une réponse propre : jamais de champ inconnu, jamais de texte trop long. */
export function propre(r) {
  const s = isObj(r) ? r : {}, out = { d: KEYS.has(s.d) ? s.d : '', at: Math.max(0, Number(s.at) || 0) };
  // Plusieurs versions possibles (vs) ; « v » reste la première, pour les anciennes copies.
  const vs = [...new Set((Array.isArray(s.vs) ? s.vs : []).filter((x) => /^[A-F]$/.test(x)))]; if (!vs.length && /^[A-F]$/.test(s.v || '')) vs.push(s.v);
  if (vs.length) { out.vs = vs; out.v = vs[0]; }
  const parts = [...new Set((Array.isArray(s.parts) ? s.parts : []).filter((x) => /^[\p{L}\d-]{1,20}$/u.test(x)))].slice(0, 12); if (parts.length) out.parts = parts;
  for (const [k, n] of [['c', LIMITES.note], ['t', LIMITES.titre], ['q', LIMITES.texte]]) { const x = txt(s[k], n).trim(); if (x) out[k] = x; }
  if (s.p === 1 || s.p === true) out.p = 1;
  return out;
}
/** Tout l'état : { rep: { R01: réponse }, miennes: [{ id, s, t, q, at }] }. Une idée à soi supprimée garde sa trace (del), pour ne pas revenir d'un autre appareil. */
export function sain(o) {
  const s = isObj(o) ? o : {}, rep = {}, miennes = [];
  for (const [id, r] of Object.entries(isObj(s.rep) ? s.rep : {})) if (ID.test(id) && Object.keys(rep).length < 400) rep[id] = propre(r);
  for (const m of Array.isArray(s.miennes) ? s.miennes : []) {
    if (!isObj(m) || !ID.test(m.id || '') || !/^M-/.test(m.id) || miennes.length >= LIMITES.miennes || miennes.some((x) => x.id === m.id)) continue;
    const t = txt(m.t, LIMITES.titre).trim(); if (!t && !m.del) continue;
    miennes.push({ id: m.id, s: ['r', 's', 'rs'].includes(m.s) ? m.s : 'rs', t, q: txt(m.q, LIMITES.texte).trim(), at: Math.max(0, Number(m.at) || 0), ...(m.del ? { del: 1 } : {}) });
  }
  return { rep, miennes };
}
/** Réunit deux copies (téléphone et serveur, deux administrateurs) : pour chaque idée, la réponse la plus récente. Rien ne se perd. */
export function reunir(a, b) {
  const x = sain(a), y = sain(b), rep = { ...x.rep };
  for (const [id, r] of Object.entries(y.rep)) if (!rep[id] || r.at > rep[id].at) rep[id] = r;
  const by = new Map(x.miennes.map((m) => [m.id, m])); for (const m of y.miennes) if (!by.has(m.id) || m.at > by.get(m.id).at) by.set(m.id, m);
  return sain({ rep, miennes: [...by.values()] });
}
/** Change une réponse. « oui » enlève le tri par morceaux ; choisir un morceau veut dire « en partie ». */
export function repondre(etat, id, patch, at = Date.now()) {
  const s = sain(etat), before = s.rep[id] || propre({}), next = { ...before, ...patch, at: Math.max(at, before.at + 1) };
  if ('v' in patch && !('vs' in patch)) next.vs = patch.v ? [patch.v] : [];
  if ('parts' in patch && patch.parts.length && before.d !== 'partie') next.d = 'partie';
  if (patch.d !== undefined && patch.d !== 'partie') next.parts = [];
  s.rep[id] = propre(next); return s;
}
/** Les idées d'un site, avec les réponses, les textes réécrits et les idées ajoutées. */
export function liste(idees, etat, site = 'rs') {
  const s = sain(etat), ok = (x) => site === 'rs' || x.s.includes(site);
  const one = (x) => { const r = s.rep[x.id] || propre({}); return { ...x, r, titre: r.t || x.t, texte: r.q || x.quoi }; };
  return [...idees.filter(ok).map(one), ...s.miennes.filter((m) => !m.del && ok(m)).map((m) => one({ id: m.id, s: m.s, g: 'mienne', de: 'mienne', t: m.t, quoi: m.q, pb: '', e: 0, i: 0, m: '', v: [], parts: [], src: null, ou: {} }))];
}
const fold = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function filtrer(list, f = {}) {
  const words = fold(f.q || '').split(/\s+/).filter(Boolean);
  return list.filter((x) => (!f.s || x.s.includes(f.s)) && (!f.g || x.g === f.g) && (!f.de || x.de === f.de) && (!f.e || x.e === Number(f.e)) && (f.d === undefined || f.d === 'tout' || x.r.d === f.d)
    && words.every((w) => fold([x.id, x.titre, x.texte, x.pb, x.r.c || ''].join(' ')).includes(w)));
}
export function trier(list, by = 'ordre') {
  const l = [...list];
  if (by === 'interet') l.sort((a, b) => b.i - a.i || a.e - b.e); else if (by === 'effort') l.sort((a, b) => (a.e || 9) - (b.e || 9) || b.i - a.i); else if (by === 'mes') l.sort((a, b) => (b.r.p || 0) - (a.r.p || 0));
  return l;
}
export const bilan = (list) => { const n = Object.fromEntries(REPONSES.map(([k]) => [k, 0])); for (const x of list) n[x.r.d]++; return { ...n, total: list.length, faits: list.length - n[''] }; };
const SITE = { r: 'Recettes', s: 'Sport', rs: 'Sport et Recettes' };
/** Le résumé à donner à Claude (ou à garder) : les choix, en français. */
export function resume(list) {
  const L = ['# Mes choix d’idées', '']; const line = (x) => {
    const vers = x.v.length ? (x.r.vs || []).map((L) => [L, x.v[L.charCodeAt(0) - 65]]).filter((y) => y[1]) : [], parts = (x.r.parts || []).map((k) => x.parts.find(([p]) => p === k)?.[1]).filter(Boolean);
    return [`- ${x.r.p ? '★ ' : ''}**${x.id}** ${x.titre} (${SITE[x.s]})`, vers.length ? `  - Version${vers.length > 1 ? 's' : ''} : ${vers.map(([L, y]) => `${L} (${y[0]})`).join(', ')}` : '', x.r.d === 'partie' ? `  - Morceaux voulus : ${parts.length ? parts.join(', ') : 'à préciser'}` : '', x.de === 'mienne' && x.texte ? `  - ${x.texte.replace(/\n+/g, ' ')}` : '', x.r.q && x.de !== 'mienne' ? `  - Texte réécrit : ${x.r.q.replace(/\n+/g, ' ')}` : '', x.r.c ? `  - Commentaire : ${x.r.c.replace(/\n+/g, ' ')}` : ''].filter(Boolean).join('\n');
  };
  for (const [k, l] of [['oui', 'Oui'], ['partie', 'Oui, seulement les morceaux cochés'], ['tard', 'Plus tard'], ['non', 'Non'], ['', 'Pas encore décidé']]) {
    const some = list.filter((x) => x.r.d === k); if (!some.length) continue;
    L.push(`## ${l} (${some.length})`, '', ...(k ? some.map(line) : [some.filter((x) => !x.r.c && !x.r.v).map((x) => x.id).join(', '), ...some.filter((x) => x.r.c || x.r.v).map(line)].filter(Boolean)), '');
  }
  return L.join('\n');
}
/** Un code à copier d'un endroit à l'autre (fichier interactif ↔ site) : du texte, rien d'autre. */
export const versCode = (etat) => 'IDEES1:' + btoa(Array.from(new TextEncoder().encode(JSON.stringify(sain(etat))), (c) => String.fromCharCode(c)).join(''));
export function deCode(code) {
  const m = String(code || '').match(/IDEES1:([A-Za-z0-9+/=\s]+)/); if (!m) return null;
  try { const s = sain(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/\s/g, '')), (c) => c.charCodeAt(0))))); return Object.keys(s.rep).length || s.miennes.length ? s : null; } catch { return null; }
}
