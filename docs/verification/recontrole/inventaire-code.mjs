// V8 : inventaire du code (relançable). Usage : node inventaire-code.mjs <dossier-du-depot> > sortie.json
// Liste : gestionnaires ACT/CHG/INPUT définis, noms data-act utilisés, routes /api citées, routes #/ citées, fichiers.
import fs from 'node:fs'; import path from 'node:path';
const root = process.argv[2];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  if (['.git', 'node_modules', 'docs'].includes(e.name)) return [];
  const p = path.join(d, e.name); return e.isDirectory() ? walk(p) : [p];
});
const files = walk(root).map((p) => path.relative(root, p)).sort();
const code = files.filter((f) => /^(public|server|pages)\/.*\.js$|^worker\.js$|^schema\.js$/.test(f));
const out = { files, defs: {}, used: {}, api: {}, hashes: {} };
const add = (o, k, where) => { (o[k] ||= []).push(where); };
for (const f of code) {
  const lines = fs.readFileSync(path.join(root, f), 'utf8').split('\n');
  lines.forEach((l, i) => {
    const at = `${f}:${i + 1}`;
    for (const m of l.matchAll(/\b(ACT|CHG|INPUT)\.(\w+)\s*=(?!=)/g)) add(out.defs, `${m[1]}.${m[2]}`, at);
    for (const m of l.matchAll(/data-act="(\w+)"/g)) add(out.used, m[1], at);
    for (const m of l.matchAll(/['"`](\/api\/[A-Za-z0-9/_:.-]*)/g)) add(out.api, m[1].replace(/\/$/, ''), at);
    for (const m of l.matchAll(/#\/(home|progress|library|profile|settings)\/([A-Za-z0-9_-]+)/g)) add(out.hashes, `#/${m[1]}/${m[2]}`, at);
  });
}
console.log(JSON.stringify(out));
