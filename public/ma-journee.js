// ma-journee.js — quatre endroits qui se servent des outils communs avec Recettes (25/12/2026) : « Ma journée » (C05), « Mon année » (C08),
// l'accueil selon le moment (C07) et le repas autour de la séance (C04).
import { h, toast } from './ui.js';
import { S, ACT, CHG, api, ls, item, itemsOf, getSeance, go, ctx } from './state.js';
import { agendaEvents, shiftDay } from './agenda.js';
import { expressSports } from './express-core.js';
import { programStatus } from './program.js';
import { ACTIVITIES } from './model.js';
import { entryActivity } from './brain.js';
import { activeProgram } from './views-program.js';
import { canResume, playerSnapshotKey } from './live.js';
import { DESSINS, EMOJI } from './traits-data.js';
import { monterJournee } from './journee-ui.js';
import { cleJour, heure, jourDe } from './journee.js';
import { monterAffiche } from './affiche.js';
import { monterAccueil } from './accueil.js';
import { deuxPlats, heureRepas, seanceAvant, versRecettes, champ } from './repas.js';
import { bloc, changer, monEtat } from './ma-facon.js';

const debutDe = (jour, h24) => new Date(`${jour}T${h24}:00`);
/** Ce qui est prévu ou fait dans Sport entre deux jours, au format de « Ma journée ». */
export function prevuIci(de, a) {
  const prevu = agendaEvents(S.events, de, a).filter((e) => !['cancelled', 'missed'].includes(e.meta?.status)).map((e) => {
    const debut = e.time ? debutDe(e.on, e.time) : jourDe(e.on), fait = e.meta?.status === 'done' || e.completed;
    return { id: e.id, titre: e.title || 'Activité', debut, fin: e.time ? new Date(+debut + (e.meta?.minutes || 60) * 6e4) : debut, entier: !e.time, fait, href: '#/home/cal', seance: fait ? null : getSeance(e.sessionId), event: e.sourceId, on: e.on, minutes: e.meta?.minutes || 60 };
  });
  const p = activeProgram(), prog = (p ? programStatus(p, S.history).list : []).filter((s) => s.date >= de && s.date <= a && s.status !== 'done' && s.status !== 'missed').map((s) => ({ id: `pg:${s.i}`, titre: s.name || s.title || p.name || 'Programme', debut: jourDe(s.date), fin: jourDe(s.date), entier: true, fait: false, href: '#/home/cal' }));
  // Ce qui a été fait sans être prévu : visible aussi, à son heure.
  const faits = S.history.filter((x) => !x.data?.agenda?.eventId).filter((x) => { const j = cleJour(new Date(x.startedAt)); return j >= de && j <= a; }).map((x) => ({ id: `h:${x.id}`, titre: x.sessionName || 'Séance', debut: new Date(x.startedAt), fin: new Date(x.startedAt + (x.durationSeconds || 0) * 1000), entier: false, fait: true, href: '#/progress/history' }));
  return [...prevu, ...prog, ...faits];
}
const aujourd = () => cleJour(new Date());

export const vJournee = () => bloc('journee', (boite) => monterJournee(boite, {
  site: 'Sport', autreSite: 'Recettes', ici: prevuIci, etat: monEtat, changer, dire: (t) => toast(t), cle: `sea:agenda-autre:${S.user?.id || ''}`, ajouter: '#/home/cal',
  ouAutre: 'Dans Recettes, ouvre la même page « Ma journée » et touche « Copier l’adresse de l’agenda Recettes ». Colle-la ici.',
  lien: async () => { if (S.user?.guest) throw new Error('Il faut un compte pour avoir une adresse d’agenda : en mode invité, ton planning reste sur cet appareil.'); try { return (await api('POST', '/api/mien/agenda')).url; } catch (e) { throw new Error(e.offline ? 'Il faut Internet pour créer l’adresse.' : e.message); } },
}));

