/* La Ruche · exercices des chapitres à découvrir pendant les vacances
   2nde séquence 7 (information chiffrée) et 4e séquence 6 (triangles égaux et semblables) */
(function () {
  "use strict";
  var AX = window.AX;
  if (!AX || !AX.GEN || !AX.F) return;
  var G = AX.GEN, F = AX.F, nf = AX.nf, b = F.b, R = F.R;

  function pc(x) { return nf(R(x, 2)) + " %"; }
  function eur(x) { return F.eur(R(x, 2)) + " €"; }
  function coefTxt(x) { return nf(R(x, 4)); }
  function signe(x) { return x > 0 ? "+" + nf(x) : nf(x); }

  /* ---------- 2nde · séquence 7 : information chiffrée ---------- */
  var ENSEMBLES = [
    ["Dans un lycée de ", " élèves, ", " sont demi-pensionnaires.", "des élèves sont demi-pensionnaires"],
    ["Un club de sport compte ", " adhérents, dont ", " ont moins de 18 ans.", "des adhérents ont moins de 18 ans"],
    ["Sur ", " personnes interrogées, ", " ont répondu « oui ».", "des personnes ont répondu « oui »"],
    ["Une commune compte ", " foyers ; ", " ont un jardin.", "des foyers ont un jardin"],
    ["Un festival a vendu ", " billets, dont ", " en ligne.", "des billets ont été vendus en ligne"]
  ];

  function pourcentEntier(r, lvl) {
    return lvl === 1 ? r.pick([10, 20, 25, 30, 40, 50, 60, 75, 80]) : r.int(3, 95);
  }
  /* un effectif total N pour lequel p % de N est entier */
  function totalPour(r, p, lvl) {
    var cands = lvl === 1 ? [20, 40, 50, 80, 100, 200, 400, 500] : [50, 100, 120, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200];
    var ok = cands.filter(function (n) { return (n * p) % 100 === 0; });
    return ok.length ? r.pick(ok) : 100;
  }

  var SQ07 = [
    {
      id: "proportion",
      nom: "Calculer une proportion en pourcentage",
      rappel: "Proportion = effectif de la partie ÷ effectif total. Pour l’avoir en %, je multiplie par 100.",
      make: function (r, lvl) {
        var p = pourcentEntier(r, lvl), N = totalPour(r, p, lvl), k = N * p / 100, c = r.pick(ENSEMBLES);
        return {
          q: c[0] + b(N) + c[1] + b(k) + c[2] + " Quelle proportion " + c[3] + " ? Donne-la en pourcentage.",
          gq: k + " sur " + N + " : combien de % ?",
          ans: p, unit: "%",
          bad: F.uniq([R(N / k, 2), k, 100 - p, R(k / N, 2)], p),
          why: [[R(k / N, 2), "Tu as trouvé la proportion sous forme décimale : multiplie-la par 100 pour l’avoir en %."]],
          hint1: "Proportion = partie ÷ total : " + k + " ÷ " + N + ", puis × 100.",
          steps: [k + " ÷ " + N + " = " + nf(R(k / N, 4)) + ".", nf(R(k / N, 4)) + " = " + nf(p) + " %."]
        };
      }
    },
    {
      id: "partie",
      nom: "Appliquer un pourcentage",
      rappel: "p % d’une quantité Q, c’est p ÷ 100 × Q.",
      make: function (r, lvl) {
        var p = pourcentEntier(r, lvl), N = totalPour(r, p, lvl), ctx = r.pick([
          ["Un lycée compte ", " élèves ; ", " % d’entre eux sont externes. Combien y a-t-il d’externes ?", "élèves"],
          ["Une salle de concert a ", " places ; ", " % sont réservées aux abonnés. Combien de places pour les abonnés ?", "places"],
          ["Un sondage interroge ", " personnes ; ", " % répondent « non ». Combien de personnes répondent « non » ?", "personnes"]
        ]);
        if (lvl === 3 && r.chance(0.5)) {
          var V = r.pick([35, 48, 64, 85, 120, 250]), q = r.pick([12, 15, 35, 42, 8]);
          return {
            q: "Calcule " + b(q + " %") + " de " + b(V) + ".",
            ans: R(V * q / 100, 2),
            bad: F.uniq([R(V / q, 2), V * q, R(V - V * q / 100, 2)], R(V * q / 100, 2)),
            hint1: q + " % de " + V + " = " + q + " ÷ 100 × " + V + ".",
            steps: [q + " ÷ 100 = " + nf(q / 100) + ".", nf(q / 100) + " × " + V + " = " + nf(R(V * q / 100, 2)) + "."]
          };
        }
        var k = N * p / 100;
        return {
          q: ctx[0] + b(N) + ctx[1] + b(p) + ctx[2],
          gq: p + " % de " + N,
          ans: k,
          bad: F.uniq([N - k, R(N / p, 2), N * p, p], k),
          why: [[N - k, "Ça, c’est le reste : les " + (100 - p) + " % qui ne sont pas concernés."]],
          hint1: p + " % de " + N + " = " + p + " ÷ 100 × " + N + ".",
          steps: [p + " ÷ 100 = " + nf(p / 100) + ".", nf(p / 100) + " × " + N + " = " + nf(k) + " " + ctx[3] + "."]
        };
      }
    },
    {
      id: "propprop",
      nom: "Proportion d’une proportion",
      rappel: "Si une partie A représente p₁ d’un ensemble, et une partie B représente p₂ de A, alors B représente p₁ × p₂ de l’ensemble.",
      make: function (r, lvl) {
        var p1 = r.pick(lvl === 1 ? [40, 50, 60, 80] : [30, 40, 45, 55, 60, 64, 75, 80]),
          p2 = r.pick(lvl === 1 ? [10, 20, 25, 50] : [10, 15, 20, 25, 30, 35, 40, 60]),
          ans = R(p1 * p2 / 100, 2),
          ctx = r.pick([
            ["Dans une entreprise, ", " % des salariés sont des femmes. Parmi elles, ", " % travaillent à temps partiel. Quelle proportion de l’ensemble des salariés sont des femmes à temps partiel ?"],
            ["Dans un lycée, ", " % des élèves prennent le bus. Parmi eux, ", " % ont plus de 30 minutes de trajet. Quelle proportion des élèves du lycée prennent le bus avec plus de 30 minutes de trajet ?"],
            ["Dans une ville, ", " % des habitants ont un vélo. Parmi eux, ", " % ont un vélo électrique. Quelle proportion des habitants ont un vélo électrique ?"]
          ]);
        return {
          q: ctx[0] + b(p1) + ctx[1] + b(p2) + ctx[2] + " Donne-la en pourcentage.",
          gq: p2 + " % de " + p1 + " %",
          ans: ans, unit: "%",
          bad: F.uniq([p1 + p2, p2, p1 - p2, p1 * p2], ans),
          why: [[p1 + p2, "Les proportions ne s’additionnent pas ici : on prend " + p2 + " % de " + p1 + " %, donc on multiplie."]],
          hint1: "On prend " + p2 + " % de " + p1 + " % : on multiplie " + nf(p1 / 100) + " par " + nf(p2 / 100) + ".",
          steps: [nf(p1 / 100) + " × " + nf(p2 / 100) + " = " + nf(R(p1 * p2 / 10000, 4)) + ".", "Soit " + nf(ans) + " %."]
        };
      }
    },
    {
      id: "coef",
      nom: "Coefficient multiplicateur",
      rappel: "Augmenter de t %, c’est multiplier par 1 + t ÷ 100. Diminuer de t %, c’est multiplier par 1 − t ÷ 100.",
      make: function (r, lvl) {
        var t = lvl === 1 ? r.pick([5, 10, 20, 25, 30, 50]) : lvl === 2 ? r.int(2, 60) : r.pick([0.5, 2.5, 1.5, 12.5, 120, 150, 3]),
          hausse = t >= 100 || r.chance(0.5), cm = R(hausse ? 1 + t / 100 : 1 - t / 100, 4);
        if (r.chance(0.4)) {
          var bonne = (hausse ? "Une hausse de " : "Une baisse de ") + nf(t) + " %";
          return {
            type: "choice",
            q: "Multiplier une quantité par " + b(coefTxt(cm)) + ", c’est :",
            opts: F.uniq([
              (hausse ? "Une baisse de " : "Une hausse de ") + nf(t) + " %",
              (hausse ? "Une hausse de " : "Une baisse de ") + nf(R(cm * 100, 2)) + " %",
              (hausse ? "Une hausse de " : "Une baisse de ") + nf(R(t / 100, 4)) + " %"
            ], bonne),
            ans: bonne,
            hint1: "Compare le coefficient à 1 : plus grand que 1, c’est une hausse ; plus petit, c’est une baisse.",
            steps: [coefTxt(cm) + (hausse ? " = 1 + " : " = 1 − ") + nf(R(t / 100, 4)) + ".", nf(R(t / 100, 4)) + " = " + nf(t) + " %, donc " + bonne.toLowerCase() + "."]
          };
        }
        return {
          q: (hausse ? "Augmenter" : "Diminuer") + " une quantité de " + b(nf(t) + " %") + ", c’est la multiplier par quel nombre ?",
          gq: (hausse ? "+" : "−") + nf(t) + " % : × ?",
          ans: cm,
          bad: F.uniq([R(t / 100, 4), R(hausse ? 1 - t / 100 : 1 + t / 100, 4), t, R(1 + t, 4)], cm),
          why: [[R(t / 100, 4), "Avec " + nf(R(t / 100, 4)) + ", tu calcules seulement la variation. Le coefficient garde la quantité de départ : 1 " + (hausse ? "+" : "−") + " " + nf(R(t / 100, 4)) + "."]],
          hint1: "1 représente la quantité de départ. " + (hausse ? "On ajoute " : "On enlève ") + nf(t) + " % = " + nf(R(t / 100, 4)) + ".",
          steps: ["1 " + (hausse ? "+ " : "− ") + nf(R(t / 100, 4)) + " = " + coefTxt(cm) + "."]
        };
      }
    },
    {
      id: "evoluer",
      nom: "Calculer une valeur après une évolution",
      rappel: "Valeur d’arrivée = valeur de départ × coefficient multiplicateur.",
      make: function (r, lvl) {
        var t = lvl === 1 ? r.pick([10, 20, 25, 50]) : r.pick([5, 8, 12, 15, 30, 35, 40]),
          V = lvl === 1 ? r.pick([40, 60, 80, 120, 200]) : r.pick([24, 36, 45, 75, 84, 150, 240, 360]),
          hausse = r.chance(0.5), cm = R(hausse ? 1 + t / 100 : 1 - t / 100, 4), Va = R(V * cm, 2),
          objet = r.pick(["Un vélo", "Un casque audio", "Un abonnement", "Une console", "Une veste"]);
        if (lvl === 3 && r.chance(0.6)) {
          var tt = r.pick([20, 25, 50, 10]), V0 = r.pick([40, 60, 80, 120, 160, 200]), h = r.chance(0.6),
            c2 = R(h ? 1 + tt / 100 : 1 - tt / 100, 4), V1 = R(V0 * c2, 2);
          return {
            q: "Après " + (h ? "une hausse" : "une baisse") + " de " + b(tt + " %") + ", le prix d’" + objet.toLowerCase() + " vaut " + b(eur(V1)) + ". Quel était son prix avant " + (h ? "la hausse" : "la baisse") + " ?",
            ans: V0, unit: "€", dp: 2,
            bad: F.uniq([R(V1 * (h ? 1 - tt / 100 : 1 + tt / 100), 2), R(V1 + (h ? -tt : tt), 2), R(V1 * c2, 2)], V0),
            why: [[R(V1 * (h ? 1 - tt / 100 : 1 + tt / 100), 2), "Le pourcentage s’applique au prix de départ, pas au prix d’arrivée : il faut diviser par " + coefTxt(c2) + "."]],
            hint1: "Prix de départ × " + coefTxt(c2) + " = " + nf(V1) + ". Pour remonter, je divise par " + coefTxt(c2) + ".",
            steps: ["Coefficient : " + coefTxt(c2) + ".", nf(V1) + " ÷ " + coefTxt(c2) + " = " + nf(V0) + " €."]
          };
        }
        return {
          q: objet + " coûte " + b(eur(V)) + ". Son prix " + (hausse ? "augmente" : "baisse") + " de " + b(t + " %") + ". Quel est son nouveau prix ?",
          gq: nf(V) + " € " + (hausse ? "+" : "−") + t + " %",
          ans: Va, unit: "€", dp: 2,
          bad: F.uniq([R(hausse ? V + t : V - t, 2), R(V * t / 100, 2), R(V * (hausse ? 1 - t / 100 : 1 + t / 100), 2)], Va),
          why: [[R(V * t / 100, 2), "Ça, c’est le montant de la " + (hausse ? "hausse" : "baisse") + ". Le nouveau prix = " + nf(V) + (hausse ? " + " : " − ") + nf(R(V * t / 100, 2)) + "."]],
          hint1: "Coefficient multiplicateur : 1 " + (hausse ? "+ " : "− ") + nf(t / 100) + " = " + coefTxt(cm) + ".",
          steps: [(hausse ? "Hausse" : "Baisse") + " de " + t + " % : je multiplie par " + coefTxt(cm) + ".", nf(V) + " × " + coefTxt(cm) + " = " + nf(Va) + " €."]
        };
      }
    },
    {
      id: "taux",
      nom: "Calculer un taux d’évolution",
      rappel: "Taux d’évolution = (valeur d’arrivée − valeur de départ) ÷ valeur de départ. En %, je multiplie par 100. Il est négatif pour une baisse.",
      make: function (r, lvl) {
        var t = lvl === 1 ? r.pick([10, 20, 25, 50, -10, -20, -25, -50]) : r.pick([4, 6, 12, 15, 30, 35, 60, -5, -8, -15, -30, -40, -60]),
          V1 = r.pick(lvl === 1 ? [40, 80, 120, 200, 400] : [50, 150, 250, 300, 500, 600, 1200]);
        if ((V1 * t) % 100) V1 = 100 * r.int(2, 12);
        var V2 = V1 + V1 * t / 100,
          ctx = r.pick([
            ["Le nombre d’inscrits à une association passe de ", " à ", "."],
            ["Le prix d’un article passe de ", " € à ", " €."],
            ["Le nombre de visiteurs d’un site passe de ", " à ", " en un mois."]
          ]);
        return {
          q: ctx[0] + b(nf(V1)) + ctx[1] + b(nf(V2)) + ctx[2] + " Quel est le taux d’évolution, en pourcentage ? (Écris un nombre négatif si c’est une baisse.)",
          gq: nf(V1) + " → " + nf(V2) + " : taux ?",
          ans: t, unit: "%",
          bad: F.uniq([V2 - V1, -t, R((V2 - V1) / V2 * 100, 2), R(V2 / V1 * 100, 2)], t),
          why: [[R((V2 - V1) / V2 * 100, 2), "On divise par la valeur de DÉPART (" + nf(V1) + "), pas par celle d’arrivée."], [V2 - V1, "Ça, c’est la variation absolue. Divise-la par " + nf(V1) + " pour avoir le taux."]],
          hint1: "Calcule d’abord la variation : " + nf(V2) + " − " + nf(V1) + ". Puis divise par " + nf(V1) + ".",
          steps: [nf(V2) + " − " + nf(V1) + " = " + nf(V2 - V1) + ".", nf(V2 - V1) + " ÷ " + nf(V1) + " = " + nf(R(t / 100, 4)) + ", soit " + signe(t) + " %."]
        };
      }
    },
    {
      id: "successives",
      nom: "Évolutions successives",
      rappel: "Pour enchainer deux évolutions, je multiplie leurs coefficients. Les pourcentages ne s’additionnent pas.",
      make: function (r, lvl) {
        var t1 = r.pick(lvl === 1 ? [10, 20, 50] : [10, 20, 25, 30, 40, 50]),
          t2 = r.pick(lvl === 1 ? [10, 20, 50] : [10, 20, 25, 30, 40, 50]),
          s1 = lvl === 1 ? 1 : r.sign(), s2 = r.sign();
        if (lvl === 1) s2 = -1;
        var c1 = 1 + s1 * t1 / 100, c2 = 1 + s2 * t2 / 100, cg = R(c1 * c2, 6), tg = R((cg - 1) * 100, 2);
        var mot = function (s, t) { return (s > 0 ? "une hausse de " : "une baisse de ") + t + " %"; };
        return {
          q: "Un prix subit " + b(mot(s1, t1)) + ", puis " + b(mot(s2, t2)) + ". Quel est le taux d’évolution global, en pourcentage ? (Négatif si c’est une baisse.)",
          gq: signe(s1 * t1) + " % puis " + signe(s2 * t2) + " %",
          ans: tg, unit: "%",
          bad: F.uniq([s1 * t1 + s2 * t2, R(cg * 100, 2), -tg], tg),
          why: [[s1 * t1 + s2 * t2, "Les pourcentages ne s’additionnent pas : la 2ᵉ évolution s’applique au prix déjà modifié. Multiplie les coefficients."]],
          hint1: "Coefficients : " + coefTxt(c1) + " et " + coefTxt(c2) + ". Multiplie-les.",
          steps: [coefTxt(c1) + " × " + coefTxt(c2) + " = " + coefTxt(cg) + ".", coefTxt(cg) + " − 1 = " + nf(R(cg - 1, 4)) + ", soit " + signe(tg) + " %."]
        };
      }
    },
    {
      id: "reciproque",
      nom: "Évolution réciproque",
      rappel: "Pour revenir à la valeur de départ, je divise par le coefficient : le coefficient réciproque est 1 ÷ CM.",
      make: function (r, lvl) {
        var paires = lvl === 1 ? [[25, 20], [100, 50]] : [[25, 20], [100, 50], [60, 37.5], [150, 60], [300, 75], [400, 80]],
          pr = r.pick(paires), versHausse = r.chance(0.5),
          t = versHausse ? pr[1] : pr[0], rep = versHausse ? pr[0] : pr[1],
          cm = R(versHausse ? 1 - t / 100 : 1 + t / 100, 4), cr = R(1 / cm, 6);
        return {
          q: "Un prix " + (versHausse ? "baisse" : "augmente") + " de " + b(nf(t) + " %") + ". De quel pourcentage doit-il " + (versHausse ? "augmenter" : "baisser") + " pour revenir à sa valeur de départ ?",
          gq: (versHausse ? "−" : "+") + nf(t) + " % : pour revenir ?",
          ans: rep, unit: "%",
          bad: F.uniq([t, R(100 - t, 2), R(2 * t, 2)], rep),
          why: [[t, "Ce n’est pas le même pourcentage : la 2ᵉ évolution s’applique au nouveau prix, qui n’est plus le même."]],
          hint1: "Coefficient de départ : " + coefTxt(cm) + ". Le coefficient réciproque est 1 ÷ " + coefTxt(cm) + ".",
          steps: ["1 ÷ " + coefTxt(cm) + " = " + coefTxt(cr) + ".", coefTxt(cr) + (versHausse ? " = 1 + " : " = 1 − ") + nf(R(Math.abs(cr - 1), 4)) + ", soit " + (versHausse ? "une hausse" : "une baisse") + " de " + nf(rep) + " %."]
        };
      }
    }
  ];

  /* ---------- 4e · séquence 6 : triangles égaux et semblables ---------- */
  function ang(L) { return F.ang(L); }
  /* angle au sommet x, écrit avec trois lettres (BAC pour le sommet A du triangle ABC) */
  function angleur(L) {
    return function (x) {
      var i = L.indexOf(x);
      if (i < 0) return F.ang(x);
      var t = i < 3 ? 0 : 3, o = [0, 1, 2].filter(function (j) { return j !== i - t; });
      return F.ang(L[t + o[0]] + x + L[t + o[1]]);
    };
  }
  function deg(x) { return nf(x) + "°"; }
  function cm(x) { return nf(R(x, 2)) + " cm"; }
  /* trois angles entiers, chacun au moins 25°, somme 180 */
  function angles3(r) {
    for (;;) {
      var a = r.int(25, 110), c = r.int(25, 110), d = 180 - a - c;
      if (d >= 25 && a !== c && a !== d && c !== d) return [a, c, d];
    }
  }
  /* coordonnées d’un triangle de côtés BC = a, AC = c2, AB = b2 placé dans une boite */
  function triangle(cotes, lettres, lab, box, opts) {
    var ab = cotes[0], bc = cotes[1], ac = cotes[2];
    var x = (ab * ab + ac * ac - bc * bc) / (2 * ab), y = Math.sqrt(Math.max(0, ac * ac - x * x));
    var P = [[0, 0], [ab, 0], [x, y]];
    var minx = Math.min(0, x), maxx = Math.max(ab, x), w = maxx - minx, h = y || 1;
    var s = Math.min((box[2] - 36) / w, (box[3] - 36) / h) * (opts && opts.k || 1);
    var ox = box[0] + (box[2] - w * s) / 2 - minx * s, oy = box[1] + box[3] - 18 - (box[3] - 36 - h * s) / 2;
    var pts = P.map(function (p) { return [ox + p[0] * s, oy - p[1] * s]; });
    var g = F.poly(pts, { w: 2.2, c: opts && opts.c });
    var cx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3, cy = (pts[0][1] + pts[1][1] + pts[2][1]) / 3;
    pts.forEach(function (p, i) {
      var dx = p[0] - cx, dy = p[1] - cy, n = Math.sqrt(dx * dx + dy * dy) || 1;
      g += F.txt(p[0] + dx / n * 14, p[1] + dy / n * 14, lettres[i], { b: true });
    });
    [[0, 1], [1, 2], [2, 0]].forEach(function (e, i) {
      if (!lab[i]) return;
      var m = [(pts[e[0]][0] + pts[e[1]][0]) / 2, (pts[e[0]][1] + pts[e[1]][1]) / 2],
        dx = m[0] - cx, dy = m[1] - cy, n = Math.sqrt(dx * dx + dy * dy) || 1;
      g += F.txt(m[0] + dx / n * 15, m[1] + dy / n * 15, lab[i], { s: 13 });
    });
    return g;
  }
  function deuxTriangles(c1, c2, L1, L2, lab1, lab2) {
    var g = triangle(c1, L1, lab1, [0, 0, 180, 170]) + triangle(c2, L2, lab2, [190, 0, 210, 170]);
    return F.svg(400, 175, g, "deux triangles");
  }
  /* trois longueurs entières qui forment un vrai triangle (pas trop aplati) */
  function cotesTri(r, max) {
    for (;;) {
      var a = r.int(3, max), c = r.int(3, max), d = r.int(3, max);
      var s = [a, c, d].sort(function (x, y) { return x - y; });
      if (s[0] + s[1] > s[2] + 1 && !(a === c && c === d)) return [a, c, d];
    }
  }
  var COEFS = { 1: [2, 3, 4, 0.5], 2: [1.5, 2.5, 3, 0.5, 1.2], 3: [1.5, 2.5, 0.75, 1.25, 0.4, 1.6] };

  var SQ06 = [
    {
      id: "angles",
      nom: "Reconnaitre deux triangles semblables avec les angles",
      rappel: "Deux triangles sont semblables si leurs angles sont deux à deux égaux. Il suffit de vérifier deux angles : le troisième vaut 180° moins les deux autres.",
      make: function (r, lvl) {
        var A = angles3(r), oui = r.chance(0.5), L = F.letters(r, 6),
          i1 = r.shuffle([0, 1, 2]).slice(0, 2), i2 = r.shuffle([0, 1, 2]).slice(0, 2),
          B = A.slice();
        var ang = angleur(L);
        if (!oui) { var e = r.pick([-12, -8, -5, 5, 8, 12]); B = [A[0] + e, A[1] - e, A[2]]; if (B[0] < 15 || B[1] < 15) B = [A[0] + 6, A[1] - 6, A[2]]; }
        if (lvl === 1) { i1 = [0, 1]; i2 = [0, 1]; }
        var t1 = L[0] + L[1] + L[2], t2 = L[3] + L[4] + L[5];
        var d1 = i1.map(function (k) { return ang(L[k]) + " = " + deg(A[k]); }).join(" et "),
          d2 = i2.map(function (k) { return ang(L[3 + k]) + " = " + deg(B[k]); }).join(" et ");
        var m1 = [0, 1, 2].filter(function (k) { return i1.indexOf(k) < 0; })[0],
          m2 = [0, 1, 2].filter(function (k) { return i2.indexOf(k) < 0; })[0];
        var s1 = A.slice().sort(function (x, y) { return x - y; }).map(deg).join(", "),
          s2 = B.slice().sort(function (x, y) { return x - y; }).map(deg).join(", ");
        return {
          type: "choice",
          q: "Dans le triangle " + b(t1) + " : " + d1 + ". Dans le triangle " + b(t2) + " : " + d2 + ". Ces deux triangles sont-ils semblables ?",
          opts: ["Oui", "Non", "On ne peut pas savoir"],
          ans: oui ? "Oui" : "Non",
          keepOrder: true,
          hint1: "Calcule le troisième angle de chaque triangle (la somme fait 180°), puis compare.",
          steps: [
            ang(L[m1]) + " = 180° − " + deg(A[i1[0]]) + " − " + deg(A[i1[1]]) + " = " + deg(A[m1]) + ".",
            ang(L[3 + m2]) + " = 180° − " + deg(B[i2[0]]) + " − " + deg(B[i2[1]]) + " = " + deg(B[m2]) + ".",
            t1 + " : " + s1 + " ; " + t2 + " : " + s2 + ". " + (oui ? "Les angles sont deux à deux égaux : ils sont semblables." : "Les angles ne sont pas les mêmes : ils ne sont pas semblables.")
          ]
        };
      }
    },
    {
      id: "homologues",
      nom: "Trouver les côtés homologues",
      rappel: "Dans deux triangles semblables (ou égaux), deux côtés sont homologues s’ils sont opposés à des angles égaux.",
      make: function (r, lvl) {
        var L = F.letters(r, 6), A = angles3(r), perm = lvl === 1 ? [0, 1, 2] : r.shuffle([0, 1, 2]);
        var ang = angleur(L);
        /* le sommet k du 1er triangle correspond au sommet perm[k] du 2e */
        var cote = r.int(0, 2), u = (cote + 1) % 3, v = (cote + 2) % 3; /* côté opposé au sommet cote */
        var pu = Math.min(perm[u], perm[v]), pv = Math.max(perm[u], perm[v]);
        var bon = "[" + L[3 + pu] + L[3 + pv] + "]";
        var opts = [[0, 1], [1, 2], [0, 2]].map(function (p) { return "[" + L[3 + p[0]] + L[3 + p[1]] + "]"; });
        var t1 = L[0] + L[1] + L[2], t2 = L[3] + L[4] + L[5];
        var B = []; perm.forEach(function (p, k) { B[p] = A[k]; });
        var donnees = lvl === 1
          ? "avec " + [0, 1, 2].map(function (k) { return ang(L[k]) + " = " + ang(L[3 + perm[k]]); }).join(", ")
          : "avec " + [0, 1, 2].map(function (k) { return ang(L[k]) + " = " + deg(A[k]); }).join(", ") + " et " + [0, 1, 2].map(function (k) { return ang(L[3 + k]) + " = " + deg(B[k]); }).join(", ");
        return {
          type: "choice",
          q: "Les triangles " + b(t1) + " et " + b(t2) + " sont semblables, " + donnees + ". Quel côté de " + t2 + " est homologue de " + b("[" + L[u] + L[v] + "]") + " ?",
          opts: opts, ans: bon,
          hint1: "[" + L[u] + L[v] + "] est le côté opposé à l’angle " + ang(L[cote]) + ". Cherche l’angle égal dans " + t2 + ".",
          steps: [
            "[" + L[u] + L[v] + "] est opposé à " + ang(L[cote]) + (lvl === 1 ? "." : " = " + deg(A[cote]) + "."),
            "L’angle égal dans " + t2 + " est " + ang(L[3 + perm[cote]]) + " ; le côté opposé est " + bon + "."
          ]
        };
      }
    },
    {
      id: "coef",
      nom: "Le coefficient d’agrandissement ou de réduction",
      rappel: "Si deux triangles sont semblables, les longueurs de l’un s’obtiennent en multipliant celles de l’autre par un même nombre k. k = longueur dans le 2e ÷ longueur homologue dans le 1er.",
      make: function (r, lvl) {
        var k = r.pick(COEFS[lvl] || COEFS[2]), L = F.letters(r, 6), AB = r.int(2, 9) * (k === 0.75 || k === 1.25 || k === 0.4 || k === 1.6 ? 4 : k === 1.2 ? 5 : 2), DE = R(AB * k, 2);
        var t1 = L[0] + L[1] + L[2], t2 = L[3] + L[4] + L[5];
        return {
          q: "Les triangles " + b(t1) + " et " + b(t2) + " sont semblables ; les côtés [" + L[0] + L[1] + "] et [" + L[3] + L[4] + "] sont homologues. " + L[0] + L[1] + " = " + cm(AB) + " et " + L[3] + L[4] + " = " + cm(DE) + ". Par quel nombre faut-il multiplier les longueurs de " + t1 + " pour obtenir celles de " + t2 + " ?",
          gq: cm(AB) + " → " + cm(DE) + " : × ?",
          ans: k,
          bad: F.uniq([R(AB / DE, 4), R(DE - AB, 2), R(DE * AB, 2)], k),
          why: [[R(DE - AB, 2), "Les longueurs ne s’obtiennent pas en ajoutant, mais en multipliant : divise " + nf(DE) + " par " + nf(AB) + "."], [R(AB / DE, 4), "Tu as divisé dans le mauvais sens : c’est " + L[3] + L[4] + " ÷ " + L[0] + L[1] + "."]],
          hint1: "k = " + L[3] + L[4] + " ÷ " + L[0] + L[1] + ".",
          steps: ["k = " + nf(DE) + " ÷ " + nf(AB) + " = " + nf(k) + ".", k > 1 ? "k > 1 : c’est un agrandissement." : "k < 1 : c’est une réduction."]
        };
      }
    },
    {
      id: "longueur",
      nom: "Calculer une longueur dans des triangles semblables",
      rappel: "Les longueurs des côtés homologues sont proportionnelles : je calcule le coefficient avec deux côtés homologues connus, puis je l’applique.",
      make: function (r, lvl) {
        var k = r.pick(COEFS[lvl] || COEFS[2]), L = F.letters(r, 6), c = cotesTri(r, 9), m = (k === 0.75 || k === 1.25 || k === 0.4 || k === 1.6) ? 4 : k === 1.2 ? 5 : 2;
        var ang = angleur(L);
        c = c.map(function (x) { return x * m; });
        var d = c.map(function (x) { return R(x * k, 2); });
        var t1 = L[0] + L[1] + L[2], t2 = L[3] + L[4] + L[5];
        var noms1 = [L[0] + L[1], L[1] + L[2], L[0] + L[2]], noms2 = [L[3] + L[4], L[4] + L[5], L[3] + L[5]];
        var connu = r.int(0, 2), cherche = (connu + r.int(1, 2)) % 3, troisieme = 3 - connu - cherche;
        var ans = d[cherche];
        var lab1 = c.map(nf), lab2 = [0, 1, 2].map(function (i) { return i === connu ? nf(d[i]) : i === cherche ? "?" : ""; });
        return {
          q: "Les triangles " + b(t1) + " et " + b(t2) + " sont semblables, avec " + ang(L[0]) + " = " + ang(L[3]) + ", " + ang(L[1]) + " = " + ang(L[4]) + " et " + ang(L[2]) + " = " + ang(L[5]) + ". " + noms1[0] + " = " + cm(c[0]) + ", " + noms1[1] + " = " + cm(c[1]) + ", " + noms1[2] + " = " + cm(c[2]) + " et " + noms2[connu] + " = " + cm(d[connu]) + ". Calcule " + b(noms2[cherche]) + ".",
          gq: "Semblables : " + noms2[cherche] + " ?",
          fig: deuxTriangles(c, d, [L[0], L[1], L[2]], [L[3], L[4], L[5]], lab1, lab2),
          ans: ans, unit: "cm",
          bad: F.uniq([R(c[cherche] + d[connu] - c[connu], 2), R(c[cherche] / k, 2), c[cherche], d[troisieme]], ans),
          why: [[R(c[cherche] + d[connu] - c[connu], 2), "On ne passe pas d’un triangle à l’autre en ajoutant, mais en multipliant par le coefficient."]],
          hint1: "Côtés homologues connus : " + noms1[connu] + " et " + noms2[connu] + ". Le coefficient est " + noms2[connu] + " ÷ " + noms1[connu] + ".",
          steps: ["k = " + nf(d[connu]) + " ÷ " + nf(c[connu]) + " = " + nf(k) + ".", noms2[cherche] + " = " + nf(k) + " × " + noms1[cherche] + " = " + nf(k) + " × " + nf(c[cherche]) + " = " + nf(ans) + " cm."]
        };
      }
    },
    {
      id: "longueurs",
      nom: "Reconnaitre deux triangles semblables avec les longueurs",
      rappel: "Deux triangles sont semblables si les longueurs de leurs côtés sont proportionnelles. Je range les côtés de chaque triangle du plus petit au plus grand, puis je compare les quotients.",
      make: function (r, lvl) {
        var c = cotesTri(r, 9).sort(function (x, y) { return x - y; }), k = r.pick(lvl === 1 ? [2, 3] : [1.5, 2, 2.5, 3]), oui = r.chance(0.5);
        if (k === 1.5 || k === 2.5) c = c.map(function (x) { return x * 2; });
        var d = c.map(function (x) { return R(x * k, 2); });
        if (!oui) { var i = r.int(0, 2); d[i] = R(d[i] + r.pick([-1, 1, 2]), 2); if (d[i] <= 0) d[i] = R(c[i] * k + 1, 2); }
        var aff = r.shuffle(d.slice()), ds = d.slice().sort(function (x, y) { return x - y; });
        var q = ds.map(function (x, i) { return R(x / c[i], 4); });
        return {
          type: "choice",
          q: "Un triangle a pour côtés " + c.map(cm).join(", ") + ". Un autre triangle a pour côtés " + aff.map(cm).join(", ") + ". Ces triangles sont-ils semblables ?",
          opts: ["Oui", "Non"], ans: oui ? "Oui" : "Non", keepOrder: true,
          hint1: "Range les côtés du 2e triangle dans l’ordre croissant, puis divise chacun par le côté correspondant du 1er.",
          steps: [
            "Rangés : " + c.map(nf).join(" ; ") + " et " + ds.map(nf).join(" ; ") + ".",
            "Quotients : " + ds.map(function (x, i) { return nf(x) + " ÷ " + nf(c[i]) + " = " + nf(q[i]); }).join(" ; ") + ".",
            oui ? "Les trois quotients sont égaux : les longueurs sont proportionnelles, les triangles sont semblables." : "Les quotients ne sont pas tous égaux : les triangles ne sont pas semblables."
          ]
        };
      }
    },
    {
      id: "egaux",
      nom: "Reconnaitre deux triangles égaux",
      rappel: "Deux triangles sont égaux s’ils ont : leurs trois côtés deux à deux de même longueur ; ou un angle égal compris entre deux côtés de même longueur ; ou un côté de même longueur compris entre deux angles égaux.",
      make: function (r, lvl) {
        var L = F.letters(r, 6), A = L[0], B = L[1], C = L[2], D = L[3], E = L[4], Fx = L[5];
        var ang = angleur(L);
        var cas = r.pick(lvl === 1 ? ["CCC", "CAC", "AAA"] : ["CCC", "CAC", "ACA", "AAA", "CCA"]);
        var OUI = "Ils sont égaux", SEMB = "Ils sont semblables, mais pas forcément égaux", RIEN = "On ne peut pas conclure";
        var d, ans, expl;
        if (cas === "CCC") { d = A + B + " = " + D + E + ", " + B + C + " = " + E + Fx + " et " + A + C + " = " + D + Fx; ans = OUI; expl = "Les trois côtés sont deux à deux de même longueur : c’est la définition de triangles égaux."; }
        else if (cas === "CAC") { d = A + B + " = " + D + E + ", " + A + C + " = " + D + Fx + " et " + ang(A) + " = " + ang(D); ans = OUI; expl = "L’angle " + ang(A) + " est compris entre [" + A + B + "] et [" + A + C + "] : un angle égal entre deux côtés de même longueur, les triangles sont égaux."; }
        else if (cas === "ACA") { d = B + C + " = " + E + Fx + ", " + ang(B) + " = " + ang(E) + " et " + ang(C) + " = " + ang(Fx); ans = OUI; expl = "Le côté [" + B + C + "] est compris entre les angles " + ang(B) + " et " + ang(C) + " : un côté de même longueur entre deux angles égaux, les triangles sont égaux."; }
        else if (cas === "AAA") { d = ang(A) + " = " + ang(D) + ", " + ang(B) + " = " + ang(E) + " et " + ang(C) + " = " + ang(Fx); ans = SEMB; expl = "Les mêmes angles ne suffisent pas : un triangle et son agrandissement ont les mêmes angles. Ils sont semblables, mais leurs côtés peuvent être plus grands."; }
        else { d = A + B + " = " + D + E + ", " + B + C + " = " + E + Fx + " et " + ang(A) + " = " + ang(D); ans = RIEN; expl = "L’angle " + ang(A) + " n’est pas compris entre [" + A + B + "] et [" + B + C + "] (ces côtés se rencontrent en " + B + ") : aucun cas d’égalité ne s’applique."; }
        return {
          type: "choice",
          q: "On sait que " + d + ". Que peut-on dire des triangles " + b(A + B + C) + " et " + b(D + E + Fx) + " ?",
          opts: [OUI, SEMB, RIEN], ans: ans, keepOrder: true,
          hint1: "Repère ce qui est donné : trois côtés ? deux côtés et l’angle entre eux ? un côté et les deux angles à ses bouts ? seulement des angles ?",
          steps: [expl]
        };
      }
    }
  ];

  if (!G.has("2nde-sq07")) G.chap("2nde-sq07", SQ07);
  if (!G.has("4e-sq06")) G.chap("4e-sq06", SQ06);
})();
