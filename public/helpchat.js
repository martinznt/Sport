// helpchat.js — V7 lot 5 (option A de docs/verification/CHAT_IA_ETUDE.md, choisie par Martin) : le chat d'aide répond
// d'abord SANS IA, dans le téléphone, même hors connexion : questions fréquentes de l'aide (déjà écrites et relues,
// modifiables par les administrateurs) et fonctions de l'app (index de la recherche). L'IA n'est appelée qu'ensuite.
// Aucun conseil d'entraînement n'est inventé ici : seules des réponses existantes de l'aide sont reprises, citées.
// Sans DOM, testé (tests/verif-lot5-help.test.mjs).
import { norm } from './finder.js';

const STOP = new Set(('a au aux avec c ca ce ces cette comment d dans de des du elle en est et faire faut fais fait il ils j je l la le les leur lui m ma me mes mon n ne on ou par pas peut peux plus pour pourquoi qu quand que quel quelle quels quelles qui quoi s sa se ses si son sont sur t ta te tes toi ton tu un une veux vais y est-ce '
  + 'changer ajouter modifier pourrais pourrait pourriez donner dire aider passer mettre trouver trouve voir utiliser marche aller avoir etre ai as avez avons es suis sommes etes bien tout tous toute toutes moi nous vous svp merci bonjour salut stp').split(' '));
/** Mots utiles d'une phrase (sans accents ni mots-outils), réduits à leur début pour tolérer pluriels et conjugaisons. */
export const words = (s) => norm(s).split(' ').filter((w) => w.length > 1 && !STOP.has(w)).map((w) => w.slice(0, 6));
const has = (bag, w) => bag.some((x) => x.startsWith(w) || w.startsWith(x));

/** Index de l'aide : questions fréquentes [question, réponse, id] et fonctions { title, sub, keys, to, act }. */
export function helpIndex(faq = [], features = []) {
  const docs = [];
  for (const [q, a, id] of faq) if (q && a) docs.push({ kind: 'faq', title: q, text: a, id: id || q, title_w: words(q), text_w: words(a) });
  for (const f of features) if (f?.title && (f.to || f.act)) docs.push({ kind: 'feature', title: f.title, sub: f.sub || '', to: f.to || '', act: f.act || '', sel: f.sel || '', title_w: words(f.title), text_w: words(`${f.sub || ''} ${f.keys || ''}`) });
  return docs;
}
/** Score d'un document : mots de la question trouvés dans le titre (3) ou le texte (1), et part des mots trouvés. */
function score(doc, q) {
  let s = 0, found = 0;
  for (const w of q) { if (has(doc.title_w, w)) { s += 3; found++; } else if (has(doc.text_w, w)) { s += 1; found++; } }
  return { s, cover: q.length ? found / q.length : 0 };
}
/**
 * Réponse sans IA : la meilleure question fréquente si elle couvre bien la question (au moins la moitié des mots
 * utiles et un mot du titre), et jusqu'à 3 fonctions (une fonction est aussi gardée si tous les mots de la question sont dans ses mots-clés) de l'app où aller. null si rien ne convient : l'IA peut prendre le relais.
 */
export function localAnswer(question, index) {
  const q = [...new Set(words(question))];
  if (!q.length) return null;
  const ranked = index.map((d) => ({ d, ...score(d, q) })).filter((r) => r.cover >= 0.5 && (r.s >= 3 || (r.d.kind === 'feature' && r.cover === 1))).sort((a, b) => b.s - a.s || b.cover - a.cover || a.d.title.length - b.d.title.length);
  // Une réponse écrite n'est reprise que si elle couvre au moins 2 mots utiles sur 3 de la question (sinon : hors sujet).
  const faq = ranked.find((r) => r.d.kind === 'faq' && r.cover >= 2 / 3);
  const links = ranked.filter((r) => r.d.kind === 'feature').slice(0, 3).map((r) => ({ title: r.d.title, sub: r.d.sub, to: r.d.to, act: r.d.act }));
  if (!faq && !links.length) return null;
  return { faq: faq ? { q: faq.d.title, a: faq.d.text, id: faq.d.id } : null, links };
}
