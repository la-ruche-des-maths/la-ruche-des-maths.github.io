/* La Ruche · « Comment ça marche » : ce qui compte pour la note, ce qui ne compte pas,
   et comment le professeur voit le travail. La page s'adapte à la classe de l'élève connecté. */
(function () {
  "use strict";
  var AX = window.AX;
  if (!AX) return;
  var C = (AX.cadre = {});

  var NOTE_TRAVAIL = { "2nde": 1, "6e": 1, "4e": 1 };          /* classes avec la note de travail */
  var VACANCES = { "2nde": 1, "6e": 1, "4e": 1 };              /* classes avec des devoirs de vacances */
  var LABO = {                                                  /* labos notés, par classe */
    "2nde": { nom: "Le labo Python", note: "une seule note, celle de ta meilleure séance" },
    "snt": { nom: "Le labo SNT", note: "une note par thème, celle de ta meilleure séance du thème" },
    "1re": { nom: "Le labo de sciences", note: "une note par thème, celle de ta meilleure séance du thème" }
  };
  var NOMS = { "2nde": "Seconde", "1re": "1re", "snt": "SNT", "6e": "6e", "4e": "4e" };

  function classe() {
    var c = "";
    try { c = (AX.store && AX.store.get("maClasse", "")) || ""; } catch (e) {}
    return NOMS[c] ? c : "";
  }
  function bloc(ic, titre, texte) {
    return '<div class="tip"><span class="e">' + ic + "</span><div><b>" + titre + "</b><br>" + texte + "</div></div>";
  }

  C.html = function () {
    var cl = classe(), tous = !cl, lb = LABO[cl];
    function li(x) { return "<li>" + x + "</li>"; }
    var compte = li("<b>Les évaluations en classe</b> : l’essentiel de ta note (dates sur Pronote).");
    if (tous || NOTE_TRAVAIL[cl]) compte += li("<b>Le travail de la semaine</b>" + (tous ? " (6e, 4e, Seconde)" : "") +
      ", dès le 1<sup>er</sup> février : une petite note chaque mois. Semaine faite sérieusement 20, trop vite 12, commencée 6, pas faite 0. " +
      "Sérieusement = au moins 3 questions sur 4, en prenant le temps de chercher. Les erreurs ne comptent pas ; ta plus mauvaise semaine du mois non plus.");
    if (tous || lb) compte += li("<b>" + (tous ? "Les labos (Python, SNT, sciences)" : lb.nom) + "</b> : " +
      (tous ? "ta meilleure séance (par thème en SNT et en sciences)" : lb.note) + ", grâce au code de bilan que tu recopies à la fin de la séance.");
    var libre = "S’entrainer, automatismes, cartes flash, jeux, évaluations blanches" +
      (tous || VACANCES[cl] ? ", devoirs de vacances" : "") + (!tous && !NOTE_TRAVAIL[cl] ? ", travail de la semaine" : "") +
      ". Fais-en autant que tu veux : une erreur ne fait jamais perdre de points.";
    var labo = tous || lb ? " Seule exception : en labo, tu recopies ton code de bilan sur la feuille de codes." : "";
    return "<p>En bref" + (cl ? ", pour ta classe (<b>" + NOMS[cl] + "</b>)" : "") + " :</p>" +
      bloc("✅", "Ce qui compte pour ta note", '<ul class="c-liste">' + compte + "</ul>") +
      bloc("🆓", "Ce qui ne compte pas (mais ton professeur le voit)", libre) +
      bloc("👀", "Comment ton professeur le voit", "Tu entres avec ta classe, ton numéro et ton code : le site lui envoie tout seul ce que tu fais, sous ton numéro (jamais ton nom). <b>Tu n’as rien à lui donner.</b>" + labo +
        " Ton code est personnel. Fais ton travail de la semaine sur un seul appareil.") +
      bloc("🤝", "Pas de triche", "Chercher les réponses dans le code de la page ou utiliser le numéro d’un autre, c’est tricher. Si tu bloques, sers-toi des aides.");
  };

  /* une petite carte « Comment ça marche » sur la page de la classe, après les autres */
  if (AX.semaine && typeof AX.semaine.carte === "function") {
    var carte = AX.semaine.carte;
    AX.semaine.carte = function (cl) {
      return carte.apply(this, arguments) +
        '<a class="card sem-card" href="#/cadre"><div class="kicker">📋 Comment ça marche</div><b>Ce qui est noté, ce qui ne l’est pas</b><span class="small muted">Et comment ton professeur voit ton travail.</span></a>';
    };
  }
})();
