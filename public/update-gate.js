// update-gate.js — mises à jour automatiques, comme dans le Livre de recettes (décision de Martin, 11/12/2026).
// La nouvelle version s'installe toute seule, mais JAMAIS pendant : une séance en cours, la création d'une séance,
// une fenêtre ouverte (formulaire, question), une visite guidée, « Organiser » ou un envoi en cours. Elle attend la
// fin. Logique pure, testée sans navigateur (tests/update-gate.test.mjs).
/** Pages où l'on crée ou écrit : on n'y recharge jamais seul. */
export const WRITING_ROUTE = /^#\/library\/(climbplan|new|edit)(\/|$)/;
/**
 * s : { hash, player, sheetOpen, dialogOpen, touring, organizing, sending, typing, lastInputAgo (ms) }
 * @returns {string[]} raisons d'attendre (vide : moment sûr)
 */
export function updateBlockers(s = {}) {
  const out = [];
  if (s.player) out.push('séance en cours');
  if (WRITING_ROUTE.test(String(s.hash || ''))) out.push('création en cours');
  if (s.sheetOpen) out.push('fenêtre ouverte');
  if (s.dialogOpen) out.push('question ouverte');
  if (s.touring) out.push('visite en cours');
  if (s.organizing) out.push('« Organiser » en cours');
  if (s.sending) out.push('envoi en cours');
  // Revue du 11/12 : un champ en cours de saisie (nom de séance, note, signalement…) ou une frappe il y a moins de 30 s.
  if (s.typing) out.push('saisie en cours');
  if (Number.isFinite(s.lastInputAgo) && s.lastInputAgo < 30000) out.push('saisie récente');
  return out;
}
export const canUpdateNow = (s) => updateBlockers(s).length === 0;
