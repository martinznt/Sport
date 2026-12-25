// mien-police.js — une vraie police avec son écriture (25/12/2026). MÊME FICHIER dans Sport et Recettes. Aucune page, aucun réseau.
// Entrée : { a: contours, b: contours… } (voir mien-trait.js : 1000 = la hauteur de la case). Sortie : un fichier TrueType.
import { boite, encre, epaisseur, garder, lireTrait, nettoyer, vide } from './mien-trait.js';

/** Les 90 cases de la feuille, dans l'ordre. Une case laissée vide garde l'écriture d'origine du site. */
export const LETTRES = [...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789éèêàâùûîôçœÉ.,;:!?’-()/+%«»°'];
export const GRILLE = { cols: 9, lignes: 10 };
/** La ligne où l'on pose les lettres : à cette part de la hauteur de la case (repères imprimés sur les côtés). */
export const LIGNE = 0.7;
const EM = 1000, HAUT = 1550; // une case entière fait 1550 unités : une majuscule en occupe environ la moitié
const DESCEND = Math.round((1 - LIGNE) * HAUT);

/** Une case lue → les contours, dans la case entière (pour garder la hauteur et la ligne). */
export function lettreDepuis(img, trait = 0) {
  let k = nettoyer(encre(img)); if (vide(k)) return ''; k = epaisseur(k, trait); return boite(k) ? garder(k, { x0: 0, y0: 0, x1: k.w, y1: k.h }) : '';
}
const u16 = (...v) => v.flatMap((x) => [(x >> 8) & 255, x & 255]), u32 = (...v) => v.flatMap((x) => [(x >>> 24) & 255, (x >>> 16) & 255, (x >>> 8) & 255, x & 255]);
const pad = (l) => { while (l.length % 4) l.push(0); return l; };
/** Contours en unités de police, calés à gauche avec une petite marge : { polys, av }. */
function placer(s) {
  const polys = lireTrait(s).map((p) => p.map(([x, y]) => [x * HAUT / 1000, LIGNE * HAUT - y * HAUT / 1000])), xs = polys.flat().map((p) => p[0]); if (!xs.length) return null;
  const g = Math.min(...xs), l = Math.max(...xs) - g, m = 45; return { polys: polys.map((p) => p.map(([x, y]) => [Math.round(x - g + m), Math.round(y)])), av: Math.round(l + 2 * m) };
}
/* Tous les points sont « hors courbe » : TrueType arrondit entre deux points, comme le dessin à l'écran. */
function glyf(polys) {
  const pts = polys.flat(), xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), o = [...u16(polys.length, Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys))];
  let n = -1; for (const p of polys) { n += p.length; o.push(...u16(n)); } o.push(...u16(0)); for (let i = 0; i < pts.length; i++) o.push(0);
  let a = 0; for (const x of xs) { o.push(...u16(x - a)); a = x; } a = 0; for (const y of ys) { o.push(...u16(y - a)); a = y; } return { o: pad(o), bb: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
}
const CARRE = [[[60, 0], [60, 600], [360, 600], [360, 0]]];
/** Le fichier de police (Uint8Array), ou null s'il n'y a aucune lettre. `nom` : le nom de la police dans la page. */
export function police(lettres, nom = 'Mon écriture') {
  const gl = [{ cp: [], polys: CARRE, av: 420 }, { cp: [32, 160, 0x202f, 0x2009], polys: null, av: 330 }];
  for (const [c, s] of Object.entries(lettres)) { const p = placer(s); if (p) gl.push({ cp: c === '’' ? [0x2019, 39] : c === '-' ? [45, 0x2011, 0x2013] : [c.codePointAt(0)], ...p }); }
  if (gl.length < 3) return null; gl.sort((a, b) => (a.cp[0] ?? -1) - (b.cp[0] ?? -1));
  const loca = [0], data = []; let bb = [0, -DESCEND, 0, 0], maxP = 0, maxC = 0, maxA = 0; const hmtx = [];
  for (const g of gl) { let lsb = 0; if (g.polys) { const r = glyf(g.polys); for (const v of r.o) data.push(v); lsb = r.bb[0]; bb = [Math.min(bb[0], r.bb[0]), Math.min(bb[1], r.bb[1]), Math.max(bb[2], r.bb[2]), Math.max(bb[3], r.bb[3])]; maxP = Math.max(maxP, g.polys.flat().length); maxC = Math.max(maxC, g.polys.length); } loca.push(data.length); hmtx.push(...u16(g.av, lsb)); maxA = Math.max(maxA, g.av); }
  const map = gl.flatMap((g, i) => g.cp.map((c) => [c, i])).sort((a, b) => a[0] - b[0]), seg = [...map.map(([c, i]) => [c, c, (i - c) & 0xffff]), [0xffff, 0xffff, 1]], n = seg.length, p2 = 2 ** Math.floor(Math.log2(n));
  const sous = [...u16(4, 16 + 8 * n, 0, n * 2, p2 * 2, Math.log2(p2), (n - p2) * 2), ...u16(...seg.map((s) => s[1])), 0, 0, ...u16(...seg.map((s) => s[0])), ...u16(...seg.map((s) => s[2])), ...u16(...seg.map(() => 0))];
  const noms = [[1, nom], [2, 'Regular'], [3, nom], [4, nom], [6, 'MonEcriture']], corps = [], idx = [];
  for (const [id, t] of noms) { const b = [...t].flatMap((c) => u16(c.charCodeAt(0))); idx.push(...u16(3, 1, 0x409, id, b.length, corps.length)); corps.push(...b); }
  const asc = 1150, ys = [asc, -DESCEND & 0xffff];
  const T = {
    'OS/2': [...u16(4, 500, 400, 5, 0, 650, 600, 0, 75, 650, 600, 0, 350, 50, 250, 0), ...new Array(10).fill(0), ...u32(3, 0, 0, 0), 32, 32, 32, 32, ...u16(64, map[0][0], Math.min(0xfffe, map[map.length - 1][0]), asc, -DESCEND, 0, asc, DESCEND), ...u32(1, 0), ...u16(480, 760, 0, 32, 1)],
    cmap: [...u16(0, 1, 3, 1), ...u32(12), ...sous], glyf: data.length ? data : [0], head: [...u32(0x10000, 0x10000, 0, 0x5f0f3cf5), ...u16(11, EM), ...u32(0, 0, 0, 0), ...u16(...bb, 0, 8, 2, 1, 0)],
    hhea: [...u32(0x10000), ...u16(...ys, 0, maxA, 0, 0, bb[2], 1, 0, 0, 0, 0, 0, 0, 0, gl.length)], hmtx, loca: u32(...loca), maxp: [...u32(0x10000), ...u16(gl.length, maxP, maxC, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0)],
    name: [...u16(0, noms.length, 6 + 12 * noms.length), ...idx, ...corps], post: u32(0x30000, 0, 0, 0, 0, 0, 0, 0),
  };
  const tags = Object.keys(T).sort((a, b) => (a < b ? -1 : 1)), nt = tags.length, q = 2 ** Math.floor(Math.log2(nt)), somme = (l) => { let s = 0; for (let i = 0; i < l.length; i += 4) s = (s + (((l[i] << 24) | (l[i + 1] << 16) | (l[i + 2] << 8) | l[i + 3]) >>> 0)) >>> 0; return s; };
  const dir = [...u32(0x10000), ...u16(nt, q * 16, Math.log2(q), nt * 16 - q * 16)], tout = []; let off = 12 + 16 * nt;
  for (const t of tags) { const len = T[t].length, l = pad(T[t]); dir.push(...[...t].map((c) => c.charCodeAt(0)), ...u32(somme(l), off, len)); for (const v of l) tout.push(v); off += l.length; }
  const out = Uint8Array.from([...dir, ...tout].map((v) => v)), h = 12 + 16 * tags.indexOf('head'), at = (out[h + 8] << 24) | (out[h + 9] << 16) | (out[h + 10] << 8) | out[h + 11]; out.set(u32((0xb1b0afba - somme(out)) >>> 0), at + 8); return out;
}
