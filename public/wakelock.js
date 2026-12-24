// wakelock.js — garder l'écran allumé (chrono et séance), et le dire clairement si le téléphone refuse (24/12, repris du
// Livre de recettes). W3C, Screen Wake Lock API : le navigateur peut refuser (batterie faible, page cachée, trop ancien).
export const SCREEN_MAY_SLEEP = 'L’écran peut s’éteindre pendant la séance : ce téléphone ne permet pas de le garder allumé. Touche l’écran de temps en temps.';
/** → { lock, message } ; message vide quand tout va bien. */
export async function keepScreenOn(nav) {
  if (typeof nav?.wakeLock?.request !== 'function') return { lock: null, message: SCREEN_MAY_SLEEP };
  try { const lock = await nav.wakeLock.request('screen'); return lock ? { lock, message: '' } : { lock: null, message: SCREEN_MAY_SLEEP }; }
  catch { return { lock: null, message: SCREEN_MAY_SLEEP }; }
}
