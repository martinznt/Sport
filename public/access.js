// access.js — applique « Qui a accès à quoi » dans l'app (24/12) : une fonction fermée pour cette personne n'est plus
// montrée (boutons et pages), et une adresse directe explique pourquoi. Le serveur refuse de son côté ce qui passe par lui.
import { S, ACT, ls } from './state.js';
import { h, toast } from './ui.js';
import { ACCESS_ITEMS, ACCESS_BY_KEY, SITE_KEY, isBlocked, keyForPage, keysForAct } from './access-map.js';

const KEY = 'sea:access';
let now = ls.get(KEY, null) || { id: '', keys: [] };
const me = () => (S.user?.guest ? 'guest' : S.user?.id || '');
const keys = () => (now.id === me() ? now.keys : []);
/** Fonctions fermées pour cette personne, données par le serveur (gardées pour le mode hors connexion). Vrai si ça a changé. */
export function setAccess(id, list) {
  const next = { id: id || 'guest', keys: Array.isArray(list) ? list.filter((k) => k === SITE_KEY || ACCESS_BY_KEY.has(k)) : [] };
  if (JSON.stringify(next) === JSON.stringify(now)) return false;
  now = next; ls.set(KEY, now); return true;
}
export const isOff = (key) => isBlocked(keys(), key);
export const siteOff = () => keys().includes(SITE_KEY);
/** Bouton fermé : toutes les fonctions qu'il ouvre le sont. */
export const actOff = (act, id = '') => { const k = keysForAct(act, id); return k.length > 0 && k.every(isOff); };
export const pageOff = (page) => { const k = keyForPage(page); return k && isOff(k) ? k : ''; };
/** Garde les lignes [action, identifiant, …] encore ouvertes : une rubrique vide n'est pas montrée. */
export const openRows = (rows) => rows.filter((r) => !r || !actOff(r[0], r[1] || ''));

/** Feuille de style qui retire les boutons des fonctions fermées, où qu'ils soient dans le site. */
export function syncAccessStyle() {
  let el = document.getElementById('acces-off');
  const css = ACCESS_ITEMS.flatMap((i) => i.acts || []).filter((a, i, all) => all.indexOf(a) === i).filter((a) => actOff(...a.split(':')))
    .map((a) => { const [act, id] = a.split(':'); return `[data-act="${act}"]${id ? `[data-id="${id}"]` : ''}`; }).join(',');
  if (!css && !el) return;
  if (!el) { el = document.createElement('style'); el.id = 'acces-off'; document.head.append(el); }
  const text = css ? `${css}{display:none!important}` : '';
  if (el.textContent !== text) el.textContent = text;
}
/** Une action peut aussi être lancée par la recherche, le coach ou un raccourci : elle vérifie elle-même son accès. */
export function guardActions() {
  for (const act of new Set(ACCESS_ITEMS.flatMap((i) => i.acts || []).map((a) => a.split(':')[0]))) {
    const fn = ACT[act]; if (!fn) continue;
    ACT[act] = Object.assign((el, e) => (actOff(act, el?.dataset?.id || '') ? toast(closedText(keysForAct(act, el?.dataset?.id || '')[0]), 4500, 'bad') : fn(el, e)), fn);
  }
}
const closedText = (key) => (S.user?.guest && !ACCESS_BY_KEY.get(key)?.guest ? 'Crée un compte pour utiliser cette fonction.' : `« ${ACCESS_BY_KEY.get(key)?.name || 'Cette fonction'} » est fermé pour l’instant.`);
export const vClosed = (key) => h`<div class="card stack" data-closed="${key}"><h1 style="margin:0">Fermé pour l’instant</h1>
  <p>« ${ACCESS_BY_KEY.get(key).name} » n’est pas ouvert ${S.user?.guest ? 'aux visiteurs' : 'à ton compte'}. C’est un choix de l’administrateur ; tes données sont gardées.</p>
  <div class="row wrapf"><button class="btn pri" data-act="tab" data-id="home">Retour à l’accueil</button></div></div>`;
export const vSiteClosed = () => h`<main class="wrap"><div class="card stack" data-closed="site"><h1 style="margin:0">Site fermé pour ton compte</h1>
  <p>L’administrateur a fermé le site pour <b>${S.user.username}</b>. Tes données sont gardées : tout revient dès qu’il le rouvre.</p>
  <div class="row wrapf"><button class="btn pri" data-act="accessCheck">Vérifier de nouveau</button><button class="btn" data-act="logout">Se déconnecter</button></div></div></main>`;
