// scripts/audit/lighthouse-resume.mjs — lit les rapports Lighthouse (*.report.json d'un dossier), compare aux seuils
// (scripts/audit/seuils-lighthouse.json) et écrit un résumé lisible (résumé GitHub + fichier). Sort avec le code 1 si un seuil est manqué
// (le workflow continue quand même : le résultat reste visible).
// Usage : node scripts/audit/lighthouse-resume.mjs <dossier des rapports> <fichier résumé .md>
import fs from 'node:fs';
import path from 'node:path';
const dossier = process.argv[2] || 'lighthouse', sortie = process.argv[3] || path.join(dossier, 'resume-lighthouse.md');
const seuils = JSON.parse(fs.readFileSync(new URL('./seuils-lighthouse.json', import.meta.url), 'utf8'));
const NOMS = { performance: 'Performance', accessibility: 'Accessibilité', 'best-practices': 'Bonnes pratiques' };
const md = ['# Lighthouse (profil mobile) — notes sur 100', '', '| Page | ' + Object.values(NOMS).join(' | ') + ' | Verdict |', '|---|' + Object.keys(NOMS).map(() => '---|').join('') + '---|'];
let manque = 0;
for (const f of fs.readdirSync(dossier).filter((x) => x.endsWith('.report.json')).sort()) {
  const r = JSON.parse(fs.readFileSync(path.join(dossier, f), 'utf8'));
  const cases = [], rates = [];
  for (const k of Object.keys(NOMS)) {
    const note = r.categories?.[k]?.score;
    if (note == null) { cases.push('n/d'); rates.push(NOMS[k] + ' (non mesurée)'); continue; }
    cases.push(Math.round(note * 100) + (note < seuils[k] ? ' ✘' : ' ✔'));
    if (note < seuils[k]) rates.push(`${NOMS[k]} ${Math.round(note * 100)} < ${Math.round(seuils[k] * 100)}`);
  }
  if (rates.length) manque++;
  md.push(`| ${f.replace('.report.json', '')} | ${cases.join(' | ')} | ${rates.length ? 'sous le seuil : ' + rates.join(', ') : 'ok'} |`);
}
md.push('', `Seuils : ${Object.entries(seuils).filter(([k]) => NOMS[k]).map(([k, v]) => `${NOMS[k]} ≥ ${Math.round(v * 100)}`).join(', ')}. ${seuils._note}`, '');
fs.writeFileSync(sortie, md.join('\n'));
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md.join('\n'));
console.log(md.join('\n'));
process.exit(manque ? 1 : 0);
