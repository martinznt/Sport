// mien-ui.js — la page « À ma façon » : mes dessins, mon écriture, mes photos, à une main, mon accueil (25/12/2026).
// MÊME FICHIER dans Sport et Recettes. Tout est écrit avec textContent ; les photos ne quittent jamais l'appareil.
import { FEUILLE, cases, chemin, couleurDuTrait, dessinDepuis, encre, lireFeuille } from './mien-trait.js';
import { GRILLE, LETTRES, LIGNE, lettreDepuis, police } from './mien-police.js';
import { MOMENTS, choisir, choix, dessins, ecritures, mettreDessin, mettreEcriture, nouvelId } from './mien.js';
import { reglerTirer } from './tirer.js';

const SVG = 'http://www.w3.org/2000/svg';
export function el(tag, attrs = {}, ...kids) {
  const n = tag.startsWith('svg:') ? document.createElementNS(SVG, tag.slice(4)) : document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'on') for (const [e, f] of Object.entries(v)) n.addEventListener(e, f);
    else if (k === 'css') for (const [p, x] of Object.entries(v)) n.style.setProperty(p, x);
    else if (k === 'value') n.value = v; else if (k === 'checked') n.checked = true; else n.setAttribute(k, v === true ? '' : v);
  }
  n.append(...kids.flat(9).filter((x) => x !== null && x !== undefined && x !== false)); return n;
}
const CSS = `
.co{--cb:var(--surface,var(--card,#fff));--cb2:var(--surface-2,var(--card2,#f3efe6));--cl:var(--line-strong,var(--line,#bbb));--ct:var(--text,#222);--cm:var(--muted,#6b665c);--ca:var(--accent,#8c5a22);--ci:var(--accent-ink,var(--on-accent,#fff));--cr:var(--r-m,14px);display:grid;gap:14px;min-width:0;color:var(--ct)}
.co *{box-sizing:border-box}.co p,.co h2,.co h3,.co ul{margin:0}.co h2{font-size:1.3rem;line-height:1.25}.co h3{font-size:1.02rem}
.co button,.co input,.co select,.co textarea{font:inherit;color:inherit}.co-m{color:var(--cm);font-size:.88rem}
.co-b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;min-width:44px;padding:9px 14px;border:1px solid var(--cl);border-radius:var(--cr);background:var(--cb2);cursor:pointer;text-align:center;text-decoration:none;color:inherit}
.co-b.on,.co-b.pri{background:var(--ca);border-color:var(--ca);color:var(--ci)}.co-b.nu{background:none;border-color:transparent;text-decoration:underline}.co-b[disabled]{opacity:.5;cursor:default}
.co :is(button,select,input,textarea,a,summary):focus-visible,.co-b:focus-within{outline:3px solid var(--ca);outline-offset:2px}
.co-l{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.co-c{border:1px solid var(--cl);border-radius:var(--cr);background:var(--cb);padding:14px;display:grid;gap:12px;min-width:0}
.co-b input[type=file]{position:absolute;opacity:0;width:1px;height:1px}.co input[type=text],.co input[type=url],.co input[type=time],.co select,.co textarea{width:100%;min-height:44px;padding:9px 12px;border:1px solid var(--cl);border-radius:var(--cr);background:var(--cb)}
.co input[type=range]{width:100%;min-height:44px;accent-color:var(--ca)}.co input[type=checkbox],.co input[type=radio]{width:22px;height:22px;accent-color:var(--ca);flex:none}
.co label.co-o{display:flex;gap:10px;align-items:center;min-height:44px;cursor:pointer}.co label.co-f{display:grid;gap:4px}
.co-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}.co-d{display:grid;gap:6px;justify-items:center;align-content:start;padding:10px 6px;border:1px solid var(--cl);border-radius:var(--cr);background:var(--cb);cursor:pointer;min-width:0;font-size:.82rem;line-height:1.2;overflow-wrap:anywhere}
.co button.co-d{font-size:.82rem}.co-d.on{border:2px solid var(--ca)}.co-s{width:34px;height:34px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}.co-s.mien{fill:currentColor;stroke:none;fill-rule:evenodd}.co-s.gros{width:min(180px,50vw);height:min(180px,50vw)}
.co-avant{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:end}.co-avant figure{margin:0;display:grid;gap:4px;justify-items:center}.co-avant img{width:100%;max-height:200px;object-fit:cover;border-radius:var(--cr)}
.co-essai{font-size:1.7rem;line-height:1.35;overflow-wrap:anywhere;padding:8px 0}.co ul.co-u{padding-left:1.2em;display:grid;gap:6px}.co a{color:var(--ca)}.co a.co-b{color:inherit}.co a.co-b:is(.pri,.on){color:var(--ci)}
.co .co-err{border-left:4px solid var(--ca);padding-left:10px}
#co-impression{display:none}
@media print{html.co-imprime body>*:not(#co-impression){display:none!important}html.co-imprime,html.co-imprime body{background:#fff!important;margin:0!important;padding:0!important}html.co-imprime #co-impression{display:block!important}html.co-imprime #co-impression svg{display:block;width:100%;height:auto;max-height:100vh;break-after:page;break-inside:avoid}html.co-imprime #co-impression svg:last-child{break-after:auto}}
`;
let pose = false;
export function style() { if (pose) return; pose = true; const s = new CSSStyleSheet(); s.replaceSync(CSS); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; }

