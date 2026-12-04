/* Couleurs des modules des ateliers — Centre ECBG (04/12/2026)
 *
 * Trois règles, identiques dans les 5 ateliers et donc pour toutes les missions :
 *   1. dans la BANQUE, chaque module porte la couleur de sa famille de fonction ;
 *   2. une fois POSITIONNÉ dans le simulateur, il passe au vert menthe ;
 *   3. son emplacement dans la banque se grise tant qu'il est utilisé (réversible).
 *
 * Les couleurs sont posées via --fam-couleur (variable CSS) + les classes
 * .fam-coloriee / .positionne / .utilise définies dans css/style.css.
 * `surveiller()` observe le DOM : tous les chemins (drag, clic, correction
 * professeur) produisent le même état visuel sans toucher à chaque onDrop.
 */
(function () {
  'use strict';

  var MENTHE = '#2DD4BF';

  var FAMILLES = {
    /* Chaîne d'information : Acquérir → Traiter → Communiquer */
    acquerir: { c: '#5CBFEB', mots: ['acquerir', 'capteur', 'thermometre', 'cellule', 'photovoltaique', 'mesure', 'luminosite'] },
    traiter: { c: '#6366F1', mots: ['traiter', 'microcontroleur', 'carte de commande', 'variable', 'condition', 'comparer'] },
    communiquer: { c: '#EC4899', mots: ['communiquer', 'ecran lcd', 'gyrophare', 'action', 'allumer', 'ouvrir', 'avancer', 'livrer'] },
    /* Chaîne d'énergie : Alimenter → Distribuer → Convertir → Transmettre */
    alimenter: { c: '#F59E0B', mots: ['alimenter', 'batterie', 'panneau solaire', 'piles'] },
    distribuer: { c: '#3D7BFF', mots: ['distribuer', 'variateur', 'interrupteur', 'relais'] },
    convertir: { c: '#8B5CF6', mots: ['convertir', 'resistance chauffante', 'moteur'] },
    transmettre: { c: '#06B6D4', mots: ['transmettre', 'roue', 'ventilateur', 'portail'] },
    /* Blocs Scratch : on garde la légende de couleur officielle */
    'b-sensor': { c: '#5CBFEB', mots: [] },
    'b-control': { c: '#FFAB19', mots: [] },
    'b-operator': { c: '#F67734', mots: [] },
    'b-motion': { c: '#FFD866', mots: [] },
    /* Logigramme */
    mesure: { c: '#5CBFEB', mots: ['mesure :'] },
    variable: { c: '#8B5CF6', mots: ['variable :'] },
    condition: { c: '#F59E0B', mots: ['condition'] },
    action: { c: '#0E9F6E', mots: ['action :'] },
    /* Réseau */
    terminal: { c: '#3D7BFF', mots: ['poste', 'terminal'] },
    commutateur: { c: '#8B5CF6', mots: ['commutateur'] },
    routeur: { c: '#F59E0B', mots: ['routeur', 'pare-feu'] },
    serveur: { c: '#06B6D4', mots: ['serveur'] },
    attaquant: { c: '#DC2626', mots: ['attaquant'] },
    /* Volume */
    boite: { c: '#3D7BFF', mots: ['parallelepipede', 'boite'] },
    cylindre: { c: '#8B5CF6', mots: ['cylindre', 'percage'] }
  };

  var IDS_RESEAU = { a: 'terminal', b: 'terminal', sw: 'commutateur', r: 'routeur', srv: 'serveur', x: 'attaquant' };
  var IDS_VOLUME = { boite: 'boite', cylindre: 'cylindre' };

  function norm(s) {
    return String(s == null ? '' : s)
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/^\s+|\s+$/g, '');
  }

  /** Famille d'un libellé (chaînes, logigramme) ou d'un identifiant connu. */
  function dans(texte) {
    var t = norm(texte);
    if (!t) return null;
    if (IDS_RESEAU[t]) return IDS_RESEAU[t];
    if (IDS_VOLUME[t]) return IDS_VOLUME[t];
    var meilleur = null, taille = 0;
    Object.keys(FAMILLES).forEach(function (cle) {
      FAMILLES[cle].mots.forEach(function (mot) {
        if (t.indexOf(mot) >= 0 && mot.length > taille) { meilleur = cle; taille = mot.length; }
      });
    });
    return meilleur;
  }

  /** Famille d'un bloc Scratch à partir de sa classe b-*. */
  function familleBloc(el) {
    var m = String(el.className || '').match(/\bb-(sensor|control|operator|motion)\b/);
    return m ? 'b-' + m[1] : null;
  }

  function setClasse(el, cls, on) {
    if (on && !el.classList.contains(cls)) el.classList.add(cls);
    else if (!on && el.classList.contains(cls)) el.classList.remove(cls);
  }

  function setVar(el, valeur) {
    if (el.style.getPropertyValue('--fam-couleur') !== valeur) {
      el.style.setProperty('--fam-couleur', valeur);
    }
  }

  function query(sel) {
    return sel ? Array.prototype.slice.call(document.querySelectorAll(sel)) : [];
  }

  /** Applique les trois règles à un couple banque / simulateur. */
  function maj(opts) {
    var cibles = query(opts.cible);
    var utilises = {};

    cibles.forEach(function (el) {
      var cle = opts.famille ? opts.famille(el) : dans(el.textContent);
      if (cle && FAMILLES[cle]) {
        setVar(el, FAMILLES[cle].c);
        setClasse(el, 'fam-coloriee', true);
      } else {
        setClasse(el, 'fam-coloriee', false);
      }
      var positionne = opts.positionne !== false &&
        (opts.toutPositionne || el.dataset.rempli || el.classList.contains('remplie') || el.dataset.type);
      setClasse(el, 'positionne', !!positionne);
      if (positionne) setVar(el, MENTHE);
      var id = norm(opts.idCible ? el.dataset[opts.idCible] : el.textContent);
      if (id) utilises[id] = true;
    });

    var banque = query(opts.banque);
    banque.forEach(function (el) {
      var cle = opts.famille ? opts.famille(el) : dans(el.textContent);
      if (cle && FAMILLES[cle]) {
        setVar(el, FAMILLES[cle].c);
        setClasse(el, 'fam-coloriee', true);
      }
      var id = norm(opts.idBanque ? el.dataset[opts.idBanque] : el.textContent);
      setClasse(el, 'utilise', !!(id && utilises[id]));
    });
  }

  /** Observe le simulateur et la banque : même rendu quel que soit le chemin. */
  function surveiller(opts) {
    var enCours = false;
    function run() {
      if (enCours) return;
      enCours = true;
      (window.requestAnimationFrame || function (f) { f(); })(function () {
        try { maj(opts); } finally { enCours = false; }
      });
    }
    var racines = (opts.racine ? Array.prototype.slice.call(document.querySelectorAll(opts.racine)) : [document.body]);
    if (!racines.length) racines = [document.body];
    var obs = new MutationObserver(run);
    racines.forEach(function (r) {
      obs.observe(r, {
        subtree: true, childList: true, characterData: true,
        attributes: true, attributeFilter: ['class', 'data-rempli', 'data-type', 'data-id']
      });
    });
    run();
    return obs;
  }

  window.Couleurs = {
    FAMILLES: FAMILLES,
    MENTHE: MENTHE,
    norm: norm,
    dans: dans,
    familleBloc: familleBloc,
    maj: maj,
    surveiller: surveiller
  };
})();
