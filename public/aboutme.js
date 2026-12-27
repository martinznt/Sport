// aboutme.js — S10 : « Ce que le site sait de moi » (Paramètres › Mes données). Tout ce que le compte a enregistré,
// résumé en clair, avec où le modifier. Rien n'est calculé en cachette : on compte et on cite. Sans DOM, testé.
import { fmtQty } from './units.js';
const n = (k, one, many = one + 's') => `${k} ${k > 1 ? many : one}`;
const day = (t) => (t ? new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
/**
 * c : contexte (brain.buildContext) ; extra : { username, seances (nombre), coachProfile (bool|null) }.
 * Renvoie [{ id, title, lines: [texte], to: 'onglet/sous-page' }] ; une rubrique vide dit « rien ».
 */
export function aboutMe(c = {}, extra = {}) {
  const hist = c.history || [], first = hist.length ? Math.min(...hist.map((x) => x.startedAt || Infinity)) : 0;
  const acts = Object.values(c.activities || {}).map((a) => a.label).filter(Boolean);
  const body = c.config?.body || {}, weights = (c.perfs || []).filter((p) => p.metricId === 'body_weight' && !p.unknown).sort((a, b) => (a.date || 0) - (b.date || 0)); // la dernière = la plus récente, quel que soit l'ordre reçu
  const zones = Object.entries(c.config?.main?.avoid || c.settings?.avoid || {}).filter(([, v]) => v).map(([k]) => k);
  const goals = (c.goals || []).filter((g) => g.status !== 'done' && g.status !== 'archived');
  return [
    { id: 'account', title: '👤 Mon compte', to: 'settings/account', lines: [`Nom affiché : ${extra.username || '—'}`, 'Mot de passe : enregistré chiffré (personne ne peut le lire, même les administrateurs).'] },
    { id: 'sessions', title: '🏋️ Mes séances', to: 'library/seances', lines: [n(extra.seances || 0, 'séance enregistrée', 'séances enregistrées'), hist.length ? `${n(hist.length, 'séance faite', 'séances faites')} depuis le ${day(first)}` : 'Aucune séance faite notée.'] },
    { id: 'sports', title: '🧗 Mes sports et lieux', to: 'profile/activities', lines: [acts.length ? `Sports : ${acts.join(', ')}` : 'Aucun sport choisi.', (c.envs || []).length ? `Lieux : ${c.envs.map((e) => e.name).join(', ')}` : 'Aucun lieu décrit.'] },
    { id: 'body', title: '🩺 Mon corps et ma santé', to: 'profile/body', lines: [
      weights.length ? `Poids : ${n(weights.length, 'mesure', 'mesures')}, la dernière ${fmtQty(weights.at(-1).value, 'kg', c.settings)}` : 'Poids : jamais noté.',
      zones.length ? `Zones à ménager : ${n(zones.length, 'zone', 'zones')}` : 'Zones à ménager : aucune.',
      (c.pains || []).length ? `Douleurs notées : ${(c.pains || []).length}` : 'Douleurs notées : aucune.',
      Object.keys(body).length ? 'Profil corporel déclaré (forme, souffle, âge…) : oui' : 'Profil corporel déclaré : non.',
    ] },
    { id: 'goals', title: '🎯 Mes objectifs et performances', to: 'profile/goals', lines: [goals.length ? `${n(goals.length, 'objectif en cours', 'objectifs en cours')}` : 'Aucun objectif en cours.', `${n((c.perfs || []).length, 'performance notée', 'performances notées')}`, `${n((c.ascents || []).length, 'bloc ou voie noté', 'blocs ou voies notés')}`] },
    { id: 'ai', title: '🤖 Ce qui part vers une IA', to: 'settings/data', lines: [
      'Rien n’est envoyé à une IA sans que tu le demandes (bouton de l’assistant).',
      extra.coachProfile === true ? 'Le résumé de ton profil est joint quand tu écris à l’assistant (case cochée dans l’assistant).' : extra.coachProfile === false ? 'Le résumé de ton profil n’est PAS joint quand tu écris à l’assistant.' : 'Résumé du profil joint à l’assistant : réglé dans la fenêtre de l’assistant.',
      'Séance express, vérification de séance, repas et unités : calculés sur ton téléphone, sans IA.',
    ] },
    { id: 'where', title: '📍 Où sont mes données', to: 'settings/data', lines: ['Sur ton téléphone (pour marcher hors connexion) et sur le serveur du site (Cloudflare) pour les retrouver sur un autre appareil.', '« 📥 Exporter » ci-dessus télécharge tout dans un fichier que tu gardes.'] },
  ];
}
