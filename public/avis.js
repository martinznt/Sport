// avis.js — « Donner mon avis » (27/12/2026) : quelques questions sur le site, toutes facultatives. MÊME FICHIER dans Sport et Recettes.
// Les réponses partent avec les idées déjà reçues par les administrateurs : aucune nouvelle donnée gardée ailleurs.
import { el, style } from './mien-ui.js';

export const QUESTIONS = [
  { cle: 'trouver', t: 'Tu trouves vite ce que tu cherches ?', choix: ['Oui', 'À peu près', 'Non'] },
  { cle: 'clair', t: 'Les textes sont faciles à comprendre ?', choix: ['Oui', 'À peu près', 'Non'] },
  { cle: 'charge', t: 'Les écrans te semblent…', choix: ['Bien', 'Trop remplis', 'Trop vides'] },
  { cle: 'sert', t: 'Qu’est-ce qui te sert le plus ?' },
  { cle: 'manque', t: 'Qu’est-ce qui te manque ?' },
  { cle: 'enlever', t: 'Qu’est-ce que tu enlèverais ?' },
];
const TITRE = 'Mon avis sur le site', MAX = 200;
/** Le texte envoyé : seulement les questions auxquelles la personne a répondu ; '' si elle n'a rien rempli. */
export function texteAvis(rep = {}) {
  const l = QUESTIONS.map((q) => [q.t, String(rep[q.cle] ?? '').replace(/\s+/g, ' ').trim().slice(0, MAX)]).filter(([, r]) => r);
  return l.length ? [TITRE, ...l.map(([t, r]) => `${t} ${r}`)].join('\n') : '';
}
/** Les questions à l'écran. Rien n'est choisi d'avance ; retoucher une réponse l'enlève. */
export function champsAvis() {
  style(); const rep = {};
  const noeud = el('div', { class: 'co', 'data-avis': true }, el('p', { class: 'co-m' }, 'Réponds seulement à ce que tu veux.'), QUESTIONS.map((q) => {
    if (!q.choix) return el('label', { class: 'co-f' }, q.t, el('textarea', { rows: '2', maxlength: String(MAX), 'data-avis-texte': q.cle, on: { input: (e) => { rep[q.cle] = e.target.value; } } }));
    const boutons = q.choix.map((c) => el('button', { type: 'button', class: 'co-b', 'aria-pressed': 'false', 'data-avis-choix': `${q.cle}:${c}`, on: { click: () => { rep[q.cle] = rep[q.cle] === c ? '' : c; boutons.forEach((b, i) => { const oui = rep[q.cle] === q.choix[i]; b.classList.toggle('on', oui); b.setAttribute('aria-pressed', String(oui)); }); } } }, c));
    return el('div', { role: 'group', 'aria-label': q.t, css: { display: 'grid', gap: '6px' } }, el('span', {}, q.t), el('div', { class: 'co-l' }, boutons));
  }));
  return { noeud, texte: () => texteAvis(rep) };
}
