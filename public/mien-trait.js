// mien-trait.js — d'une photo de papier à un trait propre (25/12/2026). MÊME FICHIER dans Sport et Recettes. Aucune page, aucun réseau :
// la photo reste sur l'appareil, seul le contour (des nombres) est gardé.
// Une image : { data (RGBA), width, height }. Un masque : { m (0/1), w, h }. Un dessin gardé : des contours « x,y x,y;x,y… » sur 1000.

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/** Luminosité, puis encre là où c'est nettement plus sombre que le papier autour : une ombre douce ne compte pas. */
export function encre(img, { force = 0.8 } = {}) {
  const { data, width: w, height: h } = img, n = w * h, lum = new Float32Array(n), W = w + 1, som = new Float64Array(W * (h + 1)), m = new Uint8Array(n);
  for (let i = 0; i < n; i++) { const a = data[i * 4 + 3] / 255; lum[i] = (0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) * a + 255 * (1 - a); }
  for (let y = 0; y < h; y++) { let row = 0; for (let x = 0; x < w; x++) { row += lum[y * w + x]; som[(y + 1) * W + x + 1] = som[y * W + x + 1] + row; } }
  const r = Math.max(6, Math.round(Math.min(w, h) / 5));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const x0 = Math.max(0, x - r), x1 = Math.min(w, x + r + 1), y0 = Math.max(0, y - r), y1 = Math.min(h, y + r + 1);
    const moy = (som[y1 * W + x1] - som[y0 * W + x1] - som[y1 * W + x0] + som[y0 * W + x0]) / ((x1 - x0) * (y1 - y0));
    if (lum[y * w + x] < moy * force && moy - lum[y * w + x] > 18) m[y * w + x] = 1;
  }
  return { m, w, h };
}
/** Groupes de points voisins (8 directions) : [{ n, x0, y0, x1, y1, pts }]. */
export function taches({ m, w, h }) {
  const vu = new Uint8Array(m.length), out = [], pile = [];
  for (let s = 0; s < m.length; s++) {
    if (!m[s] || vu[s]) continue; vu[s] = 1; pile.push(s); const t = { n: 0, x0: w, y0: h, x1: 0, y1: 0, pts: [] };
    while (pile.length) {
      const p = pile.pop(), x = p % w, y = (p - x) / w; t.n++; t.pts.push(p); if (x < t.x0) t.x0 = x; if (x > t.x1) t.x1 = x; if (y < t.y0) t.y0 = y; if (y > t.y1) t.y1 = y;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy, q = Y * w + X; if (X >= 0 && Y >= 0 && X < w && Y < h && m[q] && !vu[q]) { vu[q] = 1; pile.push(q); } }
    }
    out.push(t);
  }
  return out;
}
/** Enlève les poussières. Garde le point d'un « i » : il suffit qu'une tache fasse 2 % de la plus grande. */
export function nettoyer(k) {
  const l = taches(k), max = Math.max(0, ...l.map((t) => t.n)), m = new Uint8Array(k.m.length);
  for (const t of l) if (t.n >= Math.max(4, max * 0.02)) for (const p of t.pts) m[p] = 1;
  return { ...k, m };
}
/** Plus gras (n > 0) ou plus fin (n < 0). Un trait n'est jamais effacé : s'il disparaît, on garde le précédent. */
export function epaisseur(k, n) {
  let cur = k;
  for (let i = 0; i < Math.abs(n); i++) {
    const { m, w, h } = cur, o = new Uint8Array(m.length), v = n > 0 ? 1 : 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = y * w + x; o[p] = m[p] === v || (x && m[p - 1] === v) || (x < w - 1 && m[p + 1] === v) || (y && m[p - w] === v) || (y < h - 1 && m[p + w] === v) ? v : 1 - v; }
    const avant = m.reduce((a, b) => a + b, 0), apres = o.reduce((a, b) => a + b, 0); if (n < 0 && apres < avant * 0.25) break; cur = { m: o, w, h };
  }
  return cur;
}
/** Le rectangle qui contient tout le trait, ou null. */
export function boite({ m, w, h }) {
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let p = 0; p < m.length; p++) if (m[p]) { const x = p % w, y = (p - x) / w; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return x1 < 0 ? null : { x0, y0, x1: x1 + 1, y1: y1 + 1 };
}
/** Suit le bord des taches : des polygones fermés, le plein à droite du chemin (les trous tournent dans l'autre sens). */
export function contours({ m, w, h }) {
  const on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && m[y * w + x] === 1, W = w + 1, sorties = new Map(), add = (a, b) => { const l = sorties.get(a); if (l) l.push(b); else sorties.set(a, [b]); };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!on(x, y)) continue; const p = y * W + x;
    if (!on(x, y - 1)) add(p, p + 1); if (!on(x + 1, y)) add(p + 1, p + 1 + W); if (!on(x, y + 1)) add(p + 1 + W, p + W); if (!on(x - 1, y)) add(p + W, p);
  }
  const out = [], pt = (p) => [p % W, Math.floor(p / W)];
  for (const [debut] of sorties) while (sorties.get(debut)?.length) {
    const poly = []; let cur = debut, dir = 0;
    do {
      const l = sorties.get(cur); if (!l?.length) break;
      // À un croisement en diagonale, tourner du même côté : les deux taches restent séparées.
      let k = 0; if (l.length > 1 && dir) { const i = l.findIndex((q) => q - cur === (dir === 1 ? W : dir === W ? -1 : dir === -1 ? -W : 1)); if (i >= 0) k = i; }
      const nx = l.splice(k, 1)[0]; dir = nx - cur; poly.push(pt(cur)); cur = nx;
    } while (cur !== debut);
    if (poly.length > 3) out.push(poly);
  }
  return out;
}
const dist = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l, 0, 1) : 0; return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
function dp(l, tol) {
  const garde = new Uint8Array(l.length), pile = [[0, l.length - 1]]; garde[0] = garde[l.length - 1] = 1;
  while (pile.length) { const [a, b] = pile.pop(); let d = 0, k = -1; for (let i = a + 1; i < b; i++) { const e = dist(l[i], l[a], l[b]); if (e > d) { d = e; k = i; } } if (d > tol) { garde[k] = 1; pile.push([a, k], [k, b]); } }
  return l.filter((_, i) => garde[i]);
}
/** Moins de points, même forme : les marches d'escalier de l'image sont adoucies, puis les points inutiles enlevés. */
export function simplifier(poly, tol = 0.7) {
  const n = poly.length, doux = poly.map((p, i) => { const a = poly[(i + n - 1) % n], b = poly[(i + 1) % n], c = poly[(i + n - 2) % n], d = poly[(i + 2) % n]; return [(p[0] * 2 + a[0] * 1.5 + b[0] * 1.5 + c[0] * 0.5 + d[0] * 0.5) / 6, (p[1] * 2 + a[1] * 1.5 + b[1] * 1.5 + c[1] * 0.5 + d[1] * 0.5) / 6]; });
  let loin = 0, best = -1; doux.forEach((p, i) => { const e = Math.hypot(p[0] - doux[0][0], p[1] - doux[0][1]); if (e > best) { best = e; loin = i; } });
  const l = [...dp(doux.slice(0, loin + 1), tol).slice(0, -1), ...dp([...doux.slice(loin), doux[0]], tol).slice(0, -1)]; return l.length > 2 ? l : [];
}
const aire = (p) => Math.abs(p.reduce((s, [x, y], i) => { const [X, Y] = p[(i + 1) % p.length]; return s + x * Y - X * y; }, 0) / 2);
/** Masque → contours gardés (nombres de 0 à 1000). `b` : le rectangle à ramener à 1000 ; `centre` : au milieu d'un carré. */
export function garder(k, b = boite(k), { centre = false } = {}) {
  if (!b) return ''; const L = b.x1 - b.x0, H = b.y1 - b.y0, cote = centre ? Math.max(L, H) : H, dx = centre ? (cote - L) / 2 : 0, dy = centre ? (cote - H) / 2 : 0, e = 1000 / cote;
  for (const tol of [0.7, 1.1, 1.8, 3]) {
    const t = contours(k).map((p) => simplifier(p, tol)).filter((p) => p.length > 2 && aire(p) >= 3).slice(0, 60).map((p) => p.map(([x, y]) => `${Math.round((x - b.x0 + dx) * e)},${Math.round((y - b.y0 + dy) * e)}`).join(' ')).join(';');
    if (t.length <= MAX_TRAIT) return t;
  }
  return '';
}
export const MAX_TRAIT = 9000;
export const traitOk = (s) => typeof s === 'string' && s.length > 10 && s.length <= MAX_TRAIT && /^-?\d{1,4},-?\d{1,4}( -?\d{1,4},-?\d{1,4}){2,}(;-?\d{1,4},-?\d{1,4}( -?\d{1,4},-?\d{1,4}){2,})*$/.test(s);
export const lireTrait = (s) => (traitOk(s) ? s.split(';').map((p) => p.split(' ').map((q) => q.split(',').map(Number))) : []);
/** Le chemin SVG, arrondi entre les points. `t` : la taille du dessin (24 comme les autres petits dessins), avec une marge. */
export function chemin(s, t = 24, marge = 1.5) {
  const e = (t - 2 * marge) / 1000, f = (v) => String(Math.round((marge + v * e) * 100) / 100), mil = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return lireTrait(s).map((p) => { const d = mil(p[p.length - 1], p[0]); return `M${f(d[0])} ${f(d[1])}` + p.map((q, i) => { const z = mil(q, p[(i + 1) % p.length]); return `Q${f(q[0])} ${f(q[1])} ${f(z[0])} ${f(z[1])}`; }).join('') + 'Z'; }).join('');
}
/** La couleur du stylo : la moyenne des points d'encre les plus colorés. */
export function couleurDuTrait(img, k) {
  const l = []; for (let p = 0; p < k.m.length; p++) if (k.m[p]) { const r = img.data[p * 4], g = img.data[p * 4 + 1], b = img.data[p * 4 + 2]; l.push([Math.max(r, g, b) - Math.min(r, g, b), r, g, b]); }
  if (!l.length) return ''; l.sort((a, b) => b[0] - a[0]); const q = l.slice(0, Math.max(1, Math.ceil(l.length / 3)));
  return '#' + [1, 2, 3].map((i) => Math.round(q.reduce((s, x) => s + x[i], 0) / q.length).toString(16).padStart(2, '0')).join('');
}