/** Une photo choisie → ses points, réduite à `max` de côté. L'image reste sur l'appareil. */
export async function lireImage(file, max) {
  let bmp; try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch { throw new Error('Cette image ne s’ouvre pas. Essaie une photo JPEG ou PNG.'); }
  const e = Math.min(1, max / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(bmp.width * e)); c.height = Math.max(1, Math.round(bmp.height * e));
  const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(bmp, 0, 0, c.width, c.height); bmp.close?.(); return x.getImageData(0, 0, c.width, c.height);
}
/** Deux boutons : prendre la photo, ou en choisir une. */
export function boutonsPhoto(quand, { prendre = 'Prendre la photo', choisir: ch = 'Choisir une image', cle = 'photo' } = {}) {
  const un = (t, capture, pri) => el('label', { class: `co-b${pri ? ' pri' : ''}` }, el('input', { type: 'file', accept: 'image/*', capture: capture ? 'environment' : null, 'data-co-fichier': `${cle}-${capture ? 'prendre' : 'choisir'}`, on: { change: (e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) quand(f); } } }), t);
  return el('div', { class: 'co-l' }, un(prendre, true, true), un(ch, false, false));
}
/** Imprime des pages SVG (et rien d'autre de la page). */
export function imprimer(pages, { paysage = false } = {}) {
  document.getElementById('co-impression')?.remove(); const box = el('div', { id: 'co-impression', 'aria-hidden': 'true' }, pages), regle = new CSSStyleSheet(); regle.replaceSync(`@page{size:A4 ${paysage ? 'landscape' : 'portrait'};margin:0}`);
  style(); document.body.append(box); document.adoptedStyleSheets = [...document.adoptedStyleSheets, regle]; document.documentElement.classList.add('co-imprime');
  const fin = () => { document.documentElement.classList.remove('co-imprime'); document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== regle); removeEventListener('afterprint', fin); }; addEventListener('afterprint', fin); print();
}
/** Le dessin d'une ligne : le mien (contours), sinon celui du site. `origine` : les formes du site. */
export function petit(origine, mien, cls = '') {
  const s = el('svg:svg', { viewBox: '0 0 24 24', class: `co-s ${cls}${mien ? ' mien' : ''}`, 'aria-hidden': 'true', focusable: 'false' });
  if (mien) s.append(el('svg:path', { d: chemin(mien.d), css: mien.c ? { fill: mien.c } : null })); else if (origine) s.append(...origine().map((n) => n)); return s;
}
const texte = (x, y, t, taille = 4, attrs = {}) => el('svg:text', { x, y, 'font-size': taille, 'font-family': 'Arial, sans-serif', fill: '#444', ...attrs }, t);
function feuilleVide(titre, aide) {
  const { w, h, repere: r, marge: m } = FEUILLE, s = el('svg:svg', { viewBox: `0 0 ${w} ${h}`, xmlns: SVG, 'data-co-feuille': true }, el('svg:rect', { x: 0, y: 0, width: w, height: h, fill: '#fff' }));
  for (const [x, y] of [[m, m], [w - m - r, m], [w - m - r, h - m - r], [m, h - m - r]]) s.append(el('svg:rect', { x, y, width: r, height: r, fill: '#000' }));
  s.append(texte(w / 2, 17, titre, 6, { 'text-anchor': 'middle', fill: '#111' }), ...aide.map((t, i) => texte(w / 2, 23 + i * 4.6, t, 3.6, { 'text-anchor': 'middle' }))); return s;
}
/** La planche de 24 cases : le nom et le dessin d'aujourd'hui en gris très clair, hors de la zone lue pour le nom. */
export function planche(liste, n) {
  const s = feuilleVide(`Mes dessins · planche ${n}`, ['Stylo noir ou foncé. Dessine au milieu de chaque case. Une case vide garde le dessin actuel.', 'Photo : toute la feuille, les 4 carrés noirs visibles, bonne lumière.']);
  cases(4, 6).forEach((c, i) => { const d = liste[i]; s.append(el('svg:rect', { x: c.x, y: c.y, width: c.w, height: c.h, fill: 'none', stroke: '#b5b5b5', 'stroke-width': 0.3 })); if (d) s.append(texte(c.x + 1, c.y + 2.6, d.nom.slice(0, 26), 2.5, { fill: '#777' }), el('svg:g', { transform: `translate(${c.x + c.w - 7} ${c.y + c.h - 7}) scale(.24)`, stroke: '#cfcfcf', 'stroke-width': 1.6, fill: 'none' })); }); return s;
}
export function feuilleAlphabet(nom) {
  const s = feuilleVide(`Mon écriture${nom ? ` · ${nom}` : ''}`, ['Stylo noir ou foncé. Écris chaque signe dans sa case, posé sur la ligne des petits traits.', 'Photo : toute la feuille, les 4 carrés noirs visibles, bonne lumière.']);
  cases(GRILLE.cols, GRILLE.lignes).forEach((c, i) => { if (!LETTRES[i]) return; const y = c.y + c.h * (0.09 + 0.82 * LIGNE); s.append(el('svg:rect', { x: c.x, y: c.y, width: c.w, height: c.h, fill: 'none', stroke: '#b5b5b5', 'stroke-width': 0.3 }), texte(c.x + 0.8, c.y + 2, LETTRES[i], 2.2, { fill: '#666' }), el('svg:path', { d: `M${c.x} ${y}h1.3M${c.x + c.w - 1.3} ${y}h1.3`, stroke: '#666', 'stroke-width': 0.35 })); }); return s;
}
const PHRASE = 'Tarte au citron, 3 œufs. Repos : 4 minutes, c’est déjà ça !';
let essai = 0;
/** Pose une écriture dans la page sous le nom `famille`. */
export async function poserPolice(lettres, famille) {
  const f = police(lettres, famille); if (!f) return null; const face = new FontFace(famille, f.buffer); await face.load(); for (const x of [...document.fonts]) if (x.family.replace(/["']/g, '') === famille) document.fonts.delete(x); document.fonts.add(face); return face;
}

/**
 * La page. o : { etat(), changer(etat), dire(texte), dessins: [{ cle, nom, formes() }], sansPhoto() → [{ nom, href }], exemple: adresse d'une photo,
 *   mots: { encours, cadre }, aller(sous-page), page }
 */
export function monterMien(box, o) {
  style(); const etat = () => o.etat(), mettre = (e, msg) => { o.changer(e); if (msg) o.dire(msg); };
  const titre = (t, p) => [o.sansTitre ? null : el('h2', { tabindex: '-1' }, t), p ? el('p', { class: 'co-m' }, p) : null];
  const radios = (cle, l, apres) => el('div', { role: 'radiogroup', 'aria-label': cle, 'data-co-choix': cle }, l.map(([v, t, d]) => el('label', { class: 'co-o' }, el('input', { type: 'radio', name: `co-${cle}`, value: v, checked: choix(etat(), cle) === v, on: { change: () => { mettre(choisir(etat(), cle, v)); apres?.(); } } }), el('span', {}, t, d ? el('span', { class: 'co-m' }, ` ${d}`) : null))));
  const redessine = () => { box.replaceChildren(el('div', { class: 'co', 'data-co-page': o.page }, PAGES[o.page]())); };
  const attente = (zone) => zone.replaceChildren(el('p', { role: 'status' }, 'Lecture de la photo…')), erreur = (zone, t) => zone.replaceChildren(el('p', { class: 'co-err', role: 'alert' }, t));

  /* ───── Mes dessins ───── */
  let ouvert = null, planN = 1;
  function pageDessins() {
    const miens = new Map(dessins(etat()).map((d) => [d.k, d])), nb = Math.ceil(o.dessins.length / 24), part = () => o.dessins.slice((planN - 1) * 24, planN * 24), zoneP = el('div', { 'aria-live': 'polite' });
    return [titre('Mes dessins', 'Dessine sur du papier, prends une photo : ton trait remplace le petit dessin, partout. La photo reste sur ton appareil.'),
      ouvert ? unDessin(o.dessins.find((d) => d.cle === ouvert), miens.get(ouvert)) : null,
      el('div', { class: 'co-g' }, o.dessins.map((d) => el('button', { type: 'button', class: `co-d${miens.has(d.cle) ? ' on' : ''}`, 'data-co-dessin': d.cle, on: { click: () => { ouvert = d.cle; redessine(); box.querySelector('[data-co-un]')?.scrollIntoView({ block: 'start' }); box.querySelector('[data-co-un] h3')?.focus({ preventScroll: true }); } } }, petit(d.formes, miens.get(d.cle)), el('span', {}, d.nom), miens.has(d.cle) ? el('b', { class: 'co-m' }, 'le mien') : null))),
      el('section', { class: 'co-c', 'data-co-planche': true }, el('h3', {}, 'Plusieurs d’un coup : la planche'), el('p', { class: 'co-m' }, 'Une feuille à imprimer avec 24 cases. Une seule photo suffit.'),
        nb > 1 ? el('label', { class: 'co-f' }, 'Quelle planche ?', el('select', { 'data-co-plan': true, on: { change: (e) => { planN = Number(e.target.value); } } }, Array.from({ length: nb }, (_, i) => el('option', { value: String(i + 1), selected: planN === i + 1 || null }, `Planche ${i + 1} : ${o.dessins.slice(i * 24, i * 24 + 3).map((d) => d.nom).join(', ')}…`)))) : null,
        el('button', { type: 'button', class: 'co-b', 'data-co-imprimer': true, on: { click: () => imprimer([planche(part(), planN)]) } }, 'Imprimer la planche'),
        boutonsPhoto(async (f) => { attente(zoneP); try { const l = lireFeuille(await lireImage(f, 1800), 4, 6, 150); if (!l) return erreur(zoneP, 'Je ne trouve pas les 4 carrés noirs. Reprends la photo bien au-dessus, toute la feuille visible, sans ombre forte.'); resultat(zoneP, part(), l.map((c) => dessinDepuis(c))); } catch (e) { erreur(zoneP, e.message); } }, { prendre: 'Photo de ma planche', cle: 'planche' }), zoneP),
      miens.size ? el('button', { type: 'button', class: 'co-b nu', 'data-co-tout-enlever': true, on: { click: () => { let e = etat(); for (const k of miens.keys()) e = mettreDessin(e, k, null); const avant = etat(); mettre(e, 'Tous les dessins du site sont revenus.'); redessine(); annuler(avant); } } }, 'Revenir à tous les dessins du site') : null];
  }
  /** « Annuler » après un retour en arrière : rien n'est perdu d'un toucher malheureux. */
  function annuler(avant) {
    const remettre = () => { let e = etat(); for (const d of dessins(avant)) e = mettreDessin(e, d.k, { d: d.d, c: d.c }); for (const x of ecritures(avant)) if (!ecritures(e).some((y) => y.id === x.id)) e = mettreEcriture(e, x.id, { n: x.n, l: x.l }); mettre(e, 'Remis.'); redessine(); };
    box.firstElementChild?.prepend(el('div', { class: 'co-c co-l', role: 'status' }, 'C’est enlevé.', el('button', { type: 'button', class: 'co-b', 'data-co-annuler': true, on: { click: remettre } }, 'Annuler')));
  }
  function resultat(zone, liste, lus) {
    const pris = new Set(lus.map((d, i) => (d && liste[i] ? i : -1)).filter((i) => i >= 0)), b = el('button', { type: 'button', class: 'co-b pri', 'data-co-garder-planche': true });
    if (!pris.size) return erreur(zone, 'Toutes les cases ont l’air vides. Le trait est peut-être trop clair : repasse au stylo noir.');
    const maj = () => { b.textContent = pris.size > 1 ? `Garder ces ${pris.size} dessins` : pris.size ? 'Garder ce dessin' : 'Aucun dessin choisi'; b.disabled = !pris.size; };
    b.addEventListener('click', () => { let e = etat(); for (const i of pris) e = mettreDessin(e, liste[i].cle, lus[i]); mettre(e, pris.size > 1 ? `${pris.size} dessins remplacés.` : 'Dessin remplacé.'); redessine(); }); maj();
    zone.replaceChildren(el('div', { class: 'co-c' }, el('h3', {}, 'Ce que j’ai lu'), el('p', { class: 'co-m' }, 'Touche un dessin pour ne pas le garder.'), el('div', { class: 'co-g' }, lus.map((d, i) => (d && liste[i] ? el('button', { type: 'button', class: 'co-d on', 'aria-pressed': 'true', 'data-co-lu': liste[i].cle, on: { click: (e) => { const x = e.currentTarget, on = !pris.has(i); if (on) pris.add(i); else pris.delete(i); x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); maj(); } } }, petit(null, d), liste[i].nom) : null))), b));
  }
  function unDessin(d, mien) {
    const zone = el('div', { 'aria-live': 'polite' }), r = { trait: 0, couleur: false, img: null };
    const montre = () => {
      const lu = dessinDepuis(r.img, r); if (!lu) return erreur(zone, 'Je ne vois pas de trait. Prends seulement le dessin, sur papier blanc, avec un stylo foncé.');
      const c = couleurDuTrait(r.img, encre(r.img));
      zone.replaceChildren(el('div', { class: 'co-c' }, el('div', { class: 'co-l' }, petit(null, lu, 'gros'), petit(null, lu)),
        el('label', { class: 'co-f' }, 'Épaisseur du trait', el('input', { type: 'range', min: '-3', max: '6', step: '1', value: String(r.trait), 'data-co-trait': true, on: { change: (e) => { r.trait = Number(e.target.value); montre(); } } })),
        el('label', { class: 'co-o' }, el('input', { type: 'checkbox', checked: r.couleur, 'data-co-couleur': true, on: { change: (e) => { r.couleur = e.target.checked; montre(); } } }), 'Garder la couleur du stylo', el('span', { css: { width: '22px', height: '22px', 'border-radius': '50%', background: c, border: '1px solid var(--cl)' } })),
        el('button', { type: 'button', class: 'co-b pri', 'data-co-garder': true, on: { click: () => { ouvert = null; mettre(mettreDessin(etat(), d.cle, lu), `« ${d.nom} » : c’est ton dessin.`); redessine(); } } }, 'Garder ce dessin')));
    };
    return el('section', { class: 'co-c', 'data-co-un': d.cle }, el('div', { class: 'co-l' }, petit(d.formes, mien), el('h3', { tabindex: '-1' }, d.nom)),
      boutonsPhoto(async (f) => { attente(zone); try { r.img = await lireImage(f, 420); montre(); } catch (e) { erreur(zone, e.message); } }, { prendre: 'Prendre mon dessin en photo', cle: 'dessin' }), zone,
      el('div', { class: 'co-l' }, mien ? el('button', { type: 'button', class: 'co-b', 'data-co-enlever': true, on: { click: () => { const avant = etat(); mettre(mettreDessin(etat(), d.cle, null)); ouvert = null; redessine(); annuler(avant); } } }, 'Revenir au dessin du site') : null, el('button', { type: 'button', class: 'co-b nu', on: { click: () => { ouvert = null; redessine(); } } }, 'Fermer')));
  }

  /* ───── Mon écriture ───── */
  let nomE = '';
  function pageEcriture() {
    const l = ecritures(etat()), active = choix(etat(), 'ecriture'), zone = el('div', { 'aria-live': 'polite' });
    return [titre('Mon écriture', 'Remplis une feuille, prends-la en photo : les notes du site s’écrivent avec ton écriture. Une écriture par personne de la famille.'),
      l.length ? el('section', { class: 'co-c' }, el('h3', {}, 'Écriture des notes'), el('div', { role: 'radiogroup', 'aria-label': 'Écriture des notes' }, [{ id: '', n: 'Celle du site' }, ...l].map((e) => el('div', { class: 'co-l' }, el('label', { class: 'co-o', css: { flex: '1' } }, el('input', { type: 'radio', name: 'co-ecriture', value: e.id, checked: active === e.id, 'data-co-ecriture': e.id || 'site', on: { change: () => { mettre(choisir(etat(), 'ecriture', e.id), e.id ? `Écriture de ${e.n}.` : 'Écriture du site.'); redessine(); } } }), e.n), e.id ? el('button', { type: 'button', class: 'co-b nu', 'aria-label': `Enlever l’écriture ${e.n}`, 'data-co-enlever-ecriture': e.id, on: { click: () => { const avant = etat(); mettre(mettreEcriture(choisir(etat(), 'ecriture', active === e.id ? '' : active), e.id, null)); redessine(); annuler(avant); } } }, 'Enlever') : null))),
        active ? [el('h3', {}, 'Où ?'), radios('ecritureOu', [['notes', 'Les notes seulement', 'Le reste reste facile à lire.'], ['titres', 'Les notes et les titres', 'Plus personnel, un peu moins facile à lire.']])] : null) : null,
      el('section', { class: 'co-c', 'data-co-alphabet': true }, el('h3', {}, 'Ajouter une écriture'), el('label', { class: 'co-f' }, 'De qui ?', el('input', { type: 'text', maxlength: '30', value: nomE, placeholder: 'Ex. Maman', 'data-co-nom': true, on: { input: (e) => { nomE = e.target.value; } } })),
        el('button', { type: 'button', class: 'co-b', 'data-co-imprimer': true, on: { click: () => imprimer([feuilleAlphabet(nomE.trim())]) } }, 'Imprimer la feuille'),
        boutonsPhoto(async (f) => {
          attente(zone); try {
            const c = lireFeuille(await lireImage(f, 2200), GRILLE.cols, GRILLE.lignes, 90); if (!c) return erreur(zone, 'Je ne trouve pas les 4 carrés noirs. Reprends la photo bien au-dessus, toute la feuille visible, sans ombre forte.');
            const lettres = {}; c.forEach((x, i) => { const t = LETTRES[i] && lettreDepuis(x); if (t) lettres[LETTRES[i]] = t; }); const n = Object.keys(lettres).length; if (n < 10) return erreur(zone, `J’ai lu ${n} signe${n > 1 ? 's' : ''} seulement. Le stylo est peut-être trop clair, ou la photo trop sombre.`);
            const famille = `Essai ${++essai}`; await poserPolice(lettres, famille); const manque = LETTRES.filter((x) => !lettres[x]);
            zone.replaceChildren(el('div', { class: 'co-c' }, el('h3', {}, 'Voilà ce que ça donne'), el('p', { class: 'co-essai', 'data-co-essai': true, css: { 'font-family': `"${famille}", Caveat, cursive` } }, PHRASE), manque.length ? el('p', { class: 'co-m' }, `Pas trouvé : ${manque.join(' ')}. Ces signes gardent l’écriture du site.`) : null,
              el('button', { type: 'button', class: 'co-b pri', 'data-co-garder': true, on: { click: () => { const id = nouvelId(); mettre(choisir(mettreEcriture(etat(), id, { n: nomE.trim() || 'Mon écriture', l: lettres }), 'ecriture', id), 'Tes notes ont ton écriture.'); nomE = ''; redessine(); } } }, 'Garder cette écriture')));
          } catch (e) { erreur(zone, e.message); }
        }, { prendre: 'Photo de ma feuille', cle: 'alphabet' }), zone)];
  }

  /* ───── Mes photos ───── */
  function pagePhotos() {
    const t = choix(etat(), 'teinte'), sans = o.sansPhoto(), apres = el('img', { src: o.exemple, alt: '', css: { filter: filtreTeinte(t) } });
    return [titre('Mes photos', 'Des photos prises pareil et une même teinte : le site se tient mieux. La photo d’origine est toujours gardée.'),
      el('section', { class: 'co-c' }, el('h3', {}, 'La même teinte pour toutes'), el('div', { class: 'co-avant' }, el('figure', {}, el('img', { src: o.exemple, alt: '' }), el('figcaption', { class: 'co-m' }, 'avant')), el('figure', {}, apres, el('figcaption', { class: 'co-m' }, 'après'))),
        el('label', { class: 'co-f' }, 'Teinte papier (0 : aucune)', el('input', { type: 'range', min: '0', max: '100', step: '5', value: String(t), 'data-co-teinte': true, on: { input: (e) => { apres.style.filter = filtreTeinte(Number(e.target.value)); }, change: (e) => mettre(choisir(etat(), 'teinte', Number(e.target.value))) } })), el('p', { class: 'co-m' }, 'C’est un réglage d’affichage. À 0, tes photos sont comme avant.')),
      el('section', { class: 'co-c' }, el('h3', {}, 'Le cadre au moment de la photo'), radios('cadre', [['oui', 'Montrer le cadre', o.mots.cadre], ['non', 'Sans cadre']])),
      el('section', { class: 'co-c', 'data-co-sans-photo': true }, el('h3', {}, sans.length ? `Sans photo (${sans.length})` : 'Tout a sa photo'), sans.length ? el('ul', { class: 'co-u' }, sans.slice(0, 30).map((x) => el('li', {}, el('a', { href: x.href }, x.nom)))) : null, sans.length > 30 ? el('p', { class: 'co-m' }, `Et ${sans.length - 30} de plus.`) : null)];
  }
  /* ───── À une main ───── */
  function pageMain() {
    return [titre('À une main', 'Les boutons du haut descendent au-dessus des onglets, près du pouce.'),
      el('section', { class: 'co-c' }, radios('main', [['non', 'Comme d’habitude'], ['droite', 'Main droite'], ['gauche', 'Main gauche']], redessine)),
      choix(etat(), 'main') !== 'non' ? el('section', { class: 'co-c' }, el('h3', {}, o.mots.encours), radios('mainEnCours', [['non', 'Non'], ['oui', 'Oui, là aussi']])) : null,
      el('section', { class: 'co-c' }, el('h3', {}, 'Tirer la page'), el('p', { class: 'co-m' }, 'Tout en haut d’une page, glisse le doigt vers le bas : le haut arrive sous ton pouce, puis remonte tout seul.'), radios('tirer', [['non', 'Non'], ['oui', 'Oui', 'Glisser vers le bas ne recharge alors plus la page.']])),
      el('p', { class: 'co-m' }, 'Source : Samantha Ingram, « The Thumb Zone », ', el('a', { href: 'https://smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users', target: '_blank', rel: 'noopener noreferrer' }, 'Smashing Magazine, 19/09/2016'), '.')];
  }
  /* ───── Mon accueil ───── */
  function pageMoments() {
    const v = choix(etat(), 'moments');
    return [titre('Mon accueil selon le moment', 'Trois accueils : « je fais » (gros boutons, écran allumé), « je prépare » (ce qui est prévu), « je regarde » (photos, idées).'),
      el('section', { class: 'co-c' }, radios('moments', [['non', 'L’accueil habituel'], ['choisir', 'Je choisis', 'trois mots en haut de l’accueil'], ['heure', 'Proposé selon l’heure', 'le site propose, je confirme']], redessine)),
      v !== 'non' ? el('section', { class: 'co-c' }, el('h3', {}, 'Se souvenir de mon dernier choix'), radios('retenir', [['non', 'Non, seulement pour la journée'], ['oui', 'Oui']])) : null];
  }
  const PAGES = { dessins: pageDessins, ecriture: pageEcriture, photos: pagePhotos, main: pageMain, moments: pageMoments };
  redessine(); return { redessine };
}
/** La teinte papier, en filtre d'affichage. 0 : aucun filtre. */
export const filtreTeinte = (t) => (t > 0 ? `sepia(${(t * 0.0045).toFixed(3)}) saturate(${(1 - t * 0.0022).toFixed(3)}) contrast(${(1 - t * 0.0008).toFixed(3)}) brightness(${(1 + t * 0.0004).toFixed(3)})` : 'none');
/** Les cinq pages, pour un menu : [clé, nom, ce que c'est]. */
export const PAGES_MIEN = [['dessins', 'Mes dessins', 'Tes petits dessins à la place de ceux du site'], ['ecriture', 'Mon écriture', 'Tes notes, écrites à ta main'], ['photos', 'Mes photos', 'Même cadre, même teinte'], ['main', 'À une main', 'Les boutons du haut près du pouce'], ['moments', 'Mon accueil', 'Je fais, je prépare ou je regarde']];
/** Applique les choix à la page (hors petits dessins, propres à chaque site). */
let posee = '';
export async function appliquer(etat) {
  const r = document.documentElement, main = choix(etat, 'main'), t = choix(etat, 'teinte'), id = choix(etat, 'ecriture'), e = ecritures(etat).find((x) => x.id === id);
  r.toggleAttribute('data-une-main', main !== 'non'); if (main !== 'non') r.dataset.uneMain = main; r.toggleAttribute('data-main-encours', main !== 'non' && choix(etat, 'mainEnCours') === 'oui');
  reglerTirer(choix(etat, 'tirer') === 'oui');
  r.toggleAttribute('data-teinte', t > 0); if (t > 0) r.style.setProperty('--teinte', filtreTeinte(t)); else r.style.removeProperty('--teinte');
  r.toggleAttribute('data-ecriture', !!e); if (e) r.dataset.ecriture = choix(etat, 'ecritureOu');
  const sig = e ? `${id}:${e.at}` : ''; if (sig && sig !== posee) { posee = sig; try { await poserPolice(e.l, 'Mon écriture'); } catch { posee = ''; r.removeAttribute('data-ecriture'); } }
}
export { MOMENTS };
