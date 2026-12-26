// Carga el índice del catálogo (catalogo.json, hermano de index.html) y arranca la aplicación.
// La misma página sirve el catálogo del libro y el del equipo: cada carpeta lleva su propio índice.
(function () {
  'use strict';
  var FORMATO = 'catalogo-agentico/1';
  var idioma = window.idiomaInicial ? window.idiomaInicial() : 'es';

  function texto(clave, valores) {
    var t = (window.I18N[idioma] && window.I18N[idioma][clave]) || window.I18N.es[clave] || clave;
    return t.replace(/\{(\w+)\}/g, function (_, n) { return valores && valores[n] !== undefined ? valores[n] : ''; });
  }
  // Destinos hacia otras piezas. Siempre relativos, y distintos según de dónde se sirva la página.
  // El HTML ya los lleva escritos (el del catálogo del equipo, adaptados al publicar); aquí solo se les añade ?lang=
  // con el idioma actual, nada más empezar y sin esperar a los datos, para que se pueda salir aunque falle la carga.
  // app.js vuelve a ponerlos al arrancar.
  window.CASA_CATALOGO = {
    general: { explorar: './', libroCat: './', otro: '../conocimiento-agentico/caso.html#equipo-ejemplo',
      guia: 'guia/', fichas: 'fichas/', arranque: 'arranque/', modelo: 'modelo/', visor: 'visor/', glosario: 'glosario/', agentes: '../conocimiento-agentico/agentes.html' },
    equipo: { explorar: './', libroCat: '../../catalogosdd/', otro: '../../catalogosdd/',
      guia: '../../catalogosdd/guia/', fichas: '../../catalogosdd/fichas/', arranque: '../../catalogosdd/arranque/', modelo: '../../catalogosdd/modelo/', visor: '../../catalogosdd/visor/', glosario: '../../catalogosdd/glosario/', agentes: '../agentes.html' }
  };
  window.ponEnlaces = function (esEquipo) {
    if (esEquipo === undefined) esEquipo = /\/equipo\//.test(location.pathname);
    var casa = window.CASA_CATALOGO[esEquipo ? 'equipo' : 'general'];
    Array.prototype.forEach.call(document.querySelectorAll('[data-enlace]'), function (a) {
      var d = casa[a.getAttribute('data-enlace')];
      if (d) a.setAttribute('href', window.conIdioma ? window.conIdioma(d, idioma) : d);
    });
  };
  try { window.ponEnlaces(); } catch (e) { /* sin documento: lo hará app.js */ }

  function falla(clave, porque) {
    var cargando = document.querySelector('[data-cargando]');
    if (cargando) cargando.hidden = true;
    var e = document.querySelector('[data-error-carga]');
    document.documentElement.lang = idioma;
    if (e) { e.textContent = texto(clave, { why: porque }); e.hidden = false; }
    if (window.console) console.error('Catálogo: ' + clave + ' (' + porque + ')');
  }
  function comprueba(c) {
    if (!c || typeof c !== 'object') return 'no es un objeto';
    if (c.formato !== FORMATO) return 'formato ' + c.formato;
    var faltan = ['id', 'cifras', 'plantaBaja', 'dimensiones', 'capacidades', 'piezas', 'arranque', 'procedencia']
      .filter(function (k) { return c[k] === undefined || c[k] === null; });
    return faltan.length ? 'faltan ' + faltan.join(', ') : '';
  }
  function arranca(catalogo) {
    try {
      var cargando = document.querySelector('[data-cargando]');
      if (cargando) cargando.hidden = true;
      window.arrancaCatalogo(catalogo);
    } catch (e) { falla('loadBroken', e && e.message ? e.message : String(e)); if (window.console) console.error(e); }
  }

  (function () { var c = document.querySelector('[data-cargando]'); if (c) c.textContent = texto('loading'); }());

  // En inglés se carga además catalogo-en.json, la traducción (la genera web/traduccion-en/unir.mjs al publicar), y
  // se pone en los mismos campos { es, en } del catálogo. Si no está o falla, el catálogo sale en castellano.
  function juntaIngles(c, t) {
    if (!t || t.formato !== 'catalogo-agentico-en/1') return c;
    var bi = function (o, en) { return o && typeof o === 'object' ? Object.assign({}, o, { en: en }) : { es: o, en: en }; };
    c.capacidades.forEach(function (x) {
      var e = t.capacidades && t.capacidades[x.id]; if (!e) return;
      if (e.nombre) x.nombre = bi(x.nombre, e.nombre);
      if (e.que && x.que) x.que = bi(x.que, e.que);
    });
    c.piezas.forEach(function (x) {
      var e = t.piezas && t.piezas[x.id];
      if (e) {
        if (e.titulo) x.titulo = bi(x.titulo, e.titulo);
        if (e.descripcion && x.descripcion) x.descripcion = bi(x.descripcion, e.descripcion);
        if (e.contenido) x.contenidoEn = e.contenido;
        if (e.orden && x.hook) x.hook = Object.assign({}, x.hook, { orden: e.orden });
        if (e.ordenCodex && x.hook && x.hook.codex) x.hook = Object.assign({}, x.hook, { codex: Object.assign({}, x.hook.codex, { orden: e.ordenCodex }) });
        if (e.programa && x.programa) x.programa = Object.assign({}, x.programa, e.programa);
        if (e.aplicabilidad && x.aplicabilidad) x.aplicabilidad = bi(x.aplicabilidad, e.aplicabilidad);
        if (e.motivoExcepcion && x.decision && x.decision.excepcion && x.decision.excepcion.motivo)
          x.decision = Object.assign({}, x.decision, { excepcion: Object.assign({}, x.decision.excepcion, { motivo: bi(x.decision.excepcion.motivo, e.motivoExcepcion) }) });
      }
      if (x.grupo && t.grupos && t.grupos[x.grupo]) x.grupoEn = t.grupos[x.grupo];
    });
    if (t.arranque && c.arranque && t.arranque.frases.length === c.arranque.frases.length) c.arranque.frasesEn = t.arranque.frases;
    (c.cambios || []).forEach(function (x) {
      var e = (t.cambios || []).filter(function (y) { return y.version === x.version && y.fecha === x.fecha; })[0];
      if (!e) return;
      if (e.que && x.que) x.que = bi(x.que, e.que);
      if (e.iteracion) x.iteracionEn = e.iteracion;
    });
    return c;
  }
  var pideIngles = idioma === 'en'
    ? fetch('catalogo-en.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    : Promise.resolve(null);

  fetch('catalogo.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (catalogo) {
      var mal = comprueba(catalogo);
      if (mal) { falla('loadFormat', mal); return null; }
      return pideIngles.then(function (t) {
        try { return juntaIngles(catalogo, t); } catch (e) { if (window.console) console.error(e); return catalogo; }
      });
    })
    .then(function (catalogo) {
      if (!catalogo) return;
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { arranca(catalogo); });
      else arranca(catalogo);
    })
    .catch(function (e) { falla('loadFail', e && e.message ? e.message : String(e)); });
}());
