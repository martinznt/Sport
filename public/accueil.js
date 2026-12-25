// accueil.js — trois accueils : « je fais », « je prépare », « je regarde » (25/12/2026, idée C07). MÊME FICHIER dans Sport et Recettes.
// L'accueil habituel reste toujours dessous : rien n'est caché.
import { el, style } from './mien-ui.js';
import { MOMENTS, choisir, choix, momentPropose } from './mien.js';

const CSS = `
.ca{display:grid;gap:12px;margin:0 0 18px}.ca-m{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ca-g{display:grid;gap:10px}.ca .ca-gros{min-height:76px;font-size:1.2rem;flex-direction:column;gap:2px;width:100%;overflow-wrap:anywhere}
.ca .ca-gros small{font-size:.9rem;opacity:.85}.ca-p{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.ca-p a{display:grid;gap:4px;text-decoration:none;color:inherit;font-size:.9rem;overflow-wrap:anywhere}.ca-p img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:var(--cr);display:block}
html[data-teinte] .ca-p img{filter:var(--teinte)}
`;
let pose = false, verrou = null;
const CLE = 'co-moment-du-jour', jour = () => new Date().toDateString();
const duJour = () => { try { const x = JSON.parse(localStorage.getItem(CLE) || 'null'); return x && x.j === jour() ? x : null; } catch { return null; } };
const noter = (x) => { try { localStorage.setItem(CLE, JSON.stringify({ ...duJour(), j: jour(), ...x })); } catch { /* seulement pour cette fois */ } };
/** L'écran reste allumé pendant « je fais », tant que l'accueil est affiché. */
async function allume(box, oui) {
  if (!oui) { verrou?.release?.().catch(() => {}); verrou = null; return; } if (verrou && !verrou.released) return;
  try { verrou = await navigator.wakeLock.request('screen'); if (!box.isConnected) { verrou.release(); verrou = null; } } catch { verrou = null; }
}
/** Le moment montré : le dernier choix si la personne veut qu'on s'en souvienne, sinon celui d'aujourd'hui. */
export const momentActuel = (etat) => (choix(etat, 'moments') === 'non' ? '' : (choix(etat, 'retenir') === 'oui' ? choix(etat, 'moment') : '') || duJour()?.m || '');

/**
 * o : { etat(), changer(etat), prevu() → minutes ou null, encours() → oui/non, contenu: { fais(), prepare(), regarde() } → { gros: [{ t, d, href }], photos: [{ src, t, href }], vide } }
 */
export function monterAccueil(box, o) {
  style(); if (!pose) { pose = true; const s = new CSSStyleSheet(); s.replaceSync(CSS); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; }
  const quitter = () => { allume(box, false); document.removeEventListener('visibilitychange', visible); }, visible = () => { if (!document.hidden && box.isConnected) allume(box, momentActuel(o.etat()) === 'fais'); };
  const prendre = (m) => { noter({ m, non: '' }); if (choix(o.etat(), 'retenir') === 'oui') o.changer(choisir(o.etat(), 'moment', m)); dessine(); };
  function dessine() {
    const e = o.etat(), regle = choix(e, 'moments'); if (regle === 'non') { box.replaceChildren(); allume(box, false); return; }
    const m = momentActuel(e), p = regle === 'heure' ? momentPropose({ heure: new Date().getHours(), prevu: o.prevu(), encours: o.encours() }) : null, nom = (k) => MOMENTS.find(([x]) => x === k)?.[1] || '', c = m ? o.contenu[m]() : null;
    const propose = p && p.m !== m && duJour()?.non !== p.m;
    box.replaceChildren(el('section', { class: 'co ca', 'aria-label': 'Mon moment', 'data-ca': m || 'aucun' },
      el('div', { class: 'ca-m', role: 'group', 'aria-label': 'En ce moment' }, MOMENTS.map(([k, t]) => el('button', { type: 'button', class: `co-b${m === k ? ' on' : ''}`, 'aria-pressed': String(m === k), 'data-ca-moment': k, on: { click: () => prendre(k) } }, t))),
      propose ? el('div', { class: 'co-c', role: 'status', 'data-ca-propose': p.m }, el('p', {}, `${p.pourquoi} « ${nom(p.m)} » ?`), el('div', { class: 'co-l' }, el('button', { type: 'button', class: 'co-b pri', 'data-ca-oui': true, on: { click: () => prendre(p.m) } }, 'Oui'), el('button', { type: 'button', class: 'co-b', 'data-ca-non': true, on: { click: () => { noter({ m, non: p.m }); dessine(); } } }, 'Non'))) : null,
      c ? [c.gros?.length ? el('div', { class: 'ca-g' }, c.gros.map((g, i) => el('a', { class: `co-b ca-gros${i ? '' : ' pri'}`, href: g.href }, g.t, g.d ? el('small', {}, g.d) : null))) : null,
        c.photos?.length ? el('div', { class: 'ca-p' }, c.photos.map((f) => el('a', { href: f.href }, el('img', { src: f.src, alt: '', loading: 'lazy' }), f.t))) : null, !c.gros?.length && !c.photos?.length ? el('p', { class: 'co-m' }, c.vide) : null] : null));
    allume(box, m === 'fais');
  }
  document.addEventListener('visibilitychange', visible); dessine(); return { dessine, quitter };
}
