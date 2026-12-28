// boot.js — exécuté avant l'application : applique l'apparence de CET appareil (sans flash) et garantit
// qu'une erreur de démarrage n'affiche jamais un écran blanc (écran d'erreur identifiable + réparation).
(function () {
  var KEY = 'sea:appearance';
  // 8.47.0 (demande de Martin, 16/12) : sans choix enregistré, le thème suit celui du système (prefers-color-scheme), en direct.
  var DEFAULTS = { mode: 'auto', palette: 'gres', accent: '', shape: 'squircle', radius: 'soft', size: 'm', density: 'normal', motion: 'on', vibe: 'classique', easy: 'off', cb: 'off', big: 'off', contrast: 'off', tint: 'noir' };
  function load() {
    try { return Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return Object.assign({}, DEFAULTS); }
  }
  function lum(h) { var c = [1, 3, 5].map(function (i) { var v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }
  function readable(hex) {
    var bg = lum('#e8dfc9'), out = hex.toLowerCase(), k = 1;
    while ((bg + 0.05) / (lum(out) + 0.05) < 4.6 && k > 0) {
      k -= 0.02;
      out = '#' + [1, 3, 5].map(function (i) { var v = Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16); return v.length < 2 ? '0' + v : v; }).join('');
    }
    return out;
  }
  /** Thème sombre : une couleur libre trop foncée est éclaircie juste assez (4,6 pour 1 sur la carte sombre la plus claire). */
  function readableDark(hex) {
    var bg = lum('#271e17'), out = hex.toLowerCase(), k = 0;
    while ((lum(out) + 0.05) / (bg + 0.05) < 4.6 && k < 1) {
      k += 0.02;
      out = '#' + [1, 3, 5].map(function (i) { var c = parseInt(hex.slice(i, i + 2), 16), v = Math.round(c + (255 - c) * k).toString(16); return v.length < 2 ? '0' + v : v; }).join('');
    }
    return out;
  }
  function apply(a) {
    // « Site admin » : affichage forcé (réglages par défaut), sans rien changer à ce qui est enregistré.
    a = (window.__sea && window.__sea.force) || a || load();
    var root = document.documentElement;
    var dark = a.mode === 'dark' || (a.mode === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    root.dataset.mode = dark ? 'dark' : 'light';
    root.dataset.palette = a.palette; root.dataset.shape = a.shape; root.dataset.radius = a.radius;
    root.dataset.size = a.size; root.dataset.density = a.density; root.dataset.motion = a.motion;
    // Accessibilité : lecture facile, couleurs adaptées au daltonisme, gros boutons, contraste renforcé.
    root.dataset.easy = a.easy === 'on' ? 'on' : 'off'; root.dataset.cb = a.cb === 'on' ? 'on' : 'off'; root.dataset.big = a.big === 'on' ? 'on' : 'off'; root.dataset.contrast = a.contrast === 'on' ? 'on' : 'off';
    // Teinte du thème sombre (11/12, comme le Livre de recettes) : noir, marron ou ardoise.
    root.dataset.tint = /^(noir|marron|ardoise)$/.test(a.tint || '') ? a.tint : 'noir';
    // « Sobre » = la base sans le style « Carnet de montagne » (titres, fond de carte) : mêmes couleurs et mêmes teintes (25/12).
    root.dataset.carnet = (a.vibe || 'classique') === 'classique' || !/^(sobre|chaleureux|muscu|nature|minimal|neon)$/.test(a.vibe) ? 'on' : 'off';
    // « Carnet kraft » (28/12) : le même carnet, en plus marqué (grands titres, papier kraft, tickets). Au choix, jamais au départ.
    if (a.vibe === 'kraft') root.dataset.ticket = 'on'; else delete root.dataset.ticket;
    root.dataset.vibe = /^(classique|chaleureux|muscu|nature|minimal|neon)$/.test(a.vibe || '') ? a.vibe : 'classique';
    // Couleur choisie à la main (par-dessus l'ambiance) : prioritaire sur la couleur de l'ambiance.
    // En thème clair, une couleur choisie à la main est foncée juste assez pour rester lisible (4,5 pour 1 au moins,
    // WCAG 1.4.3) sur le fond clair le plus foncé du site (kraft #e8dfc9) et sous un texte blanc (constat C-02, 16/12/2026).
    if (/^#[0-9a-f]{6}$/i.test(a.accent || '')) root.style.setProperty('--accent', dark ? readableDark(a.accent) : readable(a.accent)); else root.style.removeProperty('--accent');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? ({ marron: '#140f0b', ardoise: '#0e1418' }[root.dataset.tint] || '#000000') : root.dataset.ticket ? '#efe8d8' : root.dataset.carnet === 'on' ? '#f7f4ee' : '#f5f5f7');
  }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { /* stockage indisponible */ } apply(a); }
  window.__sea = { load: load, apply: apply, save: save, DEFAULTS: DEFAULTS };
  apply();
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onChange = function () { if (load().mode === 'auto') apply(); };
    if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
  }

  /* ───── Écran d'erreur de démarrage ───── */
  var shown = false;
  function describe(err) {
    if (!err) return 'Erreur inconnue';
    if (typeof err === 'string') return err;
    if (err.target && err.target.tagName === 'SCRIPT') return 'Fichier introuvable ou illisible : ' + (err.target.src || 'script');
    return (err.message || String(err)).slice(0, 300);
  }
  function show(err) {
    if (shown || window.__seaStarted) return;
    shown = true;
    var render = function () {
      var app = document.getElementById('app'); if (!app) return;
      app.innerHTML = '';
      var box = document.createElement('div'); box.className = 'boot-error'; box.setAttribute('role', 'alert');
      var h = document.createElement('h1'); h.textContent = 'L’application n’a pas pu démarrer';
      var p = document.createElement('p'); p.textContent = 'Tes données enregistrées sur cet appareil ne sont pas perdues. Réessaie ; si le problème continue, vide le cache de l’application.';
      var code = document.createElement('pre'); code.textContent = 'Code : BOOT-FAIL · ' + describe(err);
      var b1 = document.createElement('button'); b1.className = 'btn pri'; b1.textContent = 'Recharger';
      b1.addEventListener('click', function () { location.reload(); });
      var b2 = document.createElement('button'); b2.className = 'btn'; b2.textContent = 'Vider le cache et recharger';
      b2.addEventListener('click', function () {
        var done = function () { location.reload(); };
        var jobs = [];
        try { if (navigator.serviceWorker) jobs.push(navigator.serviceWorker.getRegistrations().then(function (rs) { return Promise.all(rs.map(function (r) { return r.unregister(); })); })); } catch (e) { /* rien */ }
        try { if (window.caches) jobs.push(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); })); } catch (e) { /* rien */ }
        Promise.all(jobs).then(done, done);
      });
      box.appendChild(h); box.appendChild(p); box.appendChild(code); box.appendChild(b1); box.appendChild(b2);
      app.appendChild(box);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
  }
  window.__seaFail = show;
  window.addEventListener('error', function (e) { if (!window.__seaStarted) show(e.error || e); }, true);
  window.addEventListener('unhandledrejection', function (e) { if (!window.__seaStarted) show(e.reason); });
  setTimeout(function () { if (!window.__seaStarted) show('Démarrage trop long (plus de 15 s). Vérifie ta connexion.'); }, 15000);
})();
