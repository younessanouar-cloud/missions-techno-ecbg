/* Catalogue des 83 missions - recherche et filtres combinables. */
(function () {
  'use strict';
  var missions = window.MISSIONS || [];
  var $ = function (id) { return document.getElementById(id); };
  var liste = $('liste'), compteur = $('compteur');

  function interfaceDe(categorie) {
    var c = categorie.toLowerCase();
    if (c.indexOf('chaînes') >= 0) return 'chaines';
    if (c.indexOf('blocs') >= 0) return 'blocs';
    if (c.indexOf('réseau') >= 0) return 'reseau';
    if (c.indexOf('logigramme') >= 0) return 'logigramme';
    if (c.indexOf('volumique') >= 0) return 'volume';
    return '';
  }
  function classeNiveau(n) {
    if (n === '5e') return 'n5';
    if (n === '4e') return 'n4';
    if (n === '3e') return 'n3';
    if (n === 'Cycle 4') return 'c4';
    return 'niv';
  }
  function normalise(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function rendre(listeMissions) {
    liste.innerHTML = '';
    compteur.textContent = listeMissions.length + (listeMissions.length === 1 ? ' mission' : ' missions');
    if (!listeMissions.length) {
      liste.innerHTML = '<div class="vide">Aucune mission ne correspond à ces critères. Essayez un autre mot-clé ou réinitialisez les filtres.</div>';
      return;
    }
    listeMissions.forEach(function (m) {
      var carte = document.createElement('article');
      carte.className = 'fiche';
      var titre = m.titre.replace(/^[^\s]+\s/, '');
      var desc = m.description.length > 165 ? m.description.slice(0, 162) + '…' : m.description;
      carte.innerHTML =
        '<h3><a href="mission.html?id=' + m.id + '">' + m.id + '. ' + titre + '</a></h3>' +
        '<p>' + desc + '</p>' +
        '<div class="tags">' +
          '<span class="tag ' + classeNiveau(m.niveau) + '">' + m.niveau + '</span>' +
          '<span class="tag">' + m.icone + ' ' + m.categorie + '</span>' +
          '<span class="tag">⏱️ ' + m.duree_min + ' min</span>' +
          '<span class="tag">🎯 ' + m.bareme + ' pts</span>' +
        '</div>' +
        '<div class="btn-row"><a class="btn small" href="mission.html?id=' + m.id + '">📄 Ouvrir la fiche</a>' +
        (interfaceDe(m.categorie) ? '<a class="btn sec small" href="' + interfaceDe(m.categorie) + '.html?mission=' + m.id + '">🎛️ Atelier</a>' : '') +
        '<a class="btn sec small" href="cours.html?mission=' + m.id + '">📘 Cours détaillé</a>' +
        '</div>';
      liste.appendChild(carte);
    });
  }
  function filtrer() {
    var q = normalise($('q').value.trim());
    var niveau = $('f-niveau').value;
    var iface = $('f-iface').value;
    var duree = parseInt($('f-duree').value, 10);
    var resultat = missions.filter(function (m) {
      if (niveau && m.niveau !== niveau) return false;
      if (iface && interfaceDe(m.categorie) !== iface) return false;
      if (duree && m.duree_min > duree) return false;
      if (q && normalise(m.titre + ' ' + m.description + ' ' + m.categorie + ' ' + m.niveau).indexOf(q) < 0) return false;
      return true;
    });
    rendre(resultat);
    Array.prototype.forEach.call(document.querySelectorAll('.pill'), function (p) {
      p.setAttribute('aria-pressed', String(p.dataset.niveau === niveau));
    });
  }
  ['q', 'f-niveau', 'f-iface', 'f-duree'].forEach(function (id) {
    $(id).addEventListener('input', filtrer);
    $(id).addEventListener('change', filtrer);
  });
  Array.prototype.forEach.call(document.querySelectorAll('.pill'), function (p) {
    p.addEventListener('click', function () {
      $('f-niveau').value = p.dataset.niveau;
      filtrer();
    });
  });
  $('reset').addEventListener('click', function () {
    $('q').value = ''; $('f-niveau').value = ''; $('f-iface').value = ''; $('f-duree').value = '';
    historique('');
    filtrer();
  });
  function historique(v) {
    try { history.replaceState(null, '', v ? 'catalogue.html?' + v : 'catalogue.html'); } catch (e) {}
  }
  // Filtre entrant depuis le portail (ex. ?interface=chaines)
  var params = new URLSearchParams(location.search);
  var ifaceInitial = params.get('interface');
  if (ifaceInitial) { $('f-iface').value = ifaceInitial; }
  var qInitial = params.get('q');
  if (qInitial) { $('q').value = qInitial; }
  // Garder l'URL propre quand l'utilisateur change un filtre
  ['q', 'f-niveau', 'f-iface', 'f-duree'].forEach(function (id) {
    $(id).addEventListener('change', function () { historique(''); });
  });
  rendre(missions);
  filtrer();
})();