/* ───────── La feuille à remplir : quatre carrés noirs aux coins, pour la retrouver même prise de travers ───────── */
export const FEUILLE = { w: 210, h: 297, repere: 8, marge: 10 }; // en millimètres (A4 ; la Lettre US s'imprime « ajustée à la page »)
/** Les cases d'une feuille : [{ x, y, w, h }] en millimètres. */
export function cases(cols, lignes, { haut = 34, bas = 16, cote = 22 } = {}) {
  const w = (FEUILLE.w - 2 * cote) / cols, h = (FEUILLE.h - haut - bas - 10) / lignes; return Array.from({ length: cols * lignes }, (_, i) => ({ x: cote + (i % cols) * w, y: haut + Math.floor(i / cols) * h, w, h }));
}
/** Les quatre repères dans la photo : haut-gauche, haut-droite, bas-droite, bas-gauche ; null si l'un manque. */
export function reperes(img) {
  const k = encre(img, { force: 0.7 }), { w, h } = k, c = taches(k).filter((t) => { const L = t.x1 - t.x0 + 1, H = t.y1 - t.y0 + 1; return L >= w / 90 && H >= w / 90 && L < w / 7 && H < w / 7 && L / H > 0.5 && L / H < 2 && t.n / (L * H) > 0.62; }).map((t) => ({ n: t.n, x: (t.x0 + t.x1 + 1) / 2, y: (t.y0 + t.y1 + 1) / 2 }));
  const out = [[0, 0], [w, 0], [w, h], [0, h]].map(([X, Y]) => c.filter((t) => Math.abs(t.x - X) < w * 0.45 && Math.abs(t.y - Y) < h * 0.45).sort((a, b) => Math.hypot(a.x - X, a.y - Y) - Math.hypot(b.x - X, b.y - Y))[0]);
  if (out.some((x) => !x)) return null; const ns = out.map((x) => x.n); if (Math.max(...ns) / Math.min(...ns) > 5) return null; return out.map((p) => [p.x, p.y]);
}
/** La transformation qui envoie les quatre points `a` sur les quatre points `b` (perspective). */
export function redresser(a, b) {
  const M = []; a.forEach(([x, y], i) => { const [X, Y] = b[i]; M.push([x, y, 1, 0, 0, 0, -X * x, -X * y, X], [0, 0, 0, x, y, 1, -Y * x, -Y * y, Y]); });
  for (let i = 0; i < 8; i++) { let p = i; for (let r = i + 1; r < 8; r++) if (Math.abs(M[r][i]) > Math.abs(M[p][i])) p = r; [M[i], M[p]] = [M[p], M[i]]; if (Math.abs(M[i][i]) < 1e-12) return null; for (let r = 0; r < 8; r++) if (r !== i) { const f = M[r][i] / M[i][i]; for (let c = i; c < 9; c++) M[r][c] -= f * M[i][c]; } }
  const s = M.map((r, i) => r[8] / r[i]); return (x, y) => { const d = s[6] * x + s[7] * y + 1; return [(s[0] * x + s[1] * y + s[2]) / d, (s[3] * x + s[4] * y + s[5]) / d]; };
}
/** Une case de la feuille, remise droite. `bord` : la part enlevée tout autour (le cadre imprimé). */
export function lireCase(img, T, c, px = 160, bord = 0.09) {
  const w = px, h = Math.round(px * c.h / c.w), out = { data: new Uint8ClampedArray(w * h * 4), width: w, height: h };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const [X, Y] = T(c.x + c.w * (bord + (1 - 2 * bord) * (x + 0.5) / w), c.y + c.h * (bord + (1 - 2 * bord) * (y + 0.5) / h)), x0 = clamp(Math.floor(X - 0.5), 0, img.width - 2), y0 = clamp(Math.floor(Y - 0.5), 0, img.height - 2), fx = clamp(X - 0.5 - x0, 0, 1), fy = clamp(Y - 0.5 - y0, 0, 1);
    for (let q = 0; q < 4; q++) { const v = (i, j) => img.data[((y0 + j) * img.width + x0 + i) * 4 + q]; out.data[(y * w + x) * 4 + q] = (v(0, 0) * (1 - fx) + v(1, 0) * fx) * (1 - fy) + (v(0, 1) * (1 - fx) + v(1, 1) * fx) * fy; }
  }
  return out;
}
/** Toute la feuille : la liste des images de cases, ou null si les repères ne sont pas trouvés. */
export function lireFeuille(img, cols, lignes, px) {
  const r = reperes(img); if (!r) return null; const m = FEUILLE.marge + FEUILLE.repere / 2, T = redresser([[m, m], [FEUILLE.w - m, m], [FEUILLE.w - m, FEUILLE.h - m], [m, FEUILLE.h - m]], r);
  return T ? cases(cols, lignes).map((c) => lireCase(img, T, c, px)) : null;
}
/** Une case vide : presque pas d'encre. */
export const vide = (k) => k.m.reduce((a, b) => a + b, 0) < k.m.length * 0.0012;
/** D'une image à un dessin prêt : { d, c }. `trait` : −2 à 3 ; `couleur` : garder celle du stylo. null si rien n'est dessiné. */
export function dessinDepuis(img, { trait = 0, couleur = false } = {}) {
  let k = nettoyer(encre(img)); if (vide(k)) return null; const c = couleur ? couleurDuTrait(img, k) : ''; k = epaisseur(k, trait);
  const d = garder(k, boite(k), { centre: true }); return d ? { d, c } : null;
}
