// Dicter au lieu d'écrire (26/12/2026, repris du Livre de recettes) : un bouton « Dicter » sous les zones de texte longues.
// La reconnaissance est celle du navigateur (Google sur Android, Apple sur iPhone) : la voix leur est envoyée pour être
// écrite, le site ne reçoit que le texte. Le bouton n'apparaît que si le navigateur sait le faire. Rien n'est enregistré.
import { h, toast } from './ui.js';
import { ACT } from './state.js';

const engine = () => globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition || null;
const ERRORS = {
  'not-allowed': 'Micro refusé : autorise-le pour ce site dans les réglages du navigateur.',
  'service-not-allowed': 'La dictée n’est pas possible dans ce navigateur.',
  'no-speech': 'Je n’ai rien entendu : touche « Dicter » et parle tout de suite.',
  'audio-capture': 'Aucun micro trouvé sur cet appareil.',
  network: 'La dictée a besoin d’Internet.',
};
/** Le texte dicté va à la suite de ce qui est écrit : sur une nouvelle ligne (`lines`), ou après une espace. */
export function joinDictated(before, said, lines = false) {
  const a = String(before || ''), b = String(said || '').trim();
  if (!b) return a;
  const t = lines ? b.charAt(0).toUpperCase() + b.slice(1) : b;
  return !a || /\s$/.test(a) ? a + t : a + (lines ? '\n' : ' ') + t;
}
/** `sel` : la zone de texte, choisie dans le même formulaire ou la même carte. */
export const dictBtn = (sel, { lines = false } = {}) => (engine() ? h`<button type="button" class="btn dict" data-act="dictate" data-for="${sel}" data-lines="${lines ? 1 : ''}" aria-pressed="false">🎙️ <span>Dicter</span></button>` : '');

let now = null; // { rec, btn }
ACT.dictate = (btn) => {
  if (now) { const same = now.btn === btn; try { now.rec.stop(); } catch { /* déjà arrêté */ } if (same) return; }
  const field = document.querySelector(btn.dataset.for), R = engine();
  if (!field || !R) return;
  const rec = new R(), before = field.value, label = btn.querySelector('span'), me = { rec, btn };
  rec.lang = 'fr-FR'; rec.interimResults = true; rec.continuous = false;
  rec.onresult = (e) => {
    if (!field.isConnected) return;
    const said = [...e.results].map((r) => r[0].transcript).join('');
    field.value = joinDictated(before, said, !!btn.dataset.lines).slice(0, field.maxLength > 0 ? field.maxLength : undefined);
    field.dispatchEvent(new Event('input', { bubbles: true }));
  };
  rec.onerror = (e) => { if (e.error !== 'aborted') toast(ERRORS[e.error] || 'Dictée interrompue. Réessaie ou écris ton texte.', 4500); };
  rec.onend = () => {
    if (now === me) now = null;
    btn.setAttribute('aria-pressed', 'false'); label.textContent = 'Dicter';
    if (field.isConnected && field.value !== before) field.dispatchEvent(new Event('change', { bubbles: true }));
  };
  try { rec.start(); now = me; btn.setAttribute('aria-pressed', 'true'); label.textContent = 'J’écoute… toucher pour arrêter'; } catch { toast('La dictée n’est pas possible pour le moment.'); }
};
