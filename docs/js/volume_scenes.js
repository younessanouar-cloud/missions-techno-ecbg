/* Scènes de modélisation volumique — une par mission (64 à 71).
 * formes: {type, l, p, h, x, y, z, operation '+'/'-', orientation, nom}
 * objectif: {dimension, valeur, tolerance, texte}
 */
window.VOLUME_SCENES = {
  64: { titre:"Les cales de meuble", objectif:{dimension:"ecart",valeur:7,tolerance:0.5,texte:"Laisser 7 mm entre les deux cales"},
    minFormes:2, formes:[{type:"boite",l:60,p:40,h:12,x:10,y:10,z:0,operation:"+",nom:"Cale plate"},{type:"cylindre",l:30,p:30,h:12,x:77,y:10,z:0,operation:"+",nom:"Cale ronde"}],
    exemple:"Cale plate 60×40×12 et cale ronde ø30×12, écart X = 7 mm." },
  65: { titre:"La balise de parcours", objectif:{dimension:"hauteur",valeur:120,tolerance:5,texte:"Hauteur totale de la balise = 120 mm"},
    minFormes:3, formes:[{type:"boite",l:60,p:40,h:10,x:10,y:10,z:0,operation:"+",nom:"Base"},{type:"boite",l:12,p:12,h:100,x:34,y:24,z:10,operation:"+",nom:"Mât"},{type:"boite",l:40,p:30,h:10,x:20,y:17,z:110,operation:"+",nom:"Chapeau"}],
    exemple:"Base 60×40×10, mât 12×12×100, chapeau 40×30×10 → hauteur 120 mm." },
  66: { titre:"Le support de smartphone", objectif:{dimension:"association",valeur:3,tolerance:0,texte:"Socle + dossier en toit + butée, 3 éléments associés"},
    minFormes:3, formes:[{type:"boite",l:80,p:60,h:10,x:10,y:10,z:0,operation:"+",nom:"Socle"},{type:"boite",l:80,p:45,h:8,x:10,y:10,z:10,operation:"+",orientation:"couche",nom:"Dossier en toit"},{type:"boite",l:80,p:6,h:12,x:10,y:60,z:10,operation:"+",nom:"Butée"}],
    exemple:"Socle 80×60×10, dossier incliné 80×45×8, butée 80×6×12." },
  67: { titre:"Le jeton de caddie", objectif:{dimension:"volume",valeur:2825.3,tolerance:2,texte:"Volume net ≈ 2 825 mm³ (disque ø40 × 2,3 mm moins œillet ø6)"},
    minFormes:2, formes:[{type:"cylindre",l:40,p:40,h:2.3,x:20,y:20,z:0,operation:"+",nom:"Disque"},{type:"cylindre",l:6,p:6,h:2.3,x:20,y:20,z:0,operation:"-",nom:"Œillet (perçage)"}],
    exemple:"Disque ø40×2,3 mm + perçage ø6×2,3 mm (à SOUSTRAIRE)." },
  68: { titre:"Le support d'étiquette", objectif:{dimension:"fente",valeur:20,tolerance:1,texte:"Fente de 20 mm avec trou à égale distance des bords"},
    minFormes:2, formes:[{type:"boite",l:60,p:40,h:8,x:10,y:10,z:0,operation:"+",nom:"Plaque"},{type:"boite",l:20,p:6,h:8,x:30,y:22,z:0,operation:"-",nom:"Fente"}],
    exemple:"Plaque 60×40×8, fente 20×6×8 à soustraire, centrée." },
  69: { titre:"Le capot de capteur météo", objectif:{dimension:"epaisseur",valeur:4,tolerance:0.5,texte:"Parois de 4 mm, ouïes dans les parois avant/arrière"},
    minFormes:2, formes:[{type:"boite",l:80,p:60,h:40,x:10,y:10,z:0,operation:"+",nom:"Capot plein"},{type:"boite",l:72,p:52,h:32,x:14,y:14,z:4,operation:"-",nom:"Cavité (parois 4 mm)"}],
    exemple:"Capot 80×60×40, cavité 72×52×32 → parois de 4 mm." },
  70: { titre:"Le boîtier de bouton-poussoir", objectif:{dimension:"cavite",valeur:1,tolerance:0,texte:"Cavité ouverte en bas + passe-câble couché"},
    minFormes:2, formes:[{type:"boite",l:50,p:40,h:30,x:10,y:10,z:0,operation:"+",nom:"Boîtier"},{type:"boite",l:42,p:32,h:22,x:14,y:14,z:8,operation:"-",nom:"Cavité ouverte en bas"},{type:"cylindre",l:8,p:8,h:20,x:25,y:40,z:14,operation:"-",orientation:"couché",nom:"Passe-câble"}],
    exemple:"Boîtier 50×40×30, cavité 42×32×22, passe-câble ø8 couché." },
  71: { titre:"Le support orientable de capteur", objectif:{dimension:"hauteur",valeur:150,tolerance:5,texte:"Embase, montant sur un bord, trou d'axe couché en hauteur, fente, hauteur totale"},
    minFormes:3, formes:[{type:"boite",l:60,p:50,h:10,x:10,y:10,z:0,operation:"+",nom:"Embase"},{type:"boite",l:10,p:10,h:135,x:10,y:10,z:10,operation:"+",nom:"Montant sur bord"},{type:"cylindre",l:8,p:8,h:14,x:15,y:15,z:120,operation:"-",orientation:"couché",nom:"Trou d'axe couché"}],
    exemple:"Embase 60×50×10, montant 10×10×135 sur un bord, trou ø8 couché à z=120." }
};
