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

  await step('« À ma façon » est retiré : plus de ligne dans Affichage, l’ancien lien ouvre Affichage, et un ancien choix gardé n’a plus aucun effet ni ne se perd', async () => {
    assert.equal((await moi.put('/api/mien', { etat: { dessins: {}, ecritures: {}, choix: { main: { v: 'droite', at: 5 }, tirer: { v: 'oui', at: 5 }, moments: { v: 'choisir', at: 5 }, cadre: { v: 'non', at: 5 } } } })).status, 200);
    await p.reload(); await p.waitForSelector('nav.tabs'); await aller('#/settings/display'); await p.waitForSelector('[data-act=dispBand]');
    assert.equal(await p.locator('[data-act=dispBand][data-id=dMien]').count(), 0, 'plus de ligne « À ma façon »'); assert.equal(await p.locator('text=À ma façon').count(), 0);
    await aller('#/settings/dMien'); await p.waitForSelector('[data-act=dispBand]'); assert.equal(await p.locator('[data-mien]').count(), 0, 'l’ancien lien ouvre Affichage');
    assert.deepEqual(await p.evaluate(() => ['data-une-main', 'data-main-encours', 'data-teinte', 'data-ecriture', 'data-tirer'].filter((a) => document.documentElement.hasAttribute(a))), [], 'plus aucun effet sur la page');
    await aller('#/home/dash'); assert.equal(await p.locator('[data-ca]').count(), 0, 'plus d’accueil par moment');
    assert.equal((await serveur()).choix.main.v, 'droite', 'le choix gardé sur le compte n’est pas effacé');
  });
  const seance = async () => p.evaluate(async (j) => { const { S, saveSeance } = await import('/state.js'); const s = saveSeance({ name: 'Tractions du soir', emoji: '💪', sport: 'calisthenics', exercises: [{ name: 'Tractions', sets: 3, mode: 'reps', reps: '5', rest: 60 }] }); const { openActivityPlan } = await import('/views-agenda.js'); void openActivityPlan; return [s.id, j, S.user.id]; }, jour);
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
  await step('« Mon année » : timbres, carte du temps, à offrir, l’impression ne garde que l’affiche', async () => {
    await aller('#/progress/annee'); await p.waitForSelector('[data-co-vide]'); await p.evaluate(async () => { const { addHistory } = await import('/state.js'), an = new Date().getFullYear(); Array.from({ length: 9 }, (_, i) => ({ id: `h${i}`, sessionName: ['Bloc en dévers', 'Tractions', 'Course au parc'][i % 3], startedAt: +new Date(an, 0, 2 + i, 18), durationSeconds: 3600, data: { activity: ['climbing_boulder', 'calisthenics', 'running'][i % 3], rpe: 3 } })).forEach(addHistory); });
    await aller('#/profile/journal'); await p.click('#main [data-act=profSub][data-id=annee]'); await p.waitForSelector('[data-co-affiche="timbres"]'); await large('affiche'); await shot('affiche', { fullPage: true });
    await p.click('[data-co-vue="carte"]'); await p.check('[data-co-offrir]'); await p.fill('[data-co-pour]', 'Mamie'); await p.fill('[data-co-de]', 'Alex'); assert.match(await p.locator('[data-co-affiche="carte"]').textContent(), /Pour Mamie[\s\S]*Alex/); await shot('affiche-carte', { fullPage: true });
    await p.evaluate(() => { window.print = () => { window.imprime = document.querySelectorAll('#co-impression svg').length; }; }); await p.click('[data-co-imprimer]'); assert.equal(await p.evaluate(() => window.imprime), 1); await p.emulateMedia({ media: 'print' }); assert.equal(await p.locator('nav.tabs').isVisible(), false); assert.equal(await p.locator('#co-impression svg').isVisible(), true); await p.emulateMedia({ media: 'screen' }); await p.evaluate(() => dispatchEvent(new Event('afterprint')));
  });
  await step('« Mon avis » : questions facultatives, rien de choisi, reçu avec les idées', async () => {
    await p.evaluate(async () => { (await import('/state.js')).ACT.ideaNew(); }); await p.click('[data-act=avisOpen]'); await p.waitForSelector('[data-avis]'); assert.equal(await p.locator('[data-avis] [aria-pressed=true]').count(), 0); await large('avis'); await shot('avis');
    await p.click('[data-submit=avisGo] > button'); await p.waitForSelector('text=Réponds à une question au moins'); await p.click('[data-avis-choix="clair:Oui"]'); await p.fill('[data-avis-texte="manque"]', 'Des séances de 15 min'); await p.click('[data-submit=avisGo] > button'); await p.waitForSelector('text=Ton avis est envoyé');
    const r = (await env.DB.prepare('SELECT * FROM proposals').all()).results; assert.equal(r.length, 1); assert.match(JSON.stringify(r[0]), /faciles à comprendre \? Oui[\s\S]*Des séances de 15 min/);
  });
  await step('la visite des nouveautés 8.70.0 montre un vrai élément à chaque étape', async () => {
    const etapes = await p.evaluate(async () => (await import('/news.js')).NEWS.find((n) => n.v === '8.70.0').steps); assert.equal(etapes.length, 2);
    for (const [page, sous, sel, titre] of etapes) { await aller(`#/${page}/${sous}`); await p.waitForSelector(sel); assert.match(await p.locator(sel).first().innerText(), new RegExp(titre.replace(/^\S+ /, '').slice(0, 9), 'i'), titre); }
  });
  assert.deepEqual(errors, [], 'aucune erreur dans la page');
} finally { await browser.close(); await srv.close?.(); }
console.log(`${count} étapes « À ma façon » OK`);

process.exit(0); // le serveur local garde le programme ouvert : on le ferme, sinon les essais suivants attendent
