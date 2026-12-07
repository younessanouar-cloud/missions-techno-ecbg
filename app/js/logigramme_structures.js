/* Structures de référence — Atelier Logigramme « blocs logiques » (07/12/2026).
 * Une mission = capteurs + variables + un arbre de décision + les entrées des scénarios.
 * Les libellés des scénarios et les messages restent dans LOGI_SCENES ; ici on ne garde
 * que les VALEURS de capteurs et l'ACTION attendue, pour évaluer le logigramme de l'élève.
 *
 * Nœuds : event (mesure) · var (variable) · if (condition avec alors=OUI, sinon=NON)
 *         cond (comparer/et/ou/non) · action (mot = motif de l'action à produire).
 */
window.LOGI_STRUCTURES = {
  55: {
    capteurs:[{id:'luminosite',nom:'Luminosité',valeur:1,unite:'',min:0,max:1}],
    variables:[{nom:'soleil',v:0}],
    arbre:[
      {id:'mesure',kind:'event',cap:'luminosite'},
      {id:'variable',kind:'var',name:'soleil',v:0},
      {id:'condition',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'luminosite',op:'>=',v:1},
        alors:[{id:'action',kind:'action',mot:'ouvrir',label:'Ouvrir le store'}],
        sinon:[{id:'action',kind:'action',mot:'fermer',label:'Fermer le store'}]}
    ],
    scenarios:[{input:{luminosite:1},action:'ouvrir'},{input:{luminosite:0},action:'fermer'},{input:{luminosite:1},action:'ouvrir'}]
  },
  56: {
    capteurs:[{id:'niveau',nom:"Niveau d'eau",valeur:1,unite:'',min:0,max:1}],
    variables:[{nom:'reserve',v:0}],
    arbre:[
      {id:'mesure',kind:'event',cap:'niveau'},
      {id:'variable',kind:'var',name:'reserve',v:0},
      {id:'condition',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'niveau',op:'>=',v:1},
        alors:[{id:'action',kind:'action',mot:'demarrer',label:'Démarrer la pompe'}],
        sinon:[{id:'action',kind:'action',mot:'arreter',label:'Arrêter la pompe'}]}
    ],
    scenarios:[{input:{niveau:1},action:'demarrer'},{input:{niveau:0},action:'arreter'},{input:{niveau:1},action:'demarrer'}]
  },
  57: {
    capteurs:[{id:'distance',nom:'Distance piéton',valeur:1,unite:'',min:0,max:1}],
    variables:[{nom:'vitesse',v:0}],
    arbre:[
      {id:'mesure',kind:'event',cap:'distance'},
      {id:'variable',kind:'var',name:'vitesse',v:0},
      {id:'condition',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'distance',op:'>=',v:1},
        alors:[{id:'action',kind:'action',mot:'rouge',label:'Voyant rouge'}],
        sinon:[{id:'action',kind:'action',mot:'vert',label:'Voyant vert'}]}
    ],
    scenarios:[{input:{distance:1},action:'rouge'},{input:{distance:0},action:'vert'},{input:{distance:1},action:'rouge'}]
  },
  58: {
    capteurs:[{id:'porte',nom:'Porte ouverte',valeur:0,unite:'',min:0,max:1},
              {id:'temperature',nom:'Température trop haute',valeur:1,unite:'',min:0,max:1}],
    variables:[{nom:'consigne',v:0}],
    arbre:[
      {id:'mesure',kind:'event',cap:'temperature'},
      {id:'variable',kind:'var',name:'consigne',v:0},
      {id:'condition',kind:'if',
        test:{id:'et',kind:'cond',op:'et',parts:[
          {id:'non',kind:'cond',op:'non',part:{id:'comparer',kind:'cond',cap:'porte',op:'>=',v:1}},
          {id:'comparer',kind:'cond',cap:'temperature',op:'>=',v:1}
        ]},
        alors:[{id:'action',kind:'action',mot:'demarrer',label:'Démarrer le compresseur'}],
        sinon:[{id:'action',kind:'action',mot:'arreter',label:'Arrêter le compresseur'}]}
    ],
    scenarios:[
      {input:{porte:1,temperature:0},action:'arreter'},
      {input:{porte:0,temperature:1},action:'demarrer'},
      {input:{porte:0,temperature:0},action:'arreter'}]
  },
  59: {
    capteurs:[{id:'etape',nom:'Étape du cycle',valeur:0,unite:'',min:0,max:3}],
    variables:[{nom:'niveau',v:0}],
    arbre:[
      {id:'mesure',kind:'event',cap:'etape'},
      {id:'variable',kind:'var',name:'niveau',v:0},
      {id:'condition',kind:'if',test:{id:'comparer',kind:'cond',cap:'etape',op:'==',v:0},
        alors:[{id:'action',kind:'action',mot:'remplir',label:'Remplir'}],sinon:[]},
      {id:'condition',kind:'if',test:{id:'comparer',kind:'cond',cap:'etape',op:'==',v:1},
        alors:[{id:'action',kind:'action',mot:'chauffer',label:'Chauffer'}],sinon:[]},
      {id:'condition',kind:'if',test:{id:'comparer',kind:'cond',cap:'etape',op:'==',v:3},
        alors:[{id:'action',kind:'action',mot:'vidanger',label:'Vidanger'}],sinon:[]}
    ],
    scenarios:[{input:{etape:0},action:'remplir'},{input:{etape:1},action:'chauffer'},{input:{etape:3},action:'vidanger'}]
  },
  60: {
    capteurs:[{id:'temperature',nom:'Température eau',valeur:1,unite:'',min:0,max:1},
              {id:'repas',nom:'Repas programmé',valeur:0,unite:'',min:0,max:1}],
    variables:[{nom:'consigne',v:0}],
    arbre:[
      {id:'mesure',kind:'event',cap:'temperature'},
      {id:'variable',kind:'var',name:'consigne',v:0},
      {id:'condition',kind:'if',test:{id:'comparer',kind:'cond',cap:'temperature',op:'>=',v:1},
        alors:[{id:'action',kind:'action',mot:'chauffer',label:'Chauffer l’eau'}],sinon:[]},
      {id:'condition',kind:'if',test:{id:'comparer',kind:'cond',cap:'repas',op:'>=',v:1},
        alors:[{id:'action',kind:'action',mot:'nourrir',label:'Distribuer le repas'}],sinon:[]}
    ],
    scenarios:[{input:{temperature:1,repas:0},action:'chauffer'},{input:{temperature:0,repas:1},action:'nourrir'},{input:{temperature:1,repas:0},action:'chauffer'}]
  },
  61: {
    capteurs:[{id:'porte',nom:'Porte fermée',valeur:0,unite:'',min:0,max:1},
              {id:'bouton',nom:'Bouton marche',valeur:1,unite:'',min:0,max:1},
              {id:'temps',nom:'Temps écoulé',valeur:0,unite:'',min:0,max:1}],
    variables:[{nom:'temps_restant',v:0}],
    arbre:[
      {id:'mesure',kind:'event',cap:'porte'},
      {id:'variable',kind:'var',name:'temps_restant',v:0},
      {id:'condition',kind:'if',
        test:{id:'et',kind:'cond',op:'et',parts:[
          {id:'comparer',kind:'cond',cap:'porte',op:'>=',v:1},
          {id:'comparer',kind:'cond',cap:'bouton',op:'>=',v:1},
          {id:'non',kind:'cond',op:'non',part:{id:'comparer',kind:'cond',cap:'temps',op:'>=',v:1}}
        ]},
        alors:[{id:'action',kind:'action',mot:'cuire',label:'Cuisson autorisée'}],
        sinon:[{id:'action',kind:'action',mot:'arreter',label:'Arrêt immédiat'}]}
    ],
    scenarios:[
      {input:{porte:1,bouton:1,temps:0},action:'cuire'},
      {input:{porte:1,bouton:1,temps:1},action:'arreter'},
      {input:{porte:0,bouton:1,temps:0},action:'arreter'},
      {input:{porte:1,bouton:1,temps:0},action:'cuire'}]
  },
  62: {
    capteurs:[{id:'train',nom:'Train détecté',valeur:1,unite:'',min:0,max:1},
              {id:'temporisation',nom:'Temporisation 3 s',valeur:0,unite:'',min:0,max:1}],
    variables:[{nom:'temporisation',v:0}],
    arbre:[
      {id:'mesure',kind:'event',cap:'train'},
      {id:'variable',kind:'var',name:'temporisation',v:0},
      {id:'condition',kind:'if',
        test:{id:'et',kind:'cond',op:'et',parts:[
          {id:'comparer',kind:'cond',cap:'train',op:'>=',v:1},
          {id:'non',kind:'cond',op:'non',part:{id:'comparer',kind:'cond',cap:'temporisation',op:'>=',v:1}}
        ]},
        alors:[{id:'action',kind:'action',mot:'clignoter',label:'Feu clignotant'}],sinon:[]},
      {id:'condition',kind:'if',
        test:{id:'et',kind:'cond',op:'et',parts:[
          {id:'comparer',kind:'cond',cap:'train',op:'>=',v:1},
          {id:'comparer',kind:'cond',cap:'temporisation',op:'>=',v:1}
        ]},
        alors:[{id:'action',kind:'action',mot:'baisser',label:'Baisser les barrières'}],sinon:[]},
      {id:'condition',kind:'if',test:{id:'comparer',kind:'cond',cap:'train',op:'<',v:1},
        alors:[{id:'action',kind:'action',mot:'relever',label:'Relever les barrières'}],sinon:[]}
    ],
    scenarios:[
      {input:{train:1,temporisation:0},action:'clignoter'},
      {input:{train:1,temporisation:1},action:'baisser'},
      {input:{train:0,temporisation:0},action:'relever'},
      {input:{train:1,temporisation:0},action:'clignoter'}]
  },
  63: {
    capteurs:[{id:'pluie',nom:'Pluie',valeur:0,unite:'',min:0,max:1},
              {id:'batterie',nom:'Batterie faible',valeur:0,unite:'',min:0,max:1},
              {id:'obstacle',nom:'Obstacle',valeur:0,unite:'',min:0,max:1},
              {id:'zone',nom:'Zone à tondre',valeur:1,unite:'',min:0,max:1}],
    variables:[{nom:'batterie',v:0}],
    arbre:[
      {id:'mesure',kind:'event',cap:'pluie'},
      {id:'variable',kind:'var',name:'batterie',v:0},
      {id:'condition',kind:'if',test:{id:'comparer',kind:'cond',cap:'pluie',op:'>=',v:1},
        alors:[{id:'action',kind:'action',mot:'rentrer',label:'Rentrer au garage'}],sinon:[]},
      {id:'condition',kind:'if',test:{id:'comparer',kind:'cond',cap:'batterie',op:'>=',v:1},
        alors:[{id:'action',kind:'action',mot:'rentrer',label:'Rentrer (batterie)'}],sinon:[]},
      {id:'condition',kind:'if',test:{id:'comparer',kind:'cond',cap:'obstacle',op:'>=',v:1},
        alors:[{id:'action',kind:'action',mot:'arreter',label:'Arrêt d’urgence'}],sinon:[]},
      {id:'condition',kind:'if',test:{id:'comparer',kind:'cond',cap:'zone',op:'>=',v:1},
        alors:[{id:'action',kind:'action',mot:'tondre',label:'Tondre'}],
        sinon:[{id:'action',kind:'action',mot:'rentrer',label:'Rentrer (zone terminée)'}]}
    ],
    scenarios:[
      {input:{pluie:1},action:'rentrer'},
      {input:{batterie:1},action:'rentrer'},
      {input:{zone:1},action:'tondre'},
      {input:{obstacle:1},action:'arreter'},
      {input:{zone:0},action:'rentrer'}]
  },
  78: {
    capteurs:[{id:'luminosite',nom:'Luminosité',valeur:1,unite:'',min:0,max:1}],
    variables:[{nom:'jour',v:0}],
    arbre:[
      {id:'mesure',kind:'event',cap:'luminosite'},
      {id:'variable',kind:'var',name:'jour',v:0},
      {id:'condition',kind:'if',test:{id:'comparer',kind:'cond',cap:'luminosite',op:'>=',v:1},
        alors:[{id:'action',kind:'action',mot:'ouvrir',label:'Ouvrir la porte'}],
        sinon:[{id:'action',kind:'action',mot:'fermer',label:'Fermer la porte'}]}
    ],
    scenarios:[{input:{luminosite:1},action:'ouvrir'},{input:{luminosite:0},action:'fermer'},{input:{luminosite:1},action:'ouvrir'}]
  },
  79: {
    capteurs:[{id:'badge',nom:'Badge lu',valeur:1,unite:'',min:0,max:1},
              {id:'temporisation',nom:'Temporisation',valeur:0,unite:'',min:0,max:1}],
    variables:[{nom:'temporisation',v:0}],
    arbre:[
      {id:'mesure',kind:'event',cap:'badge'},
      {id:'variable',kind:'var',name:'temporisation',v:0},
      {id:'condition',kind:'if',test:{id:'comparer',kind:'cond',cap:'badge',op:'>=',v:1},
        alors:[{id:'action',kind:'action',mot:'ouvrir',label:'Ouvrir le portail'}],
        sinon:[{id:'action',kind:'action',mot:'fermer',label:'Fermer le portail'}]}
    ],
    scenarios:[{input:{badge:1},action:'ouvrir'},{input:{badge:0},action:'fermer'},{input:{badge:1},action:'ouvrir'}]
  },
  80: {
    capteurs:[{id:'temperature',nom:'Température élevée',valeur:1,unite:'',min:0,max:1},
              {id:'essais',nom:'Fin des essais',valeur:0,unite:'',min:0,max:1}],
    variables:[{nom:'essais',v:0}],
    arbre:[
      {id:'mesure',kind:'event',cap:'temperature'},
      {id:'variable',kind:'var',name:'essais',v:0},
      {id:'condition',kind:'if',test:{id:'comparer',kind:'cond',cap:'temperature',op:'>=',v:1},
        alors:[{id:'action',kind:'action',mot:'alerter',label:'Alerter l’opérateur'},{id:'action',kind:'action',mot:'arreter',label:'Arrêter le bras'}],sinon:[]},
      {id:'condition',kind:'if',test:{id:'comparer',kind:'cond',cap:'essais',op:'>=',v:1},
        alors:[{id:'action',kind:'action',mot:'arreter',label:'Arrêt (fin des essais)'}],
        sinon:[{id:'action',kind:'action',mot:'diagnostiquer',label:'Poursuivre le diagnostic'}]}
    ],
    scenarios:[
      {input:{temperature:1},action:'alerter'},
      {input:{essais:1},action:'arreter'},
      {input:{temperature:0,essais:0},action:'diagnostiquer'}]
  }
};
