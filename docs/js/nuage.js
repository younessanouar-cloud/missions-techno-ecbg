/* Nuage ECBG — stockage partagé des copies rendues.
 *
 * Site statique (GitHub Pages) : les copies ne peuvent pas être partagées par
 * le localStorage d'un poste. Ce module utilise l'API REST d'un projet
 * du projet Supabase dédié « Missions_ECBG », avec une table dédiée :
 *
 *   public.ecbg_rendus (uid text primary key, data jsonb, updated_at timestamptz)
 *
 * Voir SQL_supabase_copies.sql à la racine du projet (à exécuter une fois).
 * La clé publishable est publique par conception : la protection est
 * PÉDAGOGIQUE (comme les codes d'atelier), pas cryptographique.
 *
 * Aucune dépendance : fetch natif, fonctionne depuis file:// et depuis Pages.
 */
(function () {
  'use strict';

  var BASE = 'https://wuqjdtyrkvzwwxyibvwf.supabase.co/rest/v1/ecbg_rendus';
  var CLE = 'sb_publishable_uSojCAwcDfkaD-P9Kru_Tw_-HFFb1wK';

  function entetes(extra) {
    var h = {
      'apikey': CLE,
      'Authorization': 'Bearer ' + CLE,
      'Content-Type': 'application/json'
    };
    if (extra) Object.keys(extra).forEach(function (k) { h[k] = extra[k]; });
    return h;
  }

  function message(rep, fallback) {
    if (rep.status === 404) return 'table ecbg_rendus absente — exécuter SQL_supabase_copies.sql dans Supabase';
    if (rep.status === 401 || rep.status === 403) return 'accès refusé — vérifier les droits anon sur ecbg_rendus';
    return 'Supabase ' + rep.status + (fallback ? ' — ' + String(fallback).slice(0, 160) : '');
  }

  /** Toutes les copies du cloud, du plus récent au plus ancien. */
  async function lire() {
    if (typeof fetch !== 'function') throw new Error('fetch indisponible');
    var rep = await fetch(BASE + '?select=data&order=updated_at.desc', {
      headers: entetes(), cache: 'no-store'
    });
    if (!rep.ok) throw new Error(message(rep, await rep.text()));
    var lignes = await rep.json();
    if (!Array.isArray(lignes)) return [];
    return lignes.map(function (l) { return l && l.data; }).filter(function (c) {
      return c && c.uid && c.noms;
    });
  }

  /** Crée ou remplace une copie (upsert sur uid). */
  async function ecrire(copie) {
    if (!copie || !copie.uid) throw new Error('Copie sans identifiant');
    if (typeof fetch !== 'function') throw new Error('fetch indisponible');
    var rep = await fetch(BASE + '?on_conflict=uid', {
      method: 'POST',
      headers: entetes({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
      body: JSON.stringify({
        uid: String(copie.uid),
        data: copie,
        updated_at: copie.date || new Date().toISOString()
      })
    });
    if (!rep.ok) throw new Error(message(rep, await rep.text()));
    return true;
  }

  /** Retire une copie du cloud. */
  async function supprimer(uid) {
    if (!uid) return false;
    if (typeof fetch !== 'function') throw new Error('fetch indisponible');
    var rep = await fetch(BASE + '?uid=eq.' + encodeURIComponent(String(uid)), {
      method: 'DELETE', headers: entetes()
    });
    if (!rep.ok) throw new Error(message(rep, await rep.text()));
    return true;
  }

  /** Vide toutes les copies du cloud (utilisé par « Vider toutes les copies »). */
  async function vider() {
    if (typeof fetch !== 'function') throw new Error('fetch indisponible');
    var rep = await fetch(BASE + '?updated_at=gt.1970-01-01T00:00:00Z', {
      method: 'DELETE', headers: entetes()
    });
    if (!rep.ok) throw new Error(message(rep, await rep.text()));
    return true;
  }

  window.Nuage = {
    disponible: typeof fetch === 'function',
    lire: lire, ecrire: ecrire, supprimer: supprimer, vider: vider,
    BASE: BASE
  };
})();
