// photo-cadre.js — prendre une photo avec un cadre : vue de dessus, à 40 cm (16 po), toujours pareil (25/12/2026, idée C03).
// MÊME FICHIER dans Sport et Recettes. L'image reste sur l'appareil jusqu'au bouton « Garder ». Sans accord pour l'appareil photo,
// on revient à la photo habituelle du téléphone : jamais de cul-de-sac.
import { el, style } from './mien-ui.js';

const CSS = `
#co-cadre{border:0;padding:0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:#0b0b0b;color:#fff}
#co-cadre[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto}#co-cadre::backdrop{background:#000}
#co-cadre .cc-haut,#co-cadre .cc-bas{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;padding:10px max(12px,env(safe-area-inset-left)) calc(10px + env(safe-area-inset-bottom))}
#co-cadre .cc-haut{justify-content:space-between;padding-bottom:10px;padding-top:calc(10px + env(safe-area-inset-top))}
#co-cadre p{margin:0;font-size:1rem}#co-cadre .cc-vue{position:relative;overflow:hidden;display:grid;place-items:center;min-height:0}
#co-cadre video,#co-cadre .cc-vue img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}#co-cadre .cc-vue img{object-fit:contain}
#co-cadre svg{position:relative;width:min(100%,100cqh);aspect-ratio:1;max-height:100%;pointer-events:none}
#co-cadre button,#co-cadre label.cc-b{font:inherit;min-height:52px;min-width:52px;padding:10px 18px;border-radius:12px;border:1px solid #fff8;background:#222;color:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
#co-cadre .pri{background:#fff;color:#111;font-weight:700}#co-cadre label.cc-b input{position:absolute;opacity:0;width:1px;height:1px}
#co-cadre :is(button,label.cc-b):focus-visible,#co-cadre label.cc-b:focus-within{outline:3px solid #ffd27a;outline-offset:2px}
#co-cadre .cc-plat{color:#ffd27a}#co-cadre .cc-plat.ok{color:#9be59b}
`;
let pose = false;
/** Le téléphone est-il à plat au-dessus ? `beta` (avant-arrière) et `gamma` (côtés), en degrés, comme les donne le navigateur. */
export function aPlat(beta, gamma) {
  if (!Number.isFinite(beta) || !Number.isFinite(gamma)) return null; const b = Math.abs(beta), g = Math.abs(gamma);
  if (b <= 6 && g <= 6) return { ok: true, dit: 'Bien à plat.' }; return { ok: false, dit: b >= g ? (beta > 0 ? 'Baisse le haut du téléphone.' : 'Relève le haut du téléphone.') : (gamma > 0 ? 'Penche un peu à gauche.' : 'Penche un peu à droite.') };
}
/** Le carré gardé au milieu d'une image de w × h : le même que celui du cadre à l'écran. */
export const carre = (w, h) => { const c = Math.min(w, h); return { x: Math.round((w - c) / 2), y: Math.round((h - c) / 2), c }; };
const cadreSvg = () => el('svg:svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true' }, el('svg:rect', { x: 2, y: 2, width: 96, height: 96, rx: 3, fill: 'none', stroke: '#fff', 'stroke-width': 0.8 }),
  el('svg:circle', { cx: 50, cy: 50, r: 36, fill: 'none', stroke: '#fff', 'stroke-width': 0.7, 'stroke-dasharray': '3 2.4' }), el('svg:path', { d: 'M50 46v8M46 50h8', stroke: '#fff', 'stroke-width': 0.7 }));

/** Ouvre le cadre. Rend un fichier image, ou null si la personne ferme. `aide` : la phrase du haut. */
export function photoAvecCadre({ aide = 'Vu de dessus, à 40 cm (16 po). L’assiette dans le rond.', nom = 'photo.jpg' } = {}) {
  style(); if (!pose) { pose = true; const s = new CSSStyleSheet(); s.replaceSync(CSS); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; }
  return new Promise((rendre) => {
    let flux = null, fini = false, blob = null, adresse = '';
    const dit = el('p', { 'aria-live': 'polite' }, aide), plat = el('p', { class: 'cc-plat' }), vue = el('div', { class: 'cc-vue' }), bas = el('div', { class: 'cc-bas' });
    const dlg = el('dialog', { id: 'co-cadre', 'aria-label': 'Prendre la photo avec le cadre' }, el('div', { class: 'cc-haut' }, el('div', {}, dit, plat), el('button', { type: 'button', 'data-cc': 'fermer', on: { click: () => finir(null) } }, 'Fermer')), vue, bas);
    const niveau = (e) => { const r = aPlat(e.beta, e.gamma); if (r) { plat.textContent = r.dit; plat.classList.toggle('ok', r.ok); } };
    const couper = () => { flux?.getTracks().forEach((t) => t.stop()); flux = null; removeEventListener('deviceorientation', niveau); plat.textContent = ''; };
    const partir = () => finir(null);
    function finir(f) { if (fini) return; fini = true; couper(); if (adresse) URL.revokeObjectURL(adresse); removeEventListener('hashchange', partir); dlg.close(); dlg.remove(); rendre(f); }
    const fichier = (t) => el('label', { class: 'cc-b' }, el('input', { type: 'file', accept: 'image/*', capture: 'environment', 'data-cc-fichier': true, on: { change: (e) => { const f = e.target.files[0]; if (f) finir(f); } } }), t);
    async function filmer() {
      vue.replaceChildren(); bas.replaceChildren(fichier('Appareil photo du téléphone')); dit.textContent = 'Le navigateur va demander ton accord pour l’appareil photo.';
      try {
        if (!navigator.mediaDevices?.getUserMedia) throw new Error('absent');
        const f = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1920 } } }); if (fini) { f.getTracks().forEach((t) => t.stop()); return; } flux = f;
      } catch { if (!fini) dit.textContent = 'Le cadre a besoin de l’appareil photo, et le navigateur ne l’a pas ouvert. Prends la photo avec le téléphone : vue de dessus, à 40 cm (16 po).'; return; }
      const v = el('video', { autoplay: true, playsinline: true, muted: true }); v.muted = true; v.srcObject = flux; vue.replaceChildren(v, cadreSvg()); dit.textContent = aide; addEventListener('deviceorientation', niveau); v.play().catch(() => {});
      const prendre = el('button', { type: 'button', class: 'pri', 'data-cc': 'prendre', on: { click: async () => {
        if (!v.videoWidth) return; const { x, y, c } = carre(v.videoWidth, v.videoHeight), t = Math.min(c, 1600), k = el('canvas', { width: t, height: t }); k.getContext('2d').drawImage(v, x, y, c, c, 0, 0, t, t);
        blob = await new Promise((r) => k.toBlob(r, 'image/jpeg', 0.9)); if (!blob || fini) return; couper(); if (adresse) URL.revokeObjectURL(adresse); adresse = URL.createObjectURL(blob);
        vue.replaceChildren(el('img', { src: adresse, alt: 'La photo que tu viens de prendre' })); dit.textContent = 'Elle te plaît ?';
        const garder = el('button', { type: 'button', class: 'pri', 'data-cc': 'garder', on: { click: () => finir(new File([blob], nom, { type: 'image/jpeg' })) } }, 'Garder cette photo');
        bas.replaceChildren(garder, el('button', { type: 'button', 'data-cc': 'refaire', on: { click: filmer } }, 'Refaire')); garder.focus();
      } } }, 'Prendre la photo');
      bas.replaceChildren(prendre, fichier('Sans le cadre')); prendre.focus();
    }
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); finir(null); }); addEventListener('hashchange', partir); document.body.append(dlg); dlg.showModal(); filmer();
  });
}
