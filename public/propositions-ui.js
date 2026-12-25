// propositions-ui.js — la page « Propositions » (24/12/2026) : choisir parmi les idées. MÊME FICHIER dans Sport et Recettes.
// Quatre façons de regarder : une par une (les versions côte à côte), liste, colonnes par réponse, carte effort / intérêt.
// Tout est écrit avec textContent : aucun texte n'est interprété comme du code. Rien ici ne change le site.
import { REPONSES, REP_LABEL, EFFORTS, VUES, LIMITES, sain, reunir, repondre, liste, filtrer, trier, bilan, resume, versCode, deCode } from './propositions.js';

const LETTRES = 'ABCDEF';
const SITES = { r: 'Recettes', s: 'Sport', rs: 'Les deux sites' }, ORIGINE = { neuve: 'Idée cherchée pour toi', martin: 'Dans le sens de tes demandes', mienne: 'Ton idée' };
const PREUVE = { V: 'Source ouverte et relue', R: 'Rapporté par la source, pas mesuré ici', H: 'Mon avis, pas de source' };
export function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'on') for (const [e, f] of Object.entries(v)) n.addEventListener(e, f);
    else if (k === 'value') n.value = v; else if (k === 'w') n.style.setProperty('--w', v);
    else n.setAttribute(k, v === true ? '' : v);
  }
  n.append(...kids.flat(9).filter((x) => x !== null && x !== undefined && x !== false)); return n;
}
const CSS = `
.prp{--pb:var(--surface,var(--card,#fff));--pb2:var(--surface-2,var(--card2,#f3efe6));--pl:var(--line,#ddd);--pt:var(--text,#222);--pm:var(--muted,#6b665c);--pa:var(--accent,#8c5a22);--pi:var(--accent-ink,var(--on-accent,#fff));--pr:var(--r-m,12px);display:grid;gap:14px;min-width:0;color:var(--pt)}
.prp *{box-sizing:border-box}.prp p,.prp h2,.prp h3,.prp ul{margin:0}.prp h2{font-size:1.35rem;line-height:1.25;text-wrap:balance}.prp h3{font-size:1rem}
.prp button,.prp select,.prp input,.prp textarea{font:inherit;color:inherit}
.prp-b{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;min-width:44px;padding:8px 14px;border:1px solid var(--pl);border-radius:var(--pr);background:var(--pb2);cursor:pointer;font-weight:600;text-align:center;text-wrap:balance}
.prp-b.on,.prp-b.pri{background:var(--pa);border-color:var(--pa);color:var(--pi)}.prp-b.nu{background:none;border-color:transparent;color:var(--pt)}.prp-b[disabled]{opacity:.45;cursor:default}
.prp :is(button,select,input,textarea,a,summary):focus-visible{outline:3px solid var(--pa);outline-offset:2px}
.prp-l{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.prp-s{flex:1}.prp-m{color:var(--pm);font-size:.86rem}
.prp-c{border:1px solid var(--pl);border-radius:var(--pr);background:var(--pb);padding:14px;display:grid;gap:12px;min-width:0}
.prp-j{height:8px;border-radius:var(--pr);background:var(--pb2);overflow:hidden}.prp-j i{display:block;height:100%;width:var(--w);background:var(--pa)}
.prp-vues{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.prp-vues .prp-b{padding:6px 4px;font-size:.9rem}
.prp input[type=search],.prp input[type=text],.prp select,.prp textarea{width:100%;min-height:44px;padding:9px 12px;border:1px solid var(--pl);border-radius:var(--pr);background:var(--pb)}
.prp label{display:grid;gap:4px;font-size:.9rem;min-width:0}.prp-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;padding-top:10px}.prp summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:8px;font-weight:600}.prp summary::before{content:'+';width:1em;text-align:center}.prp details[open]>summary::before{content:'−'}
.prp-vs{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(260px,1fr);gap:12px;overflow-x:auto;scroll-snap-type:x proximity;padding:2px 2px 10px}
.prp-v{scroll-snap-align:start;border:2px solid var(--pl);border-radius:var(--pr);padding:12px;display:grid;gap:10px;align-content:start;background:var(--pb);min-width:0}.prp-v.on{border-color:var(--pa)}
.prp-d{border:1px dashed var(--pl);border-radius:var(--pr);padding:12px;display:grid;gap:8px;background:var(--pb2);min-width:0;overflow:hidden}
.prp-mo{border:1px solid var(--pl);border-radius:var(--pr);padding:10px;margin:0;display:grid;gap:4px;min-width:0}.prp-mo legend{font-weight:700;padding:0 4px}.prp .prp-mo label{display:flex;align-items:center;gap:10px;min-height:44px;font-size:1rem;cursor:pointer}.prp-mo input{width:24px;height:24px;flex:none;margin:0;accent-color:var(--pa)}
.prp-rep{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;position:sticky;bottom:calc(var(--tabbar-h,64px) + env(safe-area-inset-bottom));z-index:3;background:var(--pb);padding:8px;border:1px solid var(--pl);border-radius:var(--pr)}.prp-rep .prp-b{padding:6px 4px;font-size:.92rem}
.prp-r{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 10px;align-items:center;padding:10px 0;border-top:1px solid var(--pl)}.prp-r>button{all:unset;cursor:pointer;min-width:0;min-height:44px;display:grid;align-content:center}.prp-r>button:focus-visible{outline:3px solid var(--pa)}.prp-r select{grid-column:2;max-width:230px;min-height:44px}
.prp-n{font-size:.8rem;color:var(--pm);min-width:2.6em}.prp-cols{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(230px,1fr);gap:12px;overflow-x:auto;padding-bottom:10px;align-items:start}.prp-cols>section{display:grid;gap:10px;align-content:start;min-width:0;min-height:120px;border-radius:var(--pr)}.prp-cols>section.cible{outline:2px dashed var(--pa)}
.prp-k{border:1px solid var(--pl);border-radius:var(--pr);background:var(--pb);padding:10px;display:grid;gap:8px}.prp-k>button{all:unset;cursor:pointer;font-weight:600;min-height:32px}.prp-k>button:focus-visible{outline:3px solid var(--pa)}
.prp-carte{display:grid;grid-template-columns:auto repeat(3,minmax(0,1fr));gap:6px}.prp-carte>div{min-width:0;padding:6px;border-radius:var(--pr)}.prp-carte .z{background:var(--pb2);display:flex;flex-wrap:wrap;gap:6px;align-content:flex-start;min-height:92px}.prp-carte .z .prp-b{min-height:44px;min-width:44px;padding:4px 6px;font-size:.85rem}.prp-b[data-d=oui],.prp-b[data-d=partie]{background:var(--pa);color:var(--pi);border-color:var(--pa)}.prp-b[data-d=non]{text-decoration:line-through;opacity:.7}.prp-b[data-d=tard]{border-style:dashed}
.prp-t{display:grid;gap:0;border:1px solid var(--pl);border-radius:6px;overflow:hidden;font-size:.86rem;background:var(--pb)}.prp-t>div{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}.prp-t span{padding:6px 5px;border:.5px solid var(--pl);min-width:0;overflow-wrap:break-word;hyphens:auto;font-size:.82rem}
.prp-fr{display:flex;gap:6px;overflow-x:auto}.prp-fr>div{flex:1 0 74px;border-top:3px solid var(--pa);padding-top:6px;font-size:.85rem;min-width:0}.prp-2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.prp-2>div{display:grid;gap:6px;align-content:start;min-width:0;border:1px solid var(--pl);border-radius:6px;padding:8px;background:var(--pb)}
.prp-pu{border:1px solid var(--pl);border-radius:99em;padding:4px 10px;font-size:.85rem;background:var(--pb)}.prp-pu.on{background:var(--pa);color:var(--pi);border-color:var(--pa)}.prp-fb{border:1px solid var(--pl);border-radius:8px;padding:8px 12px;font-weight:600;font-size:.88rem;background:var(--pb);text-align:center}.prp-fb.on{background:var(--pa);color:var(--pi);border-color:var(--pa)}
.prp-g{font-size:1.9rem;font-weight:700;line-height:1.1}.prp-note{font-family:Caveat,'Segoe Print','Comic Sans MS',cursive;font-size:1.25rem;line-height:1.2;color:var(--pa)}.prp-im{border:1px solid var(--pl);border-radius:6px;min-height:84px;display:grid;place-items:center;text-align:center;padding:8px;font-size:.84rem;color:var(--pm);background:repeating-linear-gradient(135deg,transparent 0 9px,color-mix(in srgb,var(--pl) 45%,transparent) 9px 10px)}
.prp-ba{display:grid;gap:3px;font-size:.86rem}.prp-ba>i{height:9px;border-radius:99em;background:linear-gradient(90deg,var(--pa) var(--w),var(--pl) var(--w))}.prp-li{display:flex;justify-content:space-between;gap:10px;font-size:.9rem;border-bottom:1px solid var(--pl);padding-bottom:5px}.prp-li b{text-align:right}
.prp-gr{display:grid;grid-template-columns:repeat(var(--w),1fr);gap:3px}.prp-gr i{aspect-ratio:1;max-height:44px;width:100%;border:1px solid var(--pa);border-radius:3px}.prp-co{display:grid;border:2px solid var(--pt);border-top:0}.prp-co>div{height:var(--w);min-height:18px;display:flex;justify-content:space-between;align-items:center;padding:0 8px;font-size:.82rem;border-top:1px solid var(--pt)}.prp-co>div:nth-child(odd){background:color-mix(in srgb,var(--pa) 22%,transparent)}
.prp-cb{display:flex;align-items:flex-end;gap:4px;height:80px}.prp-cb i{flex:1;height:var(--w);background:var(--pa);border-radius:3px 3px 0 0}
.prp .prp-leg{padding:0;list-style:none;columns:2 220px;font-size:.88rem;line-height:1.6}
.prp-ap{outline:3px dashed var(--pa);outline-offset:3px;margin:12px 0 18px}.prp-lien{color:var(--pa);text-decoration:underline}
.prp-cr{margin:0;display:grid;gap:4px;justify-items:center;border:1px solid var(--pl);border-radius:6px;padding:8px;background:var(--pb)}.prp-cr svg{width:100%;max-width:230px;fill:none;stroke:var(--pt);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.prp-cr .g{stroke:var(--pa);stroke-width:7}.prp-cr .f{stroke:var(--pl);stroke-width:7}.prp-cr .p{fill:var(--pa);stroke:none}.prp-cr .r{fill:var(--pa);stroke:none}.prp-cr text{fill:var(--pi);stroke:none;font:700 11px sans-serif;text-anchor:middle}
@media print{.prp-rep,.prp-vues,.prp-outils{display:none}}
@media(max-width:480px){.prp-vs{grid-auto-columns:86%}.prp-carte{font-size:.8rem}}
`;
let pose = false;
function style() { if (pose) return; pose = true; const s = new CSSStyleSheet(); s.replaceSync(CSS); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; }

