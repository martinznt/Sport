// tests/theme-carnet.test.mjs — thème « Carnet de montagne » : un seul fichier, contrastes AA, choix de la personne respectés.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ok, done } from './helpers.mjs';

const css = readFileSync(new URL('../public/theme-carnet.css', import.meta.url), 'utf8');
const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
const bloc = (start) => { const i = css.indexOf(start); assert.ok(i >= 0, start); return css.slice(i, css.indexOf('}', i)); };
const val = (b, v) => { const m = new RegExp(`${v}:\\s*(#[0-9a-f]{6})`).exec(b); assert.ok(m, `${v} manquant`); return m[1]; };
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const clair = bloc('html[data-ticket=on][data-mode=light]:not([data-palette=contraste]):not([data-contrast=on]) {');
const clairAccent = bloc('html[data-ticket=on][data-mode=light]:not([data-palette]):not([data-contrast=on]),');
const nuit = bloc('html[data-ticket=on][data-mode=dark]:not([data-tint=marron])');
const nuitAccent = bloc('html[data-ticket=on][data-mode=dark]:not([data-palette]):not([data-contrast=on]),');
const nuitRouge = bloc('html[data-ticket=on][data-mode=dark]:not([data-palette=contraste]):not([data-contrast=on]) {');

console.log('Thème Carnet de montagne');
for (const [nom, b, acc, rouge] of [['clair', clair, clairAccent, clair], ['nuit', nuit, nuitAccent, nuitRouge]]) {
  await ok(`${nom} : texte, discret, accent et rouge lisibles (AA 4,5:1) sur le fond et sur les cartes`, () => {
    for (const fond of ['--bg', '--card', '--card2']) {
      for (const [t, src] of [['--text', b], ['--muted', b], ['--accent', acc], ['--rouge', rouge], ...(nom === 'clair' ? [['--bad', b], ['--ok', b], ['--warn', b], ['--info', b]] : [])]) {
        const r = ratio(val(src, t), val(b, fond));
        assert.ok(r >= 4.5, `${nom} ${t} sur ${fond} : ${r.toFixed(2)}`);
      }
    }
    assert.ok(ratio(val(acc, '--on-accent'), val(acc, '--accent')) >= 4.5, `${nom} texte du bouton principal`);
  });
}
await ok('nuit : fond noir profond', () => assert.ok(lum(val(nuit, '--bg')) < 0.01));
await ok('les choix de la personne gagnent : couleur, coins, contraste fort, mode facile', () => {
  assert.match(css, /\[data-palette\]\):not\(\[data-contrast=on\]\)/);
  assert.match(css, /html\[data-ticket=on\]\[data-radius=soft\]/);
  assert.match(css, /:not\(\[data-easy=on\]\)/);
  assert.ok(!/!important/.test(css));
});
await ok('fichier relié à la page, après carnet.css', () => assert.ok(html.indexOf('/theme-carnet.css') > html.indexOf('/carnet.css')));
await ok('au choix, jamais au départ : seule l’ambiance « Carnet kraft » le pose', () => {
  const boot = readFileSync(new URL('../public/boot.js', import.meta.url), 'utf8');
  assert.match(boot, /if \(a\.vibe === 'kraft'\) root\.dataset\.ticket = 'on'; else delete root\.dataset\.ticket;/);
  assert.ok(!/data-carnet=on/.test(css), 'aucune règle du kraft sur l’aspect de départ');
});
done();

await test('chaque ambiance est proposée une seule fois, en groupes de 7 choix au plus', async () => {
  const src = await (await import('node:fs/promises')).readFile(new URL('../public/views-settings.js', import.meta.url), 'utf8');
  const ids = [...src.match(/export const VIBES = (.*);/)[1].matchAll(/\['(\w+)', '/g)].map((m) => m[1]);
  const groups = [...src.match(/const VIBE_GROUPS = (.*);/)[1].matchAll(/, \[('[^[\]]+)\]\]/g)].map((m) => m[1].match(/\w+/g));
  assert.ok(groups.length >= 2 && groups.every((g) => g.length <= 7)); assert.deepEqual(groups.flat().sort(), [...ids].sort());
});
