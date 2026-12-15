/* La Ruche · porte d'entrée.
   On n'entre qu'avec sa classe, son numéro et son code à 4 chiffres (donné par le professeur), vérifiés par le suivi
   Google (le tableau bloque après quelques mauvais essais : impossible de deviner le code d'un autre).
   Le professeur entre avec son code. L'élève arrive directement dans sa classe et son suivi est activé. */
(function () {
  'use strict';
  var D = document, H = D.documentElement, S = D.currentScript;
  var garde = !!(S && S.hasAttribute('data-garde'));          // pages à part (labos) : on renvoie vers l'accueil
  var accueil = (S && S.getAttribute('data-accueil')) || '';
  var CLE = 'ruche.acces.v2', ESSAIS = 'ruche.acces.essais';
  // classes (et groupes) du site, avec les numéros qui ont un code
  var CLASSES = [
    { id: '2nde', g: 0, nom: 'Seconde (206)' },
    { id: '1re', g: 0, nom: '1re · Enseignement scientifique (104)' },
    { id: 'snt', g: 1, nom: 'SNT · 2SNTEC9' },
    { id: 'snt', g: 2, nom: 'SNT · 2SNTEC3' },
    { id: '6e', g: 0, nom: '6e (604)' },
    { id: '4e', g: 0, nom: '4e (403)' }
  ];
  var NUMS = {"2nde|0":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,21,22,23,24,25,26,27,29,30,31,32,33,34,35,36,37,40],"1re|0":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33],"snt|1":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,35],"snt|2":[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52],"6e|0":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28],"4e|0":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28]};
  var NOMS = { '6e': '6e', '4e': '4e', '2nde': 'Seconde', '1re': '1re', 'snt': 'SNT' };
  H.classList.add('verrou');

  function P() { return window.AX && window.AX.DATA && window.AX.DATA.prof; }
  function b64(s) { var t = atob(s), u = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u; }
  function hex(b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  function lire() { var s = null; try { s = sessionStorage.getItem(CLE) || localStorage.getItem(CLE); } catch (e) {} try { return s ? JSON.parse(s) : null; } catch (e) { return null; } }
  function ecrire(o, partage) {
    var s = JSON.stringify(o);
    try { if (partage) { sessionStorage.setItem(CLE, s); localStorage.removeItem(CLE); } else { localStorage.setItem(CLE, s); sessionStorage.removeItem(CLE); } } catch (e) {}
  }
  function oublier() { try { localStorage.removeItem(CLE); sessionStorage.removeItem(CLE); } catch (e) {} }
  function store() { return window.AX && window.AX.store; }
  function copie(o) { return JSON.parse(JSON.stringify(o || {})); }

  function sessionValide(s) {
    if (!s) return null;
    if (s.p === 1) { var pr = P(), age = Date.now() - (+s.t || 0); return pr && s.v === pr.verif && age >= 0 && age < 432e5 ? { prof: true } : null; }  // 12 h au plus
    if (typeof s.c !== 'string' || !NOMS[s.c]) return null;
    var L = NUMS[s.c + '|' + (s.g || 0)];
    return L && L.indexOf(s.n) >= 0 ? { c: s.c, g: s.g || 0, n: s.n, partage: !!s.partage } : null;
  }
  function essayerProf(txt) {
    var pr = P(); if (!pr || !window.crypto || !crypto.subtle) return Promise.resolve(null);
    return crypto.subtle.importKey('raw', new TextEncoder().encode(txt), 'PBKDF2', false, ['deriveBits'])
      .then(function (k) { return crypto.subtle.deriveBits({ name: 'PBKDF2', salt: b64(pr.salt), iterations: pr.iter, hash: 'SHA-256' }, k, 256); })
      .then(function (bits) { return crypto.subtle.digest('SHA-256', bits); })
      .then(function (d) { return hex(d) === pr.verif ? { p: 1, v: pr.verif, t: Date.now() } : null; });
  }
  // le suivi de l'élève : même identité que la carte « Mon suivi » (numéro + code)
  function activerSuivi(c, g, n, p) {
    var st = store(); if (!st) return;
    try {
      var num = copie(st.get('num', {})); num[c] = n; st.set('num', num);
      var grp = copie(st.get('grp', {})); if (g) grp[c] = g; else delete grp[c]; st.set('grp', grp);
      var id = copie(st.get('svid', {})); id[c] = { n: n, g: g, p: p, ok: 1 }; st.set('svid', id);
      st.set('maClasse', c);
    } catch (e) {}
  }
  function retirerSuivi(c) {
    var st = store(); if (!st || !c) return;
    try { var id = copie(st.get('svid', {})); delete id[c]; st.set('svid', id); } catch (e) {}
  }

  // ---------- ouverture
  var qui = null;
  function entrer(o, vientDeTaper) {
    qui = o; H.classList.remove('verrou');
    var p = D.getElementById('porte'); if (p) p.parentNode.removeChild(p);
    if (garde) return;
    var h = location.hash;
    if (!o.prof) {
      try { if (store()) store().set('maClasse', o.c); } catch (e) {}
      if (vientDeTaper || !h || h === '#' || h === '#/' || h === '#/classes') {
        if (h === '#/c/' + o.c) { try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {} }
        else location.hash = '#/c/' + o.c;
      }
      // ordinateur partagé : le code n'est pas gardé quand l'onglet se ferme (le travail est envoyé juste avant)
      if (o.partage) window.addEventListener('pagehide', function () { try { if (AX.suivi) AX.suivi.envoyer(true); } catch (e) {} retirerSuivi(o.c); });
    } else if (vientDeTaper && h !== '#/prof') location.hash = '#/prof';
    ajouterBandeau();
  }
  function ajouterBandeau() {
    var f = D.querySelector('footer.foot') || D.body;
    if (!f || D.getElementById('porte-qui')) return;
    var s = D.createElement('span'); s.id = 'porte-qui'; s.className = 'porte-qui';
    s.textContent = qui.prof ? 'Connecté : professeur · ' : 'Connecté : ' + NOMS[qui.c] + ' · n° ' + qui.n + ' · ';
    var b = D.createElement('button'); b.type = 'button'; b.className = 'porte-sortir'; b.textContent = 'Se déconnecter';
    b.addEventListener('click', function () { if (!qui.prof) retirerSuivi(qui.c); oublier(); location.href = location.pathname + '#/'; location.reload(); });
    s.appendChild(b); f.appendChild(s);
  }

  // ---------- la porte
  function attenteRestante() { try { var e = JSON.parse(localStorage.getItem(ESSAIS) || '{}'); return Math.max(0, (e.jusqua || 0) - Date.now()); } catch (x) { return 0; } }
  function compterEchec() {
    try {
      var e = JSON.parse(localStorage.getItem(ESSAIS) || '{}'); e.n = (e.n || 0) + 1;
      if (e.n >= 5) { e.palier = Math.min((e.palier || 0) + 1, 6); e.jusqua = Date.now() + 30000 * Math.pow(2, e.palier - 1); e.n = 0; }
      localStorage.setItem(ESSAIS, JSON.stringify(e));
    } catch (x) {}
  }
  function remettreEssais() { try { localStorage.removeItem(ESSAIS); } catch (x) {} }

  function porte() {
    if (garde) { location.replace(accueil + '#/'); return; }
    if (D.getElementById('porte')) return;
    var d = D.createElement('div'); d.id = 'porte'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'porte-t');
    var opts = CLASSES.map(function (c, i) { return '<option value="' + i + '">' + c.nom + '</option>'; }).join('');
    var mc = ''; try { mc = (store() && store().get('maClasse', '')) || ''; } catch (e) {}
    d.innerHTML =
      '<form class="porte-carte" autocomplete="off" novalidate>' +
        '<div class="porte-logo" aria-hidden="true">🐝</div>' +
        '<h1 id="porte-t">La <b>Ruche</b></h1>' +
        '<p class="porte-sous">Entre ta classe, ton numéro et ton code pour ouvrir le site.</p>' +
        '<label for="porte-cl">Ma classe</label>' +
        '<select id="porte-cl"><option value="">Choisis ta classe…</option>' + opts + '<option value="prof">Je suis le professeur</option></select>' +
        '<div class="porte-ligne">' +
          '<div class="porte-champ" id="porte-champ-n"><label for="porte-n">Mon numéro</label><input id="porte-n" type="number" inputmode="numeric" min="1" max="63" placeholder="N°"></div>' +
          '<div class="porte-champ"><label for="porte-code" id="porte-lc">Mon code</label><input id="porte-code" type="password" inputmode="numeric" maxlength="4" placeholder="····" autocomplete="off"></div>' +
        '</div>' +
        '<p id="porte-aide" class="porte-aide">Ton numéro et ton code sont sur l’étiquette donnée par ton professeur.</p>' +
        '<label class="porte-partage"><input type="checkbox" id="porte-partage"> Ordinateur partagé (lycée, CDI…) : ne pas rester connecté</label>' +
        '<button type="submit" class="porte-btn">Entrer</button>' +
        '<p id="porte-msg" class="porte-msg" aria-live="polite"></p>' +
        '<p class="porte-bas">Code perdu ? Demande-le à ton professeur.<br>Parents : entrez la classe, le numéro et le code de votre enfant.</p>' +
      '</form>';
    D.body.appendChild(d);
    var f = d.querySelector('form'), sel = d.querySelector('#porte-cl'), num = d.querySelector('#porte-n'), inp = d.querySelector('#porte-code'),
        msg = d.querySelector('#porte-msg'), btn = d.querySelector('.porte-btn'), cn = d.querySelector('#porte-champ-n'), lc = d.querySelector('#porte-lc');
    if (mc && mc !== 'snt') { for (var i = 0; i < CLASSES.length; i++) if (CLASSES[i].id === mc) { sel.value = String(i); break; } }
    function majChamps() {
      var prof = sel.value === 'prof';
      cn.hidden = prof; lc.textContent = prof ? 'Code du professeur' : 'Mon code';
      inp.setAttribute('inputmode', prof ? 'text' : 'numeric'); inp.maxLength = prof ? 60 : 4;
      inp.placeholder = prof ? '' : '····';
    }
    sel.addEventListener('change', function () { majChamps(); dire(''); (sel.value === 'prof' ? inp : num).focus(); });
    majChamps();
    setTimeout(function () { try { (sel.value ? num : sel).focus(); } catch (e) {} }, 30);
    function dire(t) { msg.textContent = t; msg.className = 'porte-msg' + (t ? ' ko' : ''); }
    function fin() { btn.disabled = false; btn.textContent = 'Entrer'; }
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (btn.disabled) return;
      var w = attenteRestante();
      if (w > 0) { dire('Trop d’essais. Attends ' + Math.ceil(w / 1000) + ' s avant de réessayer.'); return; }
      var partage = d.querySelector('#porte-partage').checked;
      if (!sel.value) { dire('Choisis ta classe.'); sel.focus(); return; }
      if (sel.value === 'prof') {
        var t = inp.value.trim(); if (!t) { dire('Écris ton code.'); return; }
        btn.disabled = true; btn.textContent = 'Vérification…'; dire('');
        essayerProf(t).then(function (s) {
          fin();
          if (!s) { compterEchec(); dire('Ce n’est pas le code du professeur.'); inp.select(); return; }
          remettreEssais(); ecrire(s, partage); entrer({ prof: true }, true);
        }).catch(function () { fin(); dire('Une erreur est survenue. Recharge la page et réessaie.'); });
        return;
      }
      var C = CLASSES[+sel.value], n = Math.round(+num.value), p = String(inp.value || '').replace(/\s/g, '');
      var L = NUMS[C.id + '|' + C.g] || [];
      if (!(n >= 1)) { dire('Écris ton numéro.'); num.focus(); return; }
      if (L.indexOf(n) < 0) { dire('Ce numéro n’existe pas en ' + C.nom + '. Vérifie ta classe et ton numéro sur ton étiquette.'); num.focus(); return; }
      if (!/^\d{4}$/.test(p)) { dire('Le code fait exactement 4 chiffres.'); inp.focus(); return; }
      if (!window.AX || !AX.suivi || !AX.suivi.url()) { dire('Le site n’arrive pas à vérifier les codes pour l’instant. Réessaie dans un moment.'); return; }
      btn.disabled = true; btn.textContent = 'Vérification…'; dire('');
      AX.suivi.post({ a: 'code', v: 1, cl: C.id, g: C.g, n: n, p: p }).then(function (r) {
        fin();
        if (r && (r.ok === 'ok' || r.ok === 'nouveau')) {
          remettreEssais();
          activerSuivi(C.id, C.g, n, p);
          ecrire({ c: C.id, g: C.g, n: n, partage: partage }, partage);
          entrer({ c: C.id, g: C.g, n: n, partage: partage }, true);
          return;
        }
        if (r && r.err === 'faux') { compterEchec(); dire('Ce n’est pas le bon code pour ce numéro. Vérifie ta classe, ton numéro et ton code.'); inp.select(); }
        else if (r && r.err === 'bloque') dire('Trop d’essais pour ce numéro : réessaie dans 10 minutes.');
        else if (r && r.err === 'plus tard') dire('Beaucoup d’élèves entrent en même temps : réessaie dans une minute.');
        else dire('Ça n’a pas marché. Réessaie dans un moment.');
      }).catch(function () { fin(); dire('Pas de connexion pour l’instant : il faut internet pour entrer.'); });
    });
  }

  function demarrer() {
    var o = sessionValide(lire());
    if (o) entrer(o, false); else { oublier(); porte(); }
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', demarrer); else demarrer();
})();