/* ───────── Les dessins des versions : une petite langue (données seulement, rien n'y marche) ───────── */
const star = (t) => [String(t).replace(/\*$/, ''), /\*$/.test(t)];
/* Quelques croquis au trait, pour ne pas montrer une case vide. T : trait fin, G : gros trait (doigts, corps), P : plein. */
const CROQUIS = {
  mur: { T: 'M18 96V22L60 6h92l30 14v76M60 6v90M152 6v90', P: [[40, 78], [74, 62], [96, 84], [104, 44], [128, 30], [166, 58]], N: 0 },
  numeros: { T: 'M18 96V22L60 6h92l30 14v76M40 80L74 62L104 44L130 26', P: [[40, 80], [74, 62], [104, 44], [130, 26]], N: 1 },
  grimpeur: { T: 'M18 96V10l140-4v90', G: 'M92 40v22M92 44l22-20M92 46L70 36M92 62l18 18M92 62L76 84', P: [[116, 20], [66, 34], [114, 84], [72, 88]], R: [92, 30, 7] },
  essais: { T: 'M18 96V10l140-4v90', G: 'M92 40v22M92 44l22-20M92 46L70 36M92 62l18 18M92 62L76 84', F: 'M84 44v22M84 48l20-10M84 50L62 48M84 66l14 20M84 66L70 88', P: [[116, 20], [66, 34]], R: [92, 30, 7] },
  mains: { F: 'M36 52L30 26M46 48L44 14M56 48L58 12M66 52L72 22M34 64L18 54M134 52L128 22M144 48L142 12M154 48L156 14M164 52L170 26M166 64L182 54', G: 'M144 48L142 12', T: 'M36 56q-6 26 8 40h18q12-16 6-42zM132 56q-6 26 6 42h18q14-14 8-40z' },
  corps: { F: 'M100 34v30M100 38L78 60M100 38l22 22M100 64L88 94M100 64l12 30', G: 'M92 36h16M78 60l-4 6M122 60l4 6', R: [100, 16, 9] },
  fiche: { T: 'M24 10h152v82H24zM36 28h70M36 42h112M36 54h96M36 66h118M36 78h64' },
  livre: { T: 'M52 6h96v90H52zM62 6v90M76 24h58M84 34h42M88 76q12-26 24 0zM100 63v-9' },
  assiette: { T: 'M100 8a43 43 0 1 0 .1 0M100 20a31 31 0 1 0 .1 0M34 10v24M28 10v16q6 8 12 0V10M34 34v58M166 10q-10 20 0 36v46', G: 'M88 56q12-16 24 0' },
  page: { T: 'M46 6h108v90H46zM58 20h60M58 34h84M58 46h84M58 58h70M58 70h84' },
};
function croquis(nom, legende) {
  const c = CROQUIS[nom], NS = 'http://www.w3.org/2000/svg', n = (t, a, ...k) => { const e = document.createElementNS(NS, t); for (const [x, v] of Object.entries(a)) e.setAttribute(x, v); e.append(...k); return e; };
  return el('figure', { class: 'prp-cr' }, n('svg', { viewBox: '0 0 200 102', 'aria-hidden': 'true' }, ...[['F', 'f'], ['T', 't'], ['G', 'g']].filter(([k]) => c[k]).map(([k, cl]) => n('path', { d: c[k], class: cl })), ...(c.R ? [n('circle', { cx: c.R[0], cy: c.R[1], r: c.R[2], class: 'r' })] : []),
    ...(c.P || []).map(([x, y], i) => n('g', {}, n('circle', { cx: x, cy: y, r: c.N ? 8 : 5, class: 'p' }), ...(c.N ? [n('text', { x, y: y + 4 }, String(i + 1))] : [])))), legende ? el('figcaption', { class: 'prp-m' }, legende) : null);
}
const DESSIN = {
  h: (t) => el('h3', {}, t), p: (t) => el('p', {}, t), petit: (t) => el('p', { class: 'prp-m' }, t), note: (t) => el('p', { class: 'prp-note' }, t), lien: (t) => el('p', { class: 'prp-lien' }, t),
  gros: (a, b) => el('div', {}, el('div', { class: 'prp-g' }, a), el('p', { class: 'prp-m' }, b)), bouton: (t) => el('div', { class: 'prp-fb' }, t), 'bouton*': (t) => el('div', { class: 'prp-fb on' }, t),
  boutons: (l) => el('div', { class: 'prp-l' }, l.map((t) => el('span', { class: 'prp-fb' }, t))), puces: (l) => el('div', { class: 'prp-l' }, l.map((t) => { const [x, on] = star(t); return el('span', { class: `prp-pu${on ? ' on' : ''}` }, x); })),
  ligne: (a, b) => el('div', { class: 'prp-li' }, el('span', {}, a), el('b', {}, b)), barre: (a, n, b) => el('div', { class: 'prp-ba' }, el('span', { class: 'prp-l' }, el('span', { class: 'prp-s' }, a), el('b', {}, b)), el('i', { w: `${n}%` })),
  table: (rows) => el('div', { class: 'prp-t' }, rows.map((r) => el('div', {}, r.map((c) => el('span', {}, c))))), frise: (l) => el('div', { class: 'prp-fr' }, l.map(([a, b]) => el('div', {}, el('b', {}, a), el('div', { class: 'prp-m' }, b)))),
  cols: (...c) => el('div', { class: 'prp-2' }, c.map((l) => el('div', {}, l.map(piece)))), image: (t, nom) => (nom ? croquis(nom, t) : el('div', { class: 'prp-im' }, t)),
  grille: (a, b, t) => el('div', { class: 'prp-ba' }, el('div', { class: 'prp-gr', w: String(a) }, Array.from({ length: a * b }, () => el('i'))), el('span', { class: 'prp-m' }, t)),
  couches: (l) => el('div', { class: 'prp-co' }, l.map(([a, n, b]) => el('div', { w: `${n * 1.5}px` }, el('span', {}, a), el('span', {}, b)))), courbe: (l) => el('div', { class: 'prp-cb' }, l.map((n) => el('i', { w: `${n}%` }))),
};
// « cols » reçoit ses colonnes en deux tableaux de morceaux.
const piece = ([k, ...a]) => (DESSIN[k] ? DESSIN[k](...a) : null);
export const dessin = (spec) => el('div', { class: 'prp-d', role: 'img', 'aria-label': 'Maquette : rien n’y marche' }, spec.map(piece));

