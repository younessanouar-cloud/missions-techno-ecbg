/* Chaines de fonctionnement - donnees officielles du simulateur gcormi
 * Source : https://gcormi.forge.apps.education.fr/missions-techno/chaine/index.html
 * (objet MISSIONS embarque, recupere le 04/12/2026).
 *
 * Les 21 missions de l atelier Chaines sont reproduites SANS modification :
 * blocs (infoBlocks / energieBlocks), banques (composantsBank / fluxBank),
 * curseurs (sliders) et calculs d instruments (computeMeters).
 * Seules les consignes renvoyant vers la plateforme Neo ont ete remplacees
 * par des consignes ECBG dans chaines.html.
 */
window.CHAINES_MISSIONS = {
  "5e-lampe-torche": {
    id: "5e-lampe-torche",
    level: "5e",
    icon: "🔦",
    title: "5e - La lampe torche à DEL",
    desc: "Fiche technique de la lampe torche (une seule chaîne à étudier : la chaîne d'énergie) :",
    infos: [
      "<strong>Source d'énergie :</strong> des piles stockent l'énergie et la fournissent au circuit sous forme d'énergie électrique.",
      "<strong>Commande :</strong> un interrupteur à glissière ferme ou ouvre le circuit : fermé, il laisse passer le courant, ouvert, il l'arrête.",
      "<strong>Lumière :</strong> une diode électroluminescente (DEL), petite lampe sans filament, transforme l'énergie électrique en lumière.",
      "<strong>Faisceau :</strong> un réflecteur en forme de cuvette, placé derrière la DEL, renvoie la lumière vers l'avant pour former un faisceau dirigé."
    ],
    tasks: [
      "Place dans la <strong>Chaîne d'énergie</strong> les composants et les formes d'énergie (repères <strong>[1a]</strong> à <strong>[1f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, puis ouvre et ferme l'interrupteur avec le curseur : observe ce que fait la lampe.",
      "Reporte tes réponses dans Neo."
    ],
    infoBlocks: [],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Stocker et fournir l'énergie", slotId: "1a", correct: "Des piles", hint: "Quel élément stocke l'énergie dans la lampe torche ?" },
      { type: "arrow", slotId: "1b", correct: "Énergie électrique", hint: "Quelle forme d'énergie les piles envoient-elles dans le circuit ?" },
      { type: "fn", verb: "Distribuer", role: "Laisser passer ou couper le courant", slotId: "1c", correct: "Interrupteur", hint: "Quel composant ferme ou ouvre le circuit ?" },
      { type: "fn", verb: "Convertir", role: "Transformer l'énergie électrique", slotId: "1d", correct: "DEL (diode électroluminescente)", hint: "Quel composant produit la lumière ?" },
      { type: "arrow", slotId: "1e", correct: "Énergie lumineuse", hint: "Quelle forme d'énergie utile sort de la DEL ?" },
      { type: "fn", verb: "Transmettre", role: "Diriger la lumière vers l'avant", slotId: "1f", correct: "Réflecteur", hint: "Quel élément renvoie la lumière en un faisceau ?" },
      { type: "io", title: "Action finale", fixed: "Faisceau lumineux devant soi" }
    ],
    composantsBank: [
      "Moteur électrique",
      "DEL (diode électroluminescente)",
      "Panneau solaire",
      "Interrupteur",
      "Engrenages",
      "Des piles",
      "Réflecteur",
      "Résistance chauffante"
    ],
    fluxBank: [
      "Énergie thermique",
      "Énergie lumineuse",
      "Énergie mécanique",
      "Énergie chimique",
      "Énergie électrique"
    ],
    sliders: [
      { id: "interrupteur", label: "Interrupteur (0 = ouvert, 1 = fermé)", min: 0, max: 1, val: 1, unit: "" }
    ],
    computeMeters: function(vals, isChainValid) {
      const ferme = vals.interrupteur === 1;
      const actif = isChainValid && ferme;
      return {
        actif,
        stateText: !isChainValid
          ? "❌ Lampe non fonctionnelle : mets sous tension après avoir placé tous les blocs"
          : (ferme ? "🟢 Lampe allumée (faisceau devant soi)" : "⏸️ Interrupteur ouvert : le circuit est coupé, la lampe est éteinte"),
        stateDesc: actif
          ? "L'interrupteur est fermé : le courant passe, la DEL produit de la lumière et le réflecteur l'envoie vers l'avant."
          : "Ferme l'interrupteur (curseur sur 1) avec une chaîne valide pour allumer la lampe.",
        meters: [
          { label: "Interrupteur", value: ferme ? "Fermé" : "Ouvert", sub: ferme ? "Le courant peut passer" : "Le circuit est coupé" },
          { label: "Lampe (DEL)", value: actif ? "Allumée" : "Éteinte", sub: actif ? "Elle produit de la lumière" : "Elle ne produit pas de lumière" },
          { label: "Faisceau", value: actif ? "Devant soi" : "Aucun", sub: actif ? "Dirigé par le réflecteur" : "Pas de lumière à diriger" }
        ]
      };
    }
  },

  "5e-trottinette": {
    id: "5e-trottinette",
    level: "5e",
    icon: "🛴",
    title: "5e - La trottinette électrique urbaine",
    desc: "Fiche technique des organes de la trottinette électrique :",
    infos: [
      "<strong>Motorisation & Roue :</strong> l'axe et la roue arrière sont entraînés en énergie mécanique par un moteur électrique.",
      "<strong>Énergie embarquée :</strong> un variateur (contrôleur) dose l'énergie électrique fournie par une batterie Lithium.",
      "<strong>Pilotage au guidon :</strong> une carte électronique (microcontrôleur) analyse l'appui du doigt du conducteur sur la gâchette d'accélération."
    ],
    tasks: [
      "Place dans la <strong>Chaîne d'information</strong> la grandeur d'entrée et les composants correspondants (repères <strong>[1a]</strong> à <strong>[1c]</strong>).",
      "Place dans la <strong>Chaîne d'énergie</strong> les composants et les formes d'énergie (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, teste l'action sur la gâchette et reporte tes réponses dans Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur d'entrée", slotId: "1a", correct: "Action du doigt (consigne)", hint: "Que fait l'utilisateur sur le guidon pour demander d'avancer ?" },
      { type: "fn", verb: "Acquérir", role: "Détecter la demande du conducteur", slotId: "1b", correct: "Gâchette d'accélération", hint: "Quel capteur au guidon détecte la pression du pouce ?" },
      { type: "fn", verb: "Traiter", role: "Analyser et calculer la vitesse", slotId: "1c", correct: "Carte électronique (microcontrôleur)", hint: "Quel composant électronique joue le rôle de cerveau ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Stocker et fournir l'énergie", slotId: "2a", correct: "Batterie Lithium", hint: "Quel élément stocke l'énergie à bord de la trottinette ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle forme d'énergie sort d'une batterie électrique ?" },
      { type: "fn", verb: "Distribuer", role: "Doser le courant vers le moteur", slotId: "2c", correct: "Variateur électronique de vitesse", hint: "Quel composant distribue le courant sur ordre de la carte ?" },
      { type: "fn", verb: "Convertir", role: "Transformer l'énergie en rotation", slotId: "2d", correct: "Moteur électrique", hint: "Quel actionneur transforme l'électricité en mouvement ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie mécanique", hint: "Quelle forme d'énergie produit un moteur qui tourne ?" },
      { type: "fn", verb: "Transmettre", role: "Entraîner la route", slotId: "2f", correct: "Axe et roue arrière", hint: "Quel élément mécanique touche le sol pour faire avancer la trottinette ?" },
      { type: "io", title: "Action finale", fixed: "Trottinette en mouvement" }
    ],
    composantsBank: [
      "Moteur électrique",
      "Gâchette d'accélération",
      "Panneau solaire",
      "Axe et roue arrière",
      "Batterie Lithium",
      "Carte électronique (microcontrôleur)",
      "Ampoule LED",
      "Variateur électronique de vitesse"
    ],
    fluxBank: [
      "Énergie mécanique",
      "Énergie thermique",
      "Action du doigt (consigne)",
      "Énergie hydraulique",
      "Énergie électrique"
    ],
    sliders: [
      { id: "gachette", label: "Pression sur la gâchette (%)", min: 0, max: 100, val: 80, unit: "%" }
    ],
    computeMeters: function(vals, isChainValid) {
      const actif = isChainValid && vals.gachette > 10;
      return {
        actif,
        stateText: !isChainValid
          ? "❌ Chaîne non fonctionnelle : mets sous tension après avoir placé tous les blocs"
          : (vals.gachette > 10 ? "🟢 Trottinette en marche (roue arrière entraînée)" : "⏸️ Gâchette relâchée : moteur à l'arrêt"),
        stateDesc: actif
          ? `La gâchette est pressée à ${vals.gachette} %. Le variateur transmet l'ordre et alimente le moteur.`
          : "Appuie sur la gâchette (> 10 %) avec une chaîne valide pour observer le mouvement.",
        meters: [
          { label: "Gâchette", value: vals.gachette > 10 ? `Pressée (${vals.gachette} %)` : "Relâchée", sub: vals.gachette > 10 ? "Consigne d'accélération détectée" : "Aucune consigne" },
          { label: "Moteur électrique", value: actif ? "En rotation" : "À l'arrêt", sub: actif ? "Convertit l'électricité en rotation" : "Non alimenté" },
          { label: "Roue arrière", value: actif ? "Entraînée" : "Immobile", sub: actif ? "La trottinette avance" : "À l'arrêt" }
        ]
      };
    }
  },

  "5e-seche-cheveux": {
    id: "5e-seche-cheveux",
    level: "5e",
    icon: "💨",
    title: "5e - Le sèche-cheveux à deux vitesses",
    desc: "Fiche technique des éléments du sèche-cheveux :",
    infos: [
      "<strong>Alimentation secteur :</strong> branché sur une prise électrique murale par un cordon d'alimentation.",
      "<strong>Commande :</strong> un interrupteur à glissière distribue le courant vers le moteur et la résistance.",
      "<strong>Chaleur & Souffle :</strong> une résistance chauffante transforme l'électricité en chaleur et un moteur électrique entraîne une hélice de ventilation pour créer le flux d'air chaud."
    ],
    tasks: [
      "Place dans la <strong>Chaîne d'énergie</strong> les composants et les formes d'énergie (repères <strong>[1a]</strong> à <strong>[1f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, teste les positions de l'interrupteur (0, 1, 2) et observe le souffle d'air chaud.",
      "Reporte tes réponses dans l'exercice Neo."
    ],
    infoBlocks: [],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Fournir l'énergie du réseau", slotId: "1a", correct: "Prise secteur murale", hint: "D'où provient l'électricité de la maison ?" },
      { type: "arrow", slotId: "1b", correct: "Énergie électrique", hint: "Quelle énergie circule dans le cordon électrique ?" },
      { type: "fn", verb: "Distribuer", role: "Aiguiller le courant", slotId: "1c", correct: "Interrupteur à glissière", hint: "Quel composant règle l'arrêt ou les vitesses ?" },
      { type: "fn", verb: "Convertir", role: "Produire rotation et chaleur", slotId: "1d", correct: "Moteur et résistance chauffante", hint: "Quels deux éléments transforment l'électricité en souffle et en chaleur ?" },
      { type: "arrow", slotId: "1e", correct: "Énergie mécanique et thermique", hint: "Quelles sont les deux énergies utiles produites ?" },
      { type: "fn", verb: "Transmettre", role: "Pousser l'air chaud vers l'extérieur", slotId: "1f", correct: "Hélice de ventilation", hint: "Quel élément en tournant pousse le flux d'air ?" },
      { type: "io", title: "Action finale", fixed: "Air chaud soufflé sur les cheveux" }
    ],
    composantsBank: [
      "Hélice de ventilation",
      "Prise secteur murale",
      "Batterie d'accumulateurs",
      "Moteur et résistance chauffante",
      "Panneau solaire de toiture",
      "Interrupteur à glissière",
      "Capteur d'humidité d'air",
      "Lampe d'éclairage à DEL"
    ],
    fluxBank: [
      "Énergie mécanique et thermique",
      "Énergie électrique",
      "Énergie chimique stockée",
      "Énergie hydraulique sous pression",
      "Signal de commande radio"
    ],
    sliders: [
      { id: "position", label: "Position de l'interrupteur (0 = Arrêt, 1 = Tiède lent, 2 = Chaud rapide)", min: 0, max: 2, val: 0, unit: "" }
    ],
    computeMeters: function(vals, isChainValid) {
      const pos = vals.position;
      const actif = isChainValid && pos > 0;
      let interLabel = "Position 0 (Arrêt)";
      let resLabel = "Froide";
      let heliceLabel = "Immobile";
      let souffleLabel = "Aucun souffle";
      let stateText = "⏸️ Interrupteur sur 0 : appareil à l'arrêt";
      let stateDesc = "Sélectionne la position 1 ou 2 avec une chaîne bien assemblée pour démarrer.";

      if (!isChainValid) {
        stateText = "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs";
      } else if (pos === 1) {
        interLabel = "Position 1 (Vitesse 1)";
        resLabel = "Chauffante (tiède)";
        heliceLabel = "Rotation modérée";
        souffleLabel = "Air tiède soufflé";
        stateText = "🟢 Vitesse 1 : ventilation douce et air tiède";
        stateDesc = "Le courant est modéré : l'hélice tourne doucement et la résistance chauffe modérément.";
      } else if (pos === 2) {
        interLabel = "Position 2 (Vitesse 2)";
        resLabel = "Très chaude";
        heliceLabel = "Rotation rapide";
        souffleLabel = "Air chaud propulsé";
        stateText = "🟢 Vitesse 2 : souffle puissant et air très chaud";
        stateDesc = "Le courant maximal alimente l'hélice à grande vitesse et la résistance chauffe à plein régime.";
      }

      return {
        actif,
        stateText,
        stateDesc,
        meters: [
          { label: "Interrupteur", value: interLabel, sub: pos === 0 ? "Circuit ouvert" : "Circuit fermé" },
          { label: "Résistance chauffante", value: resLabel, sub: actif ? "Produit de l'énergie thermique" : "Non alimentée" },
          { label: "Hélice de ventilation", value: heliceLabel, sub: actif ? "Entraînée par le moteur" : "À l'arrêt" },
          { label: "Flux d'air utile", value: souffleLabel, sub: actif ? "Séchage efficace" : "Aucun séchage" }
        ]
      };
    }
  },

  "5e-eclairage-couloir": {
    id: "5e-eclairage-couloir",
    level: "5e",
    icon: "💡",
    title: "5e - L'éclairage automatique d'un couloir",
    desc: "Fiche technique du système d'éclairage automatique :",
    infos: [
      "<strong>Détection :</strong> un capteur infrarouge détecte le mouvement et la chaleur d'une personne dans le couloir.",
      "<strong>Décision & Commande :</strong> un module logique programmable traite le signal et des câbles transmettent l'ordre au contacteur du relais.",
      "<strong>Alimentation & Lumière :</strong> le réseau électrique alimente une dalle lumineuse à DEL qui éclaire le couloir lorsque le contacteur se ferme."
    ],
    tasks: [
      "Place dans la <strong>Chaîne d'information</strong> la grandeur détectée et les composants correspondants (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Place dans la <strong>Chaîne d'énergie</strong> les composants et l'action finale (repères <strong>[2a]</strong> à <strong>[2d]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, déplace le curseur de présence et reporte tes réponses dans Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur d'entrée", slotId: "1a", correct: "Présence / mouvement d'une personne", hint: "Que détecte le système pour décider d'allumer ?" },
      { type: "fn", verb: "Acquérir", role: "Capter le passage", slotId: "1b", correct: "Capteur infrarouge", hint: "Quel capteur thermique repère le passage d'un élève ?" },
      { type: "fn", verb: "Traiter", role: "Décider l'allumage", slotId: "1c", correct: "Module logique programmable", hint: "Quel organe électronique programme la décision ?" },
      { type: "fn", verb: "Communiquer", role: "Transmettre l'ordre", slotId: "1d", correct: "Câbles de liaison et relais de commande", hint: "Quels éléments envoient l'ordre vers le contacteur ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Fournir l'électricité", slotId: "2a", correct: "Réseau électrique du collège", hint: "D'où vient l'énergie électrique du collège ?" },
      { type: "arrow", fixed: "Énergie électrique" },
      { type: "fn", verb: "Distribuer", role: "Fermer le circuit", slotId: "2b", correct: "Contacteur du relais", hint: "Quel interrupteur commandé laisse passer le courant ?" },
      { type: "fn", verb: "Convertir", role: "Produire la lumière", slotId: "2c", correct: "Dalle lumineuse à DEL", hint: "Quel composant transforme l'électricité en lumière ?" },
      { type: "arrow", fixed: "Énergie lumineuse" },
      { type: "io", title: "Action finale", slotId: "2d", correct: "Couloir éclairé", hint: "Quel est le résultat final visible dans le couloir ?" }
    ],
    composantsBank: [
      "Dalle lumineuse à DEL",
      "Capteur infrarouge",
      "Panneau solaire",
      "Module logique programmable",
      "Moteur de volet",
      "Contacteur du relais",
      "Réseau électrique du collège",
      "Câbles de liaison et relais de commande"
    ],
    fluxBank: [
      "Présence / mouvement d'une personne",
      "Température de l'eau",
      "Couloir éclairé",
      "Énergie hydraulique",
      "Vitesse du vent"
    ],
    sliders: [
      { id: "presence", label: "Présence dans le couloir (0 = Personne, 1 = Élève présent)", min: 0, max: 1, val: 1, unit: "" }
    ],
    computeMeters: function(vals, isChainValid) {
      const detected = vals.presence === 1;
      const actif = isChainValid && detected;
      return {
        actif,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : (detected ? "🟢 Présence détectée : dalle DEL allumée !" : "⏸️ Couloir vide : dalle DEL éteinte (économie d'énergie)"),
        stateDesc: isChainValid
          ? (detected
              ? "Le capteur infrarouge détecte un passage. Le module logique commande la fermeture du contacteur : la dalle s'allume."
              : "Aucun mouvement : le contacteur reste ouvert. La dalle ne consomme aucune électricité.")
          : "Place tous les blocs pour tester la réaction du couloir automatique.",
        meters: [
          { label: "Capteur infrarouge", value: detected ? "Mouvement détecté" : "Aucun mouvement", sub: detected ? "Chaleur corporelle perçue" : "Zone calme" },
          { label: "Module logique", value: detected ? "Ordre : Allumer" : "Ordre : Repos", sub: detected ? "Contacteur piloté" : "Veille" },
          { label: "Contacteur du relais", value: actif ? "Fermé (passant)" : "Ouvert (coupé)", sub: actif ? "Courant électrique transmis" : "Courant électrique interrompu" },
          { label: "Dalle lumineuse", value: actif ? "Allumée" : "Éteinte", sub: actif ? "Couloir éclairé en sécurité" : "Économie d'énergie" }
        ]
      };
    }
  },

  "5e-porte-auto": {
    id: "5e-porte-auto",
    level: "5e",
    icon: "🚪",
    title: "5e - La porte automatique de supermarché",
    desc: "Fiche technique du sas d'entrée de supermarché :",
    infos: [
      "<strong>Détection d'approche :</strong> un radar à micro-ondes placé au-dessus des vantaux repère les personnes en mouvement.",
      "<strong>Gestion électronique :</strong> une carte électronique de contrôle analyse le signal et transmet ses ordres par un faisceau de commande.",
      "<strong>Alimentation & Motorisation :</strong> un boîtier d'alimentation secteur alimente un variateur électronique de vitesse. Celui-ci pilote un moteur électrique entraînant un système poulies et courroie crantée pour ouvrir les vantaux coulissants."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, teste l'approche d'un client et reporte tes réponses dans Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur d'entrée", slotId: "1a", correct: "Approche d'un client", hint: "Que surveille la porte à l'entrée du magasin ?" },
      { type: "fn", verb: "Acquérir", role: "Détecter l'approche", slotId: "1b", correct: "Radar à micro-ondes", hint: "Quel capteur placé en hauteur voit venir le client ?" },
      { type: "fn", verb: "Traiter", role: "Décider l'ouverture", slotId: "1c", correct: "Carte électronique de contrôle", hint: "Quel cerveau électronique gère le cycle d'ouverture ?" },
      { type: "fn", verb: "Communiquer", role: "Envoyer l'ordre moteur", slotId: "1d", correct: "Faisceau de commande", hint: "Quels fils transmettent l'ordre vers le variateur ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Fournir l'énergie adaptée", slotId: "2a", correct: "Boîtier d'alimentation secteur", hint: "Quel boîtier transforme l'électricité du bâtiment ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle énergie circule vers le moteur ?" },
      { type: "fn", verb: "Distribuer", role: "Doser la vitesse", slotId: "2c", correct: "Variateur électronique de vitesse", hint: "Quel organe module le courant vers le moteur ?" },
      { type: "fn", verb: "Convertir", role: "Produire la rotation", slotId: "2d", correct: "Moteur électrique", hint: "Quel composant transforme l'électricité en rotation ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie mécanique de rotation", hint: "Quel mouvement mécanique produit l'arbre du moteur ?" },
      { type: "fn", verb: "Transmettre", role: "Transformer en glissement", slotId: "2f", correct: "Poulies et courroie crantée", hint: "Quel mécanisme cranté tire les portes en ligne droite ?" },
      { type: "io", title: "Action finale", fixed: "Vantaux ouverts (passage libre)" }
    ],
    composantsBank: [
      "Moteur électrique",
      "Radar à micro-ondes",
      "Poulies et courroie crantée",
      "Carte électronique de contrôle",
      "Boîtier d'alimentation secteur",
      "Variateur électronique de vitesse",
      "Faisceau de commande",
      "Capteur d'empreinte"
    ],
    fluxBank: [
      "Approche d'un client",
      "Énergie électrique",
      "Énergie mécanique de rotation",
      "Signal sonore",
      "Énergie thermique"
    ],
    sliders: [
      { id: "client", label: "Client devant la porte (0 = Éloigné, 1 = Devant la porte)", min: 0, max: 1, val: 1, unit: "" }
    ],
    computeMeters: function(vals, isChainValid) {
      const client = vals.client === 1;
      const actif = isChainValid && client;
      return {
        actif,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : (client ? "🟢 Client détecté : vantaux ouverts (passage libre)" : "⏸️ Aucun client : vantaux fermés"),
        stateDesc: isChainValid
          ? (client
              ? "Le radar détecte le client. La carte pilote le variateur qui fait tourner le moteur : la courroie crantée écarte les vantaux."
              : "Le sas est dégagé : les portes restent fermées pour conserver la chaleur du magasin.")
          : "Place tous les blocs pour tester l'ouverture automatique.",
        meters: [
          { label: "Radar micro-ondes", value: client ? "Client détecté" : "Zone libre", sub: client ? "Onde réfléchie reçue" : "Aucun écho" },
          { label: "Carte de contrôle", value: client ? "Ordre : Ouvrir" : "Ordre : Fermer", sub: client ? "Pilotage variateur" : "Attente" },
          { label: "Moteur électrique", value: actif ? "En rotation" : "À l'arrêt", sub: actif ? "Entraîne la poulie" : "Non alimenté" },
          { label: "Vantaux coulissants", value: actif ? "Ouverts (translation)" : "Fermés", sub: actif ? "Passage libre" : "Accès clos" }
        ]
      };
    }
  },

  "5e-robot-aspirateur": {
    id: "5e-robot-aspirateur",
    level: "5e",
    icon: "🤖",
    title: "5e - Le robot aspirateur autonome",
    desc: "Fiche technique du robot aspirateur autonome :",
    infos: [
      "<strong>Détection des obstacles & du vide :</strong> des capteurs pare-chocs mécaniques et des capteurs de vide optiques protègent le robot.",
      "<strong>Navigation & Commande :</strong> un microprocesseur de navigation calcule la trajectoire et envoie les ordres via un bus de commande interne.",
      "<strong>Énergie & Mouvement :</strong> une batterie rechargeable Lithium alimente des variateurs électroniques de vitesse qui distribuent l'énergie à deux moteurs de roues motrices et à une turbine d'aspiration couplée à des brosses rotatives."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, teste les obstacles (0 = Libre, 1 = Meuble, 2 = Escalier) et reporte tes réponses dans Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur d'entrée", slotId: "1a", correct: "Obstacle ou vide détecté", hint: "Qu'est-ce qui informe le robot sur son environnement ?" },
      { type: "fn", verb: "Acquérir", role: "Capter chocs et marches", slotId: "1b", correct: "Capteurs pare-chocs et de vide", hint: "Quels capteurs repèrent les meubles et le vide ?" },
      { type: "fn", verb: "Traiter", role: "Calculer la trajectoire", slotId: "1c", correct: "Microprocesseur de navigation", hint: "Quel cerveau électronique calcule les esquives ?" },
      { type: "fn", verb: "Communiquer", role: "Transmettre les ordres", slotId: "1d", correct: "Bus de commande interne", hint: "Quel ensemble de fils relie le processeur aux moteurs ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Fournir l'énergie mobile", slotId: "2a", correct: "Batterie rechargeable Lithium", hint: "Quel élément stocke l'électricité du robot ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle énergie circule dans le robot ?" },
      { type: "fn", verb: "Distribuer", role: "Doser l'énergie des moteurs", slotId: "2c", correct: "Variateurs électroniques de vitesse", hint: "Quels variateurs règlent la vitesse de chaque roue ?" },
      { type: "fn", verb: "Convertir", role: "Produire le mouvement et l'aspiration", slotId: "2d", correct: "Moteurs de roues et turbine d'aspiration", hint: "Quels actionneurs créent la rotation et l'aspiration ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie mécanique", hint: "Quelle énergie utile fait avancer et frotter ?" },
      { type: "fn", verb: "Transmettre", role: "Faire avancer et balayer", slotId: "2f", correct: "Roues motrices et brosses rotatives", hint: "Quels éléments touchent le sol pour rouler et rabattre la poussière ?" },
      { type: "io", title: "Action finale", fixed: "Sol nettoyé sans chute" }
    ],
    composantsBank: [
      "Batterie rechargeable Lithium",
      "Capteurs pare-chocs et de vide",
      "Microprocesseur de navigation",
      "Bus de commande interne",
      "Variateurs électroniques de vitesse",
      "Moteurs de roues et turbine d'aspiration",
      "Roues motrices et brosses rotatives",
      "Panneau solaire fixe"
    ],
    fluxBank: [
      "Obstacle ou vide détecté",
      "Énergie électrique",
      "Énergie mécanique",
      "Chaleur du soleil",
      "Pression de l'eau"
    ],
    sliders: [
      { id: "situation", label: "Situation devant le robot (0 = Voie libre, 1 = Mur/Meuble, 2 = Escalier)", min: 0, max: 2, val: 0, unit: "" }
    ],
    computeMeters: function(vals, isChainValid) {
      const sit = vals.situation;
      const actif = isChainValid;
      let capteurText = "Voie dégagée";
      let procText = "Avance en ligne droite";
      let moteurText = "Marche avant normale";
      let stateText = "🟢 Voie libre : le robot nettoie en ligne droite";
      let stateDesc = "Les capteurs ne signalent aucun danger. Le robot avance tout droit et aspire les poussières.";

      if (!isChainValid) {
        stateText = "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs";
        stateDesc = "Place tous les blocs pour tester la réaction du robot face aux obstacles.";
      } else if (sit === 1) {
        capteurText = "Contact meuble (pare-chocs)";
        procText = "Décision : Pivotement d'esquive";
        moteurText = "Une roue avance, l'autre recule";
        stateText = "🟡 Obstacle touché : manœuvre d'évitement en cours";
        stateDesc = "Le pare-chocs a touché un meuble. Le robot fait pivoter ses roues pour changer de direction.";
      } else if (sit === 2) {
        capteurText = "Vide détecté (capteur sous le châssis)";
        procText = "Arrêt d'urgence et recul immédiat";
        moteurText = "Marche arrière des deux roues";
        stateText = "🛑 Marche d'escalier détectée : arrêt et recul de sécurité !";
        stateDesc = "Le capteur optique a vu le vide : les moteurs s'inversent immédiatement pour éviter la chute.";
      }

      return {
        actif,
        stateText,
        stateDesc,
        meters: [
          { label: "Capteurs d'ambiance", value: capteurText, sub: sit === 0 ? "Aucun danger" : (sit === 1 ? "Contact physique" : "Vide dangereux") },
          { label: "Microprocesseur", value: procText, sub: actif ? "Algorithme de navigation" : "Inactif" },
          { label: "Moteurs de roues", value: moteurText, sub: actif ? "Trajectoire adaptée" : "À l'arrêt" },
          { label: "Turbine d'aspiration", value: actif ? "En fonction" : "À l'arrêt", sub: actif ? "Aspire les saletés" : "Non alimentée" }
        ]
      };
    }
  },

  "5e-distributeur-croquettes": {
    id: "5e-distributeur-croquettes",
    level: "5e",
    icon: "🐱",
    title: "5e - Le distributeur d'aliments pour animaux",
    desc: "Fiche technique du distributeur automatique pour animaux :",
    infos: [
      "<strong>Horloge & Consigne :</strong> un module horloge temps réel et des boutons de réglage indiquent l'heure programmée pour le repas.",
      "<strong>Gestion du repas :</strong> un microcontrôleur compare l'heure courante à celle du repas et envoie le signal par un circuit de commande.",
      "<strong>Alimentation & Dosage :</strong> un bloc secteur ou piles fournit l'électricité ; un relais de commande moteur alimente un motoréducteur électrique qui fait tourner une vis sans fin de dosage pour verser la ration dans l'écuelle."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, teste les heures (11 h, 12 h, 13 h) et reporte tes réponses dans Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur d'entrée", slotId: "1a", correct: "Heure programmée", hint: "Quelle grandeur temporelle déclenche la distribution ?" },
      { type: "fn", verb: "Acquérir", role: "Mesurer le temps", slotId: "1b", correct: "Module horloge temps réel et boutons", hint: "Quel composant mesure les heures et mémorise le réglage ?" },
      { type: "fn", verb: "Traiter", role: "Comparer l'heure", slotId: "1c", correct: "Microcontrôleur de gestion", hint: "Quel cerveau électronique décide si c'est l'heure du repas ?" },
      { type: "fn", verb: "Communiquer", role: "Transmettre l'ordre", slotId: "1d", correct: "Circuit de commande du moteur", hint: "Quel circuit transmet l'ordre au relais moteur ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Fournir l'électricité", slotId: "2a", correct: "Bloc secteur ou piles", hint: "Quelle source apporte l'énergie électrique ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle forme d'énergie circule dans le circuit ?" },
      { type: "fn", verb: "Distribuer", role: "Alimenter le motoréducteur", slotId: "2c", correct: "Relais de commande moteur", hint: "Quel contacteur laisse passer le courant pendant le repas ?" },
      { type: "fn", verb: "Convertir", role: "Produire une rotation lente", slotId: "2d", correct: "Motoréducteur électrique", hint: "Quel ensemble moteur + engrenages produit la rotation ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie mécanique de rotation", hint: "Quel mouvement mécanique fait tourner la vis ?" },
      { type: "fn", verb: "Transmettre", role: "Pousser les croquettes", slotId: "2f", correct: "Vis sans fin de dosage", hint: "Quelle vis hélicoïdale fait descendre les aliments ?" },
      { type: "io", title: "Action finale", fixed: "Ration de croquettes versée dans l'écuelle" }
    ],
    composantsBank: [
      "Motoréducteur électrique",
      "Module horloge temps réel et boutons",
      "Vis sans fin de dosage",
      "Microcontrôleur de gestion",
      "Bloc secteur ou piles",
      "Relais de commande moteur",
      "Circuit de commande du moteur",
      "Voyant lumineux DEL"
    ],
    fluxBank: [
      "Heure programmée",
      "Énergie électrique",
      "Énergie mécanique de rotation",
      "Température de l'air",
      "Niveau d'eau"
    ],
    sliders: [
      { id: "heure", label: "Heure de la journée (11 h = Attente, 12 h = Repas, 13 h = Terminé)", min: 11, max: 13, val: 12, unit: "h" }
    ],
    computeMeters: function(vals, isChainValid) {
      const h = vals.heure;
      const isRepas = h === 12;
      const actif = isChainValid && isRepas;
      return {
        actif,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : (isRepas ? "🟢 12 h : C'est l'heure du repas ! Le moteur tourne et la vis verse la ration" : "⏸️ " + h + " h : En veille, attente de l'heure programmée (12 h)"),
        stateDesc: isChainValid
          ? (isRepas
              ? "L'horloge a sonné 12 h. Le microcontrôleur active le relais moteur pendant 5 secondes : la vis sans fin déverse la ration."
              : "L'heure programmée n'est pas atteinte. Le relais reste ouvert, la réserve de croquettes reste fermée.")
          : "Place tous les blocs pour tester le déclenchement à 12 h.",
        meters: [
          { label: "Horloge temps réel", value: `${h} h 00`, sub: isRepas ? "Heure du repas atteinte" : "Attente du repas" },
          { label: "Microcontrôleur", value: isRepas ? "Distribution active" : "En veille", sub: isRepas ? "Ordre au relais" : "Surveillance heure" },
          { label: "Motoréducteur", value: actif ? "En rotation (5 s)" : "À l'arrêt", sub: actif ? "Entraîne la vis sans fin" : "Non alimenté" },
          { label: "Croquettes", value: actif ? "Ration versée" : "Dans le réservoir", sub: actif ? "Dans l'écuelle" : "Distribution prête" }
        ]
      };
    }
  },

  "4e-volet-roulant": {
    id: "4e-volet-roulant",
    level: "4e",
    icon: "🪟",
    title: "4e - Le volet roulant automatique",
    desc: "Fiche technique du volet roulant motorisé crépusculaire :",
    infos: [
      "<strong>Détection crépusculaire :</strong> un capteur de luminosité à photorésistance (LDR) mesure l'éclairement extérieur (en lux). En dessous de <code>50 lux</code> (nuit), la carte programmable envoie l'ordre de fermeture.",
      "<strong>Alimentation & Commande :</strong> une alimentation en courant continu fournit l'énergie électrique au circuit ; un relais inverseur de puissance commute le courant vers le moteur.",
      "<strong>Mécanisme tubulaire :</strong> un moteur électrique tubulaire entraîne un tube d'enroulement qui déroule ou enroule le tablier du volet."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> du volet roulant (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, fais varier la luminosité et relève les mesures électriques pour Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur physique", slotId: "1a", correct: "Luminosité extérieure (lux)", hint: "Quelle grandeur physique fait réagir le volet roulant ?" },
      { type: "fn", verb: "Acquérir", role: "Mesurer l'éclairement", slotId: "1b", correct: "Capteur de luminosité (LDR)", hint: "Quel capteur mesure la clarté du jour sur la façade ?" },
      { type: "fn", verb: "Traiter", role: "Comparer au seuil de 50 lux", slotId: "1c", correct: "Carte programmable", hint: "Quel composant compare la mesure au seuil crépusculaire ?" },
      { type: "fn", verb: "Communiquer", role: "Acheminer les ordres", slotId: "1d", correct: "Câbles de liaison de commande", hint: "Quels éléments transmettent les signaux vers le relais ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Fournir le courant continu", slotId: "2a", correct: "Alimentation en courant continu", hint: "Quelle est la source d'énergie électrique continue du volet ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle forme d'énergie circule vers le relais ?" },
      { type: "fn", verb: "Distribuer", role: "Commuter le courant", slotId: "2c", correct: "Relais inverseur de puissance", hint: "Quel pré-actionneur aiguille le courant vers le moteur ?" },
      { type: "fn", verb: "Convertir", role: "Créer un mouvement de rotation", slotId: "2d", correct: "Moteur tubulaire électrique", hint: "Quel actionneur transforme l'électricité en rotation ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie mécanique de rotation", hint: "Quelle énergie sort de l'arbre du moteur ?" },
      { type: "fn", verb: "Transmettre", role: "Enrouler le tablier à lames", slotId: "2f", correct: "Tube d'enroulement du tablier", hint: "Quel cylindre entraîne les lames du volet ?" }
    ],
    composantsBank: [
      "Moteur tubulaire électrique",
      "Capteur de luminosité (LDR)",
      "Tube d'enroulement du tablier",
      "Carte programmable",
      "Alimentation en courant continu",
      "Relais inverseur de puissance",
      "Câbles de liaison de commande",
      "Thermostat bilame"
    ],
    fluxBank: [
      "Luminosité extérieure (lux)",
      "Énergie électrique",
      "Énergie mécanique de rotation",
      "Humidité du sol",
      "Pression acoustique"
    ],
    sliders: [
      { id: "lux", label: "Luminosité extérieure (lux)", min: 10, max: 200, val: 30, unit: "lux" }
    ],
    computeMeters: function(vals, isChainValid) {
      const nuit = vals.lux < 50;
      const actif = isChainValid && nuit;
      const tension = 24;
      const iMoteur = actif ? 1.5 : 0;
      const iVeille = 0.05;
      const iTotal = actif ? iMoteur : iVeille;
      return {
        actif,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : (nuit ? "🟢 Nuit détectée (< 50 lux) : Relais activé → Le moteur ferme le volet !" : "🔵 Jour détecté (≥ 50 lux) : Volet relevé, moteur au repos (veille)"),
        stateDesc: isChainValid
          ? `À ${vals.lux} lux (seuil crépusculaire = 50 lux), le voltmètre mesure une tension d'alimentation de ${tension} V. L'intensité consommée est de ${iTotal} A.`
          : "Place tous les blocs pour tester le comportement crépusculaire.",
        meters: [
          { label: "Tension d'alimentation (U)", value: `${tension} V`, sub: "Alimentation continue" },
          { label: "Intensité consommée (I)", value: `${iTotal} A`, sub: actif ? "Moteur en mouvement" : "Veille électronique" },
          { label: "Capteur crépusculaire", value: `${vals.lux} lux`, sub: nuit ? "Nuit détectée (< 50)" : "Jour détecté (≥ 50)" },
          { label: "Tablier du volet", value: actif ? "Fermé (descendu)" : "Ouvert (relevé)", sub: actif ? "Moteur actif" : "Au repos" }
        ]
      };
    }
  },

  "4e-arrosage-auto": {
    id: "4e-arrosage-auto",
    level: "4e",
    icon: "🌱",
    title: "4e - L'arrosage automatique du potager",
    desc: "Fiche technique du système d'arrosage automatique par électrovanne :",
    infos: [
      "<strong>Mesure d'humidité :</strong> un capteur hygrométrique planté en terre mesure le taux d'humidité du sol en pourcentage (%). En dessous de <code>30 %</code> (sol sec), le programmateur active l'arrosage.",
      "<strong>Alimentation & Commande :</strong> un transformateur abaisse la tension du secteur pour alimenter le circuit en basse tension de sécurité ; un transistor de puissance pilote l'ouverture de l'électrovanne.",
      "<strong>Vanne électromagnétique :</strong> une bobine convertit l'électricité en force magnétique qui déplace un clapet et libère l'eau sous pression vers le réseau de tuyaux du goutte-à-goutte."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> de l'arrosage (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, fais varier l'humidité du sol et relève les grandeurs électriques pour Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur physique", slotId: "1a", correct: "Humidité du sol (%)", hint: "Quelle grandeur physique mesure le capteur enfoncé dans la terre ?" },
      { type: "fn", verb: "Acquérir", role: "Mesurer l'humidité", slotId: "1b", correct: "Capteur hygrométrique", hint: "Quel capteur mesure l'humidité du sol au niveau des racines ?" },
      { type: "fn", verb: "Traiter", role: "Comparer au seuil de 30 %", slotId: "1c", correct: "Programmateur électronique", hint: "Quel organe décide d'ouvrir la vanne si le sol est trop sec ?" },
      { type: "fn", verb: "Communiquer", role: "Transmettre l'ordre électrique", slotId: "1d", correct: "Étage de commande électronique", hint: "Quel élément envoie le signal d'ouverture vers le transistor ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Fournir la basse tension", slotId: "2a", correct: "Transformateur", hint: "Quelle source abaisse la tension du secteur pour sécuriser l'installation ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle forme d'énergie circule vers le transistor ?" },
      { type: "fn", verb: "Distribuer", role: "Autoriser le passage du courant", slotId: "2c", correct: "Transistor de puissance", hint: "Quel composant agit comme un interrupteur électronique de commande ?" },
      { type: "fn", verb: "Convertir", role: "Créer un champ magnétique", slotId: "2d", correct: "Bobine de l'électrovanne", hint: "Quel organe transforme le courant électrique en force magnétique ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie magnétique et mécanique", hint: "Quelle énergie déplace le clapet mobile intérieur ?" },
      { type: "fn", verb: "Transmettre", role: "Libérer le flux d'eau", slotId: "2f", correct: "Clapet et réseau de tuyaux", hint: "Quel ensemble mécanique guide l'eau vers les buses de goutte-à-goutte ?" }
    ],
    composantsBank: [
      "Bobine de l'électrovanne",
      "Capteur hygrométrique",
      "Clapet et réseau de tuyaux",
      "Programmateur électronique",
      "Transformateur",
      "Transistor de puissance",
      "Étage de commande électronique",
      "Anémomètre à coupelles"
    ],
    fluxBank: [
      "Humidité du sol (%)",
      "Énergie électrique",
      "Énergie magnétique et mécanique",
      "Vitesse du vent",
      "Rayonnement solaire"
    ],
    sliders: [
      { id: "humidite", label: "Humidité du sol (%)", min: 10, max: 60, val: 20, unit: "%" }
    ],
    computeMeters: function(vals, isChainValid) {
      const sec = vals.humidite < 30;
      const actif = isChainValid && sec;
      const tension = 12;
      const iVanne = actif ? 0.8 : 0;
      const iVeille = 0.02;
      const iTotal = actif ? iVanne : iVeille;
      return {
        actif,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : (sec ? "🟢 Sol sec (< 30 %) : Transistor passant → Électrovanne ouverte, arrosage en cours !" : "🔵 Sol humide (≥ 30 %) : Vanne fermée, système en veille"),
        stateDesc: isChainValid
          ? `À ${vals.humidite} % d'humidité (seuil = 30 %), le voltmètre mesure une tension d'alimentation de ${tension} V. L'intensité consommée est de ${iTotal} A.`
          : "Place tous les blocs pour tester le déclenchement de l'arrosage.",
        meters: [
          { label: "Tension d'alimentation (U)", value: `${tension} V`, sub: "Basse tension continue" },
          { label: "Intensité consommée (I)", value: `${iTotal} A`, sub: actif ? "Électrovanne ouverte" : "Veille électronique" },
          { label: "Sonde d'humidité", value: `${vals.humidite} %`, sub: sec ? "Sol sec (< 30 %)" : "Sol humide (≥ 30 %)" },
          { label: "Débit d'arrosage", value: actif ? "Eau ouverte" : "Fermé", sub: actif ? "Goutte-à-goutte actif" : "Vanne au repos" }
        ]
      };
    }
  },

  "4e-serre": {
    id: "4e-serre",
    level: "4e",
    icon: "🌱",
    title: "4e - La serre maraîchère automatisée",
    desc: "Fiche technique du système d'aération automatique de la serre :",
    infos: [
      "<strong>Surveillance thermique :</strong> un capteur de température mesure la chaleur de l'air (°C). Au-delà de <code>28 °C</code>, le microcontrôleur (Arduino) affiche l'alerte sur un écran LCD et ordonne l'ouverture.",
      "<strong>Alimentation & Pré-actionneur :</strong> une batterie <code>12 V</code> (rechargée par panneau solaire) alimente le moteur via un relais / pont en H.",
      "<strong>Mécanisme d'ouverture :</strong> un moteur électrique à courant continu fait tourner la tige d'un vérin (système vis-écrou) qui pousse la lucarne de toit."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> de la serre (repères <strong>[1a]</strong> à <strong>[1d]</strong>) à l'aide des données techniques ci-dessus.",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, fais varier la température autour de 28 °C et relève les grandeurs électriques pour Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur physique", slotId: "1a", correct: "Température de l'air (°C)", hint: "Quelle grandeur physique fait déclencher l'ouverture du toit ?" },
      { type: "fn", verb: "Acquérir", role: "Mesurer la grandeur physique", slotId: "1b", correct: "Capteur de température", hint: "Quel capteur mesure la chaleur dans la serre ?" },
      { type: "fn", verb: "Traiter", role: "Comparer au seuil de 28 °C", slotId: "1c", correct: "Microcontrôleur (carte Arduino)", hint: "Quel composant exécute le programme de comparaison ?" },
      { type: "fn", verb: "Communiquer", role: "Alerter l'utilisateur et transmettre l'ordre", slotId: "1d", correct: "Écran LCD et câbles de commande", hint: "Quel élément affiche l'information à l'agriculteur et transmet l'ordre ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Fournir le courant 12 V", slotId: "2a", correct: "Batterie 12 V (chargée par panneau solaire)", hint: "Quelle est la source d'énergie électrique 12 V de la serre ?" },
      { type: "fn", verb: "Distribuer", role: "Autoriser le passage du courant", slotId: "2b", correct: "Relais / Pont en H", hint: "Quel pré-actionneur agit comme un interrupteur commandé ?" },
      { type: "fn", verb: "Convertir", role: "Produire un mouvement de rotation", slotId: "2c", correct: "Moteur électrique à courant continu", hint: "Quel composant convertit l'électricité en rotation ?" },
      { type: "arrow", slotId: "2d", correct: "Énergie mécanique", hint: "Quelle énergie sort de l'arbre du moteur ?" },
      { type: "fn", verb: "Transmettre", role: "Pousser la lucarne (translation)", slotId: "2e", correct: "Tige de vérin (système vis-écrou)", hint: "Quel mécanisme transforme la rotation en poussée linéaire sur la lucarne ?" },
      { type: "io", title: "Action finale", slotId: "2f", correct: "Lucarne de toit ouverte (air renouvelé)", hint: "Quel est le résultat final sur la lucarne de la serre ?" }
    ],
    composantsBank: [
      "Moteur électrique à courant continu",
      "Écran LCD et câbles de commande",
      "Relais / Pont en H",
      "Capteur de température",
      "Résistance chauffante",
      "Tige de vérin (système vis-écrou)",
      "Batterie 12 V (chargée par panneau solaire)",
      "Microcontrôleur (carte Arduino)"
    ],
    fluxBank: [
      "Lucarne de toit ouverte (air renouvelé)",
      "Vitesse du vent",
      "Température de l'air (°C)",
      "Énergie chimique",
      "Énergie mécanique"
    ],
    sliders: [
      { id: "temp", label: "Température intérieure de la serre (°C)", min: 15, max: 40, val: 31, unit: "°C" }
    ],
    computeMeters: function(vals, isChainValid) {
      const surchauffe = vals.temp > 28;
      const actif = isChainValid && surchauffe;
      const tension = 12;
      const iCarte = 0.5;
      const iVerin = actif ? 2.5 : 0;
      const iTotal = iCarte + iVerin; // 3 A quand actif
      return {
        actif,
        stateText: !isChainValid
          ? "❌ Chaîne non fonctionnelle : vérifie l'ensemble de tes blocs"
          : (surchauffe ? "🟢 Température > 28 °C : Relais activé → Ouverture de la lucarne !" : "🔵 Température ≤ 28 °C : Lucarne maintenue fermée (veille)"),
        stateDesc: isChainValid
          ? `À ${vals.temp} °C (seuil = 28 °C), la carte consomme ${iCarte} A en permanence et le vérin consomme ${iVerin} A.`
          : "Place tous les blocs sans erreur pour observer le déclenchement automatique à 28 °C.",
        meters: [
          { label: "Tension d'alimentation (U)", value: `${tension} V`, sub: "Batterie 12 V" },
          { label: "Intensité totale (I = I_carte + I_vérin)", value: `${iTotal} A`, sub: `Carte : 0,5 A | Vérin : ${iVerin} A` }
        ]
      };
    }
  },

  "4e-thermostat": {
    id: "4e-thermostat",
    level: "4e",
    icon: "🌡️",
    title: "4e - Le thermostat d'ambiance connecté",
    desc: "Fiche technique du système de régulation thermique du logement :",
    infos: [
      "<strong>Mesure & Consigne :</strong> une sonde de température mesure en continu la chaleur de l'air ambiant (°C). Le régulateur électronique compare la mesure à la consigne de confort fixée à <code>19 °C</code>.",
      "<strong>Transmission & Commande :</strong> un module radio transmet l'ordre de commande vers le contacteur de puissance qui alimente le radiateur.",
      "<strong>Corps de chauffe :</strong> une résistance électrique chauffante convertit l'électricité en chaleur ; le corps de chauffe en aluminium diffuse cette chaleur dans la pièce."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> du thermostat (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, fais varier la température de la pièce autour de 19 °C et relève les grandeurs électriques pour Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur physique", slotId: "1a", correct: "Température de la pièce (°C)", hint: "Quelle grandeur physique mesure la sonde dans la pièce ?" },
      { type: "fn", verb: "Acquérir", role: "Mesurer la chaleur ambiante", slotId: "1b", correct: "Sonde de température", hint: "Quel capteur mesure la température de l'air ambiant ?" },
      { type: "fn", verb: "Traiter", role: "Comparer à la consigne de 19 °C", slotId: "1c", correct: "Régulateur électronique", hint: "Quel organe décide d'allumer le radiateur si la pièce est trop froide ?" },
      { type: "fn", verb: "Communiquer", role: "Transmettre l'ordre par radio", slotId: "1d", correct: "Module de communication radio", hint: "Quel composant transmet l'ordre d'allumage sans fil vers le radiateur ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Fournir l'énergie électrique", slotId: "2a", correct: "Réseau électrique alternatif", hint: "Quelle source apporte l'électricité du secteur au radiateur ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle énergie circule dans les câbles secteur ?" },
      { type: "fn", verb: "Distribuer", role: "Autoriser le passage du courant", slotId: "2c", correct: "Contacteur de puissance", hint: "Quel appareil agit comme un interrupteur commandé pour le radiateur ?" },
      { type: "fn", verb: "Convertir", role: "Produire de la chaleur", slotId: "2d", correct: "Résistance électrique chauffante", hint: "Quel composant transforme l'électricité en chaleur ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie thermique", hint: "Quelle énergie calorifique sort de la résistance ?" },
      { type: "fn", verb: "Transmettre", role: "Diffuser la chaleur", slotId: "2f", correct: "Corps de chauffe en aluminium", hint: "Quelle structure métallique transmet et diffuse la chaleur dans la pièce ?" }
    ],
    composantsBank: [
      "Résistance électrique chauffante",
      "Sonde de température",
      "Corps de chauffe en aluminium",
      "Régulateur électronique",
      "Réseau électrique alternatif",
      "Contacteur de puissance",
      "Module de communication radio",
      "Vanne thermostatique manuelle"
    ],
    fluxBank: [
      "Température de la pièce (°C)",
      "Énergie électrique",
      "Énergie thermique",
      "Pression barométrique",
      "Vitesse de l'air"
    ],
    sliders: [
      { id: "ambiance", label: "Température de la pièce (°C)", min: 16, max: 22, val: 17, unit: "°C" }
    ],
    computeMeters: function(vals, isChainValid) {
      const froid = vals.ambiance < 19;
      const actif = isChainValid && froid;
      const tension = 230;
      const iChauffe = actif ? 8 : 0;
      return {
        actif,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : (froid ? "🟢 Température < 19 °C : Contacteur fermé → Radiateur en chauffe !" : "🔵 Température ≥ 19 °C : Consigne atteinte, chauffage coupé (veille)"),
        stateDesc: isChainValid
          ? `À ${vals.ambiance} °C (consigne = 19 °C), le voltmètre mesure une tension d'alimentation de ${tension} V. L'intensité consommée est de ${iChauffe} A.`
          : "Place tous les blocs pour tester la régulation thermique.",
        meters: [
          { label: "Tension d'alimentation (U)", value: `${tension} V`, sub: "Réseau alternatif" },
          { label: "Intensité consommée (I)", value: `${iChauffe} A`, sub: actif ? "Radiateur en chauffe" : "Veille (coupé)" },
          { label: "Température ambiante", value: `${vals.ambiance} °C`, sub: froid ? "Chauffage requis (< 19 °C)" : "Consigne atteinte (≥ 19 °C)" },
          { label: "État du radiateur", value: actif ? "Chauffe active" : "À l'arrêt", sub: actif ? "Contacteur fermé" : "Contacteur ouvert" }
        ]
      };
    }
  },

  "4e-ventilateur-pc": {
    id: "4e-ventilateur-pc",
    level: "4e",
    icon: "💻",
    title: "4e - Le ventilateur d'un ordinateur",
    desc: "Fiche technique du système de refroidissement actif du processeur :",
    infos: [
      "<strong>Surveillance du CPU :</strong> une diode thermique intégrée au cœur du processeur mesure sa température interne (°C). La puce de contrôle de la carte mère adapte la vitesse pour éviter toute surchauffe au-dessus de <code>70 °C</code>.",
      "<strong>Commande PWM :</strong> une ligne de commande transmet le signal modulé au ventilateur par un connecteur 4 broches.",
      "<strong>Ventilation active :</strong> un variateur électronique dose le courant envoyé au moteur brushless ; les pales aérodynamiques soufflent l'air frais à travers le radiateur."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> du ventilateur (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, fais varier la température du processeur et relève les grandeurs électriques pour Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur physique", slotId: "1a", correct: "Température interne du CPU (°C)", hint: "Quelle grandeur physique est captée au cœur du processeur ?" },
      { type: "fn", verb: "Acquérir", role: "Mesurer la chaleur interne", slotId: "1b", correct: "Diode thermique intégrée au CPU", hint: "Quel composant miniature gravé dans le silicium mesure la température ?" },
      { type: "fn", verb: "Traiter", role: "Calculer la vitesse requise", slotId: "1c", correct: "Puce de contrôle de la carte mère", hint: "Quel organe analyse la température et calcule la consigne de vitesse ?" },
      { type: "fn", verb: "Communiquer", role: "Transmettre l'ordre de vitesse", slotId: "1d", correct: "Ligne de commande PWM 4 broches", hint: "Quel câble véhicule le signal de commande PWM vers le ventilateur ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Fournir l'énergie continue", slotId: "2a", correct: "Bloc d'alimentation du PC", hint: "Quelle source fournit le courant continu au boîtier ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle forme d'énergie alimente le moteur du ventilateur ?" },
      { type: "fn", verb: "Distribuer", role: "Doser le courant moteur", slotId: "2c", correct: "Circuit variateur électronique", hint: "Quel composant électronique dose la vitesse du ventilateur ?" },
      { type: "fn", verb: "Convertir", role: "Entraîner le rotor en rotation", slotId: "2d", correct: "Moteur électrique brushless", hint: "Quel moteur synchrone sans balais transforme l'électricité en rotation ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie mécanique de rotation", hint: "Quelle énergie mécanique sort de l'axe du rotor ?" },
      { type: "fn", verb: "Transmettre", role: "Propulser l'air frais", slotId: "2f", correct: "Pales aérodynamiques du ventilateur", hint: "Quelles pièces tournantes poussent l'air à travers les ailettes ?" }
    ],
    composantsBank: [
      "Moteur électrique brushless",
      "Diode thermique intégrée au CPU",
      "Pales aérodynamiques du ventilateur",
      "Puce de contrôle de la carte mère",
      "Bloc d'alimentation du PC",
      "Circuit variateur électronique",
      "Ligne de commande PWM 4 broches",
      "Lecteur de carte mémoire"
    ],
    fluxBank: [
      "Température interne du CPU (°C)",
      "Énergie électrique",
      "Énergie mécanique de rotation",
      "Débit internet",
      "Pression de l'air"
    ],
    sliders: [
      { id: "charge", label: "Température du processeur CPU (°C)", min: 40, max: 85, val: 78, unit: "°C" }
    ],
    computeMeters: function(vals, isChainValid) {
      const alerte = vals.charge >= 70;
      const tension = 12;
      const iVentilo = vals.charge < 50 ? 0.1 : (vals.charge < 70 ? 0.35 : 0.6);
      return {
        actif: isChainValid,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : (alerte ? "🟢 Température ≥ 70 °C : Alerte thermique → Ventilateur à 100 % (refroidissement maximal) !" : "🔵 Température normale : Vitesse modérée, niveau sonore réduit"),
        stateDesc: isChainValid
          ? `À ${vals.charge} °C (seuil d'alerte = 70 °C), le voltmètre mesure une tension d'alimentation de ${tension} V. L'intensité consommée est de ${iVentilo} A.`
          : "Place tous les blocs pour tester l'accélération thermique du ventilateur.",
        meters: [
          { label: "Tension d'alimentation (U)", value: `${tension} V`, sub: "Alimentation continue" },
          { label: "Intensité consommée (I)", value: `${iVentilo} A`, sub: alerte ? "Vitesse maximale (100 %)" : (vals.charge < 50 ? "Vitesse lente (silencieux)" : "Vitesse moyenne") },
          { label: "Température CPU", value: `${vals.charge} °C`, sub: alerte ? "Alerte thermique (≥ 70 °C)" : "Température normale" },
          { label: "Régime du ventilateur", value: !isChainValid ? "Arrêté" : (alerte ? "Plein régime (100 %)" : (vals.charge < 50 ? "Ralenti (20 %)" : "Modéré (50 %)")), sub: isChainValid ? "Régulation PWM active" : "Non connecté" }
        ]
      };
    }
  },

  "4e-lampadaire-solaire": {
    id: "4e-lampadaire-solaire",
    level: "4e",
    icon: "💡",
    title: "4e - Le lampadaire de la Smart City",
    desc: "Fiche technique du luminaire solaire autonome et intelligent :",
    infos: [
      "<strong>Double détection :</strong> une cellule crépusculaire détecte l'obscurité et un capteur radar repère l'approche des piétons. Le microcontrôleur active la veilleuse (20 %) ou le plein éclairage (100 %).",
      "<strong>Alimentation solaire :</strong> un panneau photovoltaïque recharge le jour une batterie rechargeable pour assurer l'autonomie la nuit.",
      "<strong>Éclairage DEL :</strong> un driver électronique dose le courant envoyé vers le projecteur à DEL haute puissance ; une lentille optique diffuse la lumière sur la chaussée."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> du lampadaire (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, teste les 3 situations d'éclairage et relève les grandeurs électriques pour Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur physique", slotId: "1a", correct: "Nuit et passage d'un piéton", hint: "Quelles grandeurs physiques déclenchent l'éclairage de sécurité ?" },
      { type: "fn", verb: "Acquérir", role: "Détecter nuit et usagers", slotId: "1b", correct: "Cellule crépusculaire et capteur radar", hint: "Quels capteurs mesurent l'obscurité et détectent l'approche des piétons ?" },
      { type: "fn", verb: "Traiter", role: "Gérer les modes d'éclairage", slotId: "1c", correct: "Microcontrôleur basse consommation", hint: "Quel organe décide d'allumer à 0 %, 20 % ou 100 % selon la situation ?" },
      { type: "fn", verb: "Communiquer", role: "Acheminer l'ordre de gradation", slotId: "1d", correct: "Circuit de commande de gradation", hint: "Quel circuit transmet le signal de commande vers le driver DEL ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Fournir l'énergie autonome", slotId: "2a", correct: "Batterie rechargeable (chargée par panneau solaire)", hint: "Quelle source autonome stocke l'électricité produite la journée ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle énergie circule de la batterie vers le driver ?" },
      { type: "fn", verb: "Distribuer", role: "Doser le courant du projecteur", slotId: "2c", correct: "Régulateur et driver DEL", hint: "Quel composant adapte l'intensité du courant selon le mode choisi ?" },
      { type: "fn", verb: "Convertir", role: "Produire le flux de lumière", slotId: "2d", correct: "Projecteur à DEL haute puissance", hint: "Quel composant convertit le courant en faisceau lumineux puissant ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie lumineuse", hint: "Quelle énergie sort du projecteur à DEL ?" },
      { type: "fn", verb: "Transmettre", role: "Répartir la lumière au sol", slotId: "2f", correct: "Lentille de diffusion optique", hint: "Quelle optique répartit uniformément la lumière sur la chaussée ?" }
    ],
    composantsBank: [
      "Projecteur à DEL haute puissance",
      "Cellule crépusculaire et capteur radar",
      "Lentille de diffusion optique",
      "Microcontrôleur basse consommation",
      "Batterie rechargeable (chargée par panneau solaire)",
      "Régulateur et driver DEL",
      "Circuit de commande de gradation",
      "Borne Wi-Fi publique"
    ],
    fluxBank: [
      "Nuit et passage d'un piéton",
      "Énergie électrique",
      "Énergie lumineuse",
      "Vitesse du vent",
      "Humidité de l'air"
    ],
    sliders: [
      { id: "situation", label: "Situation (0 : Plein jour | 1 : Nuit sans usager | 2 : Nuit avec usager)", min: 0, max: 2, val: 2, unit: "" }
    ],
    computeMeters: function(vals, isChainValid) {
      const mode = vals.situation;
      const tension = 24;
      const iCourant = !isChainValid ? 0 : (mode === 0 ? 0 : (mode === 1 ? 0.2 : 1.2));
      return {
        actif: isChainValid && mode > 0,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : (mode === 0
              ? "🔵 Plein jour : Projecteur éteint (0 %) pour recharger la batterie"
              : (mode === 1
                  ? "🟢 Nuit sans usager : Veilleuse active (20 %) pour guider les passants"
                  : "🟢 Nuit avec usager détecté : Plein feu (100 %) pour sécuriser le passage !")),
        stateDesc: isChainValid
          ? (mode === 0
              ? `En plein jour (mode 0), le voltmètre mesure une tension d'alimentation de ${tension} V. Le projecteur est éteint (I = 0 A).`
              : (mode === 1
                  ? `La nuit sans usager (mode 1), la tension est de ${tension} V. Le projecteur fonctionne en veilleuse avec une intensité de ${iCourant} A.`
                  : `La nuit avec usager (mode 2), la tension est de ${tension} V. Le projecteur passe en plein feu avec une intensité de ${iCourant} A.`))
          : "Place tous les blocs pour tester les trois situations d'éclairage.",
        meters: [
          { label: "Tension d'alimentation (U)", value: `${tension} V`, sub: "Batterie d'accumulateurs" },
          { label: "Intensité consommée (I)", value: `${iCourant} A`, sub: mode === 0 ? "Éteint (0 A)" : (mode === 1 ? "Veilleuse (20 %)" : "Plein feu (100 %)") },
          { label: "Mode de fonctionnement", value: !isChainValid ? "Hors service" : (mode === 0 ? "Jour (éteint)" : (mode === 1 ? "Nuit calme (veilleuse)" : "Nuit usager (sécurité)")), sub: isChainValid ? "Automatisme actif" : "En attente" },
          { label: "Éclairage au sol", value: !isChainValid ? "0 % (obscurité)" : (mode === 0 ? "0 % (obscurité)" : (mode === 1 ? "20 % (balisage)" : "100 % (chaussée éclairée)")), sub: !isChainValid ? "Hors service" : (mode === 0 ? "Au repos" : (mode === 1 ? "Balisage éco" : "Plein phare")) }
        ]
      };
    }
  },

  "4e-bus-electrique": {
    id: "4e-bus-electrique",
    level: "4e",
    icon: "🚌",
    title: "4e - Le bus électrique urbain",
    desc: "Fiche technique du groupe motopropulseur du bus municipal :",
    infos: [
      "<strong>Pilotage & Sécurité :</strong> une pédale d'accélérateur à capteur rotatif convertit l'enfoncement en consigne électrique. Le calculateur central de bord analyse la consigne et supervise les sécurités du véhicule.",
      "<strong>Communication interne :</strong> un réseau multiplexé (Bus CAN) achemine les ordres numériques vers l'onduleur de traction.",
      "<strong>Motorisation & Propulsion :</strong> une batterie de traction haute capacité fournit l'énergie électrique autonome. Un onduleur de puissance dose le courant envoyé vers le moteur électrique de traction, qui entraîne les roues arrière motrices via un pont réducteur."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> du bus électrique (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, fais varier la durée de parcours (1 à 4 h) et relève la tension et le courant pour Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur physique", slotId: "1a", correct: "Consigne d'accélération du conducteur", hint: "Quelle grandeur physique d'entrée traduit la volonté d'avancer du chauffeur ?" },
      { type: "fn", verb: "Acquérir", role: "Mesurer l'enfoncement du pied", slotId: "1b", correct: "Pédale d'accélérateur", hint: "Quel organe sous le pied du chauffeur capte la demande d'accélération ?" },
      { type: "fn", verb: "Traiter", role: "Calculer la motricité et sécurités", slotId: "1c", correct: "Calculateur central de bord", hint: "Quel ordinateur central gère l'accélération et vérifie les sécurités ?" },
      { type: "fn", verb: "Communiquer", role: "Acheminer les ordres numériques", slotId: "1d", correct: "Bus CAN du véhicule", hint: "Quel réseau multiplexé relie le calculateur à l'onduleur ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Stocker l'énergie électrique", slotId: "2a", correct: "Batterie de traction haute capacité", hint: "Quel composant lourd emmagasine l'énergie électrique pour tout le trajet ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle énergie circule de la batterie vers l'onduleur ?" },
      { type: "fn", verb: "Distribuer", role: "Doser et moduler le courant", slotId: "2c", correct: "Onduleur de puissance", hint: "Quel organe électronique adapte le courant pour faire varier la vitesse du moteur ?" },
      { type: "fn", verb: "Convertir", role: "Créer le mouvement mécanique", slotId: "2d", correct: "Moteur électrique de traction", hint: "Quel actionneur transforme l'énergie électrique en mouvement de rotation ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie mécanique de rotation", hint: "Quelle forme d'énergie sort du moteur sur l'arbre de transmission ?" },
      { type: "fn", verb: "Transmettre", role: "Entraîner les roues arrière", slotId: "2f", correct: "Pont réducteur et roues arrière", hint: "Quel ensemble mécanique adapte la rotation et propulse le bus sur la route ?" }
    ],
    composantsBank: [
      "Moteur électrique de traction",
      "Pédale d'accélérateur",
      "Pont réducteur et roues arrière",
      "Calculateur central de bord",
      "Batterie de traction haute capacité",
      "Onduleur de puissance",
      "Bus CAN du véhicule",
      "Réservoir de carburant diesel"
    ],
    fluxBank: [
      "Consigne d'accélération du conducteur",
      "Énergie électrique",
      "Énergie mécanique de rotation",
      "Signal satellite GPS",
      "Débit de carburant"
    ],
    sliders: [
      { id: "duree", label: "Durée de la tournée en service (heures)", min: 1, max: 4, val: 2, unit: "h" }
    ],
    computeMeters: function(vals, isChainValid) {
      const t = vals.duree;
      const tension = 600;
      const iMoyen = 50;
      return {
        actif: isChainValid,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : `🟢 En service urbain : Roulage en cours pendant ${t} h (vitesse régulée)`,
        stateDesc: isChainValid
          ? `Pour une tournée de ${t} h, le voltmètre mesure une tension de ${tension} V et l'ampèremètre un courant moyen de ${iMoyen} A.`
          : "Place tous les blocs pour tester le fonctionnement et relever les grandeurs électriques.",
        meters: [
          { label: "Tension de traction (U)", value: `${tension} V`, sub: "Pack batterie continu" },
          { label: "Courant moyen absorbé (I)", value: `${iMoyen} A`, sub: "En circulation urbaine" },
          { label: "Durée du trajet (t)", value: `${t} h`, sub: "Temps de service" }
        ]
      };
    }
  },

  "3e-portail": {
    id: "3e-portail",
    level: "3e",
    icon: "🚪",
    title: "3e - Le portail coulissant automatique solaire",
    desc: "Dossier technique du portail coulissant autonome :",
    infos: [
      "<strong>Consigne et sécurité :</strong> une télécommande radio envoie l'ordre d'ouverture ; deux cellules infrarouges sécurisent le passage en détectant les obstacles.",
      "<strong>Gestion & Communication :</strong> une carte électronique de contrôle analyse les ordres et les sécurités, puis pilote les relais et le gyrophare d'alerte par liaisons filaires.",
      "<strong>Chaîne d'énergie :</strong> une batterie d'accumulateurs (rechargée par panneau solaire) alimente des relais inverseurs de puissance qui commandent un motoréducteur électrique à courant continu. Un pignon engrené sur une crémaillère entraîne le portail."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, teste la présence d'un obstacle et relève la tension U et l'intensité I sur le banc virtuel pour calculer la puissance P dans Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur physique", slotId: "1a", correct: "Passage d'un obstacle dans le faisceau et ordre radio de la télécommande", hint: "Quelle consigne radio et quelle détection de sécurité entrent dans le système ?" },
      { type: "fn", verb: "Acquérir", role: "Capter l'ordre et surveiller le passage", slotId: "1b", correct: "Récepteur radio et cellules photoélectriques", hint: "Quels capteurs reçoivent l'onde de commande et surveillent le passage piéton ?" },
      { type: "fn", verb: "Traiter", role: "Gérer la sécurité et piloter les relais", slotId: "1c", correct: "Carte électronique de contrôle", hint: "Quel organe électronique central traite les sécurités et décide du mouvement ?" },
      { type: "fn", verb: "Communiquer", role: "Acheminer les ordres et avertir", slotId: "1d", correct: "Liaisons filaires et gyrophare d'alerte", hint: "Quels éléments transmettent les ordres aux relais et signalent le mouvement ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Fournir l'énergie électrique autonome", slotId: "2a", correct: "Batterie rechargée par panneau solaire", hint: "Quelle source autonome stocke l'électricité et alimente le portail ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle forme d'énergie circule de la batterie vers les relais ?" },
      { type: "fn", verb: "Distribuer", role: "Aiguiller le courant selon le sens", slotId: "2c", correct: "Relais inverseurs de puissance", hint: "Quels composants commutent le courant vers le moteur pour ouvrir ou fermer ?" },
      { type: "fn", verb: "Convertir", role: "Créer la rotation mécanique", slotId: "2d", correct: "Motoréducteur électrique à courant continu", hint: "Quel actionneur transforme l'électricité en rotation mécanique lente et puissante ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie mécanique de rotation", hint: "Quelle forme d'énergie mécanique sort du motoréducteur ?" },
      { type: "fn", verb: "Transmettre", role: "Entraîner le vantail en translation", slotId: "2f", correct: "Système pignon et crémaillère", hint: "Quel mécanisme denté transforme la rotation en translation du vantail coulissant ?" }
    ],
    composantsBank: [
      "Motoréducteur électrique à courant continu",
      "Récepteur radio et cellules photoélectriques",
      "Système pignon et crémaillère",
      "Carte électronique de contrôle",
      "Batterie rechargée par panneau solaire",
      "Relais inverseurs de puissance",
      "Liaisons filaires et gyrophare d'alerte",
      "Serrure mécanique à clé"
    ],
    fluxBank: [
      "Passage d'un obstacle dans le faisceau et ordre radio de la télécommande",
      "Énergie électrique",
      "Énergie mécanique de rotation",
      "Énergie hydraulique",
      "Énergie thermique"
    ],
    sliders: [
      { id: "obstacle", label: "Faisceau de sécurité (0 = Libre, 1 = Obstacle)", min: 0, max: 1, val: 0, unit: "" }
    ],
    computeMeters: function(vals, isChainValid) {
      const obstacle = vals.obstacle === 1;
      const enMouvement = isChainValid && !obstacle;
      const tension = 24;
      const intensite = enMouvement ? 2.5 : 0;
      return {
        actif: enMouvement,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : (obstacle
              ? "🛑 ARRÊT D'URGENCE : Obstacle détecté dans le faisceau ! Moteur coupé"
              : "🟢 Faisceau libre : Portail en mouvement, gyrophare actif"),
        stateDesc: isChainValid
          ? (obstacle
              ? "Sécurité active : un obstacle coupe le faisceau infrarouge. La carte de contrôle coupe immédiatement l'alimentation du moteur."
              : "Le passage est libre : les relais alimentent le motoréducteur sous une tension de 24 V avec une intensité absorbée de 2,5 A.")
          : "Place tous les blocs pour tester le fonctionnement et relever les grandeurs électriques.",
        meters: [
          { label: "Tension aux bornes du moteur (U)", value: `${tension} V`, sub: "Alimentation continue autonome" },
          { label: "Intensité absorbée par le moteur (I)", value: `${intensite} A`, sub: enMouvement ? "Moteur en rotation" : "Moteur à l'arrêt (0 A)" },
          { label: "État du vantail", value: enMouvement ? "En déplacement" : (obstacle ? "Arrêt sécurité" : "Au repos"), sub: isChainValid ? "Contrôle automatique" : "En attente" },
          { label: "Faisceau de sécurité infrarouge", value: obstacle ? "Coupé (obstacle présent)" : "Aligné (passage dégagé)", sub: obstacle ? "Alarme détection" : "Sécurité validée" }
        ]
      };
    }
  },

  "3e-station-meteo": {
    id: "3e-station-meteo",
    level: "3e",
    icon: "📡",
    title: "3e - La station météo connectée autonome",
    desc: "Fiche technique de la station météo environnementale :",
    infos: [
      "<strong>Capteurs météorologiques :</strong> une girouette, un anémomètre à coupelles et un pluviomètre à auget basculant mesurent les grandeurs atmosphériques.",
      "<strong>Gestion ultra basse consommation :</strong> un microcontrôleur basse consommation réveille la station pour effectuer les mesures, commande l'émission puis repasse immédiatement en veille profonde.",
      "<strong>Communication & Énergie :</strong> un émetteur radiofréquence transmet les trames sans fil via une antenne omnidirectionnelle. Un accumulateur tampon rechargé par panneau solaire alimente le tout via un circuit de gestion BMS."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> de la station météo (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, alterne entre le mode veille et le mode émission, puis relève la tension U et le courant I en émission pour calculer la puissance P dans Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeurs physiques", slotId: "1a", correct: "Vitesse du vent, direction du vent et pluie", hint: "Quelles grandeurs météorologiques physiques entrent dans la station ?" },
      { type: "fn", verb: "Acquérir", role: "Mesurer les paramètres météo", slotId: "1b", correct: "Capteurs anémomètre, girouette et pluviomètre", hint: "Quels instruments physiques convertissent le vent et la pluie en signaux ?" },
      { type: "fn", verb: "Traiter", role: "Gérer la veille et les moyennes", slotId: "1c", correct: "Microcontrôleur basse consommation", hint: "Quel composant central calcule les moyennes et gère les cycles de veille ?" },
      { type: "fn", verb: "Communiquer", role: "Transmettre les trames sans fil", slotId: "1d", correct: "Émetteur radio LoRa", hint: "Quel équipement radio longue portée envoie les données vers le récepteur ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Assurer l'autonomie permanente", slotId: "2a", correct: "Accumulateur tampon rechargé par panneau photovoltaïque", hint: "Quelle source autonome capte l'énergie solaire et stocke le courant continu ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle forme d'énergie circule de l'accumulateur vers le circuit de gestion ?" },
      { type: "fn", verb: "Distribuer", role: "Gérer la puissance et la veille", slotId: "2c", correct: "Circuit électronique de gestion d'énergie (BMS)", hint: "Quel circuit électronique aiguille l'énergie et coupe l'alimentation en veille ?" },
      { type: "fn", verb: "Convertir", role: "Créer les signaux radiofréquences", slotId: "2d", correct: "Émetteur radiofréquence de télémesure", hint: "Quel module transforme l'électricité en ondes radio modulées ?" },
      { type: "arrow", slotId: "2e", correct: "Ondes électromagnétiques", hint: "Quelle forme de rayonnement sort du module d'émission ?" },
      { type: "fn", verb: "Transmettre", role: "Propager les ondes dans l'air", slotId: "2f", correct: "Antenne omnidirectionnelle d'émission", hint: "Quel composant rayonne les ondes dans toutes les directions vers le collège ?" }
    ],
    composantsBank: [
      "Émetteur radiofréquence de télémesure",
      "Capteurs anémomètre, girouette et pluviomètre",
      "Antenne omnidirectionnelle d'émission",
      "Microcontrôleur basse consommation",
      "Accumulateur tampon rechargé par panneau photovoltaïque",
      "Circuit électronique de gestion d'énergie (BMS)",
      "Émetteur radio LoRa",
      "Câble Ethernet RJ45"
    ],
    fluxBank: [
      "Vitesse du vent, direction du vent et pluie",
      "Énergie électrique",
      "Ondes électromagnétiques",
      "Énergie thermique",
      "Signal hydraulique"
    ],
    sliders: [
      { id: "mode", label: "Mode de fonctionnement (0 = Veille, 1 = Émission radio)", min: 0, max: 1, val: 1, unit: "" }
    ],
    computeMeters: function(vals, isChainValid) {
      const modeEmission = vals.mode === 1;
      const actif = isChainValid;
      const tension = 5;
      const intensite = !isChainValid ? 0 : (modeEmission ? 40 : 0.1);
      return {
        actif: actif,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : (modeEmission
              ? "🟢 Mode Émission active : Transmission des trames météo par radio (LoRa)"
              : "💤 Mode Veille profonde : Microcontrôleur endormi, consommation minimale"),
        stateDesc: isChainValid
          ? (modeEmission
              ? "En émission radio, le module haute fréquence s'active sous 5 V avec une intensité de 40 mA pour transmettre les données."
              : "En veille profonde, la quasi-totalité des circuits est coupée : l'intensité résiduelle tombe à seulement 0,1 mA.")
          : "Place tous les blocs pour tester le fonctionnement et relever les grandeurs électriques.",
        meters: [
          { label: "Tension d'alimentation régulée (U)", value: `${tension} V`, sub: "Circuit BMS d'accumulateur" },
          { label: "Intensité absorbée par la station (I)", value: `${intensite} mA`, sub: modeEmission ? "Pendant la transmission radio" : "Veille ultra basse consommation" },
          { label: "État de fonctionnement", value: modeEmission ? "Émission radio en cours" : "Veille prolongée", sub: isChainValid ? "Cycle automatique 10 min" : "En attente" },
          { label: "Liaison sans fil (LoRa)", value: modeEmission ? "Trame transmise (antenne active)" : "Émetteur radio en sommeil", sub: modeEmission ? "Portée plusieurs kilomètres" : "Économie d'énergie" }
        ]
      };
    }
  },

  "3e-abribus-solaire": {
    id: "3e-abribus-solaire",
    level: "3e",
    icon: "🚏",
    title: "3e - L'abribus solaire autonome",
    desc: "Dossier technique de l'abribus solaire autonome :",
    infos: [
      "<strong>Acquisition & Gestion :</strong> une cellule crépusculaire détecte la tombée de la nuit et un bouton poussoir enregistre la demande usager. Un automate de gestion d'énergie optimise la consommation en temporisant l'éclairage.",
      "<strong>Communication interne :</strong> un faisceau filaire achemine les signaux de commande vers les rampes à DEL et l'afficheur horaire.",
      "<strong>Chaîne d'énergie autonome :</strong> une batterie d'accumulateurs (rechargée le jour par un panneau solaire) alimente un contrôleur de charge et de distribution. Ce dernier alimente un projecteur à DEL et un écran d'information protégés par un diffuseur et une vitre protectrice."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> de l'abribus (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, fais varier la durée de la nuit (6 à 14 h) et relève la tension U, le courant I et la durée t pour calculer P, E et Q dans Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur physique", slotId: "1a", correct: "Nuit et demande d'horaires usager", hint: "Quelles conditions d'éclairage ambiant et quelle action usager déclenchent le système ?" },
      { type: "fn", verb: "Acquérir", role: "Détecter la nuit et la demande", slotId: "1b", correct: "Cellule crépusculaire et bouton poussoir", hint: "Quels capteurs captent la tombée du jour et l'appui de l'usager ?" },
      { type: "fn", verb: "Traiter", role: "Gérer l'éclairage et l'affichage", slotId: "1c", correct: "Automate de gestion d'énergie", hint: "Quel composant programmable optimise la consommation électrique ?" },
      { type: "fn", verb: "Communiquer", role: "Acheminer les ordres d'allumage", slotId: "1d", correct: "Faisceau de commande éclairage et affichage", hint: "Quels câbles transmettent les signaux aux éclairages et à l'écran ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Stocker et fournir le courant continu", slotId: "2a", correct: "Batterie rechargée par panneau solaire", hint: "Quelle source autonome stocke l'électricité produite pendant la journée ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle forme d'énergie circule de la batterie vers le contrôleur ?" },
      { type: "fn", verb: "Distribuer", role: "Réguler et alimenter les circuits", slotId: "2c", correct: "Contrôleur de charge et de distribution", hint: "Quel organe électronique régule et aiguille le courant vers les récepteurs ?" },
      { type: "fn", verb: "Convertir", role: "Produire le flux lumineux et l'image", slotId: "2d", correct: "Projecteur à DEL et écran d'information", hint: "Quels actionneurs transforment l'électricité en lumière et affichage ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie lumineuse", hint: "Quelle forme d'énergie utile sort du projecteur et de l'écran ?" },
      { type: "fn", verb: "Transmettre", role: "Diffuser la lumière et protéger", slotId: "2f", correct: "Diffuseur d'éclairage et vitre protectrice", hint: "Quel ensemble optique et mécanique diffuse la lumière sous l'abri et protège l'écran ?" }
    ],
    composantsBank: [
      "Projecteur à DEL et écran d'information",
      "Cellule crépusculaire et bouton poussoir",
      "Diffuseur d'éclairage et vitre protectrice",
      "Automate de gestion d'énergie",
      "Batterie rechargée par panneau solaire",
      "Contrôleur de charge et de distribution",
      "Faisceau de commande éclairage et affichage",
      "Générateur éolien d'appoint"
    ],
    fluxBank: [
      "Nuit et demande d'horaires usager",
      "Énergie électrique",
      "Énergie lumineuse",
      "Énergie chimique",
      "Bruit ambiant"
    ],
    sliders: [
      { id: "duree", label: "Durée de la nuit en service (heures)", min: 6, max: 14, val: 10, unit: "h" }
    ],
    computeMeters: function(vals, isChainValid) {
      const t = vals.duree;
      const tension = 12;
      const intensite = isChainValid ? 2 : 0;
      return {
        actif: isChainValid,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : `🟢 Éclairage nocturne actif : Fonctionnement en cours pour une nuit de ${t} h`,
        stateDesc: isChainValid
          ? `L'abribus fonctionne sous une tension de 12 V avec une intensité globale absorbée de 2 A. La durée de service nocturne sélectionnée est de ${t} heures.`
          : "Place tous les blocs pour tester le fonctionnement et relever les grandeurs électriques.",
        meters: [
          { label: "Tension du circuit (U)", value: `${tension} V`, sub: "Batterie d'accumulateurs" },
          { label: "Intensité absorbée en nuit (I)", value: `${intensite} A`, sub: "Projecteur DEL et afficheur" },
          { label: "Durée de la nuit (t)", value: `${t} h`, sub: "Temps de service nocturne" },
          { label: "État de l'éclairage de l'abri", value: isChainValid ? "Allumé (balisage sécurisé)" : "Éteint", sub: isChainValid ? "Alimentation autonome" : "En attente" }
        ]
      };
    }
  },

  "3e-drone-surveillance": {
    id: "3e-drone-surveillance",
    level: "3e",
    icon: "🚁",
    title: "3e - Le drone d'inspection d'ouvrages d'art",
    desc: "Fiche technique du quadricoptère d'inspection :",
    infos: [
      "<strong>Navigation et stabilité :</strong> une centrale inertielle 6 axes (gyroscope et accéléromètre) mesure en continu l'attitude et les mouvements du drone.",
      "<strong>Pilote automatique :</strong> un contrôleur de vol programmable calcule 400 fois par seconde la vitesse requise sur chaque moteur.",
      "<strong>Communication :</strong> des liaisons numériques rapides commandent les variateurs électroniques de vitesse.",
      "<strong>Chaîne d'énergie :</strong> une batterie d'accumulateurs LiPo alimente 4 variateurs électroniques de vitesse (ESC) qui alimentent 4 moteurs électriques brushless. Les hélices en carbone génèrent la portance dans l'air."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, teste les régimes de vol et relève la tension U et l'intensité I sur le banc virtuel pour calculer la puissance P dans Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur physique", slotId: "1a", correct: "Inclinaison et accélérations du châssis", hint: "Quelle variation d'angles et quelles accélérations renseignent sur la position du drone ?" },
      { type: "fn", verb: "Acquérir", role: "Mesurer l'orientation et capter les consignes", slotId: "1b", correct: "Centrale inertielle et récepteur radio", hint: "Quels capteurs mesurent l'attitude en vol et reçoivent les ordres du télépilote ?" },
      { type: "fn", verb: "Traiter", role: "Calculer la stabilisation et doser la vitesse des moteurs", slotId: "1c", correct: "Contrôleur de vol programmable", hint: "Quel microcalculateur ajuste 400 fois par seconde la vitesse de chaque moteur ?" },
      { type: "fn", verb: "Communiquer", role: "Acheminer les ordres numériques aux variateurs", slotId: "1d", correct: "Lignes numériques de commande vers les ESC", hint: "Quels bus rapides transmettent les consignes de vitesse aux variateurs ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Stocker l'énergie et fournir le courant de décharge", slotId: "2a", correct: "Batterie d'accumulateurs LiPo", hint: "Quelle source autonome légère délivre les forts courants nécessaires aux moteurs ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle forme d'énergie circule de la batterie vers les variateurs ESC ?" },
      { type: "fn", verb: "Distribuer", role: "Moduler la puissance électrique vers chaque moteur", slotId: "2c", correct: "Variateurs électroniques de vitesse (ESC)", hint: "Quels modules électroniques hachent le courant pour piloter la vitesse des moteurs brushless ?" },
      { type: "fn", verb: "Convertir", role: "Transformer l'électricité en rotation mécanique rapide", slotId: "2d", correct: "Moteurs électriques sans balais (brushless)", hint: "Quels actionneurs transforment le courant en rotation à très haute vitesse ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie mécanique de rotation", hint: "Quelle forme d'énergie mécanique est transmise par les axes moteurs ?" },
      { type: "fn", verb: "Transmettre", role: "Transformer la rotation en poussée aérodynamique", slotId: "2f", correct: "Hélices sustentatrices en carbone", hint: "Quelles voilures tournantes brassent l'air pour créer la portance verticale ?" }
    ],
    composantsBank: [
      "Moteurs électriques sans balais (brushless)",
      "Centrale inertielle et récepteur radio",
      "Hélices sustentatrices en carbone",
      "Contrôleur de vol programmable",
      "Batterie d'accumulateurs LiPo",
      "Variateurs électroniques de vitesse (ESC)",
      "Lignes numériques de commande vers les ESC",
      "Turbine à gaz miniature"
    ],
    fluxBank: [
      "Inclinaison et accélérations du châssis",
      "Énergie électrique",
      "Énergie mécanique de rotation",
      "Énergie hydraulique",
      "Rayonnement thermique"
    ],
    sliders: [
      { id: "regime", label: "Régime de vol (0 = Au sol, 1 = Vol stationnaire stable)", min: 0, max: 1, val: 1, unit: "" }
    ],
    computeMeters: function(vals, isChainValid) {
      const enVol = vals.regime === 1;
      const tension = 15;
      const intensite = (isChainValid && enVol) ? 20 : 0;
      return {
        actif: isChainValid && enVol,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : (enVol
              ? "🟢 Vol stationnaire stabilisé : 4 moteurs brushless actifs"
              : "🟡 Drone posé au sol : moteurs coupés (sécurité active)"),
        stateDesc: isChainValid
          ? (enVol
              ? "En vol stationnaire stable, le contrôleur régule les 4 hélices. L'alimentation sous 15 V délivre un courant total absorbé de 20 A."
              : "Posé au sol, moteurs coupés : la batterie reste sous 15 V mais aucun courant de propulsion ne circule (I = 0 A).")
          : "Place tous les blocs pour tester le fonctionnement et relever les grandeurs électriques.",
        meters: [
          { label: "Tension aux bornes de la batterie (U)", value: `${tension} V`, sub: "Pack accumulateurs LiPo" },
          { label: "Intensité absorbée totale (I)", value: `${intensite} A`, sub: enVol ? "4 moteurs en sustentation" : "Moteurs coupés au sol (0 A)" },
          { label: "Régime de vol", value: (isChainValid && enVol) ? "Stationnaire stable" : "Au sol (moteurs arrêtés)", sub: isChainValid ? "Asservissement 6 axes" : "En attente" },
          { label: "Portance aérodynamique", value: (isChainValid && enVol) ? "Équilibre du poids atteint" : "Nulle (au sol)", sub: isChainValid ? "Hélices en rotation" : "Hélices immobiles" }
        ]
      };
    }
  },

  "3e-vae": {
    id: "3e-vae",
    level: "3e",
    icon: "🚲",
    title: "3e - Le vélo à assistance électrique (VAE)",
    desc: "Fiche technique du vélo à assistance électrique :",
    infos: [
      "<strong>Détection de l'effort :</strong> un capteur de couple intégré au pédalier mesure la force exercée par les jambes du cycliste ; un capteur de vitesse mesure la vitesse du vélo.",
      "<strong>Gestion d'assistance :</strong> un contrôleur électronique applique le niveau d'assistance choisi et coupe le moteur au-delà de 25 km/h.",
      "<strong>Communication :</strong> une console au guidon et un bus de commande affichent les données et transmettent les consignes.",
      "<strong>Chaîne d'énergie :</strong> une batterie rechargeable au Lithium alimente un variateur de puissance qui pilote un moteur électrique de pédalier. Une chaîne, un plateau et un pignon arrière transmettent l'effort combiné à la roue arrière."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, fais varier la vitesse du vélo et relève la tension U et l'intensité I sur le banc virtuel pour calculer la puissance P dans Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur physique", slotId: "1a", correct: "Effort exercé sur les pédales et vitesse du vélo", hint: "Quelles grandeurs physiques mesurent la poussée du cycliste et l'allure du vélo ?" },
      { type: "fn", verb: "Acquérir", role: "Mesurer l'effort d'appui et la rotation de roue", slotId: "1b", correct: "Capteur de couple et capteur de vitesse", hint: "Quels capteurs détectent l'effort musculaire sur l'axe et le défilement de la roue ?" },
      { type: "fn", verb: "Traiter", role: "Doser le niveau d'aide et appliquer la coupure légale", slotId: "1c", correct: "Contrôleur électronique d'assistance", hint: "Quel microprocesseur applique la loi de commande et coupe le moteur au-delà de 25 km/h ?" },
      { type: "fn", verb: "Communiquer", role: "Afficher l'état et transmettre les consignes", slotId: "1d", correct: "Console au guidon et bus de commande", hint: "Quel ensemble écran et câblage informe le cycliste et transmet le mode sélectionné ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Stocker l'énergie électrique autonome", slotId: "2a", correct: "Batterie rechargeable au Lithium", hint: "Quelle source d'énergie autonome stocke l'électricité sur le cadre du vélo ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle forme d'énergie circule de la batterie vers le variateur ?" },
      { type: "fn", verb: "Distribuer", role: "Moduler le courant envoyé aux bobinages", slotId: "2c", correct: "Variateur de puissance du moteur", hint: "Quel composant électronique dose le courant envoyé vers le moteur ?" },
      { type: "fn", verb: "Convertir", role: "Transformer l'électricité en rotation mécanique", slotId: "2d", correct: "Moteur électrique de pédalier", hint: "Quel actionneur convertit l'électricité en couple mécanique d'entraînement ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie mécanique de rotation", hint: "Quelle forme d'énergie mécanique est fournie au niveau de l'axe de pédalier ?" },
      { type: "fn", verb: "Transmettre", role: "Transmettre la rotation combinée à la roue motrice", slotId: "2f", correct: "Chaîne, plateau et pignon arrière", hint: "Quel mécanisme d'entraînement mécanique transmet le couple à la roue arrière ?" }
    ],
    composantsBank: [
      "Moteur électrique de pédalier",
      "Capteur de couple et capteur de vitesse",
      "Chaîne, plateau et pignon arrière",
      "Contrôleur électronique d'assistance",
      "Batterie rechargeable au Lithium",
      "Variateur de puissance du moteur",
      "Console au guidon et bus de commande",
      "Turbine à vapeur sous pression"
    ],
    fluxBank: [
      "Effort exercé sur les pédales et vitesse du vélo",
      "Énergie électrique",
      "Énergie mécanique de rotation",
      "Énergie hydraulique",
      "Rayonnement thermique"
    ],
    sliders: [
      { id: "vitesse", label: "Vitesse du vélo (km/h)", min: 10, max: 30, val: 20, unit: "km/h" }
    ],
    computeMeters: function(vals, isChainValid) {
      const vit = vals.vitesse;
      const assistanceActive = isChainValid && vit <= 25;
      const tension = 36;
      const intensite = assistanceActive ? 7 : 0;
      return {
        actif: assistanceActive,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : (assistanceActive
              ? `🟢 Assistance active à ${vit} km/h en côte : moteur en marche`
              : `🛑 Coupure légale à ${vit} km/h (> 25 km/h) : moteur éteint`),
        stateDesc: isChainValid
          ? (assistanceActive
              ? `À ${vit} km/h en montée raide, le moteur fournit son aide sous 36 V avec une intensité absorbée de 7 A.`
              : `À ${vit} km/h, la limite légale européenne de 25 km/h est dépassée : l'assistance se coupe automatiquement (I = 0 A).`)
          : "Place tous les blocs pour tester le fonctionnement et relever les grandeurs électriques.",
        meters: [
          { label: "Tension de la batterie (U)", value: `${tension} V`, sub: "Alimentation continue Lithium" },
          { label: "Intensité absorbée par le moteur (I)", value: `${intensite} A`, sub: assistanceActive ? "Assistance en montée" : "Coupure légale (0 A)" },
          { label: "Vitesse de déplacement", value: `${vit} km/h`, sub: vit <= 25 ? "Zone avec assistance autorisée" : "Zone au-delà du seuil des 25 km/h" },
          { label: "État de l'assistance moteur", value: assistanceActive ? "Active (moteur entraîné)" : "Coupée (pédalage seul)", sub: isChainValid ? "Régulation électronique" : "En attente" }
        ]
      };
    }
  },

  "3e-ferme-verticale": {
    id: "3e-ferme-verticale",
    level: "3e",
    icon: "🌱",
    title: "3e - La ferme verticale connectée",
    desc: "Fiche technique de la ferme verticale en hydroponie :",
    infos: [
      "<strong>Surveillance multi-capteurs :</strong> des capteurs surveillent l'humidité de l'air, la température et un flotteur contrôle le niveau de solution nutritive dans la cuve.",
      "<strong>Supervision centrale :</strong> un automate programmable de supervision pilote les cycles d'éclairage et la pompe d'irrigation.",
      "<strong>Communication :</strong> un réseau local industriel Ethernet achemine les ordres vers les modules de commande des actionneurs.",
      "<strong>Chaîne d'énergie :</strong> raccordé au réseau électrique du bâtiment via une armoire de distribution, le système alimente des contacteurs et relais de commande qui pilotent des rampes d'éclairage à DEL et une pompe nutritive. Des réflecteurs optiques et des tuyaux de distribution amènent la lumière et les nutriments aux plantes."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, bascule entre mode Jour et Nuit, règle la durée d'éclairage et relève U, I et t sur le banc virtuel pour répondre dans Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeur physique", slotId: "1a", correct: "Humidité de l'air, température et niveau d'eau", hint: "Quelles grandeurs physiques ambiantes et de réservoir sont contrôlées ?" },
      { type: "fn", verb: "Acquérir", role: "Mesurer les paramètres physiques de culture", slotId: "1b", correct: "Capteurs d'ambiance et flotteur de niveau", hint: "Quels capteurs mesurent l'ambiance des bacs et le liquide restant dans la cuve ?" },
      { type: "fn", verb: "Traiter", role: "Exécuter les cycles horaires et réguler la culture", slotId: "1c", correct: "Automate programmable de supervision", hint: "Quel organe informatique central gère l'horloge biologique et commande les actionneurs ?" },
      { type: "fn", verb: "Communiquer", role: "Transmettre les ordres numériques aux contacteurs", slotId: "1d", correct: "Réseau local industriel Ethernet", hint: "Quel réseau filaire transmet les commandes numériques aux actionneurs ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Fournir l'alimentation électrique générale", slotId: "2a", correct: "Réseau électrique du bâtiment (armoire de distribution)", hint: "Quelle source générale fournit l'électricité au système de culture ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle forme d'énergie circule de l'armoire vers les contacteurs ?" },
      { type: "fn", verb: "Distribuer", role: "Enclencher ou couper les lignes d'éclairage et de pompage", slotId: "2c", correct: "Contacteurs et relais de commande", hint: "Quels composants électromécaniques ouvrent ou ferment les circuits de puissance ?" },
      { type: "fn", verb: "Convertir", role: "Convertir l'électricité en lumière et en pression hydraulique", slotId: "2d", correct: "Rampes d'éclairage à DEL et pompe nutritive", hint: "Quels actionneurs créent le flux lumineux photosynthétique et la circulation d'eau ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie lumineuse et hydraulique", hint: "Quels flux physiques utiles sortent des projecteurs et de la pompe ?" },
      { type: "fn", verb: "Transmettre", role: "Diffuser la lumière sur les bacs et irriguer les racines", slotId: "2f", correct: "Réflecteurs optiques et tuyaux de distribution", hint: "Quels conduits et réflecteurs répartissent la lumière et la solution nutritive aux plants ?" }
    ],
    composantsBank: [
      "Rampes d'éclairage à DEL et pompe nutritive",
      "Capteurs d'ambiance et flotteur de niveau",
      "Réflecteurs optiques et tuyaux de distribution",
      "Automate programmable de supervision",
      "Réseau électrique du bâtiment (armoire de distribution)",
      "Contacteurs et relais de commande",
      "Réseau local industriel Ethernet",
      "Compresseur pneumatique d'atelier"
    ],
    fluxBank: [
      "Humidité de l'air, température et niveau d'eau",
      "Énergie électrique",
      "Énergie lumineuse et hydraulique",
      "Énergie thermique rayonnante",
      "Ondes radiofréquences"
    ],
    sliders: [
      { id: "mode", label: "Cycle de fonctionnement (0 = Nuit / pompe seule, 1 = Jour / DEL + pompe)", min: 0, max: 1, val: 1, unit: "" },
      { id: "duree_jour", label: "Durée d'éclairage quotidien (h)", min: 10, max: 18, val: 10, unit: "h" }
    ],
    computeMeters: function(vals, isChainValid) {
      const jour = vals.mode === 1;
      const t = vals.duree_jour;
      const tension = 230;
      const intensite = isChainValid ? (jour ? 4 : 1) : 0;
      return {
        actif: isChainValid,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : (jour
              ? `🟢 Cycle Jour actif (${t} h prévues) : Rampes DEL horticoles et pompe en marche`
              : "🌙 Cycle Nuit actif : Rampes DEL éteintes, pompe nutritive en marche"),
        stateDesc: isChainValid
          ? (jour
              ? `En cycle de jour, les rampes de DEL horticoles et la pompe fonctionnent sous 230 V avec une intensité totale absorbée de 4 A. La durée de jour réglée est de ${t} heures.`
              : `En cycle de nuit, l'éclairage DEL est éteint et seule la pompe nutritive fonctionne sous 230 V avec une intensité absorbée de 1 A.`)
          : "Place tous les blocs pour tester le fonctionnement et relever les grandeurs électriques.",
        meters: [
          { label: "Tension d'alimentation (U)", value: `${tension} V`, sub: "Réseau alternatif monophasé" },
          { label: "Intensité absorbée totale (I)", value: `${intensite} A`, sub: jour ? "Éclairage DEL (3 A) + Pompe (1 A)" : "Pompe seule (1 A)" },
          { label: "Durée d'éclairage réglée (t)", value: `${t} h`, sub: "Temps d'éclairement quotidien" },
          { label: "État des rampes à DEL", value: (isChainValid && jour) ? "Allumées (flux horticole actif)" : "Éteintes (période d'obscurité)", sub: isChainValid ? "Supervision par automate" : "En attente" }
        ]
      };
    }
  },

  "3e-borne-recharge": {
    id: "3e-borne-recharge",
    level: "3e",
    icon: "🔌",
    title: "3e - La borne de recharge solaire pour véhicule électrique",
    desc: "Fiche technique de la borne de recharge d'un parking équipé d'une ombrière solaire :",
    infos: [
      "<strong>Identification et mesures :</strong> un lecteur de badge RFID identifie l'utilisateur ; des compteurs communicants mesurent la production solaire et la charge du véhicule.",
      "<strong>Gestion :</strong> un gestionnaire d'énergie (EMS) choisit la source (soleil, batterie stationnaire ou réseau) et autorise la recharge.",
      "<strong>Communication :</strong> une passerelle réseau relie la borne à une plateforme de supervision à distance.",
      "<strong>Chaîne d'énergie :</strong> l'ombrière solaire et la batterie stationnaire alimentent un onduleur et un contacteur de puissance. Le chargeur embarqué du véhicule convertit l'électricité en énergie chimique stockée dans la batterie du véhicule, grâce à un câble de recharge et à sa prise.",
      "<strong>Formules rappelées :</strong> P = U × I (P en watts, U en volts, I en ampères) et E = P × t (E en wattheures, t en heures)."
    ],
    tasks: [
      "Complète la <strong>Chaîne d'information</strong> (repères <strong>[1a]</strong> à <strong>[1d]</strong>).",
      "Complète la <strong>Chaîne d'énergie</strong> (repères <strong>[2a]</strong> à <strong>[2f]</strong>).",
      "Clique sur <strong>« ⚡ Mettre sous tension & Tester »</strong>, branche le véhicule (curseur à 1), relève la tension U, l'intensité I et la durée de recharge sur le banc, puis calcule P et E dans Neo."
    ],
    infoBlocks: [
      { type: "io", title: "Grandeurs physiques", slotId: "1a", correct: "Identité de l'usager et production solaire", hint: "Quelles informations la borne doit-elle connaître avant de lancer la recharge ?" },
      { type: "fn", verb: "Acquérir", role: "Identifier l'utilisateur", slotId: "1b", correct: "Lecteur de badge RFID", hint: "Quel organe lit le badge présenté par l'utilisateur ?" },
      { type: "fn", verb: "Traiter", role: "Choisir la source et autoriser la recharge", slotId: "1c", correct: "Gestionnaire d'énergie (EMS)", hint: "Quel calculateur décide d'utiliser le soleil, la batterie ou le réseau ?" },
      { type: "fn", verb: "Communiquer", role: "Relier la borne à la supervision", slotId: "1d", correct: "Passerelle réseau vers la supervision", hint: "Quel équipement transmet les données de la borne à la plateforme à distance ?" }
    ],
    energieBlocks: [
      { type: "fn", verb: "Alimenter", role: "Fournir l'énergie électrique", slotId: "2a", correct: "Ombrière solaire et batterie stationnaire", hint: "Quelles sources d'énergie alimentent la borne ?" },
      { type: "arrow", slotId: "2b", correct: "Énergie électrique", hint: "Quelle forme d'énergie circule après les sources ?" },
      { type: "fn", verb: "Distribuer", role: "Adapter et envoyer le courant", slotId: "2c", correct: "Onduleur et contacteur de puissance", hint: "Quel ensemble adapte le courant et l'envoie vers le véhicule ?" },
      { type: "fn", verb: "Convertir", role: "Transformer l'électricité pour la batterie du véhicule", slotId: "2d", correct: "Chargeur embarqué du véhicule", hint: "Quel organe du véhicule transforme l'électricité pour la stocker ?" },
      { type: "arrow", slotId: "2e", correct: "Énergie chimique stockée", hint: "Sous quelle forme l'énergie est-elle stockée dans la batterie du véhicule ?" },
      { type: "fn", verb: "Transmettre", role: "Relier la borne au véhicule", slotId: "2f", correct: "Câble de recharge et prise", hint: "Quel élément relie physiquement la borne au véhicule ?" },
      { type: "io", title: "Action finale", fixed: "Batterie du véhicule rechargée" }
    ],
    composantsBank: [
      "Lecteur de badge RFID",
      "Onduleur et contacteur de puissance",
      "Gestionnaire d'énergie (EMS)",
      "Chargeur embarqué du véhicule",
      "Ombrière solaire et batterie stationnaire",
      "Passerelle réseau vers la supervision",
      "Câble de recharge et prise",
      "Éolienne de toiture"
    ],
    fluxBank: [
      "Énergie électrique",
      "Identité de l'usager et production solaire",
      "Énergie hydraulique",
      "Énergie chimique stockée",
      "Énergie thermique"
    ],
    sliders: [
      { id: "mode", label: "Véhicule branché (0 = non, 1 = oui, en recharge)", min: 0, max: 1, val: 1, unit: "" },
      { id: "duree", label: "Durée de recharge (heures)", min: 1, max: 5, val: 3, unit: "h" }
    ],
    computeMeters: function(vals, isChainValid) {
      const charge = vals.mode === 1;
      const actif = isChainValid && charge;
      return {
        actif,
        stateText: !isChainValid
          ? "❌ Chaîne incomplète ou incorrecte : assemble tous les blocs"
          : (charge ? "🟢 Véhicule branché : recharge en cours" : "⏸️ Aucun véhicule branché : la borne est en attente"),
        stateDesc: isChainValid
          ? (charge
              ? "Le badge est reconnu, l'EMS autorise la recharge : la borne alimente le véhicule sous la tension indiquée et le courant mesuré."
              : "Aucun véhicule n'est branché : aucun courant ne circule dans le câble de recharge (I = 0 A).")
          : "Place tous les blocs pour tester le fonctionnement et relever les grandeurs électriques.",
        meters: [
          { label: "Tension de la borne (U)", value: "230 V", sub: "Alimentation alternative" },
          { label: "Intensité délivrée au véhicule (I)", value: actif ? "32 A" : "0 A", sub: actif ? "Recharge en cours" : (charge ? "Chaîne incomplète" : "Aucun véhicule branché") },
          { label: "Durée de recharge (t)", value: `${vals.duree} h`, sub: "Durée réglée sur le banc" },
          { label: "État de la borne", value: actif ? "En recharge" : "En attente", sub: isChainValid ? "Supervision active" : "En attente" }
        ]
      };
    }
  }
};
