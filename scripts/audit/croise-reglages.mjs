// scripts/audit/croise-reglages.mjs — contrôle croisé (Mes séances) : ce qu'une personne peut choisir (Paramètres › Affichage et
// Pendant la séance) comparé à ce que l'administrateur peut mettre « par défaut » pour les nouveaux comptes
// (Administration › Réglages des nouveaux comptes). Tout ce qui manque côté administrateur est listé.
// Lecture seule. Usage : node scripts/audit/croise-reglages.mjs   (code 1 s'il manque quelque chose)
import fs from 'node:fs';
const lire = (f) => fs.readFileSync(new URL('../../public/' + f, import.meta.url), 'utf8');
const st = lire('state.js'), vs = lire('views-settings.js');
const reglages = Object.keys(new Function('return ' + /export const DEFAULT_SETTINGS = (\{.*?\});/.exec(st)[1])());
const apparence = new Function('return ' + /export const APPEAR_KEYS = (\[.*?\]);/.exec(vs)[1])();
// Ce que la carte « Réglages des nouveaux comptes » de l'administrateur propose : les clés de DEF_KEYS et les champs écrits à la main.
const carte = vs.slice(vs.indexOf('function defaultsCard'), vs.indexOf('SUBMIT.defaultsSave'));
const defauts = [...new Set([...(/const DEF_KEYS = (\[.*\]);/.exec(vs) ? [...(/const DEF_KEYS = (\[.*\]);/.exec(vs)[1]).matchAll(/\['(\w+)', '[^']*', \[\[/g)].map((m) => m[1]) : []), ...[...carte.matchAll(/name="(\w+)"/g)].map((m) => m[1]).filter((k) => k !== '${k}')])];
const adminDefauts = new Set([...defauts]);
// Données internes ou personnelles : jamais proposées par défaut.
const INTERNE = new Set(['onboarded', 'avoid', 'lang', 'interfaceMode']);
const manque = [];
for (const k of apparence) manque.push(`Affichage : « ${k} » (choisi par la personne) — pas de valeur par défaut pour l'administrateur`);
for (const k of reglages) if (!INTERNE.has(k) && !adminDefauts.has(k)) manque.push(`Réglage : « ${k} » — pas de valeur par défaut pour l'administrateur`);
console.log(`Choix d'affichage de la personne : ${apparence.length} ; réglages de séance : ${reglages.length} ; que l'administrateur peut mettre par défaut : ${adminDefauts.size}`);
if (manque.length) { console.log('\nMANQUE CÔTÉ ADMINISTRATEUR (' + manque.length + ') :'); for (const m of manque) console.log(' - ' + m); process.exit(1); }
console.log('Aucune différence.');
