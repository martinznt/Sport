// traits.js — les émojis en couleur deviennent de petits dessins au trait (24/12, Martin : le site doit faire « fait maison », pas
// « rendu IA »). Le texte n'est pas changé : l'émoji reste dans la page (recherche, copie, lecture), seul son aspect change.
// Devant un titre ou dans un bouton qui a déjà des mots, il n'apporte rien : il est retiré de l'écran.
// Réglage : « Petits dessins », dans Paramètres › Affichage › Couleurs et ambiance. Ce que la personne a écrit n'est jamais touché.
import { DESSINS, EMOJI } from './traits-data.js';

const ONE = '\\p{Extended_Pictographic}(?:\\uFE0F)?(?:\\u{1F3FB}|\\u{1F3FC}|\\u{1F3FD}|\\u{1F3FE}|\\u{1F3FF})?(?:\\u200D\\p{Extended_Pictographic}\\uFE0F?)*';
const KEEP = new Set(['▶', '⏹', '⏯', '✎', '✏', '✔', '↔', '↕', '↗', '↘', '↩', '↪', '©', '®', '™', '▪', '▫', '◀', '✖', 'Ⓜ', '〰', '‼', '⁉'].filter((x) => !(x in EMOJI)));
const bare = (e) => e.replace(/\uFE0F/g, '');
/** Découpe un texte : [{ text }, { emoji, name }, …]. L'espace qui suit un émoji reste avec lui. */
export function cut(text) {
  const out = []; let last = 0;
  for (const m of String(text).matchAll(new RegExp(`(${ONE})( ?)`, 'gu'))) {
    const key = bare(m[1]); if (KEEP.has(key)) continue;
    if (m.index > last) out.push({ text: text.slice(last, m.index) });
    out.push({ emoji: m[0], name: EMOJI[key] || EMOJI[key.split('\u200D')[0]] || '' }); last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) }); return out;
}
const HAS = new RegExp(ONE, 'u'), WORDS = /[\p{L}\d]/u;
const SKIP = 'option,textarea,input,select,script,style,svg,.emo,.iconpick,[data-emoji],[contenteditable=true],#textbar';
const LABELS = 'h1,h2,h3,h4,h5,.kicker,button,.btn,.chip,summary,legend,label,.badge';
const urls = new Map();
let miens = new Map(); // « À ma façon » : nom → { t : dessin de la personne, c : sa couleur }
const mask = (name) => { if (!urls.has(name)) urls.set(name, `url("data:image/svg+xml,${encodeURIComponent(miens.has(name) ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${miens.get(name).t}</svg>` : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${DESSINS[name]}</svg>`)}")`); return urls.get(name); };
const habiller = (s, name) => { s.dataset.t = name; s.style.setProperty('--trait', mask(name)); const c = miens.get(name)?.c; if (c) s.style.backgroundColor = c; else s.style.removeProperty('background-color'); };
/** Mes dessins à la place de ceux du site ; ceux déjà affichés changent aussi. */
export function remplacer(m) { miens = m; urls.clear(); if (typeof document !== 'undefined') for (const s of document.querySelectorAll('sea-e[data-t]')) habiller(s, s.dataset.t); }
/** Remplace l'aspect des émojis sous `root`. `mine` : textes écrits par la personne, laissés tels quels. */
export function draw(root, mine = () => []) {
  if (!root?.isConnected) return;
  // Le texte d'exemple d'une case ne peut pas contenir de dessin : l'émoji y est simplement retiré.
  for (const el of root.querySelectorAll('[placeholder]')) if (HAS.test(el.placeholder)) el.placeholder = cut(el.placeholder).map((p) => p.text || '').join('').trim();
  if (!HAS.test(root.textContent)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
  while (walker.nextNode()) if (HAS.test(walker.currentNode.data) && !walker.currentNode.parentElement.closest(SKIP)) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const parts = cut(n.data); if (!parts.some((p) => p.emoji)) continue;
    if (mine().some((t) => n.data.includes(t))) continue;
    const host = n.parentElement.closest(LABELS), alone = !WORDS.test(n.parentElement.textContent), named = host && !alone && !n.parentElement.closest('.sic,.ico'), frag = document.createDocumentFragment();
    for (const p of parts) {
      if (p.text) { frag.append(p.text); continue; }
      if (!p.name && !named) { frag.append(p.emoji); continue; } // pas de dessin pour celui-ci : il reste
      const s = document.createElement('sea-e'); s.className = named ? 'emo off' : alone ? 'emo seul' : 'emo'; s.setAttribute('aria-hidden', 'true'); s.textContent = p.emoji;
      if (!named) habiller(s, p.name); frag.append(s);
    }
    // Dans une ligne « flex », chaque morceau deviendrait une case séparée : ils restent ensemble. (Balises à part : aucun style « span » ne les vise.)
    if (frag.childNodes.length > 1 && /flex|grid/.test(getComputedStyle(n.parentElement).display)) { const all = document.createElement('sea-t'); all.append(frag); n.replaceWith(all); } else n.replaceWith(frag);
  }
}
