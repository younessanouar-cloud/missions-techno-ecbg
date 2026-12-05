/* Fiche mission : lit ?id= et affiche la mission correspondante. */
(function () {
  'use strict';
  var missions = window.MISSIONS || [];
  var id = parseInt(new URLSearchParams(location.search).get('id'), 10);
  var m = missions.filter(function (x) { return x.id === id; })[0];
  var $ = function (x) { return document.getElementById(x); };

  if (!m) {
    $('m-titre').textContent = 'Mission introuvable';
    $('m-desc').textContent = 'Cette mission n’existe pas dans le catalogue. Revenez au catalogue pour choisir une mission.';
    return;
  }
  function ifaceDe(c) {
    c = c.toLowerCase();
    if (c.indexOf('chaînes') >= 0) return ['chaines.html', '⚡ Atelier Chaînes'];
    if (c.indexOf('blocs') >= 0) return ['blocs.html', '🧩 Atelier Blocs'];
    if (c.indexOf('réseau') >= 0) return ['reseau.html', '🌐 Atelier Réseau'];
    if (c.indexOf('logigramme') >= 0) return ['logigramme.html', '🔀 Atelier Logigramme'];
    if (c.indexOf('volumique') >= 0) return ['volume.html', '🧊 Atelier Volume 3D'];
    return ['index.html#ateliers', '🎛️ Choisir un atelier'];
  }
  function idAtelierDe(c) {
    c = c.toLowerCase();
    if (c.indexOf('chaînes') >= 0) return 'chaines';
    if (c.indexOf('blocs') >= 0) return 'blocs';
    if (c.indexOf('réseau') >= 0) return 'reseau';
    if (c.indexOf('logigramme') >= 0) return 'logigramme';
    if (c.indexOf('volumique') >= 0) return 'volume';
    return 'chaines';
  }
  document.title = 'Mission ' + m.id + ' — ' + m.titre + ' — Collège ECBG';
  $('m-cat').textContent = 'Mission ' + m.id + ' sur ' + (window.MISSIONS ? window.MISSIONS.length : 83) + ' · ' + m.categorie;
  $('m-titre').textContent = m.titre;
  $('m-tags').innerHTML =
    '<span class="tag">' + m.icone + ' ' + m.categorie + '</span>' +
    '<span class="tag">' + m.niveau + '</span>' +
    '<span class="tag">⏱️ ' + m.duree_min + ' min</span>' +
    '<span class="tag">🎯 ' + m.bareme + ' points</span>';
  $('m-desc').textContent = m.description;
  $('m-objectif').textContent = m.description;
  $('m-infos').innerHTML =
    '<div class="info"><span>Niveau</span><strong>' + m.niveau + '</strong></div>' +
    '<div class="info"><span>Durée indicative</span><strong>' + m.duree_min + ' min</strong></div>' +
    '<div class="info"><span>Barème indicatif</span><strong>' + m.bareme + ' pts</strong></div>' +
    '<div class="info"><span>Atelier associé</span><strong style="font-size:14px">' + ifaceDe(m.categorie)[1] + '</strong></div>';
  var theme = idAtelierDe(m.categorie), themes = [theme], d = m.description.toLowerCase();
  if (theme !== 'chaines' && (d.indexOf('capteur') >= 0 || d.indexOf('énergie') >= 0)) themes.push('chaines');
  if (theme !== 'blocs' && (d.indexOf('programme') >= 0 || d.indexOf('microcontrôleur') >= 0)) themes.push('blocs');
  if (theme !== 'reseau' && (d.indexOf('réseau') >= 0 || d.indexOf(' ip ') >= 0)) themes.push('reseau');
  themes = themes.slice(0, 2);
  $('m-cours').innerHTML = '<a class="btn small" href="cours.html?mission=' + m.id + '">📘 Cours détaillé de la mission (BO n°9 du 29/02/2024)</a> ' +
    themes.map(function (id) {
      var c = (window.COURS_LIES || {})[id];
      return c ? '<a class="btn sec small" href="cours.html?theme=' + id + '">' + c.icone + ' ' + c.titre + '</a>' : '';
    }).join(' ');
  $('m-reperes').textContent = m.cours_lies && m.cours_lies !== '—'
    ? 'Repères du manuel source : ' + m.cours_lies + ' (numéros indicatifs).'
    : 'Repères du manuel source à préciser selon votre progression annuelle.';
  $('m-correction').textContent = m.description;
  $('m-bareme').textContent = 'Total : ' + m.bareme + ' points. Répartir entre : lecture et compréhension de l’énoncé, reconstitution correcte, test et explication, rédaction de la conclusion.';
  var iface = ifaceDe(m.categorie);
  $('m-atelier').href = iface[0] + '?mission=' + m.id;
  $('m-atelier').textContent = iface[1];

  function vue(prof) {
    $('vue-eleve').setAttribute('aria-pressed', String(!prof));
    $('vue-prof').setAttribute('aria-pressed', String(prof));
    $('correction').classList.toggle('visible', prof);
    try { sessionStorage.setItem('ecbg_vue_prof', prof ? '1' : '0'); } catch (e) {}
  }
  $('vue-eleve').addEventListener('click', function () { vue(false); });
  $('vue-prof').addEventListener('click', function () { vue(true); });
  var pref = null;
  try { pref = sessionStorage.getItem('ecbg_vue_prof'); } catch (e) {}
  vue(pref === '1' && ProfAuth.estDebloque(idAtelierDe(m.categorie)));
  ProfAuth.proteger($('vue-prof'), idAtelierDe(m.categorie), 'Code professeur pour ouvrir la correction de cette mission :');
})();
