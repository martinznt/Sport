// views-impact.js — Paramètres › Mes données › Énergie et eau. 24/12, comme dans le Livre de recettes : ce que le site a fait depuis
// 12 mois, traduit en énergie et en eau avec une fourchette et ses sources. Des totaux du site : aucun compte n'est suivi.
import { h, skeleton } from './ui.js';
import { S, ACT, api, render } from './state.js';
import { impactOf, fmtWh, fmtL, equivalents, SOURCES } from './impact.js';

const nf = (n, d = 0) => Number(n || 0).toLocaleString('fr-FR', { maximumFractionDigits: d });
const sum = (list) => list.reduce((o, m) => { o.req += m.req; o.mb += m.mb; for (const [k, u] of Object.entries(m.ai)) { const c = o.ai[k] || { calls: 0, in: 0, out: 0 }; o.ai[k] = { calls: c.calls + u.calls, in: c.in + u.in, out: c.out + u.out }; } return o; }, { ai: {}, req: 0, mb: 0 });
const card = (title, id, c) => {
  const r = impactOf(c), calls = Object.values(c.ai).reduce((n, u) => n + u.calls, 0), eq = equivalents(r.wh.mid).filter((e) => e.n >= 0.05 && e.n <= 5000).slice(0, 2);
  return h`<div class="card stack" data-impact="${id}"><h3>${title}</h3>
    <div class="grid2"><div class="stat"><b>${fmtWh(r.wh.mid)}</b><span>d’énergie, entre ${fmtWh(r.wh.low)} et ${fmtWh(r.wh.high)}</span></div><div class="stat"><b>${fmtL(r.water.mid)}</b><span>d’eau, entre ${fmtL(r.water.low)} et ${fmtL(r.water.high)}</span></div></div>
    <ul class="clean tight small"><li>Assistant : ${nf(calls)} réponse${calls > 1 ? 's' : ''}, environ ${fmtWh(r.parts.ai.mid)}</li><li>Serveur : ${nf(c.req)} demande${c.req > 1 ? 's' : ''}, environ ${fmtWh(r.parts.server.mid)}</li><li>Réseau : ${nf(c.mb, 1)} Mo envoyés, environ ${fmtWh(r.parts.network.mid)}</li></ul>
    ${eq.length ? h`<p class="small muted">Pour comparer : ${eq.map((e) => `${nf(e.n, e.n < 1 ? 2 : 1)} ${e.label}`).join(', ou ')}.</p>` : ''}</div>`;
};
export async function loadImpact() { S.impact = { busy: true }; try { S.impact = { data: await api('GET', '/api/impact') }; } catch (e) { S.impact = { error: e.offline ? 'Cette page a besoin d’Internet.' : e.message }; } render(); }
ACT.impactRetry = loadImpact;
export function vImpact() {
  const x = S.impact; if (!x) { setTimeout(loadImpact, 0); return skeleton(); } if (x.busy) return skeleton();
  if (x.error) return h`<div class="card stack"><p>${x.error}</p><button class="btn" data-act="impactRetry">Réessayer</button></div>`;
  const { months, accounts } = x.data, now = new Date().toISOString().slice(0, 7), first = months.at(-1)?.month;
  return h`<div class="stack" data-one-unit><p class="small muted">Ce que le site a fait pour tout le monde (${nf(accounts)} compte${accounts > 1 ? 's' : ''}), traduit en énergie et en eau. Ce sont des estimations, pas des mesures. Rien n’est noté par personne.</p>
    ${months.length ? h`${card('Ce mois-ci', 'mois', sum(months.filter((m) => m.month === now)))}${card(`Depuis ${new Date(`${first}-15T12:00:00Z`).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}`, 'annee', sum(months))}` : h`<div class="card"><p>Le compteur vient de commencer : reviens dans quelques jours.</p></div>`}
    <div class="card stack"><h3>Réduire l’impact</h3><ul class="clean tight small"><li>Créer une séance « Pas à pas », « Express » ou du jour ne fait appel à aucune IA.</li><li>Le chat cherche d’abord dans l’aide de l’app ; l’assistant ne sert qu’ensuite, si tu le demandes.</li><li>Sans Internet, l’app utilise ce qui est déjà sur ton appareil.</li></ul></div>
    <div class="card stack"><h3>Méthode et sources</h3><p class="small">Le site compte les réponses de l’assistant (et leur longueur), les demandes au serveur et les données envoyées. Pas comptés : ton téléphone, la fabrication du matériel et la construction du site. L’eau est celle qui refroidit les centres de données. Les demandes sont comptées par paquets : quelques-unes peuvent manquer.</p>
      <ul class="clean tight tiny">${SOURCES.map((s) => { const t = s.neutral || s.title; return s.url ? h`<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${t}</a></li>` : h`<li>${t}</li>`; })}</ul></div></div>`;
}