/* ───── Mon année ───── */
const COULEURS = ['#8c5a22', '#2f6f4f', '#2b5f8a', '#a13d3d', '#6a4a8c', '#7a6a1f', '#1f6f78'];
function moments() {
  const c = ctx(), acts = Object.keys(ACTIVITIES), photos = new Map(); for (const m of itemsOf('media')) if (m.hasPhoto && m.ref && !photos.has(m.ref)) photos.set(m.ref, m.id);
  return S.history.filter((x) => x.startedAt <= Date.now()).map((x) => {
    const act = entryActivity(x, c), nom = EMOJI[String((c.activities[act] || ACTIVITIES[act])?.emoji || '').replace(/\uFE0F/g, '')] || EMOJI[String((c.activities[act] || ACTIVITIES[act])?.emoji || '').replace(/\uFE0F/g, '').split('\u200D')[0]] || 'dumbbell', ph = photos.has(x.id) ? item('photo', photos.get(x.id))?.data : null;
    return { id: x.id, at: new Date(x.startedAt), titre: x.sessionName || 'Séance', secondes: x.durationSeconds || 0, poids: (x.durationSeconds || 0) / 1800 + (x.data?.rpe || 0) + (x.data?.note ? 2 : 0) + (ph ? 4 : 0), couleur: COULEURS[Math.max(0, acts.indexOf(act)) % COULEURS.length], photo: ph || null,
      formes: () => { const t = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); t.innerHTML = DESSINS[nom]; return [...t.children]; } };
  });
}
export const vAnnee = () => bloc('annee', (boite) => monterAffiche(boite, {
  items: moments, etat: monEtat, changer, vide: 'Rien à montrer pour l’instant : l’affiche se remplit avec les séances que tu enregistres.', ajouter: ['Voir mes séances', '#/library/home'],
  mots: (an) => { const l = moments().filter((x) => x.at.getFullYear() === an), hh = Math.round(l.reduce((t, x) => t + x.secondes, 0) / 3600); return { titre: 'Mon année de sport', bilan: `${l.length} séance${l.length > 1 ? 's' : ''}${hh ? `, ${hh} heure${hh > 1 ? 's' : ''} d’entraînement` : ''}` }; },
}));

/* ───── L'accueil selon le moment ───── */
const enCours = () => { const id = S.user?.id ?? null, k = playerSnapshotKey(id), s = k ? ls.get(k, null) : null; return !S.player && canResume(s, Date.now(), id) ? s : null; };
const suite = () => prevuIci(aujourd(), shiftDay(aujourd(), 7)).filter((e) => !e.fait && (e.entier || e.debut > Date.now() - 18e5)).sort((a, b) => a.debut - b.debut);
const quand = (e) => `${cleJour(e.debut) === aujourd() ? '' : `${e.debut.toLocaleDateString('fr-FR', { weekday: 'long' })} `}${e.entier ? 'dans la journée' : heure(e.debut)}`;
export const vMoment = () => bloc('moment', (boite) => {
  const m = monterAccueil(boite, {
    etat: monEtat, changer, encours: () => !!enCours(), prevu: () => { const e = suite().find((x) => !x.entier); return e ? Math.round((e.debut - Date.now()) / 6e4) : null; },
    contenu: {
      fais: () => {
        const s = enCours(), e = suite().find((x) => cleJour(x.debut) === aujourd()), vues = new Set(e?.seance ? [e.seance.id] : []);
        const recentes = S.history.map((x) => (x.sessionId ? getSeance(x.sessionId) : null)).filter((x) => x && !vues.has(x.id) && vues.add(x.id)).slice(0, 2);
        return { gros: [s ? { t: `Reprendre : ${s.s.name}`, d: `exercice ${s.i + 1} sur ${s.s.exercises.length}`, href: '#/play/reprendre' } : null, e ? { t: e.titre, d: quand(e), href: e.seance ? `#/play/${e.seance.id}/${e.event}/${e.on}` : e.href } : null, ...recentes.map((x) => ({ t: x.name, d: 'refaire', href: `#/play/${x.id}` })), { t: 'Préparer une séance', href: '#/library/climbplan' }].filter(Boolean), vide: '' };
      },
      prepare: () => ({ gros: [...suite().slice(0, 3).map((e) => ({ t: e.titre, d: quand(e), href: e.href })), { t: 'Planifier', d: 'dans le planning', href: '#/home/cal' }, { t: 'Je mange à telle heure', d: 'quelle séance avant ?', href: '#/home/repas' }] }),
      regarde: () => { const noms = new Map(S.history.map((x) => [x.id, x.sessionName])), l = itemsOf('media').filter((x) => x.hasPhoto).sort((a, b) => b.date - a.date).map((x) => ({ src: item('photo', x.id)?.data, t: x.note || noms.get(x.ref) || 'Photo', href: '#/progress/journal' })).filter((x) => x.src).slice(0, 6); return { photos: l, gros: [{ t: 'Mes progrès', href: '#/progress/summary' }, { t: 'Mon année', d: 'une affiche à imprimer', href: '#/progress/annee' }] }; },
    },
  });
  return { redessine: m.dessine, quitter: m.quitter };
});

