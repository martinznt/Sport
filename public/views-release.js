// views-release.js — 17/12/2026 (Martin) : la nouvelle version attend l'accord de l'admin. Administration › Données et
// sauvegardes › « 🚀 Mises en ligne » : ce qui est en ligne, la version prête (changements, tests), « Mettre en ligne »
// et « Annuler la dernière mise en ligne ». Le serveur vérifie tout (rôle Technique, tests réussis, bonne version).
import { h, openSheet, ask, toast, fmtDateTime, skeleton } from './ui.js';
import { S, ACT, api, render, accountToken, accountMatches } from './state.js';
import { adminShows } from './admin-pages.js';
import { ANCIENNES } from './news.js';
import { bothUnits } from './units.js';

const CI = { ok: ['✅', 'Tests réussis'], running: ['⏳', 'Tests en cours'], failed: ['❌', 'Tests échoués : ne pas mettre en ligne'], none: ['❔', 'Aucun test trouvé'] };
const TEST = { ok: ['✅', 'Réussis'], running: ['⏳', 'En cours'], failed: ['❌', 'Échoués'], blocked: ['⚠️', 'Pas lancés par GitHub'], cancelled: ['❔', 'Arrêtés'] };
const KIND = { publish: '🚀 Mise en ligne', rollback: '↩️ Annulation' };

async function loadRelease() {
  const token = accountToken(), admin = S.admin;
  try { const r = await api('GET', '/api/admin/release'); if (!accountMatches(token) || S.admin !== admin) return; admin.release = r; admin.releaseError = ''; followTests(r); }
  catch (e) { if (!accountMatches(token) || S.admin !== admin) return; admin.release = false; admin.releaseError = e.offline ? 'Connexion requise pour voir les versions.' : e.message; }
  if (adminShows('release')) render();
}

function setupCard(repo) {
  return h`<div class="card flat stack" data-release-setup><b>Une étape à faire une fois</b>
    <p class="small">Pour décider ici des mises en ligne, le site a besoin d’une clé GitHub secrète. Elle est gratuite et ne sert qu’à ce dépôt.</p>
    <ol class="small"><li>Sur GitHub : Settings › Developer settings › Fine-grained tokens › Generate new token.</li>
      <li>Dépôt : seulement <b>${repo}</b>. Droits : <b>Contents : Read and write</b> et <b>Actions : Read-only</b>. Mets une date d’expiration.</li>
      <li>Dans Cloudflare : Workers &amp; Pages › seances-entrainement › Settings › Variables and Secrets › Add : type <b>Secret</b>, nom <b>RELEASE_TOKEN</b>, valeur = la clé.</li></ol>
    <p class="tiny muted">La clé reste chez Cloudflare : elle n’est jamais envoyée aux téléphones ni affichée.</p></div>`;
}

/** « Tests » : un lien par test actuel. Sans la clé ou si GitHub ne répond pas : le lien vers la page des tests. */
function testsCard(r) {
  const list = r.tests || [];
  return h`<div class="card flat stack" data-release-tests><b>Tests</b>
    ${list.length ? h`<div class="setmenu">${list.map((t) => { const [ic, txt] = TEST[t.state] || TEST.cancelled; return h`<a class="setrow" href="${t.url}" target="_blank" rel="noopener" data-test-state="${t.state}"><span class="grow"><b>${t.pr ? `Demande n° ${t.pr}` : 'Dernière version fusionnée'}</b>${t.title ? h`<small>${t.title}</small>` : ''}<small>${ic} ${txt}${t.at ? ` · lancés le ${fmtDateTime(t.at)}` : ''}</small></span><span class="chev">›</span></a>`; })}</div>`
      : h`<p class="small muted">${!r.configured ? 'Avec la clé, les tests en cours s’affichent ici.' : r.tests ? 'Aucun test récent.' : 'GitHub ne donne pas la liste pour le moment.'}</p>`}
    ${list.some((t) => t.state === 'running') ? h`<p class="tiny muted">Cette page se met à jour toute seule pendant les tests.</p>` : ''}
    ${list.some((t) => t.state === 'blocked') ? h`<p class="tiny muted">« Pas lancés » : GitHub n’a démarré aucun test, le plus souvent parce que sa limite gratuite est atteinte.</p>` : ''}
    <a class="btn sm" href="https://github.com/${r.repo}/actions/workflows/tests.yml" target="_blank" rel="noopener" data-tests-all>Tous les tests sur GitHub</a></div>`;
}
/** Pendant des tests : relecture chaque minute, seulement si la page est affichée. */
let again = 0;
function followTests(r) {
  clearTimeout(again); if (!r?.tests?.some((t) => t.state === 'running')) return;
  again = setTimeout(() => { if (!document.querySelector('[data-release-tests]')) return; if (document.hidden || S.admin.releaseBusy) followTests(S.admin.release); else loadRelease(); }, 60000);
}

