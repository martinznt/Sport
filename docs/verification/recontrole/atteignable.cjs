const f = process.argv[2], d = require(f);
for (const acc of ['membre', 'admin']) {
  const P = d.accounts[acc]; const fin = (h) => (P[h] ? P[h].final : h);
  const nodes = new Set(Object.keys(P).map(fin));
  const adj = {}; for (const [h, r] of Object.entries(P)) { const k = fin(h); (adj[k] ||= new Set()); r.links.forEach((l) => adj[k].add(fin(l))); }
  const start = ['#/home/dash', '#/progress/summary', '#/library/home', '#/profile/home', '#/settings/main'].map(fin); for (const t of ['#/home','#/progress','#/library','#/profile','#/settings']) delete adj[t]; const depth = {}; const q = [];
  start.forEach((s) => { depth[s] = 0; q.push(s); });
  while (q.length) { const x = q.shift(); for (const y of adj[x] || []) if (!(y in depth)) { depth[y] = depth[x] + 1; q.push(y); } }
  const unreach = [...nodes].filter((n) => !(n in depth));
  const deep = [...nodes].filter((n) => depth[n] > 2).map((n) => n + '(' + depth[n] + ')');
  const byTitle = {}; for (const n of nodes) { const r = Object.entries(P).find(([h]) => fin(h) === n)[1]; (byTitle[r.h1] ||= new Set()).add(n); }
  const dup = Object.entries(byTitle).filter(([t, s]) => s.size > 1 && t).map(([t, s]) => t + ' : ' + [...s].join(', '));
  console.log(`== ${acc} : ${nodes.size} pages distinctes ; non atteintes depuis les 5 onglets : ${unreach.join(', ') || 'aucune'}`);
  console.log('   à plus de 2 touches :', deep.join(', ') || 'aucune');
  console.log('   même titre à plusieurs adresses :', dup.join(' | ') || 'aucun');
}
