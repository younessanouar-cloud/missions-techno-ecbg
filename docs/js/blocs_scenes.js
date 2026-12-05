/* Scènes de l'atelier Blocs — une par mission, dérivées des énoncés complets.
 * Chaque scène : capteurs (curseurs réels), palette (blocs proposés),
 * attendu (séquence correcte avec paramètres), effets (actions de la maquette).
 * Généré le 04/12/2026 — source : donnees/missions_71.json.
 */
window.BLOCS_SCENES = {
  22: {
    titre: "Le feu piéton automatique",
    capteurs: [{id:"presence", nom:"Présence piéton", valeur:1, unite:"", min:0, max:1}],
    palette: ["capteur","repeter","si","attendre","rouge","vert","arret"],
    attendu: [["capteur"],["repeter",5],["rouge"],["attendre",5],["vert"],["attendre",5],["arret"]],
    effects: "Les feux alternent rouge et vert ; la voiture s'arrête au rouge."
  },
  23: {
    titre: "L'éclairage automatique",
    capteurs: [{id:"mouvement", nom:"Détection infrarouge", valeur:1, unite:"", min:0, max:1}],
    palette: ["capteur","si","sinon","allumer","attendre","eteindre"],
    attendu: [["capteur"],["si"],["allumer","lampe"],["attendre",5],["eteindre","lampe"],["sinon"],["attendre",1]],
    effects: "La lampe s'allume 5 s lors du passage d'une personne."
  },
  24: {
    titre: "Le tapis de caisse automatique",
    capteurs: [{id:"lumiere", nom:"Lumière cellule", valeur:60, unite:"%", min:0, max:100}],
    palette: ["capteur", "repeter", "comparer", "arreter_moteur", "demarrer_moteur", 'sinon'],
    attendu: [["repeter",10],["capteur"],["comparer",30],["arreter_moteur"],["sinon"],["demarrer_moteur"]],
    effects: "Le tapis s'arrête devant la caissière quand la lumière baisse."
  },
  25: {
    titre: "La barrière de parking",
    capteurs: [{id:"presence", nom:"Détection au sol", valeur:1, unite:"", min:0, max:1}],
    palette: ["capteur","repeter","si","ouvrir","vert","attendre","fermer"],
    attendu: [["repeter",5],["capteur"],["si"],["ouvrir"],["vert"],["attendre",5],["fermer"]],
    effects: "La barrière s'ouvre, le feu passe au vert, puis elle se referme après 5 s."
  },
  26: {
    titre: "La serre automatisée",
    capteurs: [{id:"temperature", nom:"Température serre", valeur:32, unite:"°C", min:10, max:45}],
    palette: ["capteur", "comparer", "demarrer_moteur", "arreter_moteur", "ventiler", 'sinon'],
    attendu: [["capteur"],["comparer",28],["ventiler"],["sinon"],["arreter_moteur"]],
    effects: "La ventilation démarre au-dessus de 28 °C et s'arrête ensuite."
  },
  27: {
    titre: "L'essuie-glace automatique",
    capteurs: [{id:"pluie", nom:"Capteur de pluie", valeur:1, unite:"", min:0, max:1}],
    palette: ["capteur","si","repeter","balayer","attendre","arret"],
    attendu: [["capteur"],["si"],["repeter",3],["balayer"],["attendre",2],["arret"]],
    effects: "Trois balayages d'affilée, pause de 2 s, puis arrêt."
  },
  28: {
    titre: "Le distributeur automatique",
    capteurs: [{id:"poids", nom:"Balance numérique", valeur:0, unite:"g", min:0, max:500}],
    palette: ["variable","repeter_jusqua","ouvrir_trappe","attendre","voyant_vert"],
    attendu: [["variable","masse",0],["repeter_jusqua",200],["ouvrir_trappe"],["attendre",2],["voyant_vert"]],
    effects: "La trappe s'ouvre quand la masse atteint 200 g, le voyant s'allume."
  },
  29: {
    titre: "Le compteur de visiteurs",
    capteurs: [{id:"cellule", nom:"Cellule infrarouge", valeur:1, unite:"", min:0, max:1}],
    palette: ["capteur","si","variable","incremente","comparer","voyant_rouge"],
    attendu: [["variable","visiteurs",0],["capteur"],["si"],["incremente","visiteurs"],["comparer",50],["voyant_rouge"]],
    effects: "Le compteur s'incrémente à chaque passage, le voyant rouge s'allume à 50."
  },
  30: {
    titre: "Le parking souterrain intelligent",
    capteurs: [{id:"borne", nom:"Bouton borne", valeur:1, unite:"", min:0, max:1},
               {id:"places", nom:"Places libres", valeur:3, unite:"", min:0, max:20}],
    palette: ["capteur","variable","et","comparer","decremente","ouvrir","afficher"],
    attendu: [["variable","places_libres",10],["capteur"],["et"],["comparer",0],["decremente","places_libres"],["ouvrir"],["afficher","Message radio complet"]],
    effects: "La barrière ne s'ouvre que si le bouton est appuyé ET des places sont libres."
  },
  31: {
    titre: "Le distributeur de boissons",
    capteurs: [{id:"piece", nom:"Capteur de pièce", valeur:1, unite:"", min:0, max:1}],
    palette: ["variable", "capteur", "si", "comparer", "decremente", "delivrer", "voyant_vert", "remise_a_zero", 'incremente'],
    attendu: [["variable","credit",0],["capteur"],["si"],["incremente","credit"],["comparer",2],["delivrer"],["remise_a_zero","credit"],["voyant_vert"]],
    effects: "La canette est délivrée quand le crédit atteint le tarif, puis le crédit est remis à zéro."
  },
  32: {
    titre: "L'alarme anti-intrusion",
    capteurs: [{id:"contact", nom:"Contact magnétique", valeur:0, unite:"", min:0, max:1},
               {id:"clavier", nom:"Armement clavier", valeur:1, unite:"", min:0, max:1}],
    palette: ["capteur","et","si","sonner","attendre","voyant_rouge"],
    attendu: [["capteur"],["et"],["si"],["sonner",10],["attendre",10],["voyant_rouge"]],
    effects: "La sirène sonne 10 s si la porte s'ouvre alors que l'alarme est armée."
  },
  33: {
    titre: "Le thermostat programmable",
    capteurs: [{id:"sonde", nom:"Sonde thermique", valeur:22, unite:"°C", min:5, max:35}],
    palette: ["variable", "capteur", "si", "comparer", "chauffer", "climatiser", "eteindre", 'sinon'],
    attendu: [["variable","consigne",20],["capteur"],["comparer",20],["chauffer"],["sinon"],["climatiser"],["eteindre"]],
    effects: "Le chauffage ou la climatisation s'active selon la consigne, puis s'éteint au repos."
  },
  34: {
    titre: "Le portail automatique de garage",
    capteurs: [{id:"telecommande", nom:"Télécommande", valeur:1, unite:"", min:0, max:1},
               {id:"cellule", nom:"Cellule photoélectrique", valeur:0, unite:"", min:0, max:1}],
    palette: ["capteur","et","non","si","fermer","arret","voyant_rouge"],
    attendu: [["capteur"],["non"],["et"],["si"],["fermer"],["arret"],["voyant_rouge"]],
    effects: "Le portail se FERME, sauf obstacle détecté : arrêt immédiat et voyant rouge."
  },
  35: {
    titre: "Le lampadaire intelligent",
    capteurs: [{id:"luminosite", nom:"Sonde luminosité", valeur:10, unite:"%", min:0, max:100},
               {id:"presence", nom:"Capteur de présence", valeur:1, unite:"", min:0, max:1}],
    palette: ["capteur","et","si","variable","allumer","decremente","attendre","eteindre"],
    attendu: [["variable","minuterie",10],["capteur"],["et"],["si"],["allumer","lampe"],["decremente","minuterie"],["attendre",1],["eteindre","lampe"]],
    effects: "La lampe s'allume la nuit à l'approche d'une personne, puis s'éteint après décompte."
  },
  36: {
    titre: "L'arrosage intelligent",
    capteurs: [{id:"humidite", nom:"Sonde d'humidité", valeur:20, unite:"%", min:0, max:100}],
    palette: ["sous_programme","capteur","si","arroser","attendre","arreter_moteur"],
    attendu: [["sous_programme","arrosage",5],["capteur"],["si"],["arroser"],["attendre",5],["arreter_moteur"]],
    effects: "L'électrovanne arrose 5 s quand l'humidité est insuffisante, puis s'arrête."
  },
  37: {
    titre: "Le robot suiveur de ligne",
    capteurs: [{id:"gauche", nom:"Capteur optique gauche", valeur:1, unite:"", min:0, max:1},
               {id:"droite", nom:"Capteur optique droit", valeur:0, unite:"", min:0, max:1}],
    palette: ["sous_programme", "capteur", "si", "virer_gauche", "virer_droite", "avancer", 'sinon'],
    attendu: [["sous_programme","correction_gauche"],["sous_programme","correction_droite"],["capteur"],["si"],["virer_gauche"],["sinon"],["virer_droite"],["avancer"]],
    effects: "Le chariot corrige sa trajectoire à gauche ou à droite selon les capteurs."
  },
  38: {
    titre: "Le coffre-fort électronique",
    capteurs: [{id:"saisie", nom:"Clavier (code)", valeur:1, unite:"", min:0, max:1}],
    palette: ["variable", "historique", "incremente", "si", "comparer", "ouvrir_coffre", "sonner", "voyant_rouge", 'sinon'],
    attendu: [["variable","tentatives",0],["historique"],["incremente","tentatives"],["comparer",3],["sonner",5],["voyant_rouge"],["sinon"],["ouvrir_coffre"]],
    effects: "Le coffre s'ouvre avec le bon code ; après 3 tentatives infructueuses, l'alarme sonne."
  },
  39: {
    titre: "L'ascenseur multiniveau",
    capteurs: [{id:"appel", nom:"Consigne d'appel (étage)", valeur:3, unite:"", min:0, max:5},
               {id:"position", nom:"Position cabine", valeur:0, unite:"", min:0, max:5}],
    palette: ["sous_programme", "variable", "capteur", "comparer", "monter", "descendre", "arreter", 'afficher'],
    attendu: [["sous_programme","allotage"],["variable","etage",0],["capteur"],["comparer",3],["monter"],["arreter"],["afficher","Palier atteint"]],
    effects: "La cabine monte ou descend jusqu'à l'étage demandé puis s'arrête."
  },
  40: {
    titre: "Le drone de livraison autonome",
    capteurs: [{id:"vent", nom:"Anémomètre", valeur:40, unite:"km/h", min:0, max:100},
               {id:"batterie", nom:"Jauge batterie", valeur:15, unite:"%", min:0, max:100}],
    palette: ["capteur", "ou", "comparer", "si", "atterrir", "livrer", "avancer", 'sinon'],
    attendu: [["capteur"],["ou"],["comparer",50],["comparer",20],["si"],["atterrir"],["sinon"],["livrer"]],
    effects: "Vent fort OU batterie faible déclenchent l'atterrissage d'urgence, sinon la livraison."
  },
  41: {
    titre: "La station de recharge rapide",
    capteurs: [{id:"prise", nom:"Capteur de prise", valeur:1, unite:"", min:0, max:1},
               {id:"batterie", nom:"Niveau batterie", valeur:20, unite:"%", min:0, max:100}],
    palette: ["sous_programme","capteur","repeter","comparer","charger","deconnecter"],
    attendu: [["sous_programme","remplissage_paliers"],["capteur"],["repeter",5],["comparer",80],["charger"],["deconnecter"]],
    effects: "La batterie se remplit par paliers puis se déconnecte automatiquement."
  },
  42: {
    titre: "La voiture autonome urbaine",
    capteurs: [{id:"pieton", nom:"Caméra IA piéton", valeur:1, unite:"", min:0, max:1},
               {id:"obstacle", nom:"Télémètre obstacle", valeur:7, unite:"m", min:0, max:30},
               {id:"feu", nom:"Feu tricolore", valeur:0, unite:"", min:0, max:1}],
    palette: ["sous_programme", "capteur", "si", "arret", "ralentir", "avancer", "comparer", 'sinon'],
    attendu: [["sous_programme","priorite_pieton"],["sous_programme","priorite_feu"],["capteur"],["si"],["arret"],["sinon"],["ralentir"],["avancer"]],
    effects: "La voiture applique une hiérarchie de priorités : piéton, feu, puis obstacle."
  },
  72: {
    titre: "La porte du poulailler automatique",
    capteurs: [{id:"luminosite", nom:"Capteur de luminosité", valeur:60, unite:" lux", min:0, max:100}],
    palette: ["capteur","comparer","si","ouvrir","sinon","fermer"],
    attendu: [["capteur"],["comparer",30],["si"],["ouvrir"],["sinon"],["fermer"]],
    effects: "Soleil levé (plus de 30 lux) la porte du poulailler s'ouvre, sinon elle reste fermée."
  },
  73: {
    titre: "La veilleuse du couloir de nuit",
    capteurs: [{id:"presence", nom:"Capteur de présence", valeur:1, unite:"", min:0, max:1},
               {id:"nuit", nom:"Pièce sombre (nuit)", valeur:1, unite:"", min:0, max:1}],
    palette: ["capteur","et","si","allumer","attendre","eteindre","sinon"],
    attendu: [["capteur"],["et"],["si"],["allumer","lampe"],["attendre",5],["eteindre","lampe"],["sinon"],["attendre",1]],
    effects: "Présence ET pièce sombre allument la veilleuse 5 s, sinon elle attend."
  },
  74: {
    titre: "Le banc d'essai du moteur",
    capteurs: [{id:"temperature", nom:"Température moteur", valeur:22, unite:" °C", min:0, max:60}],
    palette: ["variable","repeter","capteur","comparer","demarrer_moteur","attendre","arreter_moteur","incremente"],
    attendu: [["variable","essais"],["repeter",5],["capteur"],["comparer",10],["demarrer_moteur"],["attendre",2],["arreter_moteur"],["incremente","essais"]],
    effects: "Cinq essais de 2 s comptés dans « essais » ; le moteur ne démarre qu'au-dessus de 10 °C."
  }
};

/* Maquettes par mission : rôles affichés dans la scène animée (voir ROLES dans blocs.html). */
window.BLOCS_MAQUETTES = {
  22: ["feu","voiture","pieton","passage"],
  23: ["lampe","personne"],
  24: ["moteur","tapis","caissiere","article"],
  25: ["barriere","voiture","feu"],
  26: ["ventilateur","plante","thermometre"],
  27: ["essuieglace","parebrise"],
  28: ["balance","trappe"],
  29: ["voyant","personne"],
  30: ["barriere","afficheur","voiture"],
  31: ["canette","afficheur","trappe"],
  32: ["sirene","porte"],
  33: ["radiateur","climatiseur","thermometre"],
  34: ["portail","voiture","voyant"],
  35: ["lampe","personne"],
  36: ["vanne","plante"],
  37: ["robot","ligne"],
  38: ["coffre","sirene"],
  39: ["cabine"],
  40: ["drone","colis"],
  41: ["batterie","voiture"],
  42: ["voiture","pieton","feu"],
  72: ["portail","soleil","poule"],
  73: ["lampe","personne"],
  74: ["moteur","thermometre","voyant"]
};
