// v1.js — Sport v1 « pour Martin seul » : quatre sports en vedette (escalade, course, renforcement, musculation).
// La natation et les sports libres (activités personnalisées) sont MASQUÉS, jamais supprimés : l'historique, les
// exercices et les réglages restent dans la base. Tout revient d'un toucher : case « Afficher aussi la natation et les sports libres » (rubrique Mes sports du Profil).
// Fichier pur (aucun accès au navigateur) : utilisé par brain.js, sportprefs.js et les écrans.

/** Les sports de la v1 (identifiants natifs de model.js). « Escalade » = bloc + voie. */
export const V1_SPORTS = ['climbing_boulder', 'climbing_route', 'running', 'conditioning', 'strength'];
/** Sports natifs masqués en v1 (calisthenics reste visible : Martin ne l'a pas cité, à confirmer). */
export const V1_HIDDEN_NATIVE = ['swimming'];
/** Cette activité est-elle masquée en v1 ? `preset` = identifiant natif ('' pour une activité personnalisée). */
export const v1Hides = (preset, showAll = false) => !showAll && (!preset || V1_HIDDEN_NATIVE.includes(preset));
/**
 * Faut-il tout afficher ? `flag` : la case cochée (true) ou décochée (false) par la personne — son choix l'emporte.
 * Case jamais touchée : masqué (décision de Martin du 02/12), SAUF pour un compte dont tous les sports sont natation ou
 * sports libres : sans cette exception, ce membre n'aurait plus aucun sport (le site a d'autres membres).
 * acts : [{ key, preset, archived }]. history et now : gardés pour une règle future (non utilisés aujourd'hui).
 */
export function v1ShowAll(flag, acts = []) {
  if (flag === true || flag === false) return flag;
  const live = acts.filter((a) => a && !a.archived);
  return live.length > 0 && live.every((a) => v1Hides(a.preset || ''));
}
