// appareil.js — réglages « seulement sur cet appareil » (24/12, repris du Livre de recettes) : les réglages suivent le compte
// sur tous les appareils ; un groupe coché ici garde sa valeur sur cet appareil et ne touche plus au compte.
// Sans DOM ni stockage, testé (tests/appareil.test.mjs). dev = { only: {groupe: true}, values: {clé: valeur d'ici}, account: {clé: valeur du compte} }.
export const DEVICE_GROUPS = [
  { id: 'apparence', label: 'Thème, couleurs et taille du texte', keys: [] }, // gardés à part (window.__sea)
  { id: 'sons', label: 'Sons, voix et vibration', keys: ['sound', 'volume', 'soundStyle', 'voice', 'vibration', 'notifSound'] },
  { id: 'ecran', label: 'Écran pendant la séance', keys: ['keepAwake', 'bigMode', 'redMode', 'handsFree'] },
];
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
export const cleanDevice = (d) => ({ only: Object.fromEntries(DEVICE_GROUPS.filter((g) => obj(d?.only)[g.id] === true).map((g) => [g.id, true])), values: { ...obj(d?.values) }, account: { ...obj(d?.account) } });
export const isLocal = (dev, id) => !!cleanDevice(dev).only[id];
const keysOf = (dev) => DEVICE_GROUPS.filter((g) => isLocal(dev, g.id)).flatMap((g) => g.keys);
/** Réglages reçus du compte → [réglages à utiliser ici, appareil mis à jour (valeurs du compte retenues)]. */
export function received(account, dev) {
  const d = cleanDevice(dev), used = { ...account };
  for (const k of keysOf(d)) { d.account[k] = account[k]; if (k in d.values) used[k] = d.values[k]; }
  return [used, d];
}
/** Réglages d'ici → [réglages à envoyer au compte (ses valeurs restent), appareil mis à jour]. */
export function toSend(settings, dev) {
  const d = cleanDevice(dev), body = { ...settings };
  for (const k of keysOf(d)) { d.values[k] = settings[k]; if (d.account[k] === undefined) delete body[k]; else body[k] = d.account[k]; }
  return [body, d];
}
/** Coche ou décoche un groupe → [réglages à utiliser, appareil]. Décoché : le compte reprend la main, sans rien envoyer. */
export function setLocal(settings, dev, id, on) {
  const g = DEVICE_GROUPS.find((x) => x.id === id), d = cleanDevice(dev), used = { ...settings };
  if (!g) return [used, d];
  if (on) { d.only[id] = true; for (const k of g.keys) { d.account[k] = settings[k]; d.values[k] = settings[k]; } }
  else { delete d.only[id]; for (const k of g.keys) { if (d.account[k] !== undefined) used[k] = d.account[k]; delete d.values[k]; delete d.account[k]; } }
  return [used, d];
}