/** Ligne d'état de l'Administration : [rien à faire ?, adresse, titre, détail]. */
export function releaseState() {
  if (S.admin.release === undefined) { S.admin.release = null; loadRelease(); }
  const r = S.admin.release, n = r?.next;
  return [!n && !!r, 'release', 'Mises en ligne', r === null ? 'Lecture…' : !r ? 'Lecture impossible' : !r.configured ? 'À relier à GitHub' : n ? `Nouvelle version prête : ${n.short}` : `À jour · version ${r.live.short}`];
}
/** Les anciennes mises à jour, en quelques grosses étapes, sans visite (28/12, demande de Martin). Lisibles même sans réseau. */
const oldUpdates = () => h`<section class="card stack" data-old-updates><button class="btn" data-act="oldUpdates">📒 Anciennes mises à jour (${ANCIENNES.length})</button></section>`;
ACT.oldUpdates = () => openSheet(h`<div class="stack" data-old-list><h2>📒 Anciennes mises à jour</h2>${ANCIENNES.slice().reverse().map((g) => h`<div class="card flat upd" data-group="${g.id}"><span class="kicker">Jusqu’à la version ${g.upTo}</span><h3>${bothUnits(g.title, S.settings)}</h3><p class="small">${bothUnits(g.why, S.settings)}</p><ul class="small">${g.points.map((p) => h`<li>${bothUnits(p, S.settings)}</li>`)}</ul></div>`)}<button class="btn" data-act="closeSheet">Fermer</button></div>`);
export const vRelease = () => h`${releaseCard()}${oldUpdates()}`;
function releaseCard() {
  if (S.admin.release === undefined) { S.admin.release = null; loadRelease(); }
  const r = S.admin.release, busy = S.admin.releaseBusy;
  const head = h`<div class="row between"><h3>🚀 Mises en ligne</h3><button class="btn sm" data-act="releaseReload">Actualiser</button></div>
    <p class="small">Une nouvelle version n’arrive sur le site que quand tu appuies sur « Mettre en ligne ». Tu reçois une notification quand elle est prête et testée.</p>`;
  if (r === null) return h`<section class="card stack">${head}${skeleton(2)}</section>`;
  if (!r) return h`<section class="card stack">${head}<p class="err small">${S.admin.releaseError || 'Lecture impossible.'}</p></section>`;
  const hist = r.history?.length ? h`<details class="how mini"><summary>Historique (${r.history.length})</summary><ul class="clean tight small">${r.history.map((e) => h`<li>${KIND[e.kind] || e.kind} · ${fmtDateTime(e.at)} · ${e.from} → <b>${e.to}</b>${e.by ? ` · ${e.by}` : ''}${e.kind === 'publish' && e.from ? h` <button class="btn sm ghost" data-act="releaseBackTo" data-id="${e.from}">Revenir à ${e.from}</button>` : ''}</li>`)}</ul></details>` : '';
  if (!r.configured) return h`<section class="card stack" data-release>${head}${setupCard(r.repo)}${testsCard(r)}${hist}</section>`;
  const n = r.next, ci = n ? CI[n.ci] || CI.none : null;
  const gh = `https://github.com/${r.repo}`;
  const links = h`<div class="row wrapf small" data-release-links><a href="${gh}/pulls" target="_blank" rel="noopener">🔗 Demandes à fusionner (GitHub)</a>${n ? h` · <a href="${gh}/compare/${r.live.sha}...${n.sha}" target="_blank" rel="noopener">🔗 Voir ces changements</a> · <a href="${gh}/commit/${n.sha}/checks" target="_blank" rel="noopener">🔗 Tests de cette version</a>` : ''}</div>`;
  return h`<section class="card stack" data-release>${head}
    <div class="card flat"><b>En ligne maintenant</b><p class="small">Version ${r.live.short}${r.live.date ? ` · ${fmtDateTime(r.live.date)}` : ''}</p></div>
    ${n ? h`<div class="card flat stack" data-release-next><b>Nouvelle version prête : ${n.ahead} changement${n.ahead > 1 ? 's' : ''}</b>
        <p class="small">${ci[0]} ${ci[1]} · version ${n.short}</p>
        ${n.changes?.length ? h`<ul class="clean tight small">${n.changes.map((c) => h`<li>• ${c.title}</li>`)}</ul>` : ''}
        <button class="btn pri" data-act="releasePublish" data-id="${n.sha}" ${n.ci !== 'ok' || busy ? 'disabled' : ''}>${busy === 'publish' ? 'Mise en ligne…' : '🚀 Mettre en ligne'}</button>
        ${n.ci !== 'ok' ? h`<p class="tiny muted">Le bouton s’active quand les tests sont réussis.</p>` : ''}</div>`
      : h`<p class="small muted" data-release-none>Aucune nouvelle version en attente : le site est à jour.</p>`}
    ${testsCard(r)}
    ${links}
    ${r.canRollback ? h`<button class="btn" data-act="releaseRollback" ${busy ? 'disabled' : ''}>${busy === 'rollback' ? 'Annulation…' : `↩️ Annuler la dernière mise en ligne (revenir à ${r.rollbackTo})`}</button>` : ''}
    <p class="tiny muted">Après un choix, le vrai site change en quelques minutes (Cloudflare reconstruit la version).</p>
    ${hist}</section>`;
}