/* ───── Le repas et la séance ───── */
const VERS = { climbing_boulder: 'escalade', climbing_route: 'escalade', strength: 'force', conditioning: 'force', calisthenics: 'force', running: 'endurance', swimming: 'endurance' };
const intensite = (e) => (e.meta?.light ? 'douce' : 'moyenne');
/** Sous une séance prévue avec une heure : quoi manger avant et après, et le livre de recettes déjà rempli. */
export function repasDe(e) {
  if (!e.time || ['cancelled', 'missed'].includes(e.meta?.status)) return ''; const debut = debutDe(e.on, e.time), minutes = e.meta?.minutes || 60; if (+debut + minutes * 6e4 < Date.now() - 3 * 36e5) return '';
  const lien = versRecettes({ activite: VERS[e.meta?.activityId || getSeance(e.sessionId)?.sport] || '', minutes, intensite: intensite(e), debut });
  return h`<details class="how mini repas-de"><summary>🍽 Quoi manger autour</summary><ul class="clean tight small">${deuxPlats({ debut, minutes }).map((x) => h`<li><b>${x.m === 'avant' ? 'Avant' : 'Après'} :</b> ${x.t} <span class="muted">(${x.quand})</span></li>`)}</ul><a class="btn sm" href="${lien}" target="_blank" rel="noopener" data-vers-recettes>Voir dans Recettes</a></details>`;
}
/** Après « Enregistrer » : le repas d'après, dans Recettes. */
export const repasApres = () => h`<a class="btn sm" href="${versRecettes({ activite: VERS[entryActivity(S.history[0] || {}, ctx())] || '', minutes: Math.round((S.history[0]?.durationSeconds || 0) / 60), moment: 'apres' })}" target="_blank" rel="noopener" data-vers-recettes>🍽 Quoi manger après, dans Recettes</a>`;
export function vRepas() {
  const demande = heureRepas(S.param), t = demande || (() => { const d = new Date(); d.setHours(20, 0, 0, 0); if (d < new Date()) d.setDate(d.getDate() + 1); return d; })(), r = seanceAvant(t), acts = expressSports(ctx().activities).map((k) => [k, ctx().activities[k] || ACTIVITIES[k] || {}]);
  return h`<div class="card stack"><label>Je mange à<input type="datetime-local" data-change="repasHeure" value="${champ(t)}"></label><p role="status" data-repas-dit>${r.dit}</p>
    ${r.minutes ? h`<p class="small"><b>Quelle séance ?</b></p><div class="chips">${acts.map(([k, a]) => h`<button type="button" class="btn" data-act="repasSeance" data-id="${k}" data-min="${r.minutes}" data-doux="${r.intensite === 'douce' ? 1 : 0}">${a.emoji || ''} ${a.label || k}</button>`)}</div><p class="tiny muted">La séance se prépare pour ${r.minutes} min. Tu peux tout changer ensuite.</p>` : ''}</div>`;
}
CHG.repasHeure = (el) => { if (heureRepas(el.value)) go('home', 'repas', el.value); else toast('Choisis une date dans les 40 jours.', 3000, 'bad'); };
ACT.repasSeance = async (el) => { const { openWizard } = await import('./views-climbplan.js'); openWizard({ sport: el.dataset.id, minutes: Number(el.dataset.min), forme: el.dataset.doux === '1' ? 'tired' : '' }); };
