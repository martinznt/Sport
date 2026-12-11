// start.js — 11/12 soir (Martin : « les mêmes aides que dans le site Recettes ») : carte « Pour commencer » de l'Accueil,
// reprise du Livre de recettes (lot B2) : 4 étapes qui se cochent TOUTES SEULES d'après ce que la personne a fait,
// chacune mène au bon endroit ; la carte disparaît quand tout est fait ou si on la masque (retenu par compte).
// Repère : NN/G, « Onboarding Tutorials vs. Contextual Help » (aide liée à l'action, pas un tutoriel à lire).
import { h, raw } from './ui.js';
import { S, ACT, ls, ctx, render } from './state.js';
import { helpLevel } from './helplevel.js';
import { startSteps } from './guidance.js';

const key = () => 'sea:start:' + (S.user?.id || 'guest');
export function startCard(setupDone = false) {
  if (helpLevel(S.settings) === 'none' || ls.get(key(), '')) return '';
  const c = ctx(), steps = startSteps({ setupDone, goals: (c.goals || []).filter((g) => (g.status || 'active') !== 'archived').length, seances: S.seances?.items?.length || 0, history: (c.history || []).length });
  if (steps.every((s) => s.done)) return '';
  const nDone = steps.filter((s) => s.done).length;
  return h`<section class="card stack start-guide" aria-labelledby="start-t" data-start-guide><div class="row between"><h3 id="start-t" style="margin:0">Pour commencer</h3><span class="tiny muted">${nDone} sur ${steps.length}</span></div>
    <ol class="start-list">${steps.map((s) => h`<li class="${s.done ? 'is-done' : ''}" data-step="${s.key}"><span class="start-mark" aria-hidden="true">${s.done ? '✓' : ''}</span>${s.done ? h`<span class="start-lbl">${s.label}<span class="sr-only"> : fait</span></span>` : h`<button class="btn sm" data-act="${s.act}" ${s.id ? raw(`data-id="${s.id}"`) : ''}>${s.label} ›</button>`}</li>`)}</ol>
    <button class="btn sm ghost" data-act="startHide">✕ Masquer</button></section>`;
}
ACT.startHide = () => { ls.set(key(), 'masque'); render(); };
