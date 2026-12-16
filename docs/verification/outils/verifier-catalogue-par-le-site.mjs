// Étape V4 (lecture seule) : passe CHAQUE séance du catalogue dans « 🔎 Vérifier ma séance » du site lui-même
// (checkSession de public/checksession.js) et compte les remarques. Une séance proposée par le site qui échoue au
// contrôle du site est une incohérence. Usage : node docs/verification/outils/verifier-catalogue-par-le-site.mjs [sortie.json]
import fs from 'node:fs';
import { CATALOG, buildSession } from '../../../public/catalog.js';
import { checkSession } from '../../../public/checksession.js';
const out = process.argv[2]; const par = {}; const detail = [];
for (const e of CATALOG) {
  const r = checkSession(buildSession(e), {});
  const list = (r.items || []).filter((x) => x.level !== 'ok');
  for (const x of list) { const k = `${x.level} · ${x.id} · ${x.title || ''}`; (par[k] = par[k] || []).push(e.id); }
  detail.push({ id: e.id, gen: !!e.gen, remarques: list.map((x) => `${x.level}:${x.id}`) });
}
console.log('séances', CATALOG.length, 'avec au moins une remarque « à regarder » (warn) :', detail.filter((d) => d.remarques.some((x) => x.startsWith('warn'))).length);
for (const [k, l] of Object.entries(par)) console.log(String(l.length).padStart(4), k, '| ex.', l.slice(0, 5).join(', '));
if (out) fs.writeFileSync(out, JSON.stringify({ par, detail }, null, 1));
