// scripts/e2e-parties.mjs — les parcours navigateur de « npm run test:e2e », en plusieurs parties.
// La liste reste dans package.json : aucun parcours ne peut être oublié. Chaque partie va jusqu'au bout et donne TOUS les échecs d'un coup.
// Usage : node scripts/e2e-parties.mjs 2/4   (deuxième partie sur quatre)
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export function liste(pkg) { const l = [...String(pkg.scripts['test:e2e']).matchAll(/tests\/[\w-]+\.mjs/g)].map((m) => m[0]); return [...new Set(l)]; }
/** Durées relevées sur GitHub le 25/12 (secondes) ; les autres parcours durent quelques secondes. Sert seulement à équilibrer les parties. */
const LONGS = { 'tests/e2e.mjs': 293, 'tests/creation-ui-essais-e2e.mjs': 248, 'tests/update-activation-e2e.mjs': 89 };
/** Une partie sur n : du plus long au plus court, chaque parcours va dans la partie la moins chargée. */
export function partie(l, i, n) {
  const parts = Array.from({ length: n }, () => ({ s: 0, f: [] })), duree = (f) => LONGS[f] || 7;
  for (const f of [...l].sort((a, b) => duree(b) - duree(a))) { const p = parts.reduce((m, x) => (x.s < m.s ? x : m)); p.f.push(f); p.s += duree(f); }
  return parts[i - 1].f;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const m = /^(\d+)\/(\d+)$/.exec(process.argv[2] || '1/1'); if (!m || +m[1] < 1 || +m[1] > +m[2]) { console.error('Partie attendue : 1/4, 2/4…'); process.exit(2); }
  const fichiers = partie(liste(JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'))), +m[1], +m[2]), rates = [];
  for (const f of fichiers) {
    const t = Date.now(); console.log(`\n── ${f}`);
    const r = spawnSync(process.execPath, ['--no-warnings', f], { stdio: 'inherit', timeout: 9 * 60000, killSignal: 'SIGKILL' });
    const s = Math.round((Date.now() - t) / 1000); if (r.status !== 0) { rates.push(`${f} (${r.error?.code === 'ETIMEDOUT' ? 'bloqué plus de 9 min' : `code ${r.status}`})`); console.log(`✗ ${f} : ÉCHEC après ${s} s`); } else console.log(`✓ ${f} : ${s} s`);
  }
  console.log(`\nPartie ${m[0]} : ${fichiers.length - rates.length} parcours verts sur ${fichiers.length}.`); for (const x of rates) console.log(`ÉCHEC : ${x}`);
  process.exit(rates.length ? 1 : 0);
}
