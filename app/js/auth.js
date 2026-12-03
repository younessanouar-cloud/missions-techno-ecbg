/* Contrôle d'accès à la vue professeur (site statique, hors serveur).
   Les mots de passe sont comparés par empreinte SHA-256 ; aucun mot de passe en clair
   n'est envoyé à un service externe. Protection pédagogique, pas sécurité cryptographique. */
window.ProfAuth = (function () {
  'use strict';
  var CLE_MAITRE = 'ecbg_master_hash', CLE_CODES = 'ecbg_codes';

  function sha256(texte) {
    if (!window.crypto || !crypto.subtle) { return Promise.reject(new Error('SHA-256 indisponible')); }
    var data = new TextEncoder().encode(texte);
    return crypto.subtle.digest('SHA-256', data).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    });
  }
  function masterHash() { return localStorage.getItem(CLE_MAITRE) || (window.ACCES_PROF && ACCES_PROF.masterHash) || ''; }
  function codes() {
    try { var c = JSON.parse(localStorage.getItem(CLE_CODES)); if (c && c.ateliers) return c; } catch (e) {}
    return window.ACCES_PROF || { ateliers: {} };
  }
  function verifierMaster(input) { return sha256(input).then(function (h) { return h === masterHash(); }); }
  function verifierCode(atelier, input) {
    var a = codes().ateliers[atelier];
    if (!a) return Promise.resolve(false);
    return sha256(String(input).trim().toUpperCase()).then(function (h) {
      return h === a.hash;
    });
  }
  function estDebloque(atelier) { return sessionStorage.getItem('ecbg_prof_' + atelier) === '1'; }
  function debloquer(atelier) { sessionStorage.setItem('ecbg_prof_' + atelier, '1'); }
  function verrouiller(atelier) { sessionStorage.removeItem('ecbg_prof_' + atelier); }

  /* Protège un bouton existant : demande le code, puis relance un clic qui atteindra
     le gestionnaire d'origine (une fois débloqué). */
  function proteger(bouton, atelier, message) {
    bouton.addEventListener('click', function (e) {
      if (estDebloque(atelier)) return;
      e.preventDefault(); e.stopImmediatePropagation();
      var code = window.prompt(message || 'Code professeur pour débloquer la vue enseignant :', '');
      if (code === null) return;
      verifierCode(atelier, code).then(function (ok) {
        if (ok) {
          debloquer(atelier);
          if (window.Atelier) Atelier.toast('Vue professeur débloquée.');
          bouton.click();
        } else if (window.Atelier) Atelier.toast('Code incorrect. Demandez-le à votre enseignant.', 'erreur');
        else alert('Code incorrect.');
      });
    }, true);
  }

  /* Changements côté professeur (enregistrés dans CE navigateur) */
  function enregistrerMaster(hash) { localStorage.setItem(CLE_MAITRE, hash); }
  function enregistrerCodes(obj) { localStorage.setItem(CLE_CODES, JSON.stringify(obj)); }
  function reinitialiser() { localStorage.removeItem(CLE_MAITRE); localStorage.removeItem(CLE_CODES); }
  function etatLocal() { return { master: !!localStorage.getItem(CLE_MAITRE), codes: !!localStorage.getItem(CLE_CODES) }; }

  return {
    sha256: sha256, verifierMaster: verifierMaster, verifierCode: verifierCode,
    estDebloque: estDebloque, debloquer: debloquer, verrouiller: verrouiller, proteger: proteger,
    enregistrerMaster: enregistrerMaster, enregistrerCodes: enregistrerCodes,
    reinitialiser: reinitialiser, etatLocal: etatLocal, codes: codes
  };
})();
