/* Fiches de cours liées aux missions — programme de technologie du cycle 4 (BO n°9 du 29/02/2024). */
window.COURS_LIES = {
  chaines: {
    titre: "Chaînes d'énergie et d'information",
    icone: '⚡',
    niveaux: ['5e', '4e', '3e'],
    objectifs: [
      "Représenter le fonctionnement d'un objet technique par deux chaînes complémentaires.",
      "Identifier les conversions d'énergie et les traitements de l'information.",
      "Utiliser les grandeurs électriques U, I, P, E à bon escient."
    ],
    notions: [
      { t: "Chaîne d'énergie", d: "Alimenter → Distribuer → Convertir → Transmettre. On repère la source, les organes de distribution, les conversions et l'organe de transmission (moteur, résistance chauffante…)." },
      { t: "Chaîne d'information", d: "Acquérir → Traiter → Communiquer. Capteurs (acquérir), microcontrôleur ou carte logique (traiter), écran, relais, liaison (communiquer)." },
      { t: "Grandeurs et formules", d: "U en volts (V), I en ampères (A), P = U × I en watts (W), E = P × t en joules (J). Une puissance est un débit d'énergie, pas une quantité." },
      { t: "Capteur / actionneur", d: "Le capteur convertit une grandeur physique en signal ; l'actionneur convertit un signal en action (mouvement, chaleur, lumière)." }
    ],
    methode: ["Lire l'énoncé et lister les éléments de l'objet.", "Ranger chaque élément dans la bonne fonction des deux chaînes.", "Relier les fonctions par des flèches de gauche à droite.", "Vérifier qu'aucune fonction n'est vide et que les conversions sont cohérentes."],
    exemple: "Lampe torche : piles (alimenter) → interrupteur (distribuer) → DEL (convertir énergie électrique en lumineuse) → réflecteur (transmettre).",
    piege: "Confondre la chaîne d'énergie et la chaîne d'information : l'interrupteur agit sur l'énergie, le capteur appartient à l'information."
  },
  blocs: {
    titre: 'Algorithmique et programmation par blocs',
    icone: '🧩',
    niveaux: ['5e', '4e', '3e'],
    objectifs: [
      "Écrire un algorithme sous forme de suite d'instructions.",
      "Utiliser une condition et une boucle pour réagir à des capteurs.",
      "Tester un programme et corriger les erreurs d'ordre."
    ],
    notions: [
      { t: "Séquence", d: "Les blocs s'exécutent de haut en bas, dans l'ordre. Changer l'ordre change le résultat." },
      { t: "Condition", d: "« Si … alors … sinon … » : le programme choisit une action selon une mesure ou un état." },
      { t: "Boucle", d: "« Répéter jusqu'à … » : permet de surveiller en continu un capteur sans répéter les blocs." },
      { t: "Variable", d: " Une valeur mémorisée (température, compteur) qui peut changer au cours de l'exécution." }
    ],
    methode: ["Repérer les entrées (capteurs) et les sorties (actionneurs).", "Décrire en phrases simples ce que doit faire le système.", "Traduire chaque phrase en bloc.", "Exécuter et comparer avec le cahier des charges."],
    exemple: "Feu piéton : capteur → si piéton détecté alors feu rouge, attendre, puis feu vert.",
    piege: "Placer l'action avant la lecture du capteur : le programme utilise alors une ancienne valeur."
  },
  reseau: {
    titre: 'Réseaux locaux et Internet',
    icone: '🌐',
    niveaux: ['4e', '3e'],
    objectifs: [
      "Nommer les équipements d'un réseau local et leur rôle.",
      "Configurer une adresse IPv4, un masque, une passerelle et un DNS.",
      "Comprendre le rôle d'un pare-feu et de HTTPS."
    ],
    notions: [
      { t: "Équipements", d: "Postes, commutateur (relie les postes), routeur (relie deux réseaux), serveur, pare-feu (filtre les échanges)." },
      { t: "Adresse IPv4", d: "Quatre nombres de 0 à 255. Le masque (par exemple 255.255.255.0) indique la partie réseau ; les postes d'un même réseau partagent les trois premiers nombres." },
      { t: "Passerelle et DNS", d: "La passerelle est le routeur de sortie du réseau. Le DNS traduit un nom de site en adresse IP." },
      { t: "Pare-feu et HTTPS", d: "Le pare-feu autorise ou bloque des ports (80 = HTTP, 443 = HTTPS, 22 = SSH). HTTPS chiffre les échanges : le cadenas protège les données." }
    ],
    methode: ["Dessiner la topologie et nommer chaque équipement.", "Attribuer une adresse unique dans le même sous-réseau.", "Régler la passerelle sur le routeur.", "Tester avec ping puis vérifier les règles du pare-feu."],
    exemple: "Postes 192.168.10.10 et .11, serveur .20, passerelle .1, masque 255.255.255.0 : ils peuvent communiquer.",
    piege: "Deux équipements avec la même adresse IP, ou une passerelle qui n'appartient pas au sous-réseau."
  },
  logigramme: {
    titre: 'Logigrammes et systèmes à événements',
    icone: '🔀',
    niveaux: ['5e', '4e', '3e'],
    objectifs: [
      "Lire et compléter un logigramme.",
      "Représenter une condition et ses deux issues.",
      "Dessiner un logigramme complet pour un système simple."
    ],
    notions: [
      { t: "Symboles", d: "Début/fin, mesure (losange ou rectangle selon la convention), condition OUI/NON, action, mémorisation dans une variable." },
      { t: "Condition", d: "Une question à réponse binaire : « la température est-elle supérieure à la consigne ? ». Chaque branche mène à une action différente." },
      { t: "Variable et temporisation", d: "Une variable garde une information (état porte, temps restant). Une temporisation attend un délai avant une action." },
      { t: "Priorités", d: "Dans un système de sécurité, la priorité est traitée avant les actions normales (ex. : repli sous la pluie avant la tonte)." }
    ],
    methode: ["Lister les événements et les actions du système.", "Placer la mesure puis la condition.", "Relier OUI et NON aux actions correspondantes.", "Tester chaque scénario sur la maquette."],
    exemple: "Store de terrasse : mesure luminosité → si soleil alors ouvrir sinon fermer.",
    piege: "Oublier la branche « NON » : le système reste alors dans un état indéfini."
  },
  volume: {
    titre: 'Modélisation et cotation 3D',
    icone: '🧊',
    niveaux: ['4e', '3e'],
    objectifs: [
      "Utiliser des formes primitives pour modéliser une pièce.",
      "Placer une forme avec des cotes X, Y et une élévation Z.",
      "Calculer le volume d'une matière et l'impact d'un perçage."
    ],
    notions: [
      { t: "Formes primitives", d: "Parallélépipède, cylindre, perçage. Une pièce complexe se décompose en formes simples associées ou soustraites." },
      { t: "Cotation", d: "Les cotes se donnent en millimètres. X et Y positionnent la pièce sur le plan, Z donne son élévation." },
      { t: "Association / perçage", d: "Assembler deux formes ajoute leurs volumes ; un perçage retranche le volume du cylindre enlevé." },
      { t: "Volume", d: "Parallélépipède : L × l × h. Cylindre : π × r² × h. On exprime le résultat en mm³ ou en cm³ (1 cm³ = 1000 mm³)." }
    ],
    methode: ["Lire le croquis et repérer les formes simples.", "Saisir les cotes et les positions.", "Associer les formes, ajouter les perçages.", "Relever le volume et vérifier l'ordre de grandeur."],
    exemple: "Cale 60 × 40 × 12 mm : volume 28 800 mm³ = 28,8 cm³.",
    piege: "Oublier de convertir cm en mm avant le calcul, ou compter un perçage comme un ajout de matière."
  }
};
