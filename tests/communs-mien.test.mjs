/* 25 déc. 2026 : « À ma façon » — lire un dessin et une écriture sur une photo, garder les choix, réunir deux appareils. Même fichier dans Recettes. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../public/mien-trait.js';
import { LETTRES, GRILLE, police, lettreDepuis } from '../public/mien-police.js';
import * as M from '../public/mien.js';
import { tire } from '../public/tirer.js';
import { QUESTIONS, texteAvis } from '../public/avis.js';

const image = (w, h, f) => { const data = new Uint8ClampedArray(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = f(x, y), i = (y * w + x) * 4; data[i] = v[0]; data[i + 1] = v[1]; data[i + 2] = v[2]; data[i + 3] = 255; } return { data, width: w, height: h }; };
const anneau = (cx, cy, r, e, x, y) => Math.abs(Math.hypot(x - cx, y - cy) - r) < e;
const photo = image(200, 200, (x, y) => (anneau(100, 100, 50, 5, x, y) ? [25, 45, 180] : [250 - x * 0.5, 248 - x * 0.5, 240 - x * 0.5])); // ombre à droite

test('un rond au stylo bleu, avec une ombre sur le papier : un bord, un trou, la couleur du stylo', () => {
  const d = T.dessinDepuis(photo, { couleur: true }), p = T.lireTrait(d.d);
  assert.equal(p.length, 2); assert.ok(T.traitOk(d.d)); assert.match(d.c, /^#[0-3][0-9a-f][0-4][0-9a-f][89ab][0-9a-f]$/);
  assert.match(T.chemin(d.d), /^M[\d.]+ [\d.]+Q/); assert.equal(T.dessinDepuis(photo).c, '');
  const xs = p[0].map((q) => q[0]); assert.ok(Math.min(...xs) <= 12 && Math.max(...xs) >= 988, 'recadré au plus près');
});
test('papier vide : rien ; poussières enlevées, point du « i » gardé ; épaisseur', () => {
  assert.equal(T.dessinDepuis(image(120, 120, (x) => [240 - x / 2, 240 - x / 2, 235 - x / 2])), null);
  const i = image(120, 160, (x, y) => ((x > 55 && x < 65 && ((y > 60 && y < 130) || (y > 34 && y < 44))) || (x === 10 && y === 10) ? [20, 20, 20] : [245, 245, 245]));
  assert.equal(T.lireTrait(T.dessinDepuis(i).d).length, 2, 'barre et point');
  const n = (k) => k.m.reduce((a, b) => a + b, 0), k = T.encre(i); assert.ok(n(T.epaisseur(k, 2)) > n(k) && n(T.epaisseur(k, -1)) < n(k)); assert.ok(n(T.epaisseur(k, -30)) > 0, 'jamais effacé');
});
/** Une feuille photographiée de travers : chaque point de la photo est relu dans la feuille plate. */
function feuille(cols, lignes, dessiner, coins = [[60, 40], [560, 70], [530, 800], [30, 770]]) {
  const m = T.FEUILLE.marge + T.FEUILLE.repere / 2, plat = [[m, m], [T.FEUILLE.w - m, m], [T.FEUILLE.w - m, T.FEUILLE.h - m], [m, T.FEUILLE.h - m]], inv = T.redresser(coins, plat), cs = T.cases(cols, lignes);
  return image(600, 850, (x, y) => {
    const [X, Y] = inv(x + 0.5, y + 0.5), fond = 235 - y * 0.08; if (plat.some(([a, b]) => Math.abs(X - a) < 4 && Math.abs(Y - b) < 4)) return [20, 20, 20];
    const i = cs.findIndex((c) => X >= c.x && X < c.x + c.w && Y >= c.y && Y < c.y + c.h); if (i >= 0) { const c = cs[i], u = (X - c.x) / c.w, v = (Y - c.y) / c.h; if (u < 0.02 || v < 0.02) return [170, 170, 170]; if (dessiner(i, u, v)) return [30, 30, 60]; }
    return [fond, fond, fond - 5];
  });
}
test('la planche de 24 cases, prise de travers : les bonnes cases, les vides restent vides', () => {
  const img = feuille(4, 6, (i, u, v) => (i === 0 && Math.abs(u - 0.5) < 0.05 && v > 0.2 && v < 0.8) || (i === 23 && Math.abs(v - 0.5) < 0.05 && u > 0.2 && u < 0.8));
  const l = T.lireFeuille(img, 4, 6, 160).map((c) => T.dessinDepuis(c)); assert.deepEqual(l.map((d, i) => (d ? i : -1)).filter((i) => i >= 0), [0, 23]);
  const large = (d) => { const p = T.lireTrait(d.d).flat(), L = (k) => Math.max(...p.map((q) => q[k])) - Math.min(...p.map((q) => q[k])); return L(0) / L(1); };
  assert.ok(large(l[0]) < 0.35 && large(l[23]) > 3, 'le trait debout reste debout'); assert.equal(T.lireFeuille(photo, 4, 6), null, 'sans les quatre repères : rien n’est deviné');
});
test('l’alphabet : 90 lettres différentes, et un fichier de police bien formé', () => {
  assert.equal(LETTRES.length, GRILLE.cols * GRILLE.lignes); assert.equal(new Set(LETTRES).size, LETTRES.length);
  const l = lettreDepuis(photo), f = police({ a: l, 'é': l, '’': l }, 'Écriture de Zoé'), v = new DataView(f.buffer), n = v.getUint16(4), tags = [];
  assert.equal(v.getUint32(0), 0x10000); let fin = 0;
  for (let i = 0; i < n; i++) { const o = 12 + 16 * i, tag = String.fromCharCode(...f.slice(o, o + 4)), off = v.getUint32(o + 8), len = v.getUint32(o + 12); tags.push(tag); assert.equal(off % 4, 0); assert.ok(off + len <= f.length); fin = Math.max(fin, off + len); let s = 0; if (tag !== 'head') { for (let k = off; k < off + ((len + 3) & ~3); k += 4) s = (s + v.getUint32(k)) >>> 0; assert.equal(s, v.getUint32(o + 4), tag); } }
  assert.deepEqual(tags, ['OS/2', 'cmap', 'glyf', 'head', 'hhea', 'hmtx', 'loca', 'maxp', 'name', 'post']); let t = 0; for (let k = 0; k < f.length; k += 4) t = (t + v.getUint32(k)) >>> 0; assert.equal(t, 0xb1b0afba, 'somme du fichier');
  assert.equal(police({}), null);
});
test('mes choix : rien d’activé au départ, valeurs filtrées, deux appareils réunis', () => {
  const vide = M.sain(null); assert.equal(M.choix(vide, 'main'), 'non'); assert.equal(M.choix(vide, 'moments'), 'non'); assert.equal(M.choix(vide, 'teinte'), 0); assert.equal(M.choix(vide, 'ecriture'), '');
  const d = T.dessinDepuis(photo); let a = M.mettreDessin(null, 'horloge', d, 10), b = M.choisir(M.mettreDessin(null, 'horloge', null, 20), 'main', 'gauche', 5);
  assert.deepEqual(M.reunir(a, b), M.reunir(b, a)); assert.deepEqual(M.dessins(M.reunir(a, b)), [], 'retiré plus tard : reste retiré'); assert.equal(M.choix(M.reunir(a, b), 'main'), 'gauche');
  const sale = M.sain({ dessins: { '../x': d, ok: { d: '<svg onload=1>' } }, choix: { main: { v: 'pied' }, teinte: { v: 999 }, autre: { v: 'https://mechant.example/x' }, pirate: { v: 1 } }, x: 1 }); assert.deepEqual(sale, { dessins: {}, ecritures: {}, choix: {} });
  const u = `https://exemple.workers.dev/ical/${'a'.repeat(43)}.ics`; assert.equal(M.choix(M.choisir(null, 'autre', u, 1), 'autre'), u);
});
test('le moment proposé selon l’heure et ce qui est prévu', () => {
  const m = (o) => M.momentPropose(o).m; assert.equal(m({ heure: 15, encours: true }), 'fais'); assert.equal(m({ heure: 10, prevu: 45 }), 'fais'); assert.equal(m({ heure: 10, prevu: 300 }), 'prepare'); assert.equal(m({ heure: 22 }), 'regarde'); assert.equal(m({ heure: 22, prevu: 20 }), 'fais'); assert.equal(m({ heure: 18 }), 'fais'); assert.equal(m({ heure: 9 }), 'prepare');
});
test('« Tirer la page » : seulement tout en haut, vers le bas, assez loin et presque droit ; coupé par défaut', () => {
  assert.equal(tire({ dx: 5, dy: 80, haut: true }), true); assert.equal(tire({ dx: 5, dy: 80, haut: false }), false, 'page pas tout en haut'); assert.equal(tire({ dx: 0, dy: 30, haut: true }), false, 'trop court');
  assert.equal(tire({ dx: 60, dy: 80, haut: true }), false, 'en travers'); assert.equal(tire({ dx: 0, dy: -90, haut: true }), false, 'vers le haut');
  assert.equal(M.choix(null, 'tirer'), 'non'); assert.equal(M.choix(M.choisir(null, 'tirer', 'oui', 1), 'tirer'), 'oui');
});
test('« Mon avis » : seulement les réponses données, courtes ; vide si rien', () => {
  assert.equal(texteAvis({}), ''); assert.equal(texteAvis({ sert: '   ' }), ''); const t = texteAvis({ trouver: 'Non', manque: 'x'.repeat(900), pirate: 'non' });
  assert.match(t, /^Mon avis sur le site\nTu trouves vite ce que tu cherches \? Non\n/); assert.equal(t.split('\n').length, 3); assert.doesNotMatch(t, /pirate/);
  assert.ok(texteAvis(Object.fromEntries(QUESTIONS.map((q) => [q.cle, 'x'.repeat(900)]))).length <= 2000, 'tient dans un message');
});
