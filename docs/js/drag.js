/* Outils communs aux ateliers : glisser-déposer souris + tactile, messages, étapes. */
window.Atelier = (function () {
  'use strict';
  var dernierDrag = 0;

  function zoneToasts() {
    var z = document.getElementById('toast-zone');
    if (!z) { z = document.createElement('div'); z.id = 'toast-zone'; document.body.appendChild(z); }
    return z;
  }
  function toast(message, type) {
    var z = zoneToasts();
    var t = document.createElement('div');
    t.className = 'toast' + (type === 'erreur' ? ' erreur' : type === 'avert' ? ' avert' : '');
    t.textContent = message;
    z.appendChild(t);
    setTimeout(function () { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; setTimeout(function () { t.remove(); }, 320); }, 3200);
  }
  function justDragged() { return Date.now() - dernierDrag < 350; }

  /* Glisser-déposer générique (souris, tactile, clavier via le fallback de chaque page).
     opts = {source:'css', target:'css', onDrop:function(sourceEl,targetEl){}} */
  function drag(opts) {
    var html5Source = null, ptr = null;
    function cibles() { return Array.prototype.slice.call(document.querySelectorAll(opts.target)); }
    function sources() { return Array.prototype.slice.call(document.querySelectorAll(opts.source)); }
    function trouver(x, y) { var el = document.elementFromPoint(x, y); return el ? el.closest(opts.target) : null; }
    function nettoyer() {
      cibles().forEach(function (c) { c.classList.remove('drag-over'); });
      sources().forEach(function (s) { s.classList.remove('en-vol'); });
    }
    function configurer(s) { s.classList.add('drag-source'); s.draggable = true; }
    /* Événements délégués : supporte les éléments recréés par rendre(). */
    document.addEventListener('dragstart', function (e) {
      var s = e.target.closest ? e.target.closest(opts.source) : null;
      if (!s) return;
      html5Source = s; s.classList.add('en-vol');
      try { e.dataTransfer.setData('text/plain', s.textContent); e.dataTransfer.effectAllowed = 'copyMove'; } catch (err) {}
    });
    document.addEventListener('dragend', function () { nettoyer(); html5Source = null; });
    document.addEventListener('pointerdown', function (e) {
      var s = e.target.closest ? e.target.closest(opts.source) : null;
      if (!s || (e.pointerType === 'mouse' && e.button !== 0)) return;
      ptr = { source: s, x: e.clientX, y: e.clientY, actif: false };
    });
    document.addEventListener('dragover', function (e) {
      var c = e.target.closest ? e.target.closest(opts.target) : null;
      if (c) { e.preventDefault(); c.classList.add('drag-over'); }
    });
    document.addEventListener('dragleave', function (e) {
      var c = e.target.closest ? e.target.closest(opts.target) : null;
      if (c) c.classList.remove('drag-over');
    });
    document.addEventListener('drop', function (e) {
      var c = e.target.closest ? e.target.closest(opts.target) : null;
      if (!c) return;
      e.preventDefault(); var src = html5Source || (ptr && ptr.source);
      window.Atelier.dernierDrop = { x: e.clientX, y: e.clientY };
      nettoyer(); if (src) { dernierDrag = Date.now(); opts.onDrop(src, c); }
      html5Source = null; ptr = null;
    });
    sources().forEach(configurer);
    document.addEventListener('pointermove', function (e) {
      if (!ptr) return;
      if (!ptr.actif && Math.abs(e.clientX - ptr.x) + Math.abs(e.clientY - ptr.y) > 8) {
        ptr.actif = true; ptr.source.classList.add('en-vol');
      }
      if (ptr.actif) {
        cibles().forEach(function (c) { c.classList.remove('drag-over'); });
        var c = trouver(e.clientX, e.clientY);
        if (c) c.classList.add('drag-over');
      }
    });
    document.addEventListener('pointerup', function (e) {
      if (!ptr) return;
      var p = ptr; ptr = null;
      if (p.actif) {
        var c = trouver(e.clientX, e.clientY);
        nettoyer();
        if (c) { window.Atelier.dernierDrop = { x: e.clientX, y: e.clientY }; dernierDrag = Date.now(); opts.onDrop(p.source, c); }
      }
    });
    return { refresh: function () { sources().forEach(configurer); cibles().forEach(function (c) { c.classList.add('drag-cible'); }); } };
  }

  /* Variante simplifiée, sans DOM dynamique : glisser une source vers une cible, avec rappel. */
  function dragVers(sourceSel, cibleSel, onDrop) {
    var source = typeof sourceSel === 'string' ? document.querySelector(sourceSel) : sourceSel;
    var cible = typeof cibleSel === 'string' ? document.querySelector(cibleSel) : cibleSel;
    if (!source || !cible) return;
    source.classList.add('drag-source'); source.draggable = true; cible.classList.add('drag-cible');
    source.addEventListener('dragstart', function (e) { try { e.dataTransfer.setData('text/plain', 'x'); } catch (err) {} });
    cible.addEventListener('dragover', function (e) { e.preventDefault(); cible.classList.add('drag-over'); });
    cible.addEventListener('dragleave', function () { cible.classList.remove('drag-over'); });
    cible.addEventListener('drop', function (e) { e.preventDefault(); cible.classList.remove('drag-over'); onDrop(); });
    var depart = null;
    source.addEventListener('pointerdown', function (e) { depart = { x: e.clientX, y: e.clientY }; });
    document.addEventListener('pointerup', function (e) {
      if (!depart) return;
      var bouge = Math.abs(e.clientX - depart.x) + Math.abs(e.clientY - depart.y) > 8;
      depart = null;
      if (!bouge) return;
      var sous = document.elementFromPoint(e.clientX, e.clientY);
      if (sous && (sous === cible || cible.contains(sous))) { dernierDrag = Date.now(); onDrop(); }
    });
  }

  function marquerEtapes(selector, index, terminees) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), function (e, i) {
      e.classList.toggle('active', i === index);
      e.classList.toggle('fait', terminees && i < index);
    });
  }
  return { toast: toast, justDragged: justDragged, drag: drag, dragVers: dragVers, marquerEtapes: marquerEtapes, dernierDrop: null };
})();