async function run(kind, body, okMsg) {
  S.admin.releaseBusy = kind; render();
  try { const out = await api('POST', '/api/admin/release/' + kind, body); toast(okMsg(out), 6000); }
  catch (e) { toast(e.offline ? 'Connexion requise.' : e.message, 6000); }
  S.admin.releaseBusy = ''; S.admin.release = null; loadRelease();
}
ACT.releaseReload = () => { S.admin.release = null; S.admin.releaseError = ''; loadRelease(); };
ACT.releasePublish = async (el) => {
  if (!(await ask('Mettre cette version en ligne pour tout le monde ?', { ok: 'Mettre en ligne', detail: 'Le site change en quelques minutes. Tu pourras l’annuler ensuite.' }))) return;
  run('publish', { sha: el.dataset.id }, (o) => `Mise en ligne lancée : ${o.from} → ${o.to}.`);
};
ACT.releaseRollback = async () => {
  if (!(await ask('Annuler la dernière mise en ligne ?', { ok: 'Annuler la mise en ligne', danger: true, detail: 'Le site revient à la version d’avant en quelques minutes. La version annulée reste prête : tu pourras la remettre en ligne plus tard.' }))) return;
  run('rollback', {}, (o) => `Annulation lancée : retour à ${o.to}.`);
};
ACT.releaseBackTo = async (el) => {
  if (!(await ask(`Revenir à la version ${el.dataset.id} ?`, { ok: 'Revenir à cette version', danger: true, detail: 'Le site revient à cette version en quelques minutes.' }))) return;
  run('rollback', { to: el.dataset.id }, (o) => `Retour lancé : version ${o.to}.`);
};
