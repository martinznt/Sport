// V7 lot 1 (16/12/2026) — constats C-01 et C-02 de docs/verification/CONSTATS.md : en thème clair, la couleur
// principale doit rester lisible (au moins 4,5 pour 1, règle WCAG 1.4.3) : texte blanc sur un bouton de cette couleur,
// et texte de cette couleur sur le fond de la page. Vaut pour chaque palette, chaque ambiance et chaque couleur choisie.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const full = (h) => (h.length === 4 ? '#' + [...h.slice(1)].map((c) => c + c).join('') : h);
const lum = (h0) => { const h = full(h0); const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const css = readFileSync('public/style.css', 'utf8');
const LIGHT_BG = '#f5f5f7';

test('C-01 : chaque couleur des palettes, en thème clair, est lisible sur blanc et sur le fond', () => {
  const rules = [...css.matchAll(/html\[data-mode=light\]\[data-palette=(\w+)\]\{--accent:(#[0-9a-f]{6})\}/gi)];
  assert.ok(rules.length >= 6, 'les 6 palettes claires sont trouvées');
  assert.ok(rules.some(([, id]) => id === 'gres'), 'la palette « Or » (gres) a sa couleur claire');
  for (const [, id, hex] of rules) {
    assert.ok(ratio(hex, '#ffffff') >= 4.5, `${id} ${hex} : texte blanc sur le bouton ${ratio(hex, '#ffffff').toFixed(2)}`);
    assert.ok(ratio(hex, LIGHT_BG) >= 4.5, `${id} ${hex} : texte sur le fond ${ratio(hex, LIGHT_BG).toFixed(2)}`);
  }
});

test('C-01 : chaque ambiance claire garde une couleur lisible sur blanc et sur son propre fond', () => {
  const rules = [...css.matchAll(/html\[data-vibe=(\w+)\]\[data-mode=light\]\{([^}]*)\}/g)];
  assert.ok(rules.length >= 5, 'les ambiances claires sont trouvées');
  for (const [, vibe, body] of rules) {
    const acc = body.match(/--accent:(#[0-9a-f]{6}|#[0-9a-f]{3})\b/i)?.[1], bg = body.match(/--bg:(#[0-9a-f]{6}|#[0-9a-f]{3})\b/i)?.[1];
    assert.ok(acc && bg, `${vibe} : couleur et fond lus`);
    assert.ok(ratio(acc, '#ffffff') >= 4.5, `${vibe} ${acc} : texte blanc ${ratio(acc, '#ffffff').toFixed(2)}`);
    assert.ok(ratio(acc, bg) >= 4.5, `${vibe} ${acc} : sur le fond ${bg} ${ratio(acc, bg).toFixed(2)}`);
  }
});

// boot.js applique l'apparence avant l'affichage : on l'exécute avec un faux document.
function boot(appearance) {
  const props = {}, root = { dataset: {}, style: { setProperty: (k, v) => { props[k] = v; }, removeProperty: (k) => { delete props[k]; } } };
  const ctx = {
    localStorage: { getItem: () => JSON.stringify(appearance), setItem() {} },
    document: { documentElement: root, querySelector: () => null, addEventListener() {} },
    addEventListener() {}, setTimeout: () => 0, console,
  };
  ctx.window = ctx; ctx.window.matchMedia = () => ({ matches: false, addEventListener() {} });
  vm.runInNewContext(readFileSync('public/boot.js', 'utf8'), ctx);
  return { mode: root.dataset.mode, accent: props['--accent'] };
}

test('C-02 : une couleur choisie à la main reste lisible en thème clair (les 7 couleurs proposées)', () => {
  const PALETTES = [...readFileSync('public/views-settings.js', 'utf8').match(/const COLOR_GROUPS = (\[[\s\S]*?\n\]);/)[1].matchAll(/'(#[0-9a-f]{6})'/gi)].map((m) => m[1]);
  assert.equal(PALETTES.length, 12, 'les 12 couleurs proposées');
  for (const hex of PALETTES) {
    const r = boot({ mode: 'light', vibe: 'nature', accent: hex });
    assert.equal(r.mode, 'light');
    assert.ok(r.accent, `${hex} : couleur appliquée`);
    // Le fond clair le plus foncé du site (ambiance « muscu », #e9e9e9) : lisible là, lisible partout.
    assert.ok(ratio(r.accent, '#e8dfc9') >= 4.5, `${hex} → ${r.accent} sur le kraft le plus foncé`);
    assert.ok(ratio(r.accent, '#e9e9e9') >= 4.5, `${hex} → ${r.accent} : ${ratio(r.accent, '#e9e9e9').toFixed(2)} sur le fond le plus foncé`);
    assert.ok(ratio(r.accent, '#ffffff') >= 4.5, `${hex} → ${r.accent} : texte blanc`);
  }
});

test('C-02 : en thème sombre, la couleur choisie est gardée telle quelle', () => {
  assert.equal(boot({ mode: 'dark', vibe: 'nature', accent: '#d4a056' }).accent, '#d4a056');
  assert.equal(boot({ mode: 'light', vibe: 'nature', accent: '#123456' }).accent, '#123456', 'déjà foncée : inchangée');
});
