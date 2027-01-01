/* Offres de Noël Boxing Center : bandeau, bouton fixe et pop-up vers la boutique.
   Réutilise le bandeau et le bouton Noël déjà présents (WordPress), sinon les crée.
   S'arrête tout seul le 10/01/2027 à minuit, heure de Paris. */
(function () {
  if (window.__bcNoelOffre) return;
  window.__bcNoelOffre = 1;
  var FIN = Date.parse('2027-01-11T00:00:00+01:00');
  if (Date.now() >= FIN) return;
  var URL_OFFRE = 'https://boutique.boxingcenter.fr/offre-noel?utm_source=' + location.hostname.replace(/^www\./, '') + '&utm_medium=site&utm_campaign=noel-2026';
  var CLE = 'bc_noel_popup_0110';
  // L'ancienne offre d'été est terminée : sa page mène à l'offre en cours.
  if (/^\/offre-d-ete\/?$/.test(location.pathname)) { location.replace(URL_OFFRE); return; }
  var PAYER = 'https://boutique.boxingcenter.fr/inscription?product=noel-';
  var SUIVI = URL_OFFRE.split('?')[1] ? '&' + URL_OFFRE.split('?')[1] : '';
  var JOURS = Math.ceil((FIN - Date.now()) / 864e5);
  var RESTE = JOURS > 1 ? 'Plus que ' + JOURS + ' jours' : 'Dernier jour';
  var PRIX = '<div class="bcn-prix">' +
    '<a href="' + PAYER + '3-mois' + SUIVI + '">3 mois<b>99 €</b><small>au lieu de <s>150 €</s></small><span class="bcn-pay">Je prends 3 mois</span></a>' +
    '<a href="' + PAYER + '6-mois' + SUIVI + '">6 mois<b>149 €</b><small>au lieu de <s>250 €</s></small><span class="bcn-pay">Je prends 6 mois</span></a></div>';

  var css = '' +
    '.xmp-deal.bcn{display:block;position:relative;z-index:90;background:#E8001C;color:#fff;text-align:center;text-decoration:none;font:800 17px/1.35 Montserrat,Arial,sans-serif;padding:14px 16px}' +
    'html.bc-noel .xmp-deal.bcn{padding-top:38px}' +
    '.xmp-deal.bcn u{white-space:nowrap;text-underline-offset:3px}' +
    '.bc-noel-cta.bcn{position:fixed;z-index:85;right:24px;bottom:24px;background:#E8001C;color:#fff;text-align:center;text-decoration:none;font:800 20px/1.25 Montserrat,Arial,sans-serif;padding:16px 24px;border:3px solid #fff;border-radius:8px;box-shadow:0 10px 28px rgba(0,0,0,.45);animation:bcn-bat 6s ease-in-out 2s infinite}' +
    '@keyframes bcn-bat{0%,88%,100%{transform:scale(1)}92%{transform:scale(1.06)}96%{transform:scale(.99)}}' +
    '.bc-noel-cta.bcn span{display:block;font-size:15px;font-weight:700}' +
    '.bcn-voile{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '.bcn-pop{position:relative;box-sizing:border-box;width:100%;max-width:560px;max-height:calc(100vh - 32px);overflow:auto;background:#101014;color:#fff;border-top:6px solid #E8001C;border-radius:8px;padding:30px 24px 22px;font:500 16px/1.45 Montserrat,Arial,sans-serif;text-align:center}' +
    '.bcn-pop h2{margin:0 24px 6px;color:#fff;font:800 34px/1.12 Montserrat,Arial,sans-serif}' +
    '.bcn-pop p{margin:0 0 16px;color:#e4e4ea}' +
    '.bcn-prix{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 14px}' +
    '.bcn-prix a{display:block;background:#fff;color:#101014;text-decoration:none;border-radius:6px;padding:14px 6px}' +
    '.bcn-prix b{display:block;color:#E8001C;font-size:46px;line-height:1.1;font-weight:800}' +
    '.bcn-prix small{display:block;font-size:14px;color:#44444c}' +
    '.bcn-pay{display:block;margin:10px 6px 0;background:#E8001C;color:#fff;font-size:15px;font-weight:800;padding:10px 4px;border-radius:5px}' +
    '.bcn-go{display:block;border:2px solid #fff;color:#fff!important;text-decoration:none;font-weight:800;padding:15px 10px;border-radius:6px}' +
    '.bcn-pop .bcn-x{position:absolute;top:6px;right:6px;width:44px;height:44px;padding:0;border:0;background:transparent;color:#fff;font:400 30px/1 Arial,sans-serif;cursor:pointer}' +
    '.bcn-pop .bcn-non{margin-top:8px;padding:10px;border:0;background:transparent;color:#c9c9d2;font:500 14px Montserrat,Arial,sans-serif;text-decoration:underline;cursor:pointer}' +
    '.bcn-voile a:focus-visible,.bcn-voile button:focus-visible{outline:3px solid #ffd34d;outline-offset:2px}' +
    '.bcn-encart{position:relative;z-index:50;background:#101014;color:#fff;border-bottom:6px solid #E8001C;padding:26px 20px;font:500 17px/1.4 Montserrat,Arial,sans-serif}' +
    '.bcn-encart[hidden]{display:none}' +
    '.bcn-encart>div{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:1.1fr 1.2fr;gap:28px;align-items:center}' +
    '.bcn-encart h2{margin:0 0 8px;color:#fff;font:800 38px/1.08 Montserrat,Arial,sans-serif}' +
    '.bcn-encart p{margin:0;color:#e4e4ea}.bcn-encart .bcn-prix{margin-bottom:10px;text-align:center}' +
    '.bcn-encart .bcn-go{text-align:center;font-size:18px}' +
    '.bcn-reste{display:inline-block;margin:0 0 10px;background:#ffd34d;color:#101014;font-weight:800;font-size:15px;padding:5px 12px;border-radius:4px}' +
    '@media(max-width:860px){.bcn-encart>div{grid-template-columns:1fr;gap:16px;text-align:center}.bcn-encart h2{font-size:28px}}' +
    '@media(prefers-reduced-motion:reduce){.bc-noel-cta.bcn{animation:none}}' +
    '@media(max-width:720px){.xmp-deal.bcn{font-size:15px}.bc-noel-cta.bcn{left:12px;right:12px;bottom:12px;font-size:18px;padding:12px 10px}.bcn-pop h2{font-size:26px}.bcn-prix b{font-size:38px}}' +
    'body:has(#bcAdvFab) .bc-noel-cta.bcn{bottom:78px}';   // laisse libre le bouton « Nos conseillers »

  function lire() { try { return Number(sessionStorage.getItem(CLE)) || 0; } catch (e) { return 9; } }
  function noter(n) { try { sessionStorage.setItem(CLE, String(n)); } catch (e) {} }

  function bandeauEtBouton() {
    var bar = document.querySelector('.xmp-deal');
    if (!bar) {
      bar = document.createElement('a');
      var tete = document.querySelector('#masthead, header.nav, header.site-header, header.header, body > header');
      var fixe = tete && /fixed|absolute/.test(getComputedStyle(tete).position);
      if (tete && !fixe) tete.after(bar); else document.body.insertBefore(bar, document.body.firstChild);
      // Menu fixe (TMBC) : le bandeau se place juste dessous, et la bannière rend l'espace réservé au menu.
      if (fixe) {
        var h = tete.offsetHeight, ban = document.querySelector('header.hero');
        bar.style.marginTop = h + 'px';
        if (ban) ban.style.paddingTop = Math.max(0, parseFloat(getComputedStyle(ban).paddingTop) - h) + 'px';
      }
    }
    bar.className = 'xmp-deal bcn';
    bar.href = URL_OFFRE;
    bar.innerHTML = 'Offres de Noël prolongées jusqu’au 10 janvier. ' + RESTE + ' : 3 mois 99 € ou 6 mois 149 €, tout compris. <u>Je m’inscris maintenant</u>';
    var cta = document.querySelector('.bc-noel-cta');
    if (!cta) { cta = document.createElement('a'); document.body.appendChild(cta); }
    cta.className = 'bc-noel-cta bcn';
    cta.href = URL_OFFRE;
    cta.innerHTML = 'C’est le moment de t’inscrire<span>' + RESTE + ' · 99 € ou 149 €</span>';
    // Grand encart en haut de l'accueil et de la page des tarifs.
    if (/^\/(nos-formules\/?|tarifs\/?)?$/.test(location.pathname)) {
      var enc = document.createElement('section');
      enc.className = 'bcn-encart';
      enc.setAttribute('aria-label', 'Offres de Noël');
      enc.innerHTML = '<div><div><span class="bcn-reste">' + RESTE + '</span><h2>C’est le moment de t’inscrire</h2>' +
        '<p>Offres de Noël prolongées jusqu’au 10 janvier minuit. Badge et frais d’inscription inclus.</p></div>' +
        '<div>' + PRIX + '<a class="bcn-go" href="' + URL_OFFRE + '">VOIR LE DÉTAIL DES OFFRES</a></div></div>';
      var hero = document.querySelector('header.hero');
      (hero || bar).after(enc);
      var ici = location.pathname;
      setInterval(function () { enc.hidden = location.pathname !== ici; }, 500);
    }
  }

  // rang 1 : à l'arrivée ; rang 2 : rappel quand la souris quitte la page. Chacun une fois par visite.
  function popup(rang) {
    if (lire() >= rang || document.querySelector('.bcn-voile')) return;
    noter(rang);
    var avant = document.activeElement;
    var v = document.createElement('div');
    v.className = 'bcn-voile';
    v.innerHTML = '<div class="bcn-pop" role="dialog" aria-modal="true" aria-labelledby="bcn-t">' +
      '<button type="button" class="bcn-x" aria-label="Fermer">×</button>' +
      '<span class="bcn-reste">' + RESTE + '</span><h2 id="bcn-t">C’est le moment de t’inscrire</h2>' +
      '<p>Offres de Noël prolongées jusqu’au 10 janvier minuit. Badge et frais d’inscription inclus.</p>' +
      PRIX +
      '<a class="bcn-go" href="' + URL_OFFRE + '">VOIR LE DÉTAIL DES OFFRES</a>' +
      '<button type="button" class="bcn-non">Non merci</button></div>';
    function fermer() { v.remove(); document.removeEventListener('keydown', clavier); if (avant && avant.focus) avant.focus({ preventScroll: true }); }
    function clavier(e) {
      if (e.key === 'Escape') return fermer();
      if (e.key !== 'Tab') return;
      var f = v.querySelectorAll('a,button'), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
    v.addEventListener('click', function (e) { if (e.target === v || e.target.closest('button')) fermer(); });
    document.addEventListener('keydown', clavier);
    document.body.appendChild(v);
    v.querySelector('.bcn-x').focus({ preventScroll: true });
  }

  function demarrer() {
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    bandeauEtBouton();
    // Pas de pop-up là où la personne remplit une demande, ni sur les pages légales.
    if (/contact|essai|mentions|confidentialite/.test(location.pathname)) return;
    setTimeout(function () { popup(1); }, 3000);
    document.addEventListener('mouseout', function (e) {
      if (!e.relatedTarget && e.clientY <= 0 && lire() === 1) popup(2);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer); else demarrer();
})();
