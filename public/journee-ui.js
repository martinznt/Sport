// journee-ui.js — la page « Aujourd'hui » (25/12/2026). MÊME FICHIER dans Sport et Recettes.
import { el, style } from './mien-ui.js';
import { choisir, choix, lienOk } from './mien.js';
import { chevauchements, cleJour, creneauLibre, ecrireIcs, heure, jourDe, jourPlus, lireIcs } from './journee.js';

const CSS = `
.cj{display:grid;gap:14px}.cj-l{list-style:none;margin:0;padding:0;display:grid;gap:8px}.cj-l li{display:grid;grid-template-columns:4.6em minmax(0,1fr);gap:10px;align-items:start;padding:10px 12px;border:1px solid var(--cl);border-left-width:6px;border-radius:var(--cr);background:var(--cb)}
.cj-l li.s-autre{border-left-style:double}.cj-l li.fait{opacity:.65}.cj-l b{overflow-wrap:anywhere}.cj-h{font-variant-numeric:tabular-nums;font-weight:700}.cj-site{display:block;color:var(--cm);font-size:.85rem}
.cj-2{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:start}.cj-2 .cj-l li{grid-template-columns:1fr;gap:2px;padding:8px}.cj-2 h3{margin-bottom:6px}
.cj details.co-c>*+*{margin-top:10px}.cj-t{display:grid;grid-template-columns:48px 1fr 48px;align-items:center;gap:8px;text-align:center}.cj-now{border-top:2px solid var(--ca);color:var(--cm);font-size:.88rem;padding-top:4px}
`;
let pose = false;
const jourLong = (k) => { const t = jourDe(k).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }); return t[0].toUpperCase() + t.slice(1); };

/**
 * o : { site: 'Recettes'|'Sport', autreSite, ici(de, a) → [{ id, titre, debut, fin, entier, fait, attente, href }], etat(), changer(etat), dire(t),
 *   cle: nom de la copie gardée sur l'appareil, lien() → promesse de l'adresse d'agenda de CE site, ouAutre: où trouver l'adresse dans l'autre site, ajouter: adresse }
 */
