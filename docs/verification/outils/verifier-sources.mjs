// Outil V4 (lecture seule) : compare les sources citées dans public/sources.js (auteurs, année, titre) avec PubMed.
// Usage : node verifier-sources.mjs > resultat.json   (nécessite l'accès à eutils.ncbi.nlm.nih.gov)
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const src = fs.readFileSync('public/sources.js', 'utf8');
const entries = [...src.matchAll(/^\s{2}(\w+): \{ authors: '([^']*)', year: (\d{4}), title: '((?:[^'\\]|\\.)*)', journal: '((?:[^'\\]|\\.)*)', url: '([^']*)'/gm)].map((m) => ({ id: m[1], authors: m[2], year: +m[3], title: m[4].replace(/\\'/g, "'"), journal: m[5], url: m[6] }));
const pm = entries.map((e) => ({ ...e, pmid: (e.url.match(/pubmed(?:\.ncbi\.nlm\.nih)?\.(?:gov|nih\.gov)\/(\d+)/) || e.url.match(/\/pubmed\/(\d+)/) || [])[1] })).filter((e) => e.pmid);
const curl = (u) => JSON.parse(execFileSync('curl', ['-sL', '-m', '60', u], { encoding: 'utf8', maxBuffer: 1e8 }));
// Sources sans lien PubMed : on cherche l'article dans PubMed par son DOI, sinon par son titre.
for (const e of entries.filter((q) => !pm.some((x) => x.id === q.id))) {
  const doi = (e.url.match(/(10\.\d{4,9}\/[^\s?#]+)/) || [])[1];
  const term = doi ? `${doi}[AID]` : `${e.title.replace(/[^\p{L}\p{N} ]/gu, ' ').split(/\s+/).slice(0, 12).join(' ')}[Title]`;
  try { const f = curl(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&term=${encodeURIComponent(term)}`); const id = f.esearchresult?.idlist?.[0]; if (id) pm.push({ ...e, pmid: id, trouvéPar: doi ? 'DOI' : 'titre' }); } catch { /* source non trouvée */ }
}
const ids = pm.map((e) => e.pmid).join(',');
const r = curl(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id=${ids}`); // curl : passe par le proxy de l'environnement
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const out = [];
for (const e of entries) {
  const p = e.pmid ? undefined : null; const x = pm.find((q) => q.id === e.id);
  if (!x) { out.push({ id: e.id, url: e.url, verdict: 'lien hors PubMed : non comparé automatiquement' }); continue; }
  const d = r.result?.[x.pmid];
  if (!d) { out.push({ id: e.id, pmid: x.pmid, verdict: 'PMID introuvable dans PubMed' }); continue; }
  const yr = +String(d.pubdate).slice(0, 4), t1 = norm(d.title), t0 = norm(e.title);
  const words = t0.split(' ').filter((w) => w.length > 4), hit = words.filter((w) => t1.includes(w)).length / Math.max(1, words.length);
  const au = norm(e.authors.split(/,| et al/)[0]).split(' ')[0], auOK = (d.authors || []).some((a) => norm(a.name).startsWith(au));
  out.push({ id: e.id, pmid: x.pmid, annéeSite: e.year, annéePubMed: yr, titrePubMed: d.title.slice(0, 110), revue: d.source, recouvrementTitre: Math.round(hit * 100) + ' %', auteurTrouvé: auOK, trouvéPar: x.trouvéPar || 'lien PubMed', verdict: yr === e.year && hit > 0.6 && auOK ? 'conforme' : 'À VÉRIFIER' });
}
console.log(JSON.stringify(out, null, 1));
