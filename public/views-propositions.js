// views-propositions.js — « Propositions » (24/12/2026, demande de Martin) : toutes les idées à choisir, avec plusieurs versions, un essai
// dans le vrai site, un commentaire et une réponse. Administrateurs seulement ; rien ici ne change le site. Même outil dans Recettes.
import { adresseActuelle } from './catchup.js';
import { h, toast } from './ui.js';
import { S, api, go } from './state.js';
import { loadComments, pageLabel } from './editsite.js';
import { IDEES, GROUPES } from './propositions-idees.js';
import { poser, repondreAilleurs, apercuDansLeSite } from './propositions-ui.js';

const cle = () => `sea:propositions:${S.user?.id || ''}`;
const lire = () => { try { return JSON.parse(localStorage.getItem(cle()) || 'null'); } catch { return null; } };
const ecrire = (etat, aEnvoyer) => { try { localStorage.setItem(cle(), JSON.stringify({ etat, aEnvoyer })); } catch { /* stockage plein */ } };
const appel = async (method, body) => {
  try { return (await api(method, '/api/admin/propositions', body)).etat; } catch (e) { throw Object.assign(new Error(e.message), { horsLigne: !!e.offline || navigator.onLine === false }); }
};
function apercu(x, lettre) {
  const [to] = x.ou.s || []; if (!to) return; const [tab, sub] = adresseActuelle(`#/${to}`).slice(2).split('/'); // une page déménagée s’ouvre à sa nouvelle place
  apercuDansLeSite(x, lettre, {
    aller: () => go(tab, sub), encoreLa: () => S.tab === tab && S.sub[tab] === sub,
    place: (bloc) => { const main = document.getElementById('main'); if (!main) return false; const head = main.querySelector('h1'); if (head?.parentElement === main) head.after(bloc); else main.prepend(bloc); return true; },
    retour: () => go('settings', 'propositions'), reponse: (d, v) => { repondreAilleurs('s', { compte: cle(), lire, ecrire }, x.id, { d, v }); toast('Réponse gardée.'); },
  });
}
const notes = async () => { if (!S.admin.edit?.loaded) await loadComments(); return (S.admin.edit?.list || []).filter((c) => c.tag === 'idee').map((c) => ({ page: pageLabel(c.page), note: c.note })); };

let vue = null, hote = null;
/** La page est dessinée en texte par l'app ; l'outil vit dans un bloc gardé en mémoire, replacé à chaque fois que la page se redessine. */
export function vPropositions() {
  queueMicrotask(place); requestAnimationFrame(place);
  return h`<p class="small muted pagehelp">Les idées pour l’appli. Regarde, choisis une version, réponds. Rien ne change dans le site.</p><div data-propositions-ici></div>`;
}
function place() {
  const ici = document.querySelector('[data-propositions-ici]'); if (!ici || ici.firstChild) return;
  if (!hote || hote.dataset.compte !== String(S.user?.id)) { vue?.quitter(); hote = document.createElement('div'); hote.dataset.compte = String(S.user?.id); vue = poser(hote, { site: 's', compte: cle(), idees: IDEES, groupes: GROUPES, lire, ecrire, charger: () => appel('GET'), envoyer: (etat) => appel('PUT', { etat }), notes, apercu, dire: (t) => toast(t) }); }
  ici.append(hote);
}
/** Quand on quitte la page : ce qui attend est envoyé, et la prochaine visite relit la dernière copie. */
addEventListener('hashchange', () => { if (vue && !location.hash.startsWith('#/settings/propositions')) { vue.quitter(); vue = null; hote = null; } });