/** Le bloc posé dans le vrai site pour voir une idée à sa place. `suite` : { repondre(d), version(lettre), retour() }. */
export function blocApercu(x, lettre, suite) {
  style(); const i = Math.max(0, LETTRES.indexOf(lettre)), v = x.v[i] || x.v[0];
  return el('section', { class: 'prp prp-c prp-ap', 'data-apercu': x.id, 'aria-label': `Aperçu de l’idée ${x.titre}` },
    el('p', { class: 'prp-m' }, `Aperçu de l’idée ${x.id}, version ${LETTRES[i]}. Rien n’est changé dans le site.`), el('h3', {}, x.titre), v ? dessin(v[2]) : null,
    x.v.length > 1 ? el('div', { class: 'prp-l' }, x.v.map((q, k) => el('button', { type: 'button', class: `prp-b${k === i ? ' on' : ''}`, 'aria-pressed': String(k === i), on: { click: () => suite.version(LETTRES[k]) } }, `Version ${LETTRES[k]}`))) : null,
    el('div', { class: 'prp-l' }, [['oui', 'Oui, cette version'], ['tard', 'Plus tard'], ['non', 'Non']].map(([d, l]) => el('button', { type: 'button', class: 'prp-b', 'data-ap-rep': d, on: { click: () => suite.repondre(d, LETTRES[i]) } }, l)), el('button', { type: 'button', class: 'prp-b pri', 'data-ap-retour': true, on: { click: suite.retour } }, '‹ Retour aux idées')));
}

