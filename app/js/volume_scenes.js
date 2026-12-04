/* Scènes de modélisation volumique — une par mission (64 à 71).
 * formes: {type, l, p, h, x, y, z, operation '+'/'-', orientation, nom}
 * objectif: {dimension, valeur, tolerance, texte}
 * regles : contrôles supplémentaires dérivés de l'énoncé (vérifiés en plus
 * de la cote principale).
 */
window.VOLUME_SCENES = {
  64: { titre:"Les cales de meuble", objectif:{dimension:"ecart",valeur:7,tolerance:0.5,texte:"7 mm entre les deux cales, puis volume de plastique relevé"},
    minFormes:2, regles:["deux-pieces","cale-ronde"],
    formes:[{type:"boite",l:60,p:40,h:12,x:10,y:10,z:0,operation:"+",nom:"Cale plate"},{type:"cylindre",l:30,p:30,h:12,x:77,y:10,z:0,operation:"+",nom:"Cale ronde"}],
    exemple:"Cale plate 60×40×12 et cale ronde ø30×12, écart X = 7 mm, volume ≈ 37 282 mm³." },
  65: { titre:"La balise de parcours", objectif:{dimension:"hauteur",valeur:120,tolerance:5,texte:"Hauteur totale de la balise = 120 mm"},
    minFormes:3, regles:["poteau-sur-base","poteau-centre"],
    formes:[{type:"boite",l:60,p:40,h:10,x:10,y:10,z:0,operation:"+",nom:"Base"},{type:"boite",l:12,p:12,h:100,x:34,y:24,z:10,operation:"+",nom:"Mât"},{type:"boite",l:40,p:30,h:10,x:20,y:17,z:110,operation:"+",nom:"Chapeau"}],
    exemple:"Base 60×40×10, mât 12×12×100 posé au centre, chapeau 40×30×10 → hauteur 120 mm." },
  66: { titre:"Le support de smartphone", objectif:{dimension:"association",valeur:3,tolerance:0,texte:"Socle + dossier en toit + butée, décalages Y calculés, volume relevé"},
    minFormes:3, regles:["trois-pieces","dossier-couche","bords-occupes"],
    formes:[{type:"boite",l:80,p:60,h:10,x:10,y:10,z:0,operation:"+",nom:"Socle"},{type:"boite",l:80,p:45,h:8,x:10,y:10,z:10,operation:"+",orientation:"couché",nom:"Dossier en toit"},{type:"boite",l:80,p:6,h:12,x:10,y:64,z:10,operation:"+",nom:"Butée"}],
    exemple:"Socle 80×60×10, dossier 80×45×8 calé au fond (Y=10), butée 80×6×12 au bord avant (Y=64)." },
  67: { titre:"Le jeton de caddie", objectif:{dimension:"volume",valeur:2825.3,tolerance:2,texte:"Volume net ≈ 2 825 mm³ (disque ø40 × 2,3 mm moins œillet ø6)"},
    minFormes:2, regles:["disque","oeillet"],
    formes:[{type:"cylindre",l:40,p:40,h:2.3,x:20,y:20,z:0,operation:"+",nom:"Disque"},{type:"cylindre",l:6,p:6,h:2.3,x:37,y:37,z:0,operation:"-",nom:"Œillet (perçage)"}],
    exemple:"Disque ø40×2,3 mm + perçage ø6×2,3 mm (à SOUSTRAIRE)." },
  68: { titre:"Le support d'étiquette", objectif:{dimension:"fente",valeur:20,tolerance:1,texte:"Fente de 20 mm + trou de vis à égale distance du bord et de la fente"},
    minFormes:2, regles:["fente-20","trou-equidistant"],
    formes:[{type:"boite",l:60,p:40,h:8,x:10,y:10,z:0,operation:"+",nom:"Plaque"},{type:"boite",l:20,p:6,h:8,x:30,y:22,z:0,operation:"-",nom:"Fente"},{type:"boite",l:6,p:6,h:8,x:37,y:36,z:0,operation:"-",nom:"Trou de vis"}],
    exemple:"Plaque 60×40×8, fente 20×6, trou ø6 à 8 mm de la fente et du bord." },
  69: { titre:"Le capot de capteur météo", objectif:{dimension:"epaisseur",valeur:4,tolerance:0.5,texte:"Parois de 4 mm + deux ouïes centrées dans les parois avant/arrière"},
    minFormes:2, regles:["parois-4","ouies"],
    formes:[{type:"boite",l:80,p:60,h:40,x:10,y:10,z:0,operation:"+",nom:"Capot plein"},{type:"boite",l:72,p:52,h:32,x:14,y:14,z:4,operation:"-",nom:"Cavité (parois 4 mm)"},{type:"boite",l:20,p:4,h:10,x:40,y:10,z:15,operation:"-",nom:"Ouïe avant"},{type:"boite",l:20,p:4,h:10,x:40,y:66,z:15,operation:"-",nom:"Ouïe arrière"}],
    exemple:"Capot 80×60×40, cavité 72×52×32 → parois de 4 mm, ouïes 20×4×10 centrées en X." },
  70: { titre:"Le boîtier de bouton-poussoir", objectif:{dimension:"cavite",valeur:1,tolerance:0,texte:"Cavité ouverte en bas + trou vertical du bouton + passe-câble couché"},
    minFormes:2, regles:["cavite-ouverte-bas","trou-bouton","passe-cable"],
    formes:[{type:"boite",l:50,p:40,h:30,x:10,y:10,z:0,operation:"+",nom:"Boîtier"},{type:"boite",l:42,p:32,h:22,x:14,y:14,z:0,operation:"-",nom:"Cavité ouverte en bas"},{type:"cylindre",l:10,p:10,h:8,x:30,y:25,z:22,operation:"-",orientation:"debout",nom:"Trou du bouton"},{type:"cylindre",l:8,p:8,h:8,x:21,y:42,z:11,operation:"-",orientation:"couché",nom:"Passe-câble"}],
    exemple:"Boîtier 50×40×30, cavité 42×32×22 ouverte en bas, trou ø10 vertical, passe-câble ø8 couché dans la paroi arrière." },
  71: { titre:"Le support orientable de capteur", objectif:{dimension:"hauteur",valeur:150,tolerance:2,texte:"Embase + montant sur un bord + trou d'axe couché + fente, hauteur totale = 150 mm"},
    minFormes:3, regles:["montant-bord","trou-axe","fente"],
    formes:[{type:"boite",l:60,p:50,h:10,x:10,y:10,z:0,operation:"+",nom:"Embase"},{type:"boite",l:10,p:10,h:140,x:10,y:10,z:10,operation:"+",nom:"Montant sur bord"},{type:"cylindre",l:8,p:8,h:8,x:11,y:11,z:120,operation:"-",orientation:"couché",nom:"Trou d'axe couché"},{type:"boite",l:6,p:30,h:10,x:42,y:20,z:0,operation:"-",nom:"Fente de réglage"}],
    exemple:"Embase 60×50×10, montant 10×10×140, trou ø8 couché à z=120, fente 6×30 centrée sur la partie libre → 150 mm." }
};
