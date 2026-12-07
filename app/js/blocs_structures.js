/* Structures de référence — Atelier Blocs « style Scratch ».
 * Une scène = un jeu de test + un arbre de blocs. L'arbre est la VÉRITÉ pédagogique :
 * il remplace l'ancienne liste plate « attendu » (dont l'ordre était imposé et
 * dont les conditions n'étaient jamais réellement évaluées).
 *
 * Format des nœuds (identique à celui que construit l'élève) :
 *   {id, kind, ...}  kind = event | var | cond | if | repeat | until | wait | action | call
 * Les conditions sont des nœuds imbriqués dans le « trou » de si / répéter jusqu'à.
 * Généré le 07/12/2026 — source : app/js/blocs_scenes.js + énoncés des missions.
 */
window.BLOCS_STRUCTURES = {
  /* --- 5e : repères fournis, une seule condition --- */
  22: {
    test: {cap:{presence:1}},
    arbre: [
      {id:'capteur',kind:'event'},
      {id:'repeter',kind:'repeat',n:5,corps:[
        {id:'rouge',kind:'action'},
        {id:'attendre',kind:'wait',v:5},
        {id:'vert',kind:'action'},
        {id:'attendre',kind:'wait',v:5}
      ]},
      {id:'arret',kind:'action'}
    ]
  },
  23: {
    test: {cap:{mouvement:1}},
    arbre: [
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'mouvement',op:'>=',v:1},
        alors:[{id:'allumer',kind:'action',v:'lampe'},{id:'attendre',kind:'wait',v:5},{id:'eteindre',kind:'action',v:'lampe'}],
        sinon:[{id:'attendre',kind:'wait',v:1}]}
    ]
  },
  24: {
    test: {cap:{lumiere:60}},
    arbre: [
      {id:'capteur',kind:'event'},
      {id:'repeter',kind:'repeat',n:10,corps:[
        {id:'si',kind:'if',
          test:{id:'comparer',kind:'cond',cap:'lumiere',op:'<',v:30},
          alors:[{id:'arreter_moteur',kind:'action'}],
          sinon:[{id:'demarrer_moteur',kind:'action'}]}
      ]}
    ]
  },
  25: {
    test: {cap:{presence:1}},
    arbre: [
      {id:'capteur',kind:'event'},
      {id:'repeter',kind:'repeat',n:5,corps:[
        {id:'si',kind:'if',
          test:{id:'comparer',kind:'cond',cap:'presence',op:'>=',v:1},
          alors:[{id:'ouvrir',kind:'action'},{id:'vert',kind:'action'},{id:'attendre',kind:'wait',v:5},{id:'fermer',kind:'action'}]}
      ]}
    ]
  },
  26: {
    test: {cap:{temperature:32}},
    arbre: [
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'temperature',op:'>',v:28},
        alors:[{id:'ventiler',kind:'action'}],
        sinon:[{id:'arreter_moteur',kind:'action'}]}
    ]
  },
  27: {
    test: {cap:{pluie:1}},
    arbre: [
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'pluie',op:'>=',v:1},
        alors:[{id:'repeter',kind:'repeat',n:3,corps:[{id:'balayer',kind:'action'}]},{id:'attendre',kind:'wait',v:2},{id:'arret',kind:'action'}]}
    ]
  },
  28: {
    test: {cap:{poids:250}},
    arbre: [
      {id:'variable',kind:'var',name:'masse',v:0},
      {id:'si',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'poids',op:'>=',v:200},
        alors:[{id:'ouvrir_trappe',kind:'action'},{id:'attendre',kind:'wait',v:2},{id:'voyant_vert',kind:'action'}]}
    ]
  },

  /* --- 4e : conditions composées, variables, sous-programmes --- */
  29: {
    test: {cap:{cellule:1},vars:{visiteurs:49}},
    arbre: [
      {id:'variable',kind:'var',name:'visiteurs',v:0},
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'cellule',op:'>=',v:1},
        alors:[
          {id:'incremente',kind:'var',name:'visiteurs',delta:1},
          {id:'si',kind:'if',
            test:{id:'comparer',kind:'cond',cap:'visiteurs',op:'>=',v:50},
            alors:[{id:'voyant_rouge',kind:'action'}]}
        ]}
    ]
  },
  30: {
    test: {cap:{borne:1,places:3}},
    arbre: [
      {id:'variable',kind:'var',name:'places_libres',v:10},
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'et',kind:'cond',op:'et',parts:[
          {id:'comparer',kind:'cond',cap:'borne',op:'>=',v:1},
          {id:'comparer',kind:'cond',cap:'places_libres',op:'>',v:0}
        ]},
        alors:[{id:'decremente',kind:'var',name:'places_libres',delta:-1},{id:'ouvrir',kind:'action'},{id:'afficher',kind:'action',v:'Message radio complet'}]}
    ]
  },
  31: {
    test: {cap:{piece:1},vars:{credit:1}},
    arbre: [
      {id:'variable',kind:'var',name:'credit',v:0},
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'piece',op:'>=',v:1},
        alors:[
          {id:'incremente',kind:'var',name:'credit',delta:1},
          {id:'si',kind:'if',
            test:{id:'comparer',kind:'cond',cap:'credit',op:'>=',v:2},
            alors:[{id:'delivrer',kind:'action'},{id:'remise_a_zero',kind:'var',name:'credit',v:0},{id:'voyant_vert',kind:'action'}]}
        ]}
    ]
  },
  32: {
    test: {cap:{contact:1,clavier:1}},
    arbre: [
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'et',kind:'cond',op:'et',parts:[
          {id:'comparer',kind:'cond',cap:'contact',op:'>=',v:1},
          {id:'comparer',kind:'cond',cap:'clavier',op:'>=',v:1}
        ]},
        alors:[{id:'sonner',kind:'action',v:10},{id:'attendre',kind:'wait',v:10},{id:'voyant_rouge',kind:'action'}]}
    ]
  },
  33: {
    test: {cap:{sonde:22}},
    arbre: [
      {id:'variable',kind:'var',name:'consigne',v:20},
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'sonde',op:'<',v:20},
        alors:[{id:'chauffer',kind:'action'}],
        sinon:[{id:'climatiser',kind:'action'}]},
      {id:'eteindre',kind:'action',v:'lampe'}
    ]
  },
  34: {
    test: {cap:{telecommande:1,cellule:0}},
    arbre: [
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'non',kind:'cond',op:'non',part:{id:'comparer',kind:'cond',cap:'cellule',op:'>=',v:1}},
        alors:[{id:'fermer',kind:'action'},{id:'arret',kind:'action'},{id:'voyant_rouge',kind:'action'}]}
    ]
  },
  35: {
    test: {cap:{luminosite:10,presence:1}},
    arbre: [
      {id:'variable',kind:'var',name:'minuterie',v:10},
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'et',kind:'cond',op:'et',parts:[
          {id:'comparer',kind:'cond',cap:'luminosite',op:'<=',v:30},
          {id:'comparer',kind:'cond',cap:'presence',op:'>=',v:1}
        ]},
        alors:[{id:'allumer',kind:'action',v:'lampe'},{id:'decremente',kind:'var',name:'minuterie',delta:-1},{id:'attendre',kind:'wait',v:1},{id:'eteindre',kind:'action',v:'lampe'}]}
    ]
  },
  36: {
    test: {cap:{humidite:20}},
    arbre: [
      {id:'sous_programme',kind:'call',v:'arrosage'},
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'humidite',op:'<',v:30},
        alors:[{id:'arroser',kind:'action',v:5},{id:'attendre',kind:'wait',v:5},{id:'arreter_moteur',kind:'action'}]}
    ]
  },
  37: {
    test: {cap:{gauche:1,droite:0}},
    arbre: [
      {id:'sous_programme',kind:'call',v:'correction_gauche'},
      {id:'sous_programme',kind:'call',v:'correction_droite'},
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'gauche',op:'>=',v:1},
        alors:[{id:'virer_gauche',kind:'action'}],
        sinon:[{id:'virer_droite',kind:'action'}]},
      {id:'avancer',kind:'action'}
    ]
  },
  38: {
    test: {cap:{saisie:1},vars:{tentatives:2}},
    arbre: [
      {id:'variable',kind:'var',name:'tentatives',v:0},
      {id:'historique',kind:'call',v:'saisies'},
      {id:'incremente',kind:'var',name:'tentatives',delta:1},
      {id:'si',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'tentatives',op:'>=',v:3},
        alors:[{id:'sonner',kind:'action',v:5},{id:'voyant_rouge',kind:'action'}],
        sinon:[{id:'ouvrir_coffre',kind:'action'}]}
    ]
  },
  39: {
    test: {cap:{appel:3,position:0}},
    arbre: [
      {id:'sous_programme',kind:'call',v:'allotage'},
      {id:'variable',kind:'var',name:'etage',v:0},
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'appel',op:'>=',v:3},
        alors:[{id:'monter',kind:'action'},{id:'arreter',kind:'action'},{id:'afficher',kind:'action',v:'Palier atteint'}],
        sinon:[{id:'descendre',kind:'action'},{id:'arreter',kind:'action'},{id:'afficher',kind:'action',v:'Palier atteint'}]}
    ]
  },
  40: {
    test: {cap:{vent:40,batterie:15}},
    arbre: [
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'ou',kind:'cond',op:'ou',parts:[
          {id:'comparer',kind:'cond',cap:'vent',op:'>=',v:50},
          {id:'comparer',kind:'cond',cap:'batterie',op:'<=',v:20}
        ]},
        alors:[{id:'atterrir',kind:'action'}],
        sinon:[{id:'livrer',kind:'action'}]}
    ]
  },
  41: {
    test: {cap:{prise:1,batterie:90}},
    arbre: [
      {id:'sous_programme',kind:'call',v:'remplissage_paliers'},
      {id:'capteur',kind:'event'},
      {id:'repeter',kind:'repeat',n:5,corps:[{id:'charger',kind:'action'}]},
      {id:'si',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'batterie',op:'>=',v:80},
        alors:[{id:'deconnecter',kind:'action'}]}
    ]
  },
  42: {
    test: {cap:{pieton:1,obstacle:7,feu:0}},
    arbre: [
      {id:'sous_programme',kind:'call',v:'priorite_pieton'},
      {id:'sous_programme',kind:'call',v:'priorite_feu'},
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'pieton',op:'>=',v:1},
        alors:[{id:'arret',kind:'action'}],
        sinon:[
          {id:'si',kind:'if',
            test:{id:'comparer',kind:'cond',cap:'feu',op:'>=',v:1},
            alors:[{id:'arret',kind:'action'}],
            sinon:[{id:'ralentir',kind:'action'}]}
        ]},
      {id:'avancer',kind:'action'}
    ]
  },

  /* --- 12 missions supplémentaires --- */
  72: {
    test: {cap:{luminosite:60}},
    arbre: [
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'comparer',kind:'cond',cap:'luminosite',op:'>',v:30},
        alors:[{id:'ouvrir',kind:'action'}],
        sinon:[{id:'fermer',kind:'action'}]}
    ]
  },
  73: {
    test: {cap:{presence:1,nuit:1}},
    arbre: [
      {id:'capteur',kind:'event'},
      {id:'si',kind:'if',
        test:{id:'et',kind:'cond',op:'et',parts:[
          {id:'comparer',kind:'cond',cap:'presence',op:'>=',v:1},
          {id:'comparer',kind:'cond',cap:'nuit',op:'>=',v:1}
        ]},
        alors:[{id:'allumer',kind:'action',v:'lampe'},{id:'attendre',kind:'wait',v:5},{id:'eteindre',kind:'action',v:'lampe'}],
        sinon:[{id:'attendre',kind:'wait',v:1}]}
    ]
  },
  74: {
    test: {cap:{temperature:20}},
    arbre: [
      {id:'variable',kind:'var',name:'essais',v:0},
      {id:'repeter',kind:'repeat',n:5,corps:[
        {id:'capteur',kind:'event'},
        {id:'si',kind:'if',
          test:{id:'comparer',kind:'cond',cap:'temperature',op:'>',v:10},
          alors:[{id:'demarrer_moteur',kind:'action'},{id:'attendre',kind:'wait',v:2},{id:'arreter_moteur',kind:'action'}]},
        {id:'incremente',kind:'var',name:'essais',delta:1}
      ]}
    ]
  }
};
