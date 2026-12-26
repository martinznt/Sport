// Playwright : « page.waitForFunction(async () => …) » n'attend pas. La promesse rendue compte comme « vrai », donc l'attente
// finit tout de suite (mesuré le 26/12/2026 : 22 ms au lieu de 1,5 s). Les essais continuaient trop tôt et échouaient au hasard.
// Ici, une condition écrite avec async est relue jusqu'à ce que sa RÉPONSE soit vraie ; une erreur dans la condition arrête l'essai.
import * as playwright from 'playwright';

let n = 0;
/** La même condition, sans async pour Playwright : elle lance la vérification, puis rend la réponse au passage suivant. */
export const attendable = (fn) => new Function('arg', `
  const all = (globalThis.__attentes ||= {}), me = (all[${++n}] ||= {});
  if ('error' in me) throw me.error;
  if (me.value) return me.value;
  if (!me.busy) { me.busy = true; Promise.resolve().then(() => (${fn.toString()})(arg)).then((v) => { me.value = v; me.busy = false; }, (e) => { me.error = e; }); }
  return false;`);
const isAsync = (fn) => typeof fn === 'function' && fn.constructor.name === 'AsyncFunction';
const patch = (proto) => {
  if (!proto || proto.waitForFunction.attend) return;
  const orig = proto.waitForFunction;
  proto.waitForFunction = function (fn, ...rest) { return orig.call(this, isAsync(fn) ? attendable(fn) : fn, ...rest); };
  proto.waitForFunction.attend = true;
};
const after = (obj, name, then) => {
  const proto = Object.getPrototypeOf(obj), orig = proto[name]; if (!orig || orig.attend) return;
  proto[name] = async function (...a) { const r = await orig.apply(this, a); then(r); return r; };
  proto[name].attend = true;
};
const onPage = (page) => patch(Object.getPrototypeOf(page));
const onContext = (ctx) => { after(ctx, 'newPage', onPage); ctx.pages().forEach(onPage); };
const onBrowser = (b) => { after(b, 'newContext', onContext); after(b, 'newPage', onPage); };
const { chromium, firefox, webkit } = playwright.default || playwright;
for (const type of [chromium, firefox, webkit]) { after(type, 'launch', onBrowser); after(type, 'launchPersistentContext', onContext); after(type, 'connect', onBrowser); }
