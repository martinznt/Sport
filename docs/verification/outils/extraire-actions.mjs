// Outil V1 (lecture seule) : liste les gestionnaires d'actions de l'interface (ACT., SUBMIT., CHG., INPUT.) et les
// endroits où un bouton data-act="…" les appelle, avec le premier texte de bouton trouvé dans le modèle.
// Usage : node docs/verification/outils/extraire-actions.mjs > actions.json
import fs from 'node:fs';
const files = fs.readdirSync('public').filter((f) => f.endsWith('.js'));
const defs = {}, uses = {};
for (const f of files) {
  const lines = fs.readFileSync('public/' + f, 'utf8').split('\n');
  lines.forEach((l, i) => {
    for (const m of l.matchAll(/\b(ACT|SUBMIT|CHG|INPUT)\.([A-Za-z0-9_]+)\s*=/g)) { const k = m[1] + '.' + m[2]; (defs[k] ||= []).push(`public/${f}:${i + 1}`); }
    for (const m of l.matchAll(/data-(act|submit|chg|input)="([A-Za-z0-9_]+)"([^>]*)>([^<]{0,80})/g)) {
      const t = { act: 'ACT', submit: 'SUBMIT', chg: 'CHG', input: 'INPUT' }[m[1]] + '.' + m[2];
      const lab = (m[4] || '').replace(/\$\{[^}]*\}/g, '…').trim();
      (uses[t] ||= []).push({ at: `public/${f}:${i + 1}`, label: lab });
    }
  });
}
const keys = [...new Set([...Object.keys(defs), ...Object.keys(uses)])].sort();
console.log(JSON.stringify(keys.map((k) => ({ cle: k, defs: defs[k] || [], uses: uses[k] || [] })), null, 0));
