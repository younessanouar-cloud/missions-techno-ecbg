/* Contrôle d'accès à la vue professeur (site statique, hors serveur).
   Les mots de passe sont comparés par empreinte SHA-256 ; aucun mot de passe en clair
   n'est envoyé à un service externe. Protection pédagogique, pas sécurité cryptographique. */
window.ProfAuth = (function () {
  'use strict';
  var CLE_MAITRE = 'ecbg_master_hash', CLE_CODES = 'ecbg_codes', CLE_MDP_MISSIONS = 'ecbg_mdp_missions';

  function sha256(texte) {
    if (!window.crypto || !crypto.subtle) { return Promise.reject(new Error('SHA-256 indisponible')); }
    var data = new TextEncoder().encode(texte);
    return crypto.subtle.digest('SHA-256', data).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    });
  }
  function masterHash() { return localStorage.getItem(CLE_MAITRE) || (window.ACCES_PROF && ACCES_PROF.masterHash) || ''; }
  function codes() {
    var base = (window.ACCES_PROF && typeof window.ACCES_PROF === 'object') ? JSON.parse(JSON.stringify(window.ACCES_PROF)) : { version: 2, ateliers: {}, missions: {} };
    try { var c = JSON.parse(localStorage.getItem(CLE_CODES)); if (c) {
      if (c.ateliers) base.ateliers = c.ateliers;
      if (c.masterHash) base.masterHash = c.masterHash;
    } } catch (e) {}
    var missionsLocales = null;
    try { missionsLocales = JSON.parse(localStorage.getItem(CLE_MDP_MISSIONS)); } catch (e) {}
    if (missionsLocales && typeof missionsLocales === 'object') base.missions = missionsLocales;
    if (!base.missions || typeof base.missions !== 'object') base.missions = {};
    return base;
  }
  function missionsCfg() { return codes().missions; }
  function enregistrerCodes(obj) {
    var c = { ateliers: obj.ateliers, masterHash: masterHash() };
    localStorage.setItem(CLE_CODES, JSON.stringify(c));
  }
  /* Mots de passe d'accès des missions : fusion (surcharge) du défaut publié. */
  function enregistrerMdpMissions(m) { localStorage.setItem(CLE_MDP_MISSIONS, JSON.stringify(m || {})); }
  function mdpMissionsLocales() {
    var loc = null;
    try { loc = JSON.parse(localStorage.getItem(CLE_MDP_MISSIONS)); } catch (e) {}
    if (loc && typeof loc === 'object') return loc;
    return {};
  }
  /* Mots de passe d'accès des missions : surcharge clé par clé du fichier publié
     (une valeur locale truthy remplace, une valeur nulle retire le code publié). */
  function mdpMissions() {
    var base = (window.ACCES_PROF && ACCES_PROF.missions && typeof ACCES_PROF.missions === 'object') ? JSON.parse(JSON.stringify(ACCES_PROF.missions)) : {};
    try {
      var loc = JSON.parse(localStorage.getItem(CLE_MDP_MISSIONS));
      if (loc && typeof loc === 'object') {
        Object.keys(loc).forEach(function (k) { if (loc[k]) base[k] = loc[k]; else delete base[k]; });
      }
    } catch (e) {}
    return base;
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

  /* ---------- Voile de verrouillage d'une mission ---------- */
  function enleverVoile() {
    var v = document.getElementById('prof-auth-voile');
    if (v) v.parentNode.removeChild(v);
  }
  function afficherVoile(id, libelle, onReussite) {
    enleverVoile();
    var voile = document.createElement('div');
    voile.id = 'prof-auth-voile';
    voile.setAttribute('role', 'dialog');
    voile.setAttribute('aria-modal', 'true');
    voile.innerHTML =
      '<style>' +
      '#prof-auth-voile{position:fixed;inset:0;background:rgba(10,22,40,.72);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px}' +
      '#prof-auth-voile .pa-carte{background:#fff;border-radius:16px;max-width:420px;width:100%;padding:26px 26px 20px;box-shadow:0 24px 60px rgba(10,22,40,.35);text-align:center;font-family:inherit}' +
      '#prof-auth-voile .pa-icone{font-size:40px}' +
      '#prof-auth-voile h2{color:#1A237E;font-size:20px;margin:8px 0 6px}' +
      '#prof-auth-voile .pa-mission{color:#274A85;font-weight:700;font-size:14px;margin-bottom:14px}' +
      '#prof-auth-voile input{width:100%;box-sizing:border-box;border:2px solid #B8C6DA;border-radius:10px;padding:11px 12px;font-size:16px;letter-spacing:2px;text-align:center;text-transform:uppercase;font-weight:700}' +
      '#prof-auth-voile input:focus{outline:none;border-color:#1A237E}' +
      '#prof-auth-voile button{margin-top:12px;width:100%;border:0;border-radius:10px;padding:11px;background:#1A237E;color:#fff;font-weight:700;font-size:14px;cursor:pointer}' +
      '#prof-auth-voile .pa-erreur{color:#B91C1C;font-weight:700;font-size:13px;min-height:18px;margin-top:8px}' +
      '#prof-auth-voile .pa-note{color:#5B6B80;font-size:12px;margin-top:6px}' +
      '</style>' +
      '<div class="pa-carte"><div class="pa-icone">🔒</div><h2>Mission protégée par un mot de passe</h2>' +
      '<div class="pa-mission">' + String(libelle || ('Mission n° ' + id)).replace(/[&<>"']/g, '') + '</div>' +
      '<input id="pa-mdp" type="password" autocomplete="off" placeholder="Mot de passe de la mission" aria-label="Mot de passe de la mission">' +
      '<button type="button" id="pa-entrer">Entrer dans la mission</button>' +
      '<p class="pa-erreur" id="pa-erreur" aria-live="polite"></p>' +
      '<p class="pa-note">Mot de passe communiqué par votre enseignant.</p></div>';
    document.body.appendChild(voile);
    var champ = voile.querySelector('#pa-mdp');
    champ.focus();
    function essayer() {
      var saisie = champ.value;
      verifierMdpMission(id, saisie).then(function (ok) {
        if (ok) {
          sessionStorage.setItem('ecbg_mission_' + id, '1');
          enleverVoile();
          if (typeof onReussite === 'function') onReussite();
          else location.reload();
        } else {
          voile.querySelector('#pa-erreur').textContent = 'Mot de passe incorrect. Demandez-le à votre enseignant.';
          champ.value = '';
          champ.focus();
        }
      });
    }
    voile.querySelector('#pa-entrer').addEventListener('click', essayer);
    champ.addEventListener('keydown', function (e) { if (e.key === 'Enter') essayer(); });
  }
  function verifierMdpMission(id, input) {
    var m = mdpMissions()[String(id)];
    if (!m) return Promise.resolve(true);
    return sha256(String(input == null ? '' : input).trim().toUpperCase()).then(function (h) {
      return h === m.hash;
    });
  }
  /* Verrou d'accès : renvoie true si un voile est affiché (la page doit s'arrêter). */
  function gateMission(id, libelle) {
    var m = mdpMissions()[String(id)];
    if (!m) return false;
    if (sessionStorage.getItem('ecbg_mission_' + id) === '1') return false;
    afficherVoile(id, libelle);
    return true;
  }
  function missionDeverrouillee(id) {
    var m = mdpMissions()[String(id)];
    if (!m) return true;
    return sessionStorage.getItem('ecbg_mission_' + id) === '1';
  }

  /* Changements côté professeur (enregistrés dans CE navigateur) */
  function enregistrerMaster(hash) { localStorage.setItem(CLE_MAITRE, hash); }
  function reinitialiser() { localStorage.removeItem(CLE_MAITRE); localStorage.removeItem(CLE_CODES); localStorage.removeItem(CLE_MDP_MISSIONS); }
  function etatLocal() { return { master: !!localStorage.getItem(CLE_MAITRE), codes: !!localStorage.getItem(CLE_CODES), mdpMissions: !!localStorage.getItem(CLE_MDP_MISSIONS) }; }

  return {
    sha256: sha256, verifierMaster: verifierMaster, verifierCode: verifierCode,
    estDebloque: estDebloque, debloquer: debloquer, verrouiller: verrouiller, proteger: proteger,
    enregistrerMaster: enregistrerMaster, enregistrerCodes: enregistrerCodes,
    gateMission: gateMission, missionDeverrouillee: missionDeverrouillee, verifierMdpMission: verifierMdpMission,
    mdpMissions: mdpMissions, mdpMissionsLocales: mdpMissionsLocales, enregistrerMdpMissions: enregistrerMdpMissions,
    reinitialiser: reinitialiser, etatLocal: etatLocal, codes: codes
  };
})();
