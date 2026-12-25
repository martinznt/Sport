// affiche.js — « Mon année », une affiche à imprimer (25/12/2026, idée C08). MÊME FICHIER dans Sport et Recettes.
// Tout est dessiné sur l'appareil. L'impression du téléphone sait aussi « Enregistrer en PDF ».
import { el, imprimer, style } from './mien-ui.js';
import { choisir, choix } from './mien.js';

const MOIS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'], PAPIER = '#f6efe0', ENCRE = '#2b2620', MAX = 12;
const W = 210, H = 297;
/** Les moments montrés d'avance : un par mois (le plus marquant), puis on complète avec les plus marquants. 12 au plus, dans l'ordre. */
export function choisirMoments(items, annee) {
  const l = items.filter((x) => x.at.getFullYear() === annee).sort((a, b) => (b.poids || 0) - (a.poids || 0) || a.at - b.at), pris = [], vus = new Set();
  const neuf = (x) => !pris.some((y) => y.titre === x.titre);
  for (const strict of [true, false]) for (const x of l) if (!vus.has(x.at.getMonth()) && (!strict || neuf(x))) { vus.add(x.at.getMonth()); pris.push(x); }
  for (const x of l) { if (pris.length >= MAX) break; if (!pris.includes(x) && neuf(x)) pris.push(x); }
  return pris.slice(0, MAX).sort((a, b) => a.at - b.at);
}
/** Coupe un texte en lignes d'environ `n` signes, `max` lignes au plus. */
export function lignes(t, n, max = 2) {
  const out = ['']; for (const mot of String(t).split(/\s+/)) { const i = out.length - 1; if (!out[i]) out[i] = mot; else if (out[i].length + mot.length + 1 <= n) out[i] += ` ${mot}`; else if (out.length < max) out.push(mot); else { out[i] += '…'; break; } }
  return out.map((l) => (l.length > n + 1 ? `${l.slice(0, n)}…` : l));
}
const txt = (x, y, t, taille, a = {}) => el('svg:text', { x, y, 'font-size': taille, fill: ENCRE, 'text-anchor': 'middle', 'font-family': 'Georgia, "Times New Roman", serif', ...a }, t);
const MAIN = '"Mon écriture", Caveat, "Segoe Script", cursive';
const court = (d) => `${d.getDate()}${d.getDate() === 1 ? 'er' : ''} ${MOIS[d.getMonth()].toLowerCase()}`;
function dessin(x, cx, cy, t, i) {
  const c = `co-af-${i}`;
  if (x.photo) return [el('svg:clipPath', { id: c }, el('svg:rect', { x: cx - t / 2, y: cy - t / 2, width: t, height: t })), el('svg:image', { href: x.photo, x: cx - t / 2, y: cy - t / 2, width: t, height: t, preserveAspectRatio: 'xMidYMid slice', 'clip-path': `url(#${c})` })];
  const g = el('svg:g', { transform: `translate(${cx - t * 0.32} ${cy - t * 0.32}) scale(${t * 0.64 / 24})`, fill: 'none', stroke: x.couleur || ENCRE, 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); if (x.formes) g.append(...x.formes()); else g.append(el('svg:text', { x: 12, y: 19.5, 'font-size': 22, 'text-anchor': 'middle', fill: x.couleur || '#8c5a22', stroke: 'none', 'font-family': 'Georgia, serif' }, x.titre.trim()[0] || '·')); return g;
}
function timbres(l) {
  const lw = 42, lh = 62, dx = 5, x0 = (W - 4 * lw - 3 * dx) / 2, y0 = 52;
  return l.map((x, i) => {
    const X = x0 + (i % 4) * (lw + dx), Y = y0 + Math.floor(i / 4) * (lh + 7), g = el('svg:g', {}, el('svg:rect', { x: X, y: Y, width: lw, height: lh, fill: '#fffdf7', stroke: '#c9bda3', 'stroke-width': 0.2 }));
    for (let k = 0; k <= 11; k++) for (const [a, b] of [[X + k * lw / 11, Y], [X + k * lw / 11, Y + lh]]) g.append(el('svg:circle', { cx: a, cy: b, r: 1.15, fill: PAPIER })); for (let k = 1; k < 15; k++) for (const a of [X, X + lw]) g.append(el('svg:circle', { cx: a, cy: Y + k * lh / 15, r: 1.15, fill: PAPIER }));
    g.append(el('svg:rect', { x: X + 3.5, y: Y + 3.5, width: lw - 7, height: lh - 7, fill: 'none', stroke: x.couleur || '#8c5a22', 'stroke-width': 0.5 }), ...[dessin(x, X + lw / 2, Y + 23, 33, i)].flat(), ...lignes(x.titre, 18).map((t, k) => txt(X + lw / 2, Y + 45 + k * 4.8, t, 4.3)), txt(X + lw / 2, Y + 56.5, court(x.at), 3.1, { fill: '#6b5d47' })); return g;
  });
}
function carte(l) {
  const y0 = 56, y1 = 262, n = Math.max(1, l.length), pas = (y1 - y0) / n, X = (y) => W / 2 + 34 * Math.sin((y - y0) / (y1 - y0) * Math.PI * 4), pts = []; for (let y = y0 + pas / 2; y <= y1 - pas / 2 + 0.1; y += 1) pts.push(`${X(y).toFixed(1)} ${y.toFixed(1)}`);
  return [el('svg:path', { d: `M${pts.join('L')}`, fill: 'none', stroke: '#8c5a22', 'stroke-width': 1.3, 'stroke-linejoin': 'round', 'stroke-dasharray': '4 2' }), ...l.map((x, i) => {
    const y = y0 + pas * (i + 0.5), px = X(y), droite = px <= W / 2, tx = droite ? px + 15 : px - 15, a = { 'text-anchor': droite ? 'start' : 'end' };
    return el('svg:g', {}, el('svg:circle', { cx: px, cy: y, r: 7.4, fill: '#fffdf7', stroke: x.couleur || '#8c5a22', 'stroke-width': 0.6 }), ...[dessin(x.photo ? { ...x, photo: null } : x, px, y, 14, i)].flat(), txt(tx, y - 2.6, court(x.at), 3.2, { ...a, fill: '#6b5d47' }), ...lignes(x.titre, 24, 2).map((t, k) => txt(tx, y + 3.4 + k * 5.4, t, 6, { ...a, 'font-family': MAIN })));
  })];
}
/** L'affiche A4. `mots` : { titre, bilan }. `pour`, `de` : version à offrir. */
export function affiche({ items, annee, vue = 'timbres', mots, pour = '', de = '' }) {
  const offre = pour || de, s = el('svg:svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `${mots.titre} ${annee}`, 'data-co-affiche': vue }, el('svg:rect', { width: W, height: H, fill: PAPIER }), el('svg:rect', { x: 6, y: 6, width: W - 12, height: H - 12, fill: 'none', stroke: '#8c5a22', 'stroke-width': 0.6 }));
  s.append(txt(W / 2, 25, pour ? `Pour ${pour}` : mots.titre, 11), txt(W / 2, 40, String(annee), 13, { 'letter-spacing': 3, fill: '#8c5a22' }), ...(vue === 'carte' ? carte(items) : timbres(items)), txt(W / 2, 274, pour ? `${mots.titre}. ${mots.bilan}` : mots.bilan, 4.4), ...(offre && de ? [txt(W / 2, 284, de, 8, { 'font-family': MAIN })] : [])); return s;
}
/** o : { items() → [{ id, at, titre, poids, couleur, photo, formes }], mots(annee) → { titre, bilan }, etat(), changer(etat), vide, ajouter } */
export function monterAffiche(box, o) {
  style(); const tout = o.items(), ans = [...new Set(tout.map((x) => x.at.getFullYear()))].sort((a, b) => b - a); let annee = ans[0] || new Date().getFullYear(), pris = choisirMoments(tout, annee), offrir = false, pour = '', de = '';
  const feuille = () => affiche({ items: pris, annee, vue: choix(o.etat(), 'affiche'), mots: o.mots(annee), pour: offrir ? pour.trim().slice(0, 30) : '', de: offrir ? de.trim().slice(0, 30) : '' });
  const zone = el('div', { css: { 'max-width': '460px', width: '100%', margin: '0 auto', border: '1px solid var(--cl)' } }), refaire = () => zone.replaceChildren(feuille());
  function dessine() {
    if (!tout.length) { box.replaceChildren(el('div', { class: 'co' }, el('p', { class: 'co-c', 'data-co-vide': true }, o.vide, ' ', o.ajouter ? el('a', { href: o.ajouter[1] }, o.ajouter[0]) : null))); return; }
    const vue = choix(o.etat(), 'affiche'), annees = tout.filter((x) => x.at.getFullYear() === annee).sort((a, b) => a.at - b.at), compte = el('p', { class: 'co-m', role: 'status' }, `${pris.length} sur ${MAX}`);
    box.replaceChildren(el('div', { class: 'co', css: { display: 'grid', gap: '14px' } },
      ans.length > 1 ? el('label', { class: 'co-f' }, 'Année', el('select', { 'data-co-annee': true, on: { change: (e) => { annee = Number(e.target.value); pris = choisirMoments(tout, annee); dessine(); } } }, ans.map((a) => el('option', { value: String(a), selected: a === annee }, String(a))))) : null,
      el('div', { class: 'co-l', role: 'group', 'aria-label': 'Façon de l’affiche' }, [['timbres', 'Carnet de timbres'], ['carte', 'Carte du temps']].map(([v, t]) => el('button', { type: 'button', class: `co-b${vue === v ? ' on' : ''}`, 'aria-pressed': String(vue === v), 'data-co-vue': v, on: { click: () => { o.changer(choisir(o.etat(), 'affiche', v)); dessine(); } } }, t))),
      zone, el('button', { type: 'button', class: 'co-b pri', 'data-co-imprimer': true, on: { click: () => imprimer([feuille()]) } }, 'Imprimer ou enregistrer en PDF'),
      el('section', { class: 'co-c' }, el('label', { class: 'co-o' }, el('input', { type: 'checkbox', checked: offrir, 'data-co-offrir': true, on: { change: (e) => { offrir = e.target.checked; dessine(); } } }), 'C’est pour offrir'), offrir ? [['Pour qui ?', () => pour, (v) => { pour = v; }, 'pour'], ['De la part de', () => de, (v) => { de = v; }, 'de']].map(([t, lit, ecrit, k]) => el('label', { class: 'co-f' }, t, el('input', { type: 'text', maxlength: '30', value: lit(), [`data-co-${k}`]: true, on: { input: (e) => { ecrit(e.target.value); refaire(); } } }))) : null),
      el('details', { class: 'co-c' }, el('summary', {}, 'Choisir ce qui est sur l’affiche'), compte, annees.slice(-120).map((x) => el('label', { class: 'co-o' }, el('input', { type: 'checkbox', checked: pris.includes(x), 'data-co-item': x.id, on: { change: (e) => { if (e.target.checked && pris.length >= MAX) { e.target.checked = false; compte.textContent = `${MAX} au plus : enlèves-en un d’abord.`; return; } pris = e.target.checked ? [...pris, x].sort((a, b) => a.at - b.at) : pris.filter((y) => y !== x); compte.textContent = `${pris.length} sur ${MAX}`; refaire(); } } }), `${court(x.at)} : ${x.titre}`)))));
    refaire();
  }
  dessine(); return { dessine };
}
