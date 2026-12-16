// Outil V1 (lecture seule) : extrait les routes de l'API écrites dans worker.js et server/strava.js.
// Usage : node docs/verification/outils/extraire-routes.mjs > routes.json
import fs from 'node:fs';
const out = [];
const W = fs.readFileSync('worker.js', 'utf8').split('\n');
const ranges = [[410, 920, '/api/', 'principal'], [1695, 1830, '/api/', 'studio'], [2058, 2231, '/api/social/', 'social'], [2231, 2245, '/api/public/', 'public']];
function add(file, line, path, kind, method, zone, txt) { out.push({ file, line, path, kind, method, zone, txt: txt.trim().slice(0, 120) }); }
for (const [a, b, base, zone] of ranges) for (let i = a - 1; i < Math.min(b, W.length); i++) {
  const l = W[i], ctx = [l, W[i + 1] || '', W[i + 2] || ''].join(' ');
  const meth = (ctx.match(/\b(?:m|request\.method) === '(GET|POST|PUT|DELETE|PATCH)'/g) || []).map((s) => s.match(/'(\w+)'/)[1]);
  const mm = [...new Set(l.match(/m === '(\w+)'/) ? [l.match(/m === '(\w+)'/)[1]] : meth.slice(0, 2))].join('/') || '?';
  for (const x of l.matchAll(/\bp === '([^']+)'/g)) add('worker.js', i + 1, x[1].startsWith('/') ? x[1] : base + x[1], 'exacte', mm, zone, l);
  for (const x of l.matchAll(/\bp\.startsWith\('([^']+)'\)/g)) add('worker.js', i + 1, (x[1].startsWith('/') ? x[1] : base + x[1]) + '…', 'préfixe', mm, zone, l);
  for (const x of l.matchAll(/p\.match\(\/\^([^$]*)\$\/\)/g)) add('worker.js', i + 1, (x[1].startsWith('\\/') ? '' : base) + x[1].replaceAll('\\/', '/').replace(/\(\[[^\]]*\][^)]*\)/g, '<id>'), 'motif', mm, zone, l);
}
const S = fs.readFileSync('server/strava.js', 'utf8').split('\n');
S.forEach((l, i) => { const x = l.match(/path === ROOT \+ '([^']+)' && method === '(\w+)'/); if (x) add('server/strava.js', i + 1, '/api/integrations/strava' + x[1], 'exacte', x[2], 'strava', l); });
console.log(JSON.stringify(out, null, 1));