/* Ce qu'on regardait (vue, filtres, idée ouverte) reste en mémoire quand la page se redessine ou qu'on revient d'un aperçu. */
const memoire = new Map();
/** Pose la page dans `hote`. o : { site, compte, idees, groupes, lire(), ecrire(etat, aEnvoyer), charger(), envoyer(etat), notes(), apercu(x, lettre), dire(message), local } */
export function poser(hote, o) {
  style();
  const cle = o.site || 'rs', mem = `${cle}:${o.compte || ''}`, m = memoire.get(mem) || { vue: 'une', f: { d: 'tout' }, tri: 'ordre', id: '', etat: sain(null), avant: null, statut: '', notes: null, charge: false, ecrire: false, attente: false }; memoire.set(mem, m);
  const box = el('div', { class: 'prp', 'data-propositions': m.vue }); hote.replaceChildren(box);
  let mort = false, minuterie = 0; const dire = o.dire || (() => {});
  const tout = () => liste(o.idees, m.etat, cle), vues = () => trier(filtrer(tout(), m.f), m.tri);
  const statut = (t) => { m.statut = t; const n = box.querySelector('[data-statut]'); if (n) n.textContent = t; };
  async function envoyer() {
    if (!o.envoyer) return; m.attente = true;
    try { const r = await o.envoyer(m.etat); m.attente = false; m.etat = reunir(m.etat, r); o.ecrire(m.etat, false); statut('Enregistré.'); }
    catch (e) { statut(e?.horsLigne ? 'Gardé sur cet appareil. Part au retour du réseau.' : `Gardé sur cet appareil. ${e?.message || ''}`); }
  }
  function garder(etat, redessine = true) {
    m.avant = m.etat; m.etat = etat; o.ecrire(etat, !!o.envoyer); statut(o.envoyer ? 'Enregistrement…' : 'Enregistré sur cet appareil.');
    if (o.envoyer) { clearTimeout(minuterie); minuterie = setTimeout(envoyer, 700); }
    if (redessine) peindre();
  }
  const rep = (id, patch, r) => garder(repondre(m.etat, id, patch), r);
  const ouvrir = (id) => { m.id = id; m.vue = 'une'; m.ecrire = false; peindre(); box.scrollIntoView({ block: 'start' }); };
  const choixReponse = (x) => el('select', { 'aria-label': `Réponse pour ${x.titre}`, 'data-rep-de': x.id, on: { change: (e) => rep(x.id, { d: e.target.value }) } }, REPONSES.map(([k, l]) => el('option', { value: k, selected: x.r.d === k }, l)));

  /** Cocher un morceau suffit : la réponse devient « les morceaux cochés » toute seule. Tout décocher : l'idée redevient à décider. */
  function morceaux(x, r) {
    const tous = x.parts.map(([k]) => k), pris = r.d === 'oui' ? tous : r.parts || [], coche = (k) => { const n = tous.filter((p) => (p === k) !== pris.includes(p)); rep(x.id, { parts: n, d: n.length ? 'partie' : '' }); };
    return el('fieldset', { class: 'prp-mo' }, el('legend', {}, 'Coche tout ce que tu veux'), el('p', { class: 'prp-m' }, 'Tu peux en cocher plusieurs. Ce qui n’est pas coché ne sera pas fait.'),
      x.parts.map(([k, l]) => el('label', {}, el('input', { type: 'checkbox', checked: pris.includes(k), 'data-part': k, on: { change: () => coche(k) } }), el('span', {}, l))),
      el('button', { type: 'button', class: `prp-b${r.d === 'oui' ? ' on' : ''}`, 'aria-pressed': String(r.d === 'oui'), 'data-tout': true, on: { click: () => rep(x.id, { d: r.d === 'oui' ? '' : 'oui' }) } }, 'Tout prendre'));
  }
  function une() {
    const l = vues(); if (!l.length) return vide();
    let i = l.findIndex((x) => x.id === m.id); if (i < 0) { i = Math.max(0, l.findIndex((x) => !x.r.d)); m.id = l[i].id; }
    const x = l[i], r = x.r, bouge = (n) => { const y = l[i + n]; if (y) ouvrir(y.id); }, suivante = () => { const y = [...l.slice(i + 1), ...l.slice(0, i)].find((q) => !q.r.d); if (y) ouvrir(y.id); else dire('Tu as répondu à toutes les idées affichées.'); };
    const texte = (cle2, n, lab, val) => el('label', {}, lab, el(cle2 === 't' ? 'input' : 'textarea', { type: cle2 === 't' ? 'text' : null, rows: '3', maxlength: String(n), value: val, 'data-champ': cle2, on: { change: (e) => rep(x.id, { [cle2]: e.target.value.trim() }, false) } }));
    return el('article', { class: 'prp-c', 'data-idee': x.id },
      el('div', { class: 'prp-l' }, el('span', { class: 'prp-m prp-s' }, `${x.id} · ${i + 1} sur ${l.length}${o.groupes[x.g] ? ` · ${o.groupes[x.g]}` : ''}${cle === 'rs' ? ` · ${SITES[x.s]}` : ''}`),
        el('button', { type: 'button', class: 'prp-b', disabled: i === 0, 'aria-label': 'Idée précédente', on: { click: () => bouge(-1) } }, '‹'), el('button', { type: 'button', class: 'prp-b', disabled: i === l.length - 1, 'aria-label': 'Idée suivante', 'data-suivante': true, on: { click: () => bouge(1) } }, '›')),
      m.ecrire ? texte('t', LIMITES.titre, 'Titre', x.titre) : el('h2', { tabindex: '-1' }, x.titre),
      x.pb ? el('p', {}, el('b', {}, 'Aujourd’hui : '), x.pb) : null,
      m.ecrire ? texte('q', LIMITES.texte, 'L’idée', x.texte) : x.texte ? el('p', {}, x.v.length ? el('b', {}, 'L’idée : ') : null, x.texte) : null,
      x.v.length > 1 ? el('p', { class: 'prp-m' }, 'Tu peux choisir plusieurs versions : elles seront toutes faites.') : null,
      x.v.length ? el('div', { class: 'prp-vs', role: 'group', 'aria-label': 'Les versions', tabindex: '0' }, x.v.map(([n, d, spec], k) => { const L = LETTRES[k], on = (r.vs || []).includes(L); return el('section', { class: `prp-v${on ? ' on' : ''}`, 'data-version': L }, el('h3', {}, `${L}. ${n}`), el('p', { class: 'prp-m' }, d), dessin(spec), el('div', { class: 'prp-l' }, el('button', { type: 'button', class: `prp-b${on ? ' on' : ''}`, 'aria-pressed': String(on), 'data-choisir': L, on: { click: () => rep(x.id, { vs: on ? r.vs.filter((z) => z !== L) : [...(r.vs || []), L].sort(), v: '' }) } }, on ? `Version ${L} choisie` : `Choisir ${L}`), o.apercu && Object.keys(x.ou || {}).length ? el('button', { type: 'button', class: 'prp-b nu', 'data-essayer': L, on: { click: () => o.apercu(x, L) } }, 'Voir dans le vrai site') : null)); })) : null,
      x.parts.length ? morceaux(x, r) : null,
      el('label', {}, 'Mon commentaire', el('textarea', { rows: '2', maxlength: String(LIMITES.note), placeholder: 'Ce que tu changerais, ce qui te plaît…', value: r.c || '', 'data-champ': 'c', on: { change: (e) => rep(x.id, { c: e.target.value.trim() }, false) } })),
      el('div', { class: 'prp-l' }, el('button', { type: 'button', class: `prp-b${r.p ? ' on' : ''}`, 'aria-pressed': String(!!r.p), 'data-premier': true, on: { click: () => rep(x.id, { p: r.p ? 0 : 1 }) } }, r.p ? '★ À coder avant les autres' : '☆ À coder avant les autres'), el('button', { type: 'button', class: 'prp-b', 'data-reecrire': true, on: { click: () => { m.ecrire = !m.ecrire; peindre(); } } }, m.ecrire ? 'Fini' : 'Réécrire l’idée'),
        x.de === 'mienne' ? el('button', { type: 'button', class: 'prp-b', on: { click: () => { const s = sain(m.etat); for (const q of s.miennes) if (q.id === x.id) { q.del = 1; q.at = Date.now(); } garder(s); } } }, 'Supprimer') : null),
      el('p', { class: 'prp-m' }, [x.e ? `Travail : ${EFFORTS[x.e].toLowerCase()}` : '', ORIGINE[x.de], x.m ? `${x.m} : ${PREUVE[x.m].toLowerCase()}` : ''].filter(Boolean).join(' · ')),
      x.src ? el('p', { class: 'prp-m' }, 'Source : ', el('a', { href: x.src[1], target: '_blank', rel: 'noopener noreferrer', class: 'prp-lien' }, x.src[0])) : null,
      el('div', { class: 'prp-rep', role: 'group', 'aria-label': 'Ma réponse pour toute l’idée' }, [['non', 'Non'], ['tard', 'Plus tard'], ['oui', 'Oui, tout prendre']].map(([d, lab]) => el('button', { type: 'button', class: `prp-b${r.d === d ? ' on' : ''}`, 'aria-pressed': String(r.d === d), 'data-rep': d, on: { click: () => rep(x.id, { d: r.d === d ? '' : d }) } }, lab))),
      el('button', { type: 'button', class: 'prp-b pri', 'data-a-decider': true, on: { click: suivante } }, 'Prochaine idée à décider ›'));
  }
  const vide = () => el('div', { class: 'prp-c' }, el('p', {}, 'Aucune idée avec ces filtres.'), el('button', { type: 'button', class: 'prp-b', on: { click: () => { m.f = { d: 'tout' }; peindre(); } } }, 'Tout montrer'));
  const badge = (x) => [x.r.p ? '★' : '', x.r.v ? `version${x.r.vs?.length > 1 ? 's' : ''} ${(x.r.vs || [x.r.v]).join(' et ')}` : '', x.r.c ? 'commentée' : ''].filter(Boolean).join(' · ');
  function enListe() {
    const l = vues(); if (!l.length) return vide();
    const groupes = m.tri === 'ordre' ? [...new Set(l.map((x) => x.g))].map((g) => [o.groupes[g] || 'Mes idées', l.filter((x) => x.g === g)]) : [['Toutes les idées', l]];
    return el('div', { class: 'prp' }, groupes.map(([t, xs]) => el('section', { class: 'prp-c' }, el('h3', {}, `${t} (${xs.length})`), el('div', {}, xs.map((x) => el('div', { class: 'prp-r', 'data-ligne': x.id }, el('span', { class: 'prp-n' }, x.id), el('button', { type: 'button', on: { click: () => ouvrir(x.id) } }, el('b', {}, x.titre), el('span', { class: 'prp-m' }, badge(x) || (x.e ? `Travail : ${EFFORTS[x.e].toLowerCase()}` : 'Ton idée'))), choixReponse(x)))))));
  }
  function enColonnes() {
    const l = vues(); if (!l.length) return vide();
    return el('div', { class: 'prp-cols', tabindex: '0', role: 'group', 'aria-label': 'Les idées par réponse' }, REPONSES.map(([d, t]) => { const xs = l.filter((x) => x.r.d === d), col = el('section', { class: 'prp-col', 'data-colonne': d || 'vide', on: { dragover: (e) => { e.preventDefault(); col.classList.add('cible'); }, dragleave: () => col.classList.remove('cible'), drop: (e) => { e.preventDefault(); const id = e.dataTransfer.getData('text/plain'); if (l.some((x) => x.id === id)) rep(id, { d }); } } }, el('h3', {}, `${t} (${xs.length})`), xs.map((x) => el('div', { class: 'prp-k', draggable: 'true', on: { dragstart: (e) => e.dataTransfer.setData('text/plain', x.id) } }, el('button', { type: 'button', on: { click: () => ouvrir(x.id) } }, x.titre), badge(x) ? el('span', { class: 'prp-m' }, badge(x)) : null, choixReponse(x)))); return col; }));
  }
  function enCarte() {
    const l = vues().filter((x) => x.e); if (!l.length) return vide();
    return el('div', { class: 'prp-c' }, el('p', { class: 'prp-m' }, 'En haut à gauche : beaucoup d’intérêt, peu de travail. L’intérêt est mon avis, pas une mesure.'), el('div', { class: 'prp-carte' }, el('div'), [1, 2, 3].map((e) => el('div', { class: 'prp-m' }, `Travail ${EFFORTS[e].toLowerCase()}`)),
      [3, 2, 1].map((i) => [el('div', { class: 'prp-m' }, ['', 'Un plus', 'Utile', 'Fort'][i]), [1, 2, 3].map((e) => el('div', { class: 'z' }, l.filter((x) => x.i === i && x.e === e).map((x) => el('button', { type: 'button', class: 'prp-b', 'data-d': x.r.d, title: x.titre, 'aria-label': `${x.id}, ${x.titre}, ${REP_LABEL[x.r.d]}`, on: { click: () => ouvrir(x.id) } }, x.id))))])),
      el('p', { class: 'prp-m' }, 'Touche un numéro pour ouvrir l’idée. Plein : oui. Pointillés : plus tard. Barré : non.'),
      el('ul', { class: 'prp-leg' }, l.map((x) => el('li', {}, el('b', {}, x.id), ` ${x.titre}`))));
  }
  function peindre() {
    if (mort) return; box.dataset.propositions = m.vue; const b = bilan(tout()), f = (k, lab, opts) => el('label', {}, lab, el('select', { 'data-filtre': k, on: { change: (e) => { if (k === 'tri') m.tri = e.target.value; else m.f[k] = e.target.value; peindre(); } } }, opts.map(([v, l]) => el('option', { value: v, selected: String(k === 'tri' ? m.tri : m.f[k] ?? '') === String(v) }, l))));
    const ouvert = box.querySelector('[data-filtres]')?.open || false, scroll = box.querySelector('.prp-vs')?.scrollLeft || 0, corps = el('div', { class: 'prp', 'data-corps': true }), dessine = () => corps.replaceChildren({ une, liste: enListe, colonnes: enColonnes, carte: enCarte }[m.vue]());
    const gs = Object.entries(o.groupes).filter(([g]) => tout().some((x) => x.g === g));
    box.replaceChildren(
      el('div', { class: 'prp-l' }, el('b', { class: 'prp-s', 'data-bilan': true }, `${b.faits} décidée${b.faits > 1 ? 's' : ''} sur ${b.total}`), el('span', { class: 'prp-m', role: 'status', 'data-statut': true }, m.statut)), el('div', { class: 'prp-j', 'aria-hidden': 'true' }, el('i', { w: `${b.total ? (b.faits / b.total) * 100 : 0}%` })),
      el('div', { class: 'prp-vues', role: 'group', 'aria-label': 'Façon de regarder' }, VUES.map(([k, l]) => el('button', { type: 'button', class: `prp-b${m.vue === k ? ' on' : ''}`, 'aria-pressed': String(m.vue === k), 'data-vue': k, on: { click: () => { m.vue = k; peindre(); } } }, l))),
      el('details', { 'data-filtres': true, open: ouvert }, el('summary', {}, 'Chercher et trier'), el('input', { type: 'search', placeholder: 'Un mot…', 'aria-label': 'Chercher une idée', value: m.f.q || '', on: { input: (e) => { m.f.q = e.target.value; dessine(); } } }), el('div', { class: 'prp-f' }, f('d', 'Ma réponse', [['tout', 'Toutes'], ...REPONSES]), cle === 'rs' ? f('s', 'Site', [['', 'Les deux'], ['r', 'Recettes'], ['s', 'Sport']]) : null, f('g', 'Sujet', [['', 'Tous'], ...gs]), f('de', 'D’où elle vient', [['', 'Partout'], ...Object.entries(ORIGINE)]), f('e', 'Travail', [['', 'Tous'], ['1', 'Petit'], ['2', 'Moyen'], ['3', 'Gros']]), f('tri', 'Ordre', [['ordre', 'Par sujet'], ['interet', 'Les plus utiles d’abord'], ['effort', 'Les plus simples d’abord'], ['mes', 'Mes ★ d’abord']]))),
      corps, outils());
    dessine(); const vs = box.querySelector('.prp-vs'); if (vs) vs.scrollLeft = scroll;
  }
  function outils() {
    const zone = el('div', { class: 'prp' }), montre = (...n) => zone.replaceChildren(...n);
    const ajouter = () => { const t = el('input', { type: 'text', maxlength: String(LIMITES.titre), 'data-mien-titre': true }), q = el('textarea', { rows: '3', maxlength: String(LIMITES.texte) }), s = el('select', {}, [['rs', 'Les deux sites'], ['r', 'Recettes'], ['s', 'Sport']].map(([k, l]) => el('option', { value: k, selected: k === cle }, l)));
      montre(el('div', { class: 'prp-c' }, el('label', {}, 'Mon idée en quelques mots', t), el('label', {}, 'Plus de détails (si tu veux)', q), el('label', {}, 'Pour', s), el('button', { type: 'button', class: 'prp-b pri', 'data-mien-ok': true, on: { click: () => { if (!t.value.trim()) { t.focus(); return; } const st = sain(m.etat), id = `M-${Date.now().toString(36)}`; st.miennes.push({ id, s: s.value, t: t.value, q: q.value, at: Date.now() }); m.id = id; m.f = { d: 'tout' }; m.vue = 'une'; garder(st); } } }, 'Ajouter'))); t.focus(); };
    const copier = async () => { const t = `${resume(tout())}\n\n${versCode(m.etat)}\n`; const zoneTexte = el('textarea', { rows: '8', readonly: true, 'data-resume': true, 'aria-label': 'Mes choix', value: t }); montre(el('p', { class: 'prp-m' }, 'La dernière ligne permet de tout reprendre ailleurs (« Reprendre des choix »).'), zoneTexte); try { await navigator.clipboard.writeText(t); dire('Mes choix sont copiés.'); } catch { zoneTexte.select(); dire('Copie bloquée : le texte est sélectionné.'); } };
    const reprendre = () => { const t = el('textarea', { rows: '4', 'aria-label': 'Choix copiés', placeholder: 'Colle ici le texte copié', 'data-code': true }); montre(t, el('button', { type: 'button', class: 'prp-b pri', 'data-code-ok': true, on: { click: () => { const s = deCode(t.value); if (!s) { dire('Je ne trouve pas de choix dans ce texte.'); return; } garder(reunir(m.etat, s)); dire('Choix repris. La réponse la plus récente gagne pour chaque idée.'); } } }, 'Reprendre ces choix')); t.focus(); };
    return el('div', { class: 'prp prp-outils' }, el('div', { class: 'prp-l' }, [['ajouter', 'Ajouter mon idée', ajouter], ['copier', 'Copier mes choix', copier], ['reprendre', 'Reprendre des choix', reprendre]].map(([k, l, f]) => el('button', { type: 'button', class: 'prp-b', 'data-outil': k, on: { click: f } }, l)),
      el('button', { type: 'button', class: 'prp-b', disabled: !m.avant, 'data-outil': 'annuler', on: { click: () => { const now = Date.now(), prev = sain(m.avant), cur = sain(m.etat); for (const id of new Set([...Object.keys(prev.rep), ...Object.keys(cur.rep)])) if (JSON.stringify(prev.rep[id]) !== JSON.stringify(cur.rep[id])) prev.rep[id] = { ...(prev.rep[id] || { d: '' }), at: Math.max(now, (cur.rep[id]?.at || 0) + 1) }; for (const q of cur.miennes) { const p = prev.miennes.find((y) => y.id === q.id); if (!p) prev.miennes.push({ ...q, del: 1, at: now }); else if (JSON.stringify(p) !== JSON.stringify(q)) p.at = now; } garder(prev, false); m.avant = null; peindre(); } } }, 'Annuler le dernier choix')),
      zone, m.notes?.length ? el('details', { class: 'prp-c', 'data-notes': true }, el('summary', {}, `Mes idées notées dans le site (${m.notes.length})`), el('ul', {}, m.notes.map((n) => el('li', {}, el('b', {}, `${n.page} : `), n.note)))) : null);
  }
  const local = o.lire(); if (local?.etat) m.etat = reunir(m.etat, local.etat);
  peindre();
  (async () => {
    if (o.charger) try { m.etat = reunir(m.etat, await o.charger()); o.ecrire(m.etat, !!local?.aEnvoyer); if (local?.aEnvoyer || m.attente) await envoyer(); } catch (e) { m.statut = e?.horsLigne ? 'Hors connexion : tes choix sont gardés ici.' : e?.message || ''; }
    if (o.notes) try { m.notes = await o.notes(); } catch { m.notes = m.notes || []; }
    if (!mort && !box.contains(document.activeElement)) peindre();
  })();
  const retour = () => { if (o.lire()?.aEnvoyer) envoyer(); }; addEventListener('online', retour);
  return { quitter() { mort = true; removeEventListener('online', retour); if (minuterie && o.lire()?.aEnvoyer) { clearTimeout(minuterie); envoyer(); } }, repondre: (id, patch) => garder(repondre(m.etat, id, patch), !mort) };
}
/** Répondre depuis un aperçu (la page n'est plus là) : même mémoire, même copie sur l'appareil, envoyée au retour. */
export function repondreAilleurs(site, o, id, patch) { const m = memoire.get(`${site}:${o.compte || ''}`), base = m?.etat || o.lire()?.etat; const deja = sain(base).rep[id]?.vs || [], s = repondre(base, id, patch.v ? { ...patch, vs: [...new Set([...deja, patch.v])].sort() } : patch); if (m) { m.avant = m.etat; m.etat = s; } o.ecrire(s, true); return s; }
/** Voir une idée à sa place, dans la vraie page. o : { site, aller(), place(bloc), encoreLa(), retour(), reponse(d, lettre) }
    Le bloc est remis si la page se redessine, et disparaît dès qu'on change de page. */
let enCours = null;
export function apercuDansLeSite(x, lettre, o) {
  enCours?.(); let L = lettre || 'A', bloc = null, vu = false;
  const obs = new MutationObserver(() => verifier()); // tout de suite, sans attendre l'image suivante : la page n'est jamais sans le bloc
  const fin = () => { obs.disconnect(); clearTimeout(limite); bloc?.remove(); bloc = null; if (enCours === fin) enCours = null; };
  const limite = setTimeout(() => { if (!vu) fin(); }, 15000);
  const faire = () => blocApercu(x, L, { version: (l) => { L = l; const n = faire(); bloc.replaceWith(n); bloc = n; }, repondre: (d, l) => { o.reponse(d, l); fin(); o.retour(); }, retour: () => { fin(); o.retour(); } });
  function verifier() {
    if (enCours !== fin) return;
    if (!o.encoreLa()) { if (vu) fin(); return; }
    if (bloc?.isConnected) return;
    const n = faire(); if (!o.place(n)) return; bloc = n; if (!vu) { vu = true; bloc.scrollIntoView({ block: 'center' }); }
  }
  enCours = fin; obs.observe(document.body, { childList: true, subtree: true }); o.aller(); setTimeout(verifier, 60);
}
