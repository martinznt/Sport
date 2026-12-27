// tests/ma-facon-e2e.mjs — 25/12/2026 : « À ma façon » (dessins, écriture, photos, une main, accueil), « Ma journée », le repas et la séance,
// « Mon année ». Vrais écrans à 360 px. La planche et la feuille d'écriture sont dessinées puis relues comme de vraies photos.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { makeEnv, startServer } from './server.mjs';
import { Client } from './helpers.mjs';

const env = makeEnv({}); const moi = new Client(env); await moi.register('MaFacon');
const srv = await startServer(env), browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : {});
let count = 0; const step = async (name, fn) => { await fn(); count++; console.log('  ✓', name); };
const serveur = async () => (await moi.get('/api/mien')).data.etat;
async function attendre(f, quoi) { for (let i = 0; i < 60; i++) { if (await f()) return; await new Promise((r) => setTimeout(r, 150)); } assert.fail(quoi); }
const ICS = (j) => ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT', 'UID:r1', `DTSTART:${j}T183000`, `DTEND:${j}T191500`, 'SUMMARY:Pétrir la pâte', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
try {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' }), p = await ctx.newPage(), errors = []; let coupe = false;
  await ctx.route('https://livre-de-recettes.martin-zannet22.workers.dev/**', (r) => (coupe ? r.abort() : r.fulfill({ status: 200, contentType: 'text/calendar', headers: { 'Access-Control-Allow-Origin': '*' }, body: ICS(jour.replace(/-/g, '')) })));
  p.setDefaultTimeout(9000); p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(srv.base); await p.click('[data-act=authPick][data-id=login]'); await p.fill('[name=username]', 'MaFacon'); await p.fill('[name=password]', 'motdepasse1'); await p.click('form[data-submit=login] [type=submit]');
  await p.waitForSelector('nav.tabs'); await p.waitForFunction(async () => (await import('/state.js')).S.loaded);
  const jour = await p.evaluate(async () => { const { S, putItem } = await import('/state.js'); putItem('config', 'main', { setupDone: true, tourDone: true, asked: ['acts', 'place', 'minutes', 'perWeek', 'goal', 'avoid'] }); S.settings.helpLevel = 'expert'; return new Date().toLocaleDateString('en-CA'); });
  const aller = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(120); }, large = async (n) => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `débordement : ${n}`), shot = (n, o = {}) => (process.env.SHOTS ? p.screenshot({ path: `${process.env.SHOTS}/${n}.png`, ...o }) : null);
  const image = async (f, arg) => ({ name: 'photo.png', mimeType: 'image/png', buffer: Buffer.from((await p.evaluate(f, arg)).split(',')[1], 'base64') });

  await step('le sommaire : rien n’est changé d’avance, chaque page tient dans l’écran', async () => {
    await aller('#/settings/display'); await p.click('[data-act=dispBand][data-id=dMien]'); await p.waitForSelector('[data-mien]'); assert.equal(await p.locator('[data-mien]').count(), 5); await shot('mien');
    assert.deepEqual(await serveur(), { dessins: {}, ecritures: {}, choix: {} }); assert.deepEqual(await p.evaluate(() => ['data-une-main', 'data-teinte', 'data-ecriture'].filter((a) => document.documentElement.hasAttribute(a))), []);
    for (const k of ['dessins', 'ecriture', 'photos', 'main', 'moments']) { await aller('#/settings/dMien'); await p.click(`[data-mien="${k}"]`); await p.waitForSelector(`[data-co-page="${k}"]`); await large(k); await shot(`mien-${k}`); }
  });
  await step('mon dessin remplace celui du site (onglets et textes), se garde sur le compte, s’enlève avec « Annuler »', async () => {
    await aller('#/settings/dMien/dessins'); const f = await image(() => { const c = document.createElement('canvas'); c.width = 400; c.height = 400; const x = c.getContext('2d'); x.fillStyle = '#f4f1e8'; x.fillRect(0, 0, 400, 400); x.strokeStyle = '#1d3c9c'; x.lineWidth = 14; x.strokeRect(90, 120, 220, 160); return c.toDataURL('image/png'); });
    for (const k of ['menu-home', 'camera']) { await p.click(`[data-co-dessin="${k}"]`); await p.waitForSelector(`[data-co-un="${k}"]`); await p.setInputFiles('[data-co-fichier="dessin-choisir"]', f); await p.waitForSelector('[data-co-garder]'); await p.check('[data-co-couleur]'); await p.click('[data-co-garder]'); }
    assert.match(await p.locator('nav.tabs svg[data-ic=home] path').getAttribute('fill'), /^#/); await attendre(async () => Object.keys((await serveur()).dessins).length === 2, 'dessins envoyés'); await shot('dessin');
    await aller('#/settings/dMien'); await p.waitForSelector('sea-e[data-t=camera]'); assert.match(await p.locator('sea-e[data-t=camera]').first().evaluate((e) => e.style.getPropertyValue('--trait') + e.style.backgroundColor), /evenodd.*rgb\(/s);
    await p.reload(); await p.waitForFunction(() => document.querySelector('nav.tabs svg[data-ic=home] path')?.getAttribute('fill')); await aller('#/settings/dMien/dessins'); await p.click('[data-co-dessin="menu-home"]'); await p.click('[data-co-enlever]');
    assert.equal(await p.locator('nav.tabs svg[data-ic=home] path').getAttribute('fill'), null); await p.click('[data-co-annuler]'); assert.match(await p.locator('nav.tabs svg[data-ic=home] path').getAttribute('fill'), /^#/);
  });
  await step('la feuille imprimée, remplie et prise en photo : mes notes ont mon écriture', async () => {
    await aller('#/settings/dMien/ecriture'); await p.fill('[data-co-nom]', 'Maman');
    const f = await image(async () => {
      const { feuilleAlphabet } = await import('/mien-ui.js'), { cases } = await import('/mien-trait.js'), { GRILLE, LETTRES, LIGNE } = await import('/mien-police.js'), s = feuilleAlphabet('Maman');
      cases(GRILLE.cols, GRILLE.lignes).forEach((c, i) => { if (!LETTRES[i]) return; const t = document.createElementNS('http://www.w3.org/2000/svg', 'text'); for (const [k, v] of Object.entries({ x: c.x + c.w / 2, y: c.y + c.h * (0.09 + 0.82 * LIGNE), 'font-size': 11, 'font-family': 'serif', 'text-anchor': 'middle' })) t.setAttribute(k, v); t.textContent = LETTRES[i]; s.append(t); });
      s.setAttribute('width', '1260'); s.setAttribute('height', '1782'); const im = new Image(); im.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(s))}`; await im.decode(); const c = document.createElement('canvas'); c.width = 1300; c.height = 1830; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 1300, 1830); x.drawImage(im, 20, 24); return c.toDataURL('image/png');
    });
    await p.setInputFiles('[data-co-fichier="alphabet-choisir"]', f); await p.waitForSelector('[data-co-essai]', { timeout: 20000 }); await p.click('[data-co-garder]'); await p.waitForSelector('html[data-ecriture="notes"]');
    await attendre(async () => Object.values((await serveur()).ecritures)[0]?.n === 'Maman', 'écriture envoyée'); assert.ok(Object.keys(Object.values((await serveur()).ecritures)[0].l).length >= 84);
    await p.evaluate(async () => { const { putItem } = await import('/state.js'); putItem('jnote', 'n1', { text: 'Bonne séance dehors', date: Date.now() }); }); await aller('#/progress/journal'); assert.match(await p.locator('.ecrit').first().evaluate((e) => getComputedStyle(e).fontFamily), /Mon écriture/); await shot('ecriture');
  });
  await step('la teinte ; à une main : la barre du haut passe en bas sans rien recouvrir', async () => {
    await aller('#/settings/dMien/photos'); await p.locator('[data-co-teinte]').evaluate((e) => { e.value = '60'; e.dispatchEvent(new Event('input')); e.dispatchEvent(new Event('change')); }); await p.waitForSelector('html[data-teinte]');
    await aller('#/settings/dMien/main'); await p.click('[data-co-choix="main"] input[value="gauche"]'); await p.waitForSelector('html[data-une-main="gauche"]'); await p.waitForTimeout(150);
    for (const h of ['#/settings/dMien/main', '#/home/dash', '#/library/home']) {
      await aller(h); const m = await p.evaluate(() => { const r = (s) => document.querySelector(s).getBoundingClientRect(); return { h: innerHeight, haut: [r('header.top').top, r('header.top').bottom], onglets: [r('nav.tabs').top, r('nav.tabs').bottom] }; });
      assert.ok(m.haut[0] > m.h * 0.75 && m.haut[1] <= m.onglets[0] + 1 && Math.abs(m.onglets[1] - m.h) < 2, `${h} ${JSON.stringify(m)}`); await large(h);
      await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(100); const bas = await p.evaluate(() => Math.max(...[...document.querySelectorAll('#main a, #main button, #main input')].filter((e) => e.checkVisibility()).map((e) => e.getBoundingClientRect().bottom))); assert.ok(bas <= m.haut[0], `${h} : dernier élément à ${bas}, barre à ${m.haut[0]}`);
    }
    await shot('une-main');
  });
  const seance = async () => p.evaluate(async (j) => { const { S, saveSeance } = await import('/state.js'); const s = saveSeance({ name: 'Tractions du soir', emoji: '💪', sport: 'calisthenics', exercises: [{ name: 'Tractions', sets: 3, mode: 'reps', reps: '5', rest: 60 }] }); const { openActivityPlan } = await import('/views-agenda.js'); void openActivityPlan; return [s.id, j, S.user.id]; }, jour);
  await step('« À une main » pendant la séance : « Terminer » est en bas', async () => {
    await aller('#/settings/dMien/main'); await p.click('[data-co-choix="mainEnCours"] input[value="oui"]'); await p.waitForSelector('html[data-main-encours]'); const [id] = await seance(); await aller(`#/play/${id}`); await p.waitForSelector('#player.open [data-act=pQuit]'); await p.waitForTimeout(300);
    const m = await p.evaluate(() => { const r = (s) => document.querySelector(s).getBoundingClientRect(); return [r('#player [data-act=pQuit]').top, r('#player .pl h1').top, r('#player [data-act=pQuit]').bottom, innerHeight]; }); assert.ok(m[0] > m[1] && m[0] > m[3] * 0.5 && m[2] <= m[3], JSON.stringify(m)); await shot('une-main-seance');
    await p.evaluate(async () => { const { S, ACT } = await import('/state.js'); void ACT; S.player = null; document.getElementById('player').classList.remove('open'); }); await aller('#/settings/dMien/main'); await p.click('[data-co-choix="main"] input[value="non"]'); assert.equal(await p.locator('html[data-une-main]').count(), 0);
  });
  const e = { id: 'ev-journee-1', date: jour, time: '18:00', title: 'Tractions du soir', sessionId: null, meta: { kind: 'activity', activityId: 'climbing_route', minutes: 90, status: 'planned' } };
  await step('« Ma journée » : sport et cuisine ensemble, alerte, copie sans réseau, un seul fichier qui sonne', async () => {
    const [id] = await seance(); assert.equal((await moi.post('/api/calendar', { ...e, sessionId: id })).status, 200); await p.evaluate(async (x) => { const { S, render } = await import('/state.js'); S.events = [...S.events.filter((y) => y.id !== x.id), x]; render(); }, { ...e, sessionId: id });
    await aller('#/home/dash'); await p.click('[data-act=topJour]'); await p.waitForSelector('[data-cj="ev-journee-1"]'); await p.fill('[data-cj-lien]', 'https://exemple.fr/x'); await p.click('[data-cj-relie]'); assert.match(await p.locator('[data-cj-relier]').innerText(), /finit par « \.ics »/);
    await p.fill('[data-cj-lien]', `https://livre-de-recettes.martin-zannet22.workers.dev/agenda/${'a'.repeat(43)}.ics`); await p.click('[data-cj-relie]'); await p.waitForSelector('text=Pétrir la pâte'); assert.match(await p.locator('[data-cj-alerte]').innerText(), /se chevauchent de 45 min/); await large('journée'); await shot('journee', { fullPage: true });
    await p.click('[data-cj-choix="colonnes"]'); await p.waitForSelector('[data-cj-vue="colonnes"]'); await large('colonnes'); coupe = true; await p.reload(); await p.waitForSelector('text=Pétrir la pâte'); await p.locator('[data-cj-relier] > summary').click(); await p.waitForSelector('text=c’est la copie');
    await p.selectOption('[data-cj-rappel]', '30'); const [d] = await Promise.all([p.waitForEvent('download'), p.click('[data-cj-ics]')]); const { readFile } = await import('node:fs/promises'), ics = await readFile(await d.path(), 'utf8'); assert.equal(ics.split('BEGIN:VEVENT').length, 3); assert.equal(ics.split('TRIGGER:-PT30M').length, 3);
    await p.click('[data-cj-donner]'); await p.waitForSelector('[data-cj-adresse]'); const r = await fetch(await p.locator('[data-cj-adresse]').innerText()); assert.equal(r.status, 200); assert.match(await r.text(), /Tractions du soir/); assert.equal(r.headers.get('access-control-allow-origin'), 'https://livre-de-recettes.martin-zannet22.workers.dev');
  });
  await step('le repas : sous la séance prévue, l’heure et le livre déjà remplis ; « je mange à telle heure » prépare une séance', async () => {
    await p.evaluate(async (j) => { const { S, render } = await import('/state.js'); S.events = S.events.map((x) => (x.id === 'ev-journee-1' ? { ...x, time: '23:30' } : x)); void j; render(); }, jour); await aller('#/home/dash'); await p.locator('.repas-de > summary').first().click();
    assert.match(await p.locator('[data-vers-recettes]').first().getAttribute('href'), new RegExp(`#/sport\\?activite=escalade&duree=90&intensite=moyenne&debut=${jour}T23%3A30$`)); await shot('repas-seance', { fullPage: true });
    const demain = await p.evaluate(() => { const d = new Date(Date.now() + 864e5); return `${d.toLocaleDateString('en-CA')}T20:00`; }); await aller(`#/home/repas/${demain}`); await p.waitForSelector('[data-repas-dit]'); assert.match(await p.locator('[data-repas-dit]').innerText(), /90 min/); await large('repas'); await shot('repas');
    await p.locator('[data-act=repasSeance]').first().click(); await p.waitForFunction(() => location.hash.startsWith('#/library/climbplan')); assert.equal(await p.evaluate(async () => (await import('/state.js')).S.cp.minutes), 90);
  });
  await step('l’accueil selon le moment : proposé, jamais imposé ; l’accueil habituel reste dessous', async () => {
    await aller('#/home/dash'); assert.equal(await p.locator('[data-ca]').count(), 0, 'rien sans choix'); await aller('#/settings/dMien/moments'); await p.click('[data-co-choix="moments"] input[value="choisir"]'); await aller('#/home/dash'); await p.waitForSelector('[data-ca="aucun"]');
    for (const m of ['fais', 'prepare', 'regarde']) { await p.click(`[data-ca-moment="${m}"]`); await p.waitForSelector(`[data-ca="${m}"]`); await large(m); await shot(`moment-${m}`); } assert.ok(await p.locator('[data-home-block=shortcuts]').count(), 'l’accueil habituel est toujours là');
    await p.click('[data-ca-moment="fais"]'); assert.equal(await p.locator('[data-ca] a').first().getAttribute('href'), '#/play/reprendre', 'ce qui est commencé passe en premier'); await p.click('[data-act=pResumeDrop]'); await p.waitForFunction(() => !document.querySelector('[data-ca] a[href="#/play/reprendre"]'));
    assert.match(await p.locator('[data-ca] a').first().getAttribute('href'), new RegExp(`^#/play/[\\w-]+/ev-journee-1/${jour}$`)); await p.locator('[data-ca] a').first().click(); await p.waitForSelector('#player.open'); assert.equal(await p.evaluate(async () => (await import('/state.js')).S.player.eventId), 'ev-journee-1');
    await p.evaluate(async () => { (await import('/state.js')).S.player = null; document.getElementById('player').classList.remove('open'); }); await aller('#/home/dash'); await p.click('text=Reprendre : Tractions du soir'); await p.waitForSelector('#player.open'); await p.evaluate(async () => { (await import('/state.js')).S.player = null; document.getElementById('player').classList.remove('open'); });
  });
  await step('« Mon année » : timbres, carte du temps, à offrir, l’impression ne garde que l’affiche', async () => {
    await aller('#/progress/annee'); await p.waitForSelector('[data-co-vide]'); await p.evaluate(async () => { const { addHistory } = await import('/state.js'), an = new Date().getFullYear(); Array.from({ length: 9 }, (_, i) => ({ id: `h${i}`, sessionName: ['Bloc en dévers', 'Tractions', 'Course au parc'][i % 3], startedAt: +new Date(an, 0, 2 + i, 18), durationSeconds: 3600, data: { activity: ['climbing_boulder', 'calisthenics', 'running'][i % 3], rpe: 3 } })).forEach(addHistory); });
    await aller('#/progress/summary'); await p.click('[data-progress-group="Me motiver"] summary'); await p.click('[data-act=progSub][data-id=annee]'); await p.waitForSelector('[data-co-affiche="timbres"]'); await large('affiche'); await shot('affiche', { fullPage: true });
    await p.click('[data-co-vue="carte"]'); await p.check('[data-co-offrir]'); await p.fill('[data-co-pour]', 'Mamie'); await p.fill('[data-co-de]', 'Alex'); assert.match(await p.locator('[data-co-affiche="carte"]').textContent(), /Pour Mamie[\s\S]*Alex/); await shot('affiche-carte', { fullPage: true });
    await p.evaluate(() => { window.print = () => { window.imprime = document.querySelectorAll('#co-impression svg').length; }; }); await p.click('[data-co-imprimer]'); assert.equal(await p.evaluate(() => window.imprime), 1); await p.emulateMedia({ media: 'print' }); assert.equal(await p.locator('nav.tabs').isVisible(), false); assert.equal(await p.locator('#co-impression svg').isVisible(), true); await p.emulateMedia({ media: 'screen' }); await p.evaluate(() => dispatchEvent(new Event('afterprint')));
  });
  await step('la photo avec le cadre arrive au même endroit que la photo choisie ; sans appareil photo, rien n’est bloqué', async () => {
    // Une vraie séance, enregistrée sur le compte : la synchronisation ne peut pas l'effacer pendant la photo.
    const faite = await moi.post('/api/history', { sessionName: 'Bloc photo', startedAt: Date.now() - 7200e3, completedAt: Date.now() - 3600e3, durationSeconds: 3600, data: { activity: 'climbing_boulder' } }); assert.equal(faite.status, 200, JSON.stringify(faite.data));
    await p.reload(); await p.waitForSelector('nav.tabs'); await p.waitForFunction(async () => (await import('/state.js')).S.history.some((x) => x.sessionName === 'Bloc photo')); const h0 = await p.evaluate(async () => (await import('/state.js')).S.history.find((x) => x.sessionName === 'Bloc photo').id);
    await p.evaluate(() => { navigator.mediaDevices.getUserMedia = async () => { const c = document.createElement('canvas'); c.width = 640; c.height = 480; const x = c.getContext('2d'); setInterval(() => { x.fillStyle = '#a63'; x.fillRect(0, 0, 640, 480); x.fillStyle = '#fff'; x.fillRect(Math.random() * 600, 200, 40, 40); }, 60); return c.captureStream(15); }; });
    await aller(`#/progress/history/${h0}`); await p.click('[data-act=photoCadre][data-pour=mediaPhoto]'); await p.waitForSelector('#co-cadre video'); await p.waitForFunction(() => document.querySelector('#co-cadre video').videoWidth > 0); await p.click('[data-cc="prendre"]'); await p.click('[data-cc="garder"]');
    await p.waitForFunction(async (id) => (await import('/state.js')).itemsOf('media').some((m) => m.ref === id && m.hasPhoto), h0); await p.waitForSelector('.mthumb'); assert.match(await p.locator('.mthumb').evaluate((x) => getComputedStyle(x).filter), /sepia/, 'la teinte s’applique');
    await p.evaluate(() => { navigator.mediaDevices.getUserMedia = async () => { throw new Error('non'); }; }); await p.click('[data-act=photoCadre][data-pour=mediaPhoto]'); await p.waitForSelector('text=le navigateur ne l’a pas ouvert'); await p.keyboard.press('Escape'); assert.equal(await p.locator('#co-cadre').count(), 0);
  });
  await step('tirer la page : coupé au départ ; choisi, le haut vient sous le pouce puis remonte ; gardé après « Actualiser »', async () => {
    const cdp = await p.context().newCDPSession(p), glisse = async (x, y1, y2) => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y: y1 }] }); for (let i = 1; i <= 6; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y1 + ((y2 - y1) * i) / 6 }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(350); };
    const haut = () => p.evaluate(() => Math.round(document.querySelector('#main').getBoundingClientRect().top)), tiree = () => p.evaluate(() => document.documentElement.hasAttribute('data-tiree'));
    await aller('#/home/dash'); await p.evaluate(() => scrollTo(0, 0)); await glisse(180, 260, 460); assert.equal(await tiree(), false, 'rien sans choix');
    await aller('#/settings/dMien/main'); assert.ok(await p.locator('[data-co-choix="tirer"] input[value="non"]').isChecked()); await p.click('[data-co-choix="tirer"] input[value="oui"]'); await p.waitForSelector('html[data-tirer]'); await large('tirer');
    await attendre(async () => (await serveur()).choix.tirer, 'le choix part sur le compte'); await p.reload(); await p.waitForSelector('html[data-tirer]'); await aller('#/home/dash'); await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300);
    const a = await haut(); await glisse(180, 260, 460); assert.equal(await tiree(), true); const b = await haut(); assert.ok(b - a > 200, `descend de ${b - a} px`); await large('page tirée'); await shot('tiree');
    await p.keyboard.press('Escape'); await p.waitForTimeout(350); assert.equal(await tiree(), false); assert.ok(Math.abs((await haut()) - a) < 3, 'remontée'); await glisse(180, 460, 260); assert.equal(await tiree(), false, 'vers le haut : défile');
    await aller('#/settings/dMien/main'); await p.click('[data-co-choix="tirer"] input[value="non"]'); await p.waitForFunction(() => !document.documentElement.hasAttribute('data-tirer'));
  });
  await step('« Mon avis » : questions facultatives, rien de choisi, reçu avec les idées', async () => {
    await p.evaluate(async () => { (await import('/state.js')).ACT.ideaNew(); }); await p.click('[data-act=avisOpen]'); await p.waitForSelector('[data-avis]'); assert.equal(await p.locator('[data-avis] [aria-pressed=true]').count(), 0); await large('avis'); await shot('avis');
    await p.click('[data-submit=avisGo] > button'); await p.waitForSelector('text=Réponds à une question au moins'); await p.click('[data-avis-choix="clair:Oui"]'); await p.fill('[data-avis-texte="manque"]', 'Des séances de 15 min'); await p.click('[data-submit=avisGo] > button'); await p.waitForSelector('text=Ton avis est envoyé');
    const r = (await env.DB.prepare('SELECT * FROM proposals').all()).results; assert.equal(r.length, 1); assert.match(JSON.stringify(r[0]), /faciles à comprendre \? Oui[\s\S]*Des séances de 15 min/);
  });
  await step('la visite des nouveautés 8.70.0 montre un vrai élément à chaque étape', async () => {
    const etapes = await p.evaluate(async () => (await import('/news.js')).NEWS.find((n) => n.v === '8.70.0').steps); assert.equal(etapes.length, 3);
    for (const [page, sous, sel, titre] of etapes) { await aller(`#/${page}/${sous}`); await p.waitForSelector(sel); assert.match(await p.locator(sel).first().innerText(), new RegExp(titre.replace(/^\S+ /, '').slice(0, 9)), titre); }
  });
  assert.deepEqual(errors, [], 'aucune erreur dans la page');
} finally { await browser.close(); await srv.close?.(); }
console.log(`${count} étapes « À ma façon » OK`);

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