export function monterJournee(box, o) {
  style(); if (!pose) { pose = true; const s = new CSSStyleSheet(); s.replaceSync(CSS); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; }
  let jour = cleJour(new Date()), lu = null, etatLien = '', rappel = ''; const aujourd = () => cleJour(new Date());
  const copie = () => { try { const c = JSON.parse(localStorage.getItem(o.cle) || 'null'); return c && c.lien === choix(o.etat(), 'autre') ? c : null; } catch { return null; } };
  async function lire() {
    const lien = choix(o.etat(), 'autre'); lu = copie(); if (!lien) { etatLien = ''; return dessine(); }
    try {
      const r = await fetch(lien, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(12000) }); if (r.status === 404) { etatLien = 'perdu'; return dessine(); } if (!r.ok) throw new Error(String(r.status));
      const t = await r.text(); if (!t.startsWith('BEGIN:VCALENDAR')) throw new Error('illisible'); lu = { lien, t, at: Date.now() }; etatLien = 'ok'; try { localStorage.setItem(o.cle, JSON.stringify(lu)); } catch { /* pas de place : relu la prochaine fois */ }
    } catch { etatLien = lu ? 'copie' : 'absent'; }
    dessine();
  }
  const tout = () => [...o.ici(jour, jour).map((e) => ({ ...e, site: o.site })), ...(lu ? lireIcs(lu.t, jour, jour).map((e) => ({ ...e, site: o.autreSite })) : [])].sort((a, b) => Number(b.entier || 0) - Number(a.entier || 0) || a.debut - b.debut);
  const ligne = (e, deux) => el('li', { class: `${e.site === o.site ? 's-ici' : 's-autre'}${e.fait ? ' fait' : ''}`, 'data-cj': e.id }, el('span', { class: 'cj-h' }, e.entier ? 'Journée' : heure(e.debut)),
    el('div', {}, e.href ? el('a', { href: e.href }, el('b', {}, e.titre)) : el('b', {}, e.titre), el('span', { class: 'cj-site' }, [deux ? '' : e.site, !e.entier && e.fin > e.debut ? `jusqu’à ${heure(e.fin)}` : '', e.fait ? 'fait' : ''].filter(Boolean).join(' · '))));
  function dessine() {
    if (!box.isConnected && box.dataset.pret) return; box.dataset.pret = '1';
    const l = tout(), vue = choix(o.etat(), 'journee'), alertes = chevauchements(l), auj = jour === aujourd(), now = new Date();
    const aller = (n) => { jour = jourPlus(jour, n); dessine(); box.querySelector('h2')?.focus(); };
    const ligneTemps = () => { let mis = !auj; const li = []; for (const e of l) { if (!mis && !e.entier && e.debut > now) { mis = true; li.push(el('li', { class: 'cj-now', css: { display: 'block', border: 0, 'border-top': '2px solid var(--ca)', 'border-radius': 0, background: 'none', padding: '4px 0' } }, `Maintenant, ${heure(now)}`)); } li.push(ligne(e)); } return el('ol', { class: 'cj-l', 'data-cj-vue': 'ligne' }, li); };
    const colonne = (s) => el('section', {}, el('h3', {}, s), l.some((e) => e.site === s) ? el('ol', { class: 'cj-l' }, l.filter((e) => e.site === s).map((e) => ligne(e, true))) : el('p', { class: 'co-m' }, 'Rien ce jour-là.'));
    box.replaceChildren(el('div', { class: 'co cj' },
      el('div', { class: 'cj-t' }, el('button', { type: 'button', class: 'co-b', 'aria-label': 'Jour d’avant', on: { click: () => aller(-1) } }, '‹'), el('div', {}, el('h2', { tabindex: '-1' }, auj ? 'Aujourd’hui' : jourLong(jour)), auj ? el('p', { class: 'co-m' }, jourLong(jour)) : el('button', { type: 'button', class: 'co-b nu', on: { click: () => { jour = aujourd(); dessine(); } } }, 'Revenir à aujourd’hui')), el('button', { type: 'button', class: 'co-b', 'aria-label': 'Jour d’après', on: { click: () => aller(1) } }, '›')),
      alertes.map((x) => { const libre = creneauLibre(l.filter((e) => e !== x.b), Math.round((x.b.fin - x.b.debut) / 60000), x.a.fin); return el('p', { class: 'co-c co-err', role: 'status', 'data-cj-alerte': true }, `«\u00a0${x.a.titre}\u00a0» et «\u00a0${x.b.titre}\u00a0» se chevauchent de ${x.minutes} min.${libre ? ` Il y a de la place à ${heure(libre)}.` : ''}`); }),
      el('div', { class: 'co-l', role: 'group', 'aria-label': 'Façon de voir la journée' }, [['ligne', 'Une ligne du temps'], ['colonnes', 'Deux colonnes']].map(([v, t]) => el('button', { type: 'button', class: `co-b${vue === v ? ' on' : ''}`, 'aria-pressed': String(vue === v), 'data-cj-choix': v, on: { click: () => { o.changer(choisir(o.etat(), 'journee', v)); dessine(); } } }, t))),
      vue === 'colonnes' ? el('div', { class: 'cj-2', 'data-cj-vue': 'colonnes' }, colonne(o.site), colonne(o.autreSite)) : l.length ? ligneTemps() : el('p', { class: 'co-m', 'data-cj-vide': true }, 'Rien de prévu ce jour-là. ', o.ajouter ? el('a', { href: o.ajouter }, 'Prévoir quelque chose') : ''),
      relier(), agenda(l)));
  }
  function relier() {
    const lien = choix(o.etat(), 'autre'), champ = el('input', { type: 'url', inputmode: 'url', autocomplete: 'off', placeholder: 'https://…', 'data-cj-lien': true }), dit = el('p', { class: 'co-m', role: 'status' });
    const mot = { ok: 'Relié. Mis à jour à chaque ouverture.', copie: `Pas de connexion : c’est la copie ${lu ? `du ${new Date(lu.at).toLocaleString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}` : ''}.`, absent: `${o.autreSite} ne répond pas pour le moment. Réessaie plus tard.`, perdu: 'Cette adresse ne marche plus : demande-en une nouvelle dans l’autre site.' }[etatLien] || '';
    const donner = el('button', { type: 'button', class: 'co-b', 'data-cj-donner': true, on: { click: async () => { donner.disabled = true; try { const u = await o.lien(); let ok = false; try { await navigator.clipboard.writeText(u); ok = true; } catch { /* copie à la main */ } dit.replaceChildren(ok ? 'Copiée. Colle-la dans l’autre site : ' : 'Copie cette adresse, puis colle-la dans l’autre site : ', el('code', { 'data-cj-adresse': true, css: { 'overflow-wrap': 'anywhere', 'user-select': 'all' } }, u)); } catch (e) { dit.textContent = e.message || 'Impossible pour le moment.'; } donner.disabled = false; } } }, `Copier l’adresse de l’agenda ${o.site}`);
    return el('details', { class: 'co-c', open: !lien || etatLien === 'perdu', 'data-cj-relier': true }, el('summary', {}, lien ? `Relié à ${o.autreSite}` : `Voir aussi ${o.autreSite} ici`),
      lien ? [el('p', { class: 'co-m' }, mot), el('button', { type: 'button', class: 'co-b', 'data-cj-couper': true, on: { click: () => { o.changer(choisir(o.etat(), 'autre', '')); try { localStorage.removeItem(o.cle); } catch { /* rien */ } lu = null; etatLien = ''; dessine(); } } }, 'Ne plus relier')]
        : [el('p', { class: 'co-m' }, o.ouAutre), el('label', { class: 'co-f' }, `Adresse de l’agenda ${o.autreSite}`, champ), el('button', { type: 'button', class: 'co-b pri', 'data-cj-relie': true, on: { click: () => { const u = lienOk(champ.value); if (!u) { dit.textContent = 'Cette adresse n’est pas celle de l’agenda : elle finit par « .ics ».'; champ.focus(); return; } o.changer(choisir(o.etat(), 'autre', u)); lire(); } } }, 'Relier')],
      el('p', { class: 'co-m' }, 'Et dans l’autre sens :'), donner, dit, el('p', { class: 'co-m' }, 'Cette adresse est secrète : elle montre ton planning à qui l’a. Ne la donne qu’à ton autre site. En copier une nouvelle coupe l’ancienne.'));
  }
  function agenda(l) {
    const dispo = l.filter((e) => !e.fait); if (!dispo.length) return null;
    return el('section', { class: 'co-c' }, el('h3', {}, 'Dans l’agenda du téléphone'), el('label', { class: 'co-f' }, 'Le téléphone sonne', el('select', { 'data-cj-rappel': true, on: { change: (e) => { rappel = e.target.value; } } }, [['', 'Non'], ['0', 'À l’heure'], ['10', '10 minutes avant'], ['30', '30 minutes avant'], ['60', '1 heure avant']].map(([v, t]) => el('option', { value: v, selected: rappel === v }, t)))),
      el('button', { type: 'button', class: 'co-b', 'data-cj-ics': true, on: { click: () => { const u = URL.createObjectURL(new Blob([ecrireIcs(dispo, { rappel: rappel === '' ? null : Number(rappel), nom: jourLong(jour) })], { type: 'text/calendar' })), a = el('a', { href: u, download: `ma-journee-${jour}.ics`, hidden: true }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); o.dire('Ouvre le fichier : ton agenda te propose de tout ajouter.'); } } }, 'Un seul fichier pour la journée'),
      el('p', { class: 'co-m' }, 'C’est l’agenda du téléphone qui sonne, même quand le site est fermé.'));
  }
  dessine(); lire(); const minute = setInterval(() => { if (!box.isConnected) clearInterval(minute); else if (!document.hidden && !box.contains(document.activeElement)) dessine(); }, 60000);
  return { redessine: dessine, quitter: () => clearInterval(minute) };
}
