/* La Ruche · devoirs de vacances (été austral 2026-2027)
   Réviser toutes les séquences de l’année, puis découvrir seul le début du prochain chapitre.
   La progression est comptée sur l’appareil (clé « vac ») ; le professeur voit les exercices dans le suivi. */
(function () {
  "use strict";
  var AX = window.AX;
  if (!AX || !AX.store) return;
  var V = (AX.vacances = {});

  var DEBUT = "2026-12-15", RENTREE = "2027-02-01", FIN = "2027-02-07";
  var OBJECTIF = 10;      /* bonnes réponses par séquence à réviser */
  var LECTURE = 300;      /* secondes de lecture du cours à découvrir */
  var CLASSES = {
    "2nde": { decouvrir: "2nde-sq07" },
    "6e": { decouvrir: "6e-sq08" },
    "4e": { decouvrir: "4e-sq06" }
  };
  var SEMAINES = [
    ["2026-12-21", "2026-12-27"], ["2026-12-28", "2027-01-03"], ["2027-01-04", "2027-01-10"],
    ["2027-01-11", "2027-01-17"], ["2027-01-18", "2027-01-24"], ["2027-01-25", "2027-01-31"]
  ];

  function esc(s) { return AX.esc ? AX.esc(s) : String(s); }
  function auj() { return AX.today(); }
  V.ouvert = function (cl) { var d = auj(); return !!CLASSES[cl] && d >= DEBUT && d <= FIN; };
  V.compte = function () { var d = auj(); return d >= DEBUT && d <= FIN; };

  function lire() {
    var v = AX.store.get("vac", null);
    return v && typeof v === "object" ? JSON.parse(JSON.stringify(v)) : { q: {}, j: {}, lu: {} };
  }
  function ecrire(v) { try { AX.store.set("vac", v); } catch (e) {} }

  /* chaque réponse enregistrée par le site compte pour sa séquence */
  if (AX.stats && typeof AX.stats.record === "function") {
    var record = AX.stats.record;
    AX.stats.record = function (cle, ok) {
      var res = record.apply(this, arguments);
      try {
        if (V.compte()) {
          var cid = String(cle || "").split(":")[0];
          if (cid && AX.IDX && AX.IDX[cid] && CLASSES[AX.IDX[cid].cl.id]) {
            var v = lire();
            v.q = v.q || {}; v.j = v.j || {};
            v.q[cid] = (v.q[cid] || 0) + 1;
            if (ok) v.j[cid] = (v.j[cid] || 0) + 1;
            ecrire(v);
          }
        }
      } catch (e) {}
      return res;
    };
  }

  /* temps passé sur le cours du chapitre à découvrir */
  setInterval(function () {
    try {
      if (!V.compte() || document.visibilityState !== "visible") return;
      var m = /^#\/ch\/([a-z0-9-]+)\/cours/.exec(location.hash || "");
      if (!m) return;
      var ok = Object.keys(CLASSES).some(function (c) { return CLASSES[c].decouvrir === m[1]; });
      if (!ok) return;
      var v = lire();
      v.lu = v.lu || {};
      if ((v.lu[m[1]] || 0) >= LECTURE) return;
      v.lu[m[1]] = (v.lu[m[1]] || 0) + 5;
      ecrire(v);
    } catch (e) {}
  }, 5000);

  function chap(id) { return AX.IDX && AX.IDX[id]; }
  function aReviser(cl) {
    var dec = CLASSES[cl].decouvrir;
    return Object.keys(AX.IDX || {}).filter(function (id) {
      var x = AX.IDX[id];
      return x.cl.id === cl && /-sq\d+$/.test(id) && id !== dec &&
        (x.ch.statut === "fait" || x.ch.statut === "en-cours") && AX.GEN && AX.GEN.has(id);
    });
  }
  /* l’ordre alterne une séquence ancienne et une récente, réparties sur 4 semaines */
  function plan(cl) {
    var L = aReviser(cl), ordre = [], i = 0, j = L.length - 1;
    while (i <= j) { ordre.push(L[i++]); if (i <= j) ordre.push(L[j--]); }
    var etapes = ordre.map(function (id, k) {
      return { t: "rev", id: id, sem: Math.min(3, Math.floor(k * 4 / Math.max(1, ordre.length))) };
    });
    var dec = CLASSES[cl].decouvrir;
    if (chap(dec)) {
      etapes.push({ t: "cours", id: dec, sem: 4 });
      if (AX.GEN && AX.GEN.has(dec)) etapes.push({ t: "dec", id: dec, sem: 5 });
    }
    return etapes;
  }
  function etat(e, v) {
    if (e.t === "cours") { var s = (v.lu || {})[e.id] || 0; return { n: Math.min(s, LECTURE), max: LECTURE, fait: s >= LECTURE }; }
    var j = (v.j || {})[e.id] || 0;
    return { n: Math.min(j, OBJECTIF), max: OBJECTIF, fait: j >= OBJECTIF };
  }
  function titre(id) {
    var x = chap(id);
    if (!x) return id;
    return (x.ch.num ? "Séquence " + x.ch.num + " · " : "") + x.ch.titre;
  }
  function dateCourte(d) { return AX.shortDate ? AX.shortDate(d) : d; }
  function semTxt(k) { return "Semaine " + (k + 1) + " · du " + dateCourte(SEMAINES[k][0]) + " au " + dateCourte(SEMAINES[k][1]); }

  V.bilan = function (cl) {
    var v = lire(), et = plan(cl), f = 0;
    et.forEach(function (e) { if (etat(e, v).fait) f++; });
    return { faites: f, total: et.length };
  };

  var CSS = ".vac-tete{display:flex;gap:14px;align-items:center;flex-wrap:wrap}.vac-tete h1{margin:0}" +
    ".vac-jauge{height:12px;border-radius:9px;background:var(--surface-2);overflow:hidden;margin:10px 0 4px}" +
    ".vac-jauge i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,var(--lagon-2,#1aa6b0),var(--vert,#22a06b))}" +
    ".vac-sem{margin:22px 0 8px;font-weight:700;color:var(--texte-2)}.vac-ici{font-size:.8em;background:var(--or,#f5b82e);color:#3b2a00;border-radius:8px;padding:2px 8px;margin-left:6px}" +
    ".vac-et{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;align-items:start;margin-bottom:10px}" +
    ".vac-et .vac-ic{font-size:1.6rem;line-height:1.2}.vac-et h3{margin:0 0 2px;font-size:1.05rem}" +
    ".vac-et .vac-mini{height:7px;border-radius:9px;background:var(--surface-2);overflow:hidden;max-width:260px;margin:6px 0}" +
    ".vac-et .vac-mini i{display:block;height:100%;background:var(--vert,#22a06b)}" +
    ".vac-et .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}.vac-et.fait{opacity:.78}" +
    ".vac-et.fait h3::after{content:\" ✓\";color:var(--vert,#22a06b)}" +
    ".vac-conseils{margin:0;padding-left:1.2em}.vac-conseils li{margin:4px 0}" +
    "@media (max-width:520px){.vac-et{grid-template-columns:1fr}.vac-et .vac-ic{display:none}}";
  function style() {
    if (document.getElementById("vac-css")) return;
    var s = document.createElement("style"); s.id = "vac-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  /* la tuile sur la page de la classe */
  V.carte = function (cl) {
    if (!V.ouvert(cl)) return "";
    var bl = V.bilan(cl), fini = bl.total && bl.faites >= bl.total;
    return '<a class="card sem-card" href="#/c/' + cl + '/vacances"><div class="kicker">🌴 Devoirs de vacances</div><b>' +
      (fini ? "Tout est fait, bravo !" : bl.faites + " étape" + (bl.faites > 1 ? "s" : "") + " sur " + bl.total) +
      '</b><span class="small muted">' + (auj() >= RENTREE ? "C’est la rentrée : termine ce qui manque." : "Réviser l’année et prendre de l’avance, à ton rythme.") + "</span></a>";
  };

  V.vue = function (el, cl) {
    style();
    if (!CLASSES[cl]) { el.innerHTML = '<div class="empty"><p>Pas de devoirs de vacances pour cette classe.</p></div>'; return; }
    if (auj() > FIN) { el.innerHTML = '<div class="empty"><div style="font-size:2.4rem">🌴</div><p><b>Les devoirs de vacances sont terminés.</b></p></div>'; return; }
    var v = lire(), et = plan(cl), f = 0;
    et.forEach(function (e) { if (etat(e, v).fait) f++; });
    var pct = et.length ? Math.round(100 * f / et.length) : 0;
    var h = '<div class="vac-tete"><h1>🌴 Mes devoirs de vacances</h1></div>' +
      '<p class="lead">Six semaines pour revoir tout ce qu’on a fait depuis la rentrée, puis découvrir seul le début du prochain chapitre. ' +
      'Deux séances de 20 minutes par semaine suffisent.' + (auj() < SEMAINES[0][0] ? ' Tu peux commencer dès maintenant.' : '') + '</p>' +
      '<div class="card"><b>' + (f >= et.length && et.length ? "🎉 Tout est fait, bravo ! Ton professeur le verra." : f + " étape" + (f > 1 ? "s" : "") + " faite" + (f > 1 ? "s" : "") + " sur " + et.length) + '</b>' +
      '<div class="vac-jauge" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div>' +
      '<details><summary class="small">Comment ça marche</summary><ul class="vac-conseils small">' +
      "<li>Pour chaque séquence à réviser : relis « L’essentiel », puis entraine-toi jusqu’à <b>" + OBJECTIF + " bonnes réponses</b> (du premier coup).</li>" +
      "<li>Les aides sont là pour t’aider : un indice, un coup de main, la correction. Une erreur n’enlève rien.</li>" +
      "<li>À la fin des vacances, tu découvres le prochain chapitre : d’abord le cours (5 minutes de lecture au moins, avec les « Je m’entraine »), puis des exercices.</li>" +
      "<li>Ton professeur voit le travail fait sur le site, avec ton numéro. Fais tes devoirs sur le même appareil, connecté avec ton code.</li>" +
      "<li>Les devoirs de vacances ne sont pas notés : ils sont là pour t’aider à bien reprendre. <a href='#/cadre'>Ce qui compte pour ta note</a></li>" +
      "</ul></details></div>";
    var semCourante = -1;
    et.forEach(function (e) {
      if (e.sem !== semCourante) {
        semCourante = e.sem;
        var ici = auj() >= SEMAINES[e.sem][0] && auj() <= SEMAINES[e.sem][1];
        h += '<div class="vac-sem">' + esc(semTxt(e.sem)) + (ici ? ' <span class="vac-ici">cette semaine</span>' : "") + "</div>";
      }
      var s = etat(e, v), w = Math.round(100 * s.n / s.max), x = chap(e.id);
      var ic = e.t === "rev" ? "🔁" : e.t === "cours" ? "📘" : "🚀";
      var nom = e.t === "rev" ? "Réviser : " + titre(e.id) : e.t === "cours" ? "Découvrir : " + titre(e.id) : "Premiers exercices : " + titre(e.id);
      var prog = e.t === "cours" ? Math.floor(s.n / 60) + " min de lecture sur " + Math.round(LECTURE / 60) : s.n + " bonne" + (s.n > 1 ? "s" : "") + " réponse" + (s.n > 1 ? "s" : "") + " sur " + s.max;
      var aide = e.t === "rev" ? "Relis l’essentiel, puis entraine-toi sur tout le chapitre (ou sur les compétences qui ne sont pas vertes)."
        : e.t === "cours" ? "Lis le cours en entier, à ton rythme. Fais les « Je m’entraine » de chaque partie avant de voir la réponse."
        : "Commence par la première compétence, avec les aides si besoin. On reprendra tout ensemble en classe.";
      var btn = e.t === "rev"
        ? '<a class="btn sm ghost" href="#/ch/' + e.id + '/essentiel">📌 L’essentiel</a><a class="btn sm" href="#/ch/' + e.id + '/entrainement">🎯 M’entrainer</a>'
        : e.t === "cours" ? '<a class="btn sm" href="#/ch/' + e.id + '/cours">📘 Lire le cours</a>'
        : '<a class="btn sm" href="#/ch/' + e.id + '/entrainement">🎯 M’entrainer</a>';
      h += '<div class="card vac-et' + (s.fait ? " fait" : "") + '"><div class="vac-ic" aria-hidden="true">' + ic + '</div><div><h3>' + esc(nom) + "</h3>" +
        '<span class="small muted">' + esc(aide) + "</span>" +
        '<div class="vac-mini" aria-hidden="true"><i style="width:' + w + '%"></i></div><span class="small">' + esc(prog) + "</span>" +
        '<div class="row">' + btn + "</div></div></div>";
    });
    el.innerHTML = h;
    if (f >= et.length && et.length && AX.confetti) {
      var vv = lire();
      if (!vv.bravo) { vv.bravo = auj(); ecrire(vv); try { AX.confetti(); } catch (e) {} }
    }
  };

  /* la tuile s’ajoute après celle du travail de la semaine */
  if (AX.semaine && typeof AX.semaine.carte === "function") {
    var carte = AX.semaine.carte;
    AX.semaine.carte = function (cl) { return carte.apply(this, arguments) + V.carte(cl); };
  }
})();
