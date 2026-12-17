// guidance.js — 11/12 soir : la logique (sans DOM, testée) des aides qui guident : « Pour commencer » (start.js) et
// « Trouver mon objectif » (views-goalfinder.js).
import { suggestedGoals } from './assess.js';

/** Les étapes et leur état (sans DOM : testé). */
export function startSteps({ setupDone = false, goals = 0, seances = 0, history = 0 } = {}) {
  return [
    { key: 'profil', label: 'Dire à l’app qui je suis (2 min)', done: !!setupDone, act: 'setupStart', id: 'quiz' },
    { key: 'objectif', label: 'Trouver mon objectif', done: goals > 0, act: 'goalFinder' },
    { key: 'seance', label: 'Créer ma première séance', done: seances > 0 || history > 0, act: 'newChoose' },
    { key: 'faire', label: 'La faire et la noter', done: history > 0, act: 'libSub', id: 'seances' },
  ];
}
/** Les propositions de l'étape 3 (sans DOM : testées). */
export function finderProposals(c, cfg = {}) {
  const out = suggestedGoals(c, 4).map((g, i) => ({ kind: 'suggested', i, label: g.label, why: g.why }));
  const have = new Set((c.goals || []).filter((g) => (g.status || 'active') === 'active').map((g) => g.type));
  const pw = Math.min(7, Math.max(1, Number(cfg.perWeek) || 3));
  if (!have.has('sessions')) out.push({ kind: 'regular', label: `${pw} séance${pw > 1 ? 's' : ''} par semaine pendant 8 semaines`, why: cfg.perWeek ? `Le rythme que tu as indiqué (${pw} par semaine).` : 'Rythme proposé par défaut, car tu ne l’as pas encore indiqué : change-le ensuite (✎ Modifier).' });
  return out;
}

