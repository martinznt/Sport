// views-mots.js — les mots du sport à toucher (24/12) : dans les fiches d'exercice, les séances prêtes et la séance en
// cours, chaque mot technique est coloré et souligné ; le toucher ouvre son explication par-dessus, sans quitter la page.
// Chacun peut les masquer (Paramètres › Affichage › Unités, mots et langue) ; l'administrateur peut fermer la fonction.
import { h, toast } from './ui.js';
import { S, ACT, CHG, saveSettings, render } from './state.js';
import { isOff } from './access.js';
import { findMots, searchMots, MOT_BY_ID, MOT_GROUPS, MOT_SOURCES } from './mots.js';

export const motsOn = () => S.settings?.mots !== false && !isOff('termes') && !S.textMode;
// Seulement les textes qui expliquent un exercice ou une séance ; jamais un bouton, un lien, un champ ni l'administration.
const WHERE = '#sheet [data-mots], #player .cues, #main [data-mots]', SKIP = 'button,a,label,summary,select,input,textarea,[data-mot],svg,.chip';

export function markMots() {
  if (!motsOn()) return;
  for (const box of document.querySelectorAll(WHERE)) {
    if (box.dataset.motsVus) continue;
    box.dataset.motsVus = '1';
    const seen = new Set(), whole = box.textContent, walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), nodes = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) if (n.textContent.trim().length > 2 && !n.parentElement.closest(SKIP) && !n.parentElement.closest('h1,h2,h3,b')) nodes.push(n);
    for (const node of nodes) {
      const text = node.textContent, found = findMots(text, { whole, seen }); if (!found.length) continue;
      const parts = []; let pos = 0;
      for (const f of found) {
        if (f.start > pos) parts.push(text.slice(pos, f.start));
        const el = document.createElement('span'), word = text.slice(f.start, f.end);
        Object.assign(el, { className: 'mot', role: 'button', tabIndex: 0, textContent: word }); el.dataset.mot = f.id;
        el.setAttribute('aria-haspopup', 'dialog'); el.setAttribute('aria-label', `${word} : voir l’explication`);
        parts.push(el); pos = f.end;
      }
      if (pos < text.length) parts.push(text.slice(pos));
      node.replaceWith(...parts);
    }
  }
}
export function unmarkMots() {
  for (const el of document.querySelectorAll('[data-mot]')) el.replaceWith(el.textContent);
  for (const el of document.querySelectorAll('[data-mots-vus]')) { delete el.dataset.motsVus; el.normalize(); }
}
const links = (keys) => keys.map((k) => { const [t, by, url] = MOT_SOURCES[k]; return h`<li><a href="${url}" target="_blank" rel="noopener noreferrer">${t}</a>, ${by}</li>`; });
const explanation = (t) => h`<p>${t.what}</p><h3>Comment faire</h3>${t.how.length > 1 ? h`<ol>${t.how.map((x) => h`<li>${x}</li>`)}</ol>` : h`<p>${t.how[0]}</p>`}
  <p class="mot-tip">💡 <span>${t.tip}</span></p>
  <details class="how mini"><summary>D’où ça vient</summary>${t.def.length ? h`<ul class="small">${links([...new Set([...t.def, ...(t.tips || [])])])}</ul>` : ''}${t.tips ? '' : h`<p class="tiny muted">${t.def.length ? 'Le sens du mot vient de ces sources. Les gestes et l’astuce sont de la pratique de terrain.' : 'Explication de pratique de terrain, sans source écrite.'}</p>`}</details>`;

/** Fenêtre à part (dialog) : elle s'ouvre au-dessus d'une fiche ou de la séance en cours sans la fermer. */
function dialog(html, label) {
  document.getElementById('mot-dlg')?.remove();
  const d = document.createElement('dialog'), back = document.activeElement; d.id = 'mot-dlg'; d.setAttribute('aria-label', label); d.innerHTML = html.s;
  d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-mot-close]')) d.close(); });
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); d.close(); } }); // sinon Échap fermerait aussi la fiche dessous
  const parti = () => d.close(); addEventListener('hashchange', parti); // changer de page ferme la fenêtre : elle ne reste jamais par-dessus la suivante
  d.addEventListener('close', () => { removeEventListener('hashchange', parti); d.remove(); if (back?.isConnected) back.focus({ preventScroll: true }); });
  document.body.append(d); d.showModal(); d.scrollTop = 0; return d;
}
export function openMot(id) {
  const t = MOT_BY_ID.get(id); if (!t) return;
  const d = dialog(h`<div class="stack"><span class="kicker">Mot du sport</span><h2 style="margin:0">${t.name}</h2>${explanation(t)}
    <button type="button" class="btn pri" data-mot-close autofocus>Compris</button>
    <div class="grid2"><button type="button" class="btn sm" data-mot-all>📖 Tous les mots</button><button type="button" class="btn sm" data-mot-hide>Ne plus souligner</button></div></div>`, t.name);
  d.querySelector('[data-mot-all]').addEventListener('click', () => { d.close(); openMots(); });
  d.querySelector('[data-mot-hide]').addEventListener('click', () => { d.close(); S.settings.mots = false; saveSettings(); unmarkMots(); toast('Mots masqués. Pour les revoir : Paramètres › Affichage › Unités, mots et langue.', 6000); });
}
export function openMots() {
  const d = dialog(h`<div class="stack"><h2 style="margin:0">Les mots du sport</h2><input type="search" placeholder="Un mot : arquée, seuil, tempo…" aria-label="Chercher un mot" autocomplete="off"><div data-mot-list></div><button type="button" class="btn" data-mot-close>Fermer</button></div>`, 'Les mots du sport');
  const input = d.querySelector('input'), box = d.querySelector('[data-mot-list]');
  const draw = () => { const f = searchMots(input.value); const list = f.length ? h`${MOT_GROUPS.map(([g, title]) => { const l = f.filter((t) => t.g === g); return l.length ? h`<h3>${title}</h3>${l.map((t) => h`<details class="how" data-mot-item="${t.id}"><summary>${t.name}</summary>${explanation(t)}</details>`)}` : ''; })}` : h`<p class="small muted">Aucun mot trouvé. Essaie avec moins de lettres.</p>`; box.innerHTML = list.s; };
  input.addEventListener('input', draw); draw();
}
ACT.motsOpen = openMots;
const open = (e) => { const el = e.target instanceof Element ? e.target.closest('[data-mot]') : null; if (!el || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); e.stopPropagation(); openMot(el.dataset.mot); };
document.addEventListener('click', open, true); document.addEventListener('keydown', open, true);
// Fiches, pages et séance en cours se redessinent souvent : on repasse après chaque dessin, une seule fois par image.
let queued = false;
new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; markMots(); }); } }).observe(document.body, { childList: true, subtree: true });
/** Réglage (Affichage › Unités, mots et langue). */
export const motsSetting = () => (isOff('termes') ? '' : h`<div class="card stack" data-choice-group="mots"><h3>Mots du sport expliqués</h3><label class="chk"><input type="checkbox" data-change="mots" name="mots" ${S.settings.mots !== false ? 'checked' : ''}> Souligner les mots techniques (les toucher ouvre l’explication)</label><button type="button" class="btn sm" data-act="motsOpen">📖 Voir tous les mots du sport</button></div>`);
CHG.mots = (el) => { S.settings.mots = el.checked; saveSettings(); if (!el.checked) unmarkMots(); render(); };
