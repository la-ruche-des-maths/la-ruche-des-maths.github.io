/* La Ruche · cours en ligne des chapitres à découvrir pendant les vacances
   2nde séquence 7 et 4e séquence 6 (le cours de la 6e séquence 8 existe déjà) */
(function () {
  "use strict";
  var AX = window.AX;
  if (!AX || !AX.CB) return;
  var C = (AX.COURS = AX.COURS || {}), K = AX.CB, FI = (AX.FICHES = AX.FICHES || {});
  var D = K.D, P = K.P, M = K.M, E = K.E, A = K.A, J = K.J, ol = K.ol, tab = K.tab, fr = K.fr, ang = K.ang;

  if (!C["2nde-sq07"]) C["2nde-sq07"] = {
    intro: "Proportions, pourcentages et évolutions : calculer une part, un taux d’évolution, un coefficient multiplicateur, enchainer deux évolutions et revenir en arrière.",
    parts: [
      ["1. Proportion et pourcentage", [
        D("Proportion", [
          "Une partie A contient n<sub>A</sub> éléments d’un ensemble E qui en contient n<sub>E</sub>. La <b>proportion</b> de A dans E est p = " + fr("n<sub>A</sub>", "n<sub>E</sub>") + ".",
          "C’est un nombre entre 0 et 1, qu’on écrit souvent en pourcentage : p = 0,35 = 35 %."
        ]),
        E("Calculer une proportion", "Dans un lycée de 1 200 élèves, 420 sont demi-pensionnaires. p = 420 ÷ 1 200 = 0,35 : <b>35 %</b> des élèves sont demi-pensionnaires."),
        M("Calculer une partie", [
          "Si je connais la proportion p et l’effectif total, j’obtiens la partie : <b>n<sub>A</sub> = p × n<sub>E</sub></b>.",
          "Un lycée compte 850 élèves, dont 34 % d’externes : 0,34 × 850 = 289 externes."
        ]),
        P("Proportion d’une proportion", [
          "Si A représente une proportion p₁ de E, et B une proportion p₂ de A, alors B représente <b>p₁ × p₂</b> de E.",
          "60 % des salariés sont des femmes, et 25 % d’entre elles sont à temps partiel : 0,60 × 0,25 = 0,15. Les femmes à temps partiel représentent 15 % des salariés."
        ]),
        J([
          ["Sur 250 personnes interrogées, 90 ont répondu « oui ». Quelle proportion, en % ?", "90 ÷ 250 = 0,36, soit 36 %"],
          ["Calcule 15 % de 340.", "0,15 × 340 = 51"],
          ["40 % des élèves prennent le bus ; 30 % d’entre eux ont plus de 30 min de trajet. Quelle proportion de tous les élèves ?", "0,40 × 0,30 = 0,12, soit 12 %"]
        ])
      ]],
      ["2. Évolution : taux et coefficient multiplicateur", [
        D("Variation et taux d’évolution", [
          "Une quantité passe d’une valeur de départ V<sub>D</sub> à une valeur d’arrivée V<sub>A</sub>.",
          "La <b>variation absolue</b> est V<sub>A</sub> − V<sub>D</sub>. Le <b>taux d’évolution</b> est t = " + fr("V<sub>A</sub> − V<sub>D</sub>", "V<sub>D</sub>") + ". Il est positif pour une hausse, négatif pour une baisse."
        ]),
        E("Calculer un taux d’évolution", "Un prix passe de 80 € à 92 €. t = (92 − 80) ÷ 80 = 12 ÷ 80 = 0,15 : <b>hausse de 15 %</b>. On divise toujours par la valeur de <b>départ</b>."),
        P("Le coefficient multiplicateur", [
          "Évoluer d’un taux t, c’est multiplier par <b>CM = 1 + t</b> : V<sub>A</sub> = (1 + t) × V<sub>D</sub>.",
          tab([["Hausse de 20 %", "× 1,2"], ["Hausse de 5 %", "× 1,05"], ["Baisse de 30 %", "× 0,7"], ["Baisse de 2 %", "× 0,98"]], ["Évolution", "Je multiplie par"]),
          "CM > 1 : c’est une hausse. CM < 1 : c’est une baisse."
        ]),
        M("Appliquer une évolution", [
          "Un vélo coûte 240 € et baisse de 15 %. CM = 1 − 0,15 = 0,85. Nouveau prix : 240 × 0,85 = <b>204 €</b>.",
          "Pour retrouver la valeur de départ, je divise par CM : après une hausse de 20 %, un prix vaut 96 € ; avant, il valait 96 ÷ 1,2 = <b>80 €</b> (et non 96 − 20 % de 96)."
        ]),
        J([
          ["Une baisse de 8 % correspond à multiplier par… ?", "1 − 0,08 = 0,92"],
          ["Multiplier par 1,35, c’est… ?", "Une hausse de 35 %"],
          ["Le nombre d’inscrits passe de 400 à 340. Taux d’évolution ?", "(340 − 400) ÷ 400 = −0,15 : baisse de 15 %"]
        ])
      ]],
      ["3. Évolutions successives et évolution réciproque", [
        P("Évolutions successives", [
          "Si une quantité évolue avec le coefficient CM₁, puis avec CM₂, l’évolution globale a pour coefficient <b>CM = CM₁ × CM₂</b>.",
          "Une hausse de 20 % puis une baisse de 10 % : 1,2 × 0,9 = 1,08. Évolution globale : <b>hausse de 8 %</b>."
        ]),
        A("Attention", "Les pourcentages <b>ne s’additionnent pas</b> : +20 % puis −10 % ne font pas +10 %. La deuxième évolution s’applique à la valeur déjà modifiée."),
        P("Évolution réciproque", [
          "L’évolution qui ramène à la valeur de départ a pour coefficient <b>" + fr("1", "CM") + "</b>.",
          "Après une hausse de 25 % (CM = 1,25), il faut multiplier par 1 ÷ 1,25 = 0,8 : une <b>baisse de 20 %</b>, et non de 25 %."
        ]),
        J([
          ["+50 % puis −50 % : évolution globale ?", "1,5 × 0,5 = 0,75 : baisse de 25 %"],
          ["Deux hausses successives de 10 % : évolution globale ?", "1,1 × 1,1 = 1,21 : hausse de 21 %"],
          ["Un prix baisse de 20 %. Quelle hausse pour revenir au prix de départ ?", "1 ÷ 0,8 = 1,25 : hausse de 25 %"]
        ])
      ]]
    ]
  };

  if (!C["4e-sq06"]) C["4e-sq06"] = {
    intro: "Reconnaitre deux triangles égaux ou semblables, trouver les éléments homologues et calculer des longueurs avec le coefficient d’agrandissement ou de réduction.",
    parts: [
      ["1. Les triangles égaux", [
        D("Triangles égaux", [
          "Deux triangles sont <b>égaux</b> quand leurs trois côtés sont deux à deux de même longueur.",
          "On peut alors les superposer exactement (au besoin en retournant le calque)."
        ]),
        P("Éléments homologues", [
          "Si deux triangles sont égaux, leurs angles sont aussi deux à deux égaux.",
          "Les sommets, côtés et angles qui se correspondent s’appellent <b>homologues</b>. J’écris les triangles dans l’ordre de la correspondance : « ABC et DEF sont égaux » veut dire A ↔ D, B ↔ E, C ↔ F, donc AB = DE, BC = EF, AC = DF et " + ang("BAC") + " = " + ang("EDF") + "…"
        ]),
        J([
          ["ABC et RST sont égaux (A ↔ R, B ↔ S, C ↔ T) et BC = 7 cm. Quelle longueur de RST vaut 7 cm ?", "ST"],
          ["Dans ces triangles, " + ang("BAC") + " = 52°. Quel angle de RST mesure 52° ?", ang("SRT")]
        ])
      ]],
      ["2. Reconnaitre deux triangles égaux", [
        P("Les cas d’égalité", [
          "Pour prouver que deux triangles sont égaux, il suffit de l’un de ces trois cas :",
          ol([
            "leurs <b>trois côtés</b> sont deux à deux de même longueur ;",
            "un <b>angle égal compris entre deux côtés</b> de même longueur ;",
            "un <b>côté de même longueur compris entre deux angles</b> égaux."
          ])
        ]),
        E("Exemple", "AB = DE = 5 cm, AC = DF = 4 cm et " + ang("BAC") + " = " + ang("EDF") + " = 60°. L’angle " + ang("BAC") + " est compris entre [AB] et [AC] : les triangles ABC et DEF sont égaux."),
        A("Attention", [
          "Trois angles égaux ne suffisent pas : un triangle et son agrandissement ont les mêmes angles, mais pas les mêmes côtés.",
          "L’angle doit être <b>entre</b> les deux côtés : avec AB = DE, BC = EF et " + ang("BAC") + " = " + ang("EDF") + ", on ne peut pas conclure ([AB] et [BC] se rencontrent en B, pas en A)."
        ]),
        J([
          ["BC = EF, " + ang("ABC") + " = " + ang("DEF") + " et " + ang("ACB") + " = " + ang("DFE") + ". Les triangles ABC et DEF sont-ils égaux ?", "Oui : un côté de même longueur compris entre deux angles égaux"],
          [ang("BAC") + " = " + ang("EDF") + ", " + ang("ABC") + " = " + ang("DEF") + ", " + ang("ACB") + " = " + ang("DFE") + ". Égaux ?", "Pas forcément : ils sont semblables"]
        ])
      ]],
      ["3. Les triangles semblables", [
        D("Triangles semblables", [
          "Deux triangles sont <b>semblables</b> quand leurs angles sont deux à deux égaux. L’un est un agrandissement ou une réduction de l’autre.",
          "Deux triangles égaux sont semblables ; l’inverse n’est pas toujours vrai."
        ]),
        P("Deux angles suffisent", "La somme des angles d’un triangle vaut 180° : si deux angles sont égaux deux à deux, le troisième l’est aussi."),
        E("Exemple", "ABC : " + ang("BAC") + " = 50°, " + ang("ABC") + " = 70°. DEF : " + ang("EDF") + " = 50°, " + ang("DFE") + " = 60°. Je calcule " + ang("ACB") + " = 180° − 50° − 70° = 60° et " + ang("DEF") + " = 180° − 50° − 60° = 70°. Les angles sont 50°, 70°, 60° dans les deux triangles : ils sont semblables."),
        J([
          ["Triangle 1 : 40° et 80°. Triangle 2 : 60° et 40°. Semblables ?", "Oui : 40°, 80°, 60° dans les deux"],
          ["Triangle 1 : 35° et 90°. Triangle 2 : 35° et 60°. Semblables ?", "Non : 35°, 90°, 55° contre 35°, 60°, 85°"]
        ])
      ]],
      ["4. Longueurs proportionnelles", [
        P("Côtés proportionnels", [
          "Si deux triangles sont semblables, les longueurs de leurs côtés homologues sont <b>proportionnelles</b> : je passe de l’un à l’autre en multipliant par un même nombre k.",
          "Réciproquement, si les longueurs des côtés de deux triangles sont proportionnelles, ces triangles sont semblables.",
          "k > 1 : c’est un agrandissement. k < 1 : c’est une réduction."
        ]),
        M("Calculer une longueur", [
          ol([
            "Je repère les côtés homologues (opposés à des angles égaux).",
            "Avec deux côtés homologues connus, je calcule k.",
            "Je multiplie la longueur connue par k (ou je divise pour revenir au 1er triangle)."
          ]),
          tab([["ABC", "AB = 4", "BC = 6", "AC = 5"], ["DEF", "DE = 10", "EF = ?", "DF = ?"]]),
          "k = 10 ÷ 4 = 2,5. EF = 2,5 × 6 = <b>15 cm</b> et DF = 2,5 × 5 = <b>12,5 cm</b>."
        ]),
        M("Vérifier si deux triangles sont semblables", "Je range les côtés de chaque triangle du plus petit au plus grand, puis je calcule les trois quotients. 4 ; 6 ; 7 et 10 ; 15 ; 17,5 : 10 ÷ 4 = 2,5, 15 ÷ 6 = 2,5, 17,5 ÷ 7 = 2,5. Les quotients sont égaux : semblables."),
        J([
          ["ABC et DEF semblables, AB = 3 cm et DE = 12 cm (homologues). Coefficient ?", "k = 12 ÷ 3 = 4"],
          ["Avec ce coefficient, si BC = 5 cm, combien vaut EF ?", "4 × 5 = 20 cm"],
          ["3 ; 4 ; 5 et 6 ; 8 ; 11 : semblables ?", "Non : 11 ÷ 5 = 2,2 alors que 6 ÷ 3 = 2"]
        ])
      ]]
    ]
  };

  /* « L’essentiel » : une phrase par idée, reliée aux compétences des exercices */
  if (!FI["2nde-sq07"]) FI["2nde-sq07"] = [
    ["Proportion = partie ÷ total (× 100 pour l’avoir en %)", ["proportion", "partie"]],
    ["Proportion d’une proportion : on multiplie", ["propprop"]],
    ["Taux = (arrivée − départ) ÷ départ", ["taux"]],
    ["Hausse de t % : × (1 + t) · baisse de t % : × (1 − t)", ["coef", "evoluer"]],
    ["Évolutions successives : on multiplie les coefficients", ["successives"]],
    ["Pour revenir en arrière : coefficient 1 ÷ CM", ["reciproque", "evoluer"]]
  ];
  if (!FI["4e-sq06"]) FI["4e-sq06"] = [
    ["Égaux : 3 côtés égaux, ou un angle entre deux côtés égaux, ou un côté entre deux angles égaux", ["egaux"]],
    ["Semblables : les angles sont deux à deux égaux (deux suffisent)", ["angles"]],
    ["Homologues : opposés à des angles égaux", ["homologues"]],
    ["Semblables ⇔ côtés proportionnels, coefficient k", ["coef", "longueurs"]],
    ["Longueur cherchée = k × longueur homologue", ["longueur"]]
  ];
})();
