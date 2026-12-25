// Línea de versiones bajo el título de las portadas: catálogo, modelo y fecha de la edición.
// Los números no se escriben aquí: web/publicar.mjs los lee del catálogo y del modelo y los deja en versiones-datos.js.
(function () {
  'use strict';
  var V = window.VERSIONES;
  var huecos = document.querySelectorAll('[data-versiones]');
  if (!V || !huecos.length) return;
  function idioma() {
    if (window.idiomaInicial) return window.idiomaInicial();
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'es' || q === 'en') return q;
    try { var g = localStorage.getItem('catalogosdd-idioma'); if (g === 'es' || g === 'en') return g; } catch (e) { /* sin almacenamiento */ }
    var l = (navigator.languages && navigator.languages[0]) || navigator.language || 'es';
    return /^en/i.test(l) ? 'en' : 'es';
  }
  var L = idioma();
  var fecha = new Date(V.fecha + 'T00:00:00Z');
  var larga = isNaN(fecha) ? V.fecha : new Intl.DateTimeFormat(L === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(fecha);
  var texto = L === 'en'
    ? 'Catalogue ' + V.catalogo + ' · Model ' + V.modelo + ' · Edition of ' + larga
    : 'Catálogo ' + V.catalogo + ' · Modelo ' + V.modelo + ' · Edición del ' + larga;
  Array.prototype.forEach.call(huecos, function (h) { h.textContent = h.getAttribute('data-versiones') === 'modelo' ? (L === 'en' ? 'Model ' : 'Modelo ') + V.modelo : texto; });
}());
