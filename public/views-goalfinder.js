// views-goalfinder.js — 11/12 soir (Martin : « que l'utilisateur se fasse guider pour trouver ses objectifs ») :
// « 🧭 Trouver mon objectif » en 3 étapes courtes, dans une seule fenêtre, avec le moins possible à remplir.
//  1. Ce que tu veux (les envies déjà cochées sont reprises) ;
//  2. Ton point de départ : les tests utiles pour ces envies (facultatifs, guidés un par un) ;
//  3. Les objectifs précis possibles, calculés depuis TES valeurs (assess.js › suggestedGoals) + la régularité
//     (d'après le nombre de séances par semaine déjà dit) ; un toucher pour en ajouter un, rien n'est ajouté seul.
// Repères : NN/G « Wizards » (étapes numérotées, ordre fixe, retour possible) et « The Power of Defaults »
// (pré-remplir avec ce que l'app sait déjà) ; aucune cible inventée sans valeur mesurée.
import { h, chip, openSheet, closeSheet, toast, buzzOk, meter } from './ui.js';
import { S, ACT, ctx, item, putItem, go } from './state.js';
import { uid } from './shared.js';
import { SKILLS } from './model.js';
import { guidedTests } from './assess.js';
import { finderProposals } from './guidance.js';
import { GOALS, INTENT_OF } from './views-setup.js';

const envies = () => { const m = item('config', 'main') || {}; return m.goals || (m.goal ? [m.goal] : []); };
const gf = () => (S.gf ||= { step: 1 });
const perWeek = () => Math.min(7, Math.max(1, Number(item('config', 'main')?.perWeek) || 3));
const head = (n, title) => h`<div class="row between"><span class="tiny muted">Étape ${n} sur 3</span><button class="btn sm ghost" data-act="closeSheet">Fermer</button></div>${meter((n / 3) * 100, '', 'Étapes')}<h2 style="margin:0">${title}</h2>`;

function step1() {
  const cur = envies();
  return h`<div class="stack">${head(1, 'Qu’est-ce que tu veux ?')}<p class="small muted">Coche ce qui te motive (plusieurs possibles). Tu pourras changer plus tard.</p>
    <div class="chips">${GOALS.map(([k, l]) => chip(cur.includes(k), l, `data-act="gfToggle" data-id="${k}"`))}</div>
    <button class="btn pri big" data-act="gfStep" data-id="2" ${cur.length ? '' : 'disabled'}>Continuer ›</button>
    ${cur.length ? '' : h`<p class="tiny muted">Choisis au moins une envie pour continuer.</p>`}</div>`;
}
function step2() {
  const tests = guidedTests(ctx());
  return h`<div class="stack">${head(2, 'Ton point de départ')}
    ${tests.length ? h`<p class="small">Pour te proposer des cibles justes, l’app a besoin de ${tests.length} repère${tests.length > 1 ? 's' : ''} : ${tests.map((t) => t.label).join(', ')}.</p>
      <button class="btn pri big" data-act="gfTests">▶ Faire les tests guidés (${tests.length})</button><p class="tiny muted">Un test à la fois : comment le faire, puis ta valeur. « Je ne sais pas » est toujours possible. Échauffe-toi avant les tests d’effort.</p>
      <button class="btn" data-act="gfStep" data-id="3">Plus tard : voir les objectifs possibles ›</button>`
    : h`<p class="small ok-t">✓ L’app connaît déjà tes repères pour ces envies.</p><button class="btn pri big" data-act="gfStep" data-id="3">Voir les objectifs possibles ›</button>`}
    <button class="btn sm ghost" data-act="gfStep" data-id="1">‹ Retour</button></div>`;
}
function step3() {
  const c = ctx(), list = finderProposals(c, item('config', 'main') || {}), cur = envies();
  const skills = cur.includes('figure') ? Object.entries(SKILLS).slice(0, 6) : [];
  return h`<div class="stack">${head(3, 'Tes objectifs possibles')}<p class="small muted">Calculés depuis tes valeurs : touche « ＋ » pour en ajouter un. Rien n’est ajouté sans ton choix.</p>
    <div class="card flat" style="padding:0">${list.map((p) => h`<div class="item"><div class="grow"><b class="small">${p.label}</b><div class="tiny muted">${p.why}</div></div><button class="btn sm pri" data-act="gfAdd" data-k="${p.kind}" data-i="${p.i ?? ''}">＋ Ajouter</button></div>`)}</div>
    ${!list.some((p) => p.kind === 'suggested') ? h`<p class="tiny muted">Sans mesure, l’app ne devine pas de chiffre à atteindre : fais les tests (étape 2) pour avoir des cibles chiffrées.</p>` : ''}
    ${skills.length ? h`<span class="kicker">Une figure ?</span><div class="chips">${skills.map(([id, s]) => chip(false, `${s.emoji} ${s.label}`, `data-act="goalNewSkill" data-id="${id}"`))}</div>` : ''}
    <div class="grid2"><button class="btn" data-act="goalNew">🎯 Je choisis moi-même</button><button class="btn" data-act="goalWrite">✍️ Avec mes mots</button></div>
    <div class="row between"><button class="btn sm ghost" data-act="gfStep" data-id="2">‹ Retour</button><button class="btn" data-act="gfDone">✓ Terminé</button></div></div>`;
}
const draw = () => { const s = gf().step; openSheet(s === 1 ? step1() : s === 2 ? step2() : step3()); };
ACT.goalFinder = () => { S.gf = { step: envies().length ? 2 : 1 }; if (S.gf.step === 2 && !guidedTests(ctx()).length) S.gf.step = 3; draw(); };
ACT.gfStep = (el) => { gf().step = Number(el.dataset.id) || 1; draw(); };
ACT.gfToggle = (el) => {
  const m = item('config', 'main') || {}, cur = new Set(envies()), k = el.dataset.id;
  if (cur.has(k)) cur.delete(k); else cur.add(k);
  const goals = [...cur].slice(0, 8);
  putItem('config', 'main', { ...m, goals, goal: goals[0] || '', intent: INTENT_OF[goals[0]] || '' }); draw();
};
// Après les tests guidés (fenêtre « Tests »), on revient à l'étape 3 pour voir les cibles calculées.
ACT.gfTests = () => { S.gfAfterTests = true; ACT.bilanRun(); };
ACT.gfAdd = (el) => {
  if (el.dataset.k === 'suggested') { ACT.bilanGoal({ dataset: { i: el.dataset.i } }); draw(); return; }
  const n = perWeek(), d = new Date(); d.setDate(d.getDate() + 56);
  putItem('goal', 'g-' + uid().slice(0, 12), { status: 'active', startedAt: Date.now(), type: 'sessions', target: n * 8, deadline: d.toLocaleDateString('en-CA'), label: `${n} séance${n > 1 ? 's' : ''} par semaine pendant 8 semaines` });
  buzzOk(); toast('Objectif ajouté'); draw();
};
ACT.gfDone = () => { S.gf = null; closeSheet(); go('profile', 'goals'); };
