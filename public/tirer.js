// tirer.js — « Tirer la page » (27/12/2026, idée C06, version B) : tout en haut d'une page, glisser le doigt vers le bas amène
// le haut de la page sous le pouce ; elle remonte toute seule. MÊME FICHIER dans Sport et Recettes. Coupé tant que la personne ne l'a pas choisi.
const SEUIL = 56, ATTENTE = 6000;
const JAMAIS = 'dialog,[role=dialog],[aria-modal=true],input,textarea,select,canvas,video,[contenteditable=true],[data-tirer=non]';
/** Ce doigt-là tire-t-il la page ? dx, dy : le chemin du doigt ; haut : la page est-elle tout en haut. */
export const tire = ({ dx, dy, haut }) => !!haut && dy >= SEUIL && dy > Math.abs(dx) * 2;
/** Un ascenseur ouvert sous le doigt (liste, fenêtre) garde son propre glissement. */
function libre(cible) {
  if (!cible?.closest || cible.closest(JAMAIS)) return false;
  for (let n = cible; n && n !== document.body && n !== document.documentElement; n = n.parentElement) if (n.scrollTop > 0) return false;
  return true;
}
let pose = false, depart = null, minuterie = 0;
const page = () => document.documentElement, enHaut = () => (document.scrollingElement || page()).scrollTop <= 0;
const regle = `html[data-tirer]{overscroll-behavior-y:contain}html[data-tirer] body{transition:padding-top .22s ease-out}html[data-tiree] body{padding-top:42vh!important}
@media (prefers-reduced-motion:reduce){html[data-tirer] body{transition:none}}@media print{html[data-tiree] body{padding-top:0!important}}`;
export function remonter() { clearTimeout(minuterie); page().removeAttribute('data-tiree'); }
function descendre() { page().setAttribute('data-tiree', ''); attendre(); }
/** Elle remonte après quelques secondes, sauf pendant qu'on écrit dans le haut de la page. */
function attendre() { clearTimeout(minuterie); minuterie = setTimeout(() => (document.activeElement?.matches?.('input,textarea,select') ? attendre() : remonter()), ATTENTE); }
const actif = () => page().hasAttribute('data-tirer'), tiree = () => page().hasAttribute('data-tiree');
function ecouter() {
  const s = new CSSStyleSheet(); s.replaceSync(regle); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s];
  const o = { passive: true };
  document.addEventListener('touchstart', (e) => { const t = e.touches[0]; depart = actif() && !tiree() && e.touches.length === 1 && enHaut() && libre(e.target) ? { x: t.clientX, y: t.clientY } : null; if (tiree()) attendre(); }, o);
  document.addEventListener('touchmove', (e) => { if (depart && e.touches.length > 1) depart = null; }, o);
  document.addEventListener('touchcancel', () => { depart = null; }, o);
  document.addEventListener('touchend', (e) => { const d = depart, t = e.changedTouches[0]; depart = null; if (d && t && actif() && tire({ dx: t.clientX - d.x, dy: t.clientY - d.y, haut: enHaut() })) descendre(); }, o);
  addEventListener('scroll', () => { if (tiree() && !enHaut()) remonter(); }, o);
  addEventListener('hashchange', remonter);
  document.addEventListener('click', (e) => { if (tiree() && e.target.closest?.('a,button,summary,[data-act]')) setTimeout(remonter, 0); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && tiree()) remonter(); });
}
/** Allume ou coupe le geste (réglage « À une main »). */
export function reglerTirer(oui) {
  if (oui && !pose) { pose = true; ecouter(); }
  page().toggleAttribute('data-tirer', !!oui); if (!oui) remonter();
}
