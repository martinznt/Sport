// scripts/audit/charge.k6.js — test de charge k6 (open source, gratuit). UNIQUEMENT contre un serveur LOCAL démarré par le workflow
// (scripts/audit/serveur-local.mjs). JAMAIS contre le vrai site : le plan gratuit Cloudflare s'arrête à 100 000 requêtes par jour.
// Usage : k6 run -e NIVEAU=50 -e BASE=http://127.0.0.1:8788 -e SESSIONS=/tmp/audit-sessions.json -e SORTIE=dossier scripts/audit/charge.k6.js
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Counter } from 'k6/metrics';

const BASE = __ENV.BASE || 'http://127.0.0.1:8788';
if (!/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(BASE)) throw new Error('Refusé : le test de charge ne vise que le serveur local.');
const NIVEAU = Number(__ENV.NIVEAU || 50), SORTIE = __ENV.SORTIE || '.';
const SESS = JSON.parse(open(__ENV.SESSIONS || '/tmp/audit-sessions.json'));
const limites429 = new Counter('reponses_429_limite_normale');
const conflits409 = new Counter('conflits_donnees_409');
const erreurs5xx = new Counter('erreurs_serveur_5xx');
const part = (p) => Math.max(1, Math.round(NIVEAU * p));
const duree = __ENV.DUREE || '45s';
export const options = {
  scenarios: {
    invites: { executor: 'constant-vus', vus: part(0.6), duration: duree, exec: 'invite' },
    comptes: { executor: 'constant-vus', vus: part(0.3), duration: duree, exec: 'compte' },
    admins: { executor: 'constant-vus', vus: part(0.1), duration: duree, exec: 'admin' },
  },
  thresholds: { erreurs_serveur_5xx: ['count==0'], http_req_duration: ['p(95)<1500'], checks: ['rate>0.99'] },
  summaryTrendStats: ['avg', 'med', 'p(90)', 'p(95)', 'max'],
};
const ip = () => `10.${__VU % 250}.${Math.floor(__ITER / 250) % 250}.${(__VU * 7 + __ITER) % 250}`;
const notes = (r) => { if (r.status === 429) limites429.add(1); if (r.status === 409) conflits409.add(1); if (r.status >= 500) erreurs5xx.add(1); return r; };
const hdr = (session) => ({ headers: { Cookie: session ? `session=${session}` : '', 'CF-Connecting-IP': ip(), 'Content-Type': 'application/json' } });

export function invite() {
  for (const p of ['/', '/boot.js', '/api/health', '/api/version', '/api/global', '/api/auth/me']) {
    const r = notes(http.get(BASE + p, hdr('')));
    check(r, { [`invité ${p} répond`]: (x) => [200, 401, 429].includes(x.status) });
  }
  sleep(0.5 + Math.random());
}
export function compte() {
  // Quelques comptes partagés par plusieurs « appareils » : c'est ce qui crée de vrais conflits d'écriture.
  const s = SESS.utilisateurs[__VU % SESS.utilisateurs.length];
  check(notes(http.get(`${BASE}/api/auth/me`, hdr(s))), { 'session lue': (x) => x.status === 200 });
  check(notes(http.get(`${BASE}/api/items`, hdr(s))), { 'éléments lus': (x) => x.status === 200 || x.status === 429 });
  const w = notes(http.post(`${BASE}/api/items`, JSON.stringify({ changes: [{ c: 'config', id: 'main', u: Date.now(), d: { setupDone: true, tourDone: true, essai: __VU + '-' + __ITER } }] }), hdr(s)));
  check(w, { 'écriture : 200, 409 (conflit annoncé) ou 429': (x) => [200, 409, 429].includes(x.status) });
  sleep(0.5 + Math.random());
}
export function admin() {
  const s = SESS.administrateur;
  for (const p of ['/api/auth/me', '/api/items', '/api/admin/health']) {
    check(notes(http.get(BASE + p, hdr(s))), { [`admin ${p}`]: (x) => [200, 429].includes(x.status) });
  }
  sleep(1);
}

export function handleSummary(data) {
  const m = data.metrics, v = (k, f) => (m[k] && m[k].values && m[k].values[f] !== undefined ? m[k].values[f] : 0);
  const txt = [`# Test de charge k6 — Mes séances — ${NIVEAU} personnes en même temps (serveur LOCAL)`, '',
    `- Requêtes : ${v('http_reqs', 'count')} (${v('http_reqs', 'rate').toFixed(1)} par seconde)`,
    `- Durée d'une réponse : moyenne ${v('http_req_duration', 'avg').toFixed(0)} ms, 95 % sous ${v('http_req_duration', 'p(95)').toFixed(0)} ms, maximum ${v('http_req_duration', 'max').toFixed(0)} ms (1 s = 1000 ms)`,
    `- Erreurs du serveur (5xx) : ${v('erreurs_serveur_5xx', 'count')}`,
    `- Réponses « trop de demandes » (429, limite voulue) : ${v('reponses_429_limite_normale', 'count')}`,
    `- Conflits de données annoncés (409) : ${v('conflits_donnees_409', 'count')}`,
    `- Contrôles réussis : ${(v('checks', 'rate') * 100).toFixed(2)} %`,
    `- Seuils : ${Object.entries(data.metrics).filter(([, x]) => x.thresholds).map(([k, x]) => k + ' ' + Object.entries(x.thresholds).map(([t, r]) => t + (r.ok ? ' ✔' : ' ✘')).join(', ')).join(' ; ')}`, ''].join('\n');
  return { [`${SORTIE}/k6-${NIVEAU}.json`]: JSON.stringify(data, null, 1), [`${SORTIE}/k6-${NIVEAU}.md`]: txt, stdout: txt };
}
