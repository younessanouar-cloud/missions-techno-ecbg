/* Fiche de travail à rendre — Centre ECBG (04/12/2026)
 *
 * Chaque mission devient un travail à rendre : l'élève règle le schéma dans
 * l'atelier, indique son nom (ou les noms du groupe), répond à la situation
 * posée, puis imprime/PDF sa fiche ou télécharge une copie .txt.
 * Aucun serveur n'est nécessaire : le rendu est produit dans le navigateur.
 */
(function () {
  'use strict';

  var CSS = [
    '#fiche-rendu{max-width:820px;margin:26px auto 40px;background:#fff;',
    'border:1px solid #DCE3EC;border-left:5px solid #1A237E;border-radius:14px;',
    'padding:18px 22px;box-shadow:0 6px 18px rgba(10,22,40,.08);font-size:14px}',
    '#fiche-rendu h2{color:#1A237E;font-size:19px;margin:0 0 4px}',
    '#fiche-rendu .fr-situation{background:#EDF3FF;border-radius:10px;padding:10px 12px;',
    'margin:10px 0;color:#274A85;font-size:13px;line-height:1.5}',
    '#fiche-rendu .fr-ligne{margin:12px 0}',
    '#fiche-rendu label{display:block;font-weight:700;color:#1A237E;margin-bottom:5px;font-size:13px}',
    '#fiche-rendu input[type=text],#fiche-rendu textarea{width:100%;box-sizing:border-box;',
    'border:1px solid #B8C6DA;border-radius:8px;padding:9px 11px;font-family:inherit;',
    'font-size:13px;color:#1E2A3A;background:#fff}',
    '#fiche-rendu textarea{min-height:110px;resize:vertical;line-height:1.5}',
    '#fiche-rendu .fr-schema{background:#F7F9FD;border:1px dashed #9DB4D8;border-radius:10px;',
    'padding:10px 12px;font-size:12.5px;color:#1E2A3A;line-height:1.7;white-space:pre-wrap}',
    '#fiche-rendu .fr-btn{display:inline-block;border:0;border-radius:9px;padding:10px 15px;',
    'font-size:13px;font-weight:700;cursor:pointer;margin:8px 8px 0 0;background:#1A237E;color:#fff}',
    '#fiche-rendu .fr-btn.sec{background:#E8EDF8;color:#1A237E}',
    '#fiche-rendu .fr-btn.reussi{background:#0E9F6E;color:#fff}',
    '#fiche-rendu .fr-etat{display:inline-block;margin-top:10px;font-size:12.5px;font-weight:700;',
    'color:#0E9F6E;background:#E7F7F1;border-radius:999px;padding:5px 12px}',
    '#fiche-rendu .fr-alerte{color:#B91C1C;font-weight:700;font-size:12.5px;min-height:16px;margin-top:6px}',
    '#fiche-rendu .fr-note{color:#5B6B80;font-size:12px;margin-top:8px}',
    '#fiche-rendu .fr-groupe{display:flex;gap:8px;align-items:center;font-weight:600;color:#1A237E;font-size:12.5px}',
    '@media print{',
    '  body>*:not(#fiche-rendu){display:none!important}',
    '  #fiche-rendu{display:block!important;position:static!important;margin:0!important;',
    '    border:0!important;box-shadow:none!important;max-width:none!important;padding:0!important}',
    '  #fiche-rendu .fr-btn,#fiche-rendu .fr-note,#fiche-rendu .fr-etat,#fiche-rendu .fr-alerte{display:none!important}',
    '  #fiche-rendu textarea{border:0;border-bottom:1px solid #999;border-radius:0;min-height:90px}',
    '}'
  ].join('\n');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var mission = null;

  function etat() {
    try {
      var f = window.ETAT_SCHEMA;
      if (typeof f === 'function') return f();
    } catch (e) {}
    return '(schéma non renseigné)';
  }

  function construire() {
    var id = mission ? mission.id : '';
    var titre = mission ? mission.titre : 'Atelier technologie';
    var situation = mission ? mission.description : 'Réalisez la mission demandée.';
    var section = document.createElement('section');
    section.id = 'fiche-rendu';
    section.innerHTML =
      '<h2>📝 Travail à rendre — ' + esc(titre) + '</h2>' +
      '<div class="fr-situation"><strong>Situation / problématique :</strong><br>' + esc(situation) + '</div>' +
      '<div class="fr-ligne"><label for="fr-noms">Nom(s) de l\'élève ou des élèves</label>' +
      '<input type="text" id="fr-noms" placeholder="Prénom NOM, ou noms séparés par une virgule si travail de groupe">' +
      '<div class="fr-groupe"><input type="checkbox" id="fr-groupe"><label for="fr-groupe" style="margin:0;font-weight:600">Travail de groupe</label></div></div>' +
      '<div class="fr-ligne"><label>Schéma réglé dans l\'atelier (positions des modules)</label>' +
      '<div class="fr-schema" id="fr-schema">' + esc(etat()) + '</div></div>' +
      '<div class="fr-ligne"><label for="fr-reponse">Réponse à la situation posée</label>' +
      '<textarea id="fr-reponse" placeholder="Explique ton raisonnement, les transformations et le résultat obtenu…"></textarea></div>' +
      '<button class="fr-btn" type="button" id="fr-rendre">📤 Rendre ma copie</button>' +
      '<button class="fr-btn sec" type="button" id="fr-refresh">🔄 Actualiser le schéma</button>' +
      '<button class="fr-btn sec" type="button" id="fr-print">🖨️ Imprimer / enregistrer en PDF</button>' +
      '<button class="fr-btn sec" type="button" id="fr-dl">💾 Télécharger ma copie (.txt)</button>' +
      '<button class="fr-btn sec" type="button" id="fr-json">📤 Copie (.json) — à remettre à l\'enseignant</button>' +
      '<div class="fr-alerte" id="fr-alerte" aria-live="polite"></div>' +
      '<div class="fr-etat" id="fr-etat" hidden></div>' +
      '<div class="fr-note">Le schéma ci-dessus est copié depuis ton atelier au moment où tu ouvres cette fiche. ' +
      'Termine d\'abord le réglage, puis rafraîchis la fiche si besoin.</div>';
    document.body.appendChild(section);

    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    document.getElementById('fr-refresh').addEventListener('click', function () {
      document.getElementById('fr-schema').textContent = etat();
    });
    document.getElementById('fr-print').addEventListener('click', function () {
      document.getElementById('fr-schema').textContent = etat();
      window.print();
    });
    document.getElementById('fr-dl').addEventListener('click', function () {
      telecharger();
    });
    document.getElementById('fr-json').addEventListener('click', function () {
      telechargerJSON();
    });
    document.getElementById('fr-rendre').addEventListener('click', function () {
      rendreCopie();
    });
    document.getElementById('fr-groupe').addEventListener('change', function () {
      var g = this.checked;
      document.getElementById('fr-noms').placeholder = g
        ? 'Noms des élèves du groupe, séparés par une virgule'
        : 'Prénom NOM';
    });
    marquerEtat();
  }

  function texteCopie() {
    var noms = document.getElementById('fr-noms').value.trim() || '(nom non renseigné)';
    var groupe = document.getElementById('fr-groupe').checked ? 'Travail de groupe' : 'Travail individuel';
    return [
      'CENTRE ECBG — TRAVAIL À RENDRE — TECHNOLOGIE CYCLE 4',
      'Mission ' + (mission ? mission.id : '-') + ' : ' + (mission ? mission.titre : 'Atelier'),
      'Niveau : ' + (mission ? mission.niveau || '' : ''),
      'Élève(s) : ' + noms + '  (' + groupe + ')',
      'Date : ' + new Date().toLocaleDateString('fr-FR'),
      '',
      'SITUATION / PROBLÉMATIQUE',
      mission ? mission.description : '',
      '',
      'SCHÉMA RÉGLÉ (MODULES POSITIONNÉS)',
      etat(),
      '',
      'RÉPONSE DE L\'ÉLÈVE',
      document.getElementById('fr-reponse').value.trim() || '(non renseigné)',
      '',
      '--- Fin de la copie ---'
    ].join('\n');
  }

  function telecharger() {
    document.getElementById('fr-schema').textContent = etat();
    var blob = new Blob([texteCopie()], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'copie_mission_' + (mission ? mission.id : 'atelier') + '.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* ---------- Rendu de la copie (espace enseignant) ---------- */
  var CLE_RENDUS = 'ecbg_rendus';

  function uidMission() {
    var cle = 'ecbg_rendus_uid_' + (mission ? mission.id : 'atelier');
    var u = null;
    try { u = localStorage.getItem(cle); } catch (e) {}
    if (!u) {
      u = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      try { localStorage.setItem(cle, u); } catch (e) {}
    }
    return u;
  }

  function lireRendus() {
    try {
      var v = JSON.parse(localStorage.getItem(CLE_RENDUS));
      if (Array.isArray(v)) return v;
    } catch (e) {}
    return [];
  }

  function ecrireRendus(liste) {
    localStorage.setItem(CLE_RENDUS, JSON.stringify(liste));
  }

  function objetCopie() {
    document.getElementById('fr-schema').textContent = etat();
    return {
      uid: uidMission(),
      missionId: mission ? mission.id : null,
      titre: mission ? mission.titre : 'Atelier technologie',
      niveau: mission ? mission.niveau || '' : '',
      categorie: mission ? mission.categorie || '' : '',
      noms: document.getElementById('fr-noms').value.trim(),
      groupe: document.getElementById('fr-groupe').checked,
      schema: etat(),
      reponse: document.getElementById('fr-reponse').value.trim(),
      date: new Date().toISOString()
    };
  }

  function rendreCopie() {
    var alerte = document.getElementById('fr-alerte');
    alerte.textContent = '';
    var copie = objetCopie();
    if (!copie.noms) {
      alerte.textContent = '⚠️ Écris d\'abord ton prénom et ton nom (ou ceux du groupe).';
      document.getElementById('fr-noms').focus();
      return false;
    }
    var liste = lireRendus();
    var trouve = null;
    for (var i = 0; i < liste.length; i++) if (liste[i].uid === copie.uid) { trouve = liste[i]; break; }
    if (trouve) {
      Object.keys(copie).forEach(function (k) { trouve[k] = copie[k]; });
    } else {
      liste.push(copie);
    }
    try {
      ecrireRendus(liste);
    } catch (e) {
      alerte.textContent = '⚠️ Impossible d\'enregistrer dans ce navigateur (stockage plein ou bloqué). Utilise la copie .json.';
      return false;
    }
    alerte.textContent = '';
    marquerEtat();
    return true;
  }

  function marquerEtat() {
    var etatEl = document.getElementById('fr-etat');
    if (!etatEl || !mission) return;
    var liste = lireRendus();
    var u = null;
    try { u = localStorage.getItem('ecbg_rendus_uid_' + mission.id); } catch (e) {}
    var copie = null;
    if (u) for (var i = 0; i < liste.length; i++) if (liste[i].uid === u) { copie = liste[i]; break; }
    if (copie) {
      var d = new Date(copie.date);
      etatEl.textContent = '✅ Copie rendue le ' + d.toLocaleDateString('fr-FR') + ' à ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) + ' — tu peux la modifier et la rendre à nouveau.';
      etatEl.hidden = false;
      var b = document.getElementById('fr-rendre');
      b.textContent = '📤 Rendre à nouveau ma copie';
      b.classList.add('reussi');
    } else {
      etatEl.hidden = true;
      etatEl.textContent = '';
      var b2 = document.getElementById('fr-rendre');
      b2.textContent = '📤 Rendre ma copie';
      b2.classList.remove('reussi');
    }
  }

  function telechargerJSON() {
    var copie = objetCopie();
    if (!copie.noms) {
      document.getElementById('fr-alerte').textContent = '⚠️ Écris d\'abord ton prénom et ton nom.';
      document.getElementById('fr-noms').focus();
      return;
    }
    var blob = new Blob([JSON.stringify(copie, null, 2)], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'copie_mission_' + (mission ? mission.id : 'atelier') + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /** Appelé par chaque atelier ; opts = {id, titre, description, niveau, categorie}. */
  function installer(opts) {
    mission = opts || null;
    if (mission && (mission.id !== undefined && mission.id !== null && mission.id !== '')) {
      // Niveau et catégorie viennent de la source unique (SCENES_MISSION ne les porte pas).
      var fiche = (window.MISSIONS || []).filter(function (m) { return String(m.id) === String(mission.id); })[0];
      if (fiche) {
        if (!mission.niveau) mission.niveau = fiche.niveau || '';
        if (!mission.categorie) mission.categorie = fiche.categorie || '';
        if (!mission.titre) mission.titre = fiche.titre || '';
      }
    }
    if (document.getElementById('fiche-rendu')) return;
    construire();
  }

  window.Rendu = {
    installer: installer, texteCopie: texteCopie, etat: etat,
    lireRendus: lireRendus, ecrireRendus: ecrireRendus, CLE_RENDUS: CLE_RENDUS
  };
})();
