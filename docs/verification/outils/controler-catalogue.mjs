// Étape V4 (lecture seule) : contrôle de TOUTES les séances du catalogue avec les fonctions du site lui-même.
// Usage (racine du dépôt) : node docs/verification/outils/controler-catalogue.mjs [sortie.json]
// Contrôles (plan §8.1) : durée annoncée = somme des étapes (estimateur du site sessionMinutes), échauffement et
// retour au calme, exercice en double, exercice plus difficile que le niveau annoncé, séries / repos plausibles,
// sources connues, exercices connus.
import fs from 'node:fs';
import { CATALOG, buildSession } from '../../../public/catalog.js';
import { byId } from '../../../public/library.js';
import { SOURCES } from '../../../public/sources.js';
import { sessionMinutes } from '../../../public/engine.js';

const out = process.argv[2];
const r = { total: CATALOG.length, faites_main: 0, generees: 0, ids_doubles: [], source_inconnue: [], exo_inconnu: [], sans_source: [],
  duree: [], sans_echauffement: [], sans_retour_calme: [], exo_double: [], niveau_exo: [], series_hors: [], repos_court_force: [], tableau: [] };
const vus = new Set();
for (const e of CATALOG) {
  if (e.gen) r.generees++; else r.faites_main++;
  if (vus.has(e.id)) r.ids_doubles.push(e.id); vus.add(e.id);
  if (!e.sources?.length) r.sans_source.push(e.id);
  for (const k of e.sources || []) if (!SOURCES[k]) r.source_inconnue.push(`${e.id} : ${k}`);
  const libs = e.ex.map((x) => [x, byId(x.libId)]);
  for (const [x, l] of libs) if (!l) r.exo_inconnu.push(`${e.id} : ${x.libId}`);
  const s = buildSession(e), calc = sessionMinutes(s);
  const ecart = calc - e.minutes, rel = e.minutes ? Math.abs(ecart) / e.minutes : 1;
  r.tableau.push({ id: e.id, annonce: e.minutes, calcule: calc, ecart });
  if (rel > 0.25 && Math.abs(ecart) >= 5) r.duree.push({ id: e.id, annonce: e.minutes, calcule: calc, ecart });
  const blocks = s.exercises.map((x) => x.block);
  if (!blocks.includes('warmup')) r.sans_echauffement.push(`${e.id} (${e.minutes} min)`);
  if (!blocks.includes('cool')) r.sans_retour_calme.push(`${e.id} (${e.minutes} min)`);
  const ids = e.ex.map((x) => x.libId), dbl = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dbl.length) r.exo_double.push(`${e.id} : ${[...new Set(dbl)].join(', ')}`);
  for (const [x, l] of libs) {
    if (!l) continue;
    if ((l.minLevel || 0) > e.level) r.niveau_exo.push(`${e.id} (niveau ${e.level}) : ${l.id} demande le niveau ${l.minLevel}`);
    if (!(x.sets >= 1 && x.sets <= 10)) r.series_hors.push(`${e.id} : ${l.id} ${x.sets} séries`);
    if (l.mode !== 'time' && !x.block && (l.group === 'jambes' || l.group === 'tirer' || l.group === 'pousser') && l.kind !== 'run' && x.sets > 1 && x.rest < 30) r.repos_court_force.push(`${e.id} : ${l.id} repos ${x.rest} s`);
  }
}
const resume = Object.fromEntries(Object.entries(r).map(([k, v]) => [k, Array.isArray(v) ? v.length : v]));
console.log(JSON.stringify(resume, null, 1));
if (out) fs.writeFileSync(out, JSON.stringify(r, null, 1));
