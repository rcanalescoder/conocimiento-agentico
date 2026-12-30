// Conocimiento agéntico de hardMent: idioma, cifras, descargas y botones de copiar.
(function () {
  'use strict';
  const CLAVE = 'catalogosdd-idioma';
  const TX = window.TEXTOS || { es: {}, en: {} };
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  function idiomaInicial() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'es' || q === 'en') {
      // Al entrar con ?lang= se guarda: el siguiente salto a otra pieza lo recupera.
      return q;
    }
    try { const g = localStorage.getItem(CLAVE); if (g === 'es' || g === 'en') return g; } catch (e) { /* sin almacenamiento */ }
    const ls = navigator.languages || [navigator.language || 'es'];
    for (const l of ls) { const c = String(l).slice(0, 2).toLowerCase(); if (c === 'es') return 'es'; if (c === 'en') return 'en'; }
    return 'es';
  }
  const L = idiomaInicial();
  // Las visitas directas antiguas llegan a la colección. Se respetan los marcadores de un vídeo concreto.
  const videoteca = (L === 'en' ? '/en' : '') + '/redes.html#sdd';
  if (location.pathname === '/conocimiento-agentico/videos.html' && !location.hash) {
    location.replace(videoteca);
    return;
  }

  const T = k => { const s = TX[L] && TX[L][k]; return s !== undefined ? s : (TX.es[k] !== undefined ? TX.es[k] : ''); };
  const loc = () => (L === 'en' ? 'en-GB' : 'es-ES');

  let cifras = null;
  let huellas = {};

  function pintaCifras() {
    if (!cifras) return;
    $$('[data-cifra]').forEach(el => {
      const v = cifras[el.getAttribute('data-cifra')];
      if (typeof v === 'number') el.textContent = v.toLocaleString(loc());
    });
  }
  function tamano(b) {
    if (typeof b !== 'number') return '';
    if (b < 1024) return b + ' B';
    if (b < 1048576) return (b / 1024).toLocaleString(loc(), { maximumFractionDigits: 1 }) + ' KB';
    return (b / 1048576).toLocaleString(loc(), { maximumFractionDigits: 1 }) + ' MB';
  }
  function fecha(f) {
    const d = new Date(f + 'T12:00:00');
    return isNaN(d) ? f : d.toLocaleDateString(loc(), { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function pintaHuellas() {
    $$('[data-huella]').forEach(el => {
      const h = huellas[el.getAttribute('data-huella')];
      if (!h) return;
      const c = el.getAttribute('data-campo');
      let v = '';
      if (c === 'version') v = h.version;
      else if (c === 'fecha') v = fecha(h.fecha);
      else if (c === 'json-bytes') v = tamano((h['catalogo.json'] || {}).bytes);
      else if (c === 'zip-bytes') v = tamano((h['catalogo.zip'] || {}).bytes);
      else if (c === 'json-sha') v = (h['catalogo.json'] || {}).sha256;
      else if (c === 'json-sha-corta') v = ((h['catalogo.json'] || {}).sha256 || '').slice(0, 12);
      else if (c === 'zip-sha') v = (h['catalogo.zip'] || {}).sha256;
      if (v) el.textContent = v;
    });
  }

  function pinta() {
    document.documentElement.lang = L;
    $$('[data-t]').forEach(el => { const s = TX[L] && TX[L][el.getAttribute('data-t')]; if (s !== undefined) el.innerHTML = s; });
    $$('[data-t-label]').forEach(el => { const s = T(el.getAttribute('data-t-label')); if (s) { el.setAttribute('aria-label', s); el.setAttribute('title', s); if (el.tagName === 'IMG') el.setAttribute('alt', s); } });
    const t = document.querySelector('title[data-t]'); if (t) document.title = t.textContent;
    // Imágenes con versión inglesa (capturas y miniaturas): en el HTML va la castellana.
    if (L === 'en') {
      $$('img[data-src-en]').forEach(i => { i.src = i.getAttribute('data-src-en'); });
      $$('source[data-srcset-en]').forEach(f => { f.srcset = f.getAttribute('data-srcset-en'); });
      $$('a[data-destino-en]').forEach(a => { a.setAttribute('href', a.getAttribute('data-destino-en')); });
    }
    // Los enlaces a otras páginas (de esta pieza o de las otras) llevan el idioma actual. En el HTML ya tienen su destino
    // en castellano, sin parámetros, así que sin JavaScript se sale igualmente. Va después de escribir los textos,
    // porque algunos llevan enlaces dentro.
    $$('a[href]').forEach(a => {
      const h = a.getAttribute('href');
      if (h === 'videos.html') { a.href = videoteca; return; }
      if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(h)) return;
      const i = h.indexOf('#'), base = i < 0 ? h : h.slice(0, i), frag = i < 0 ? '' : h.slice(i);
      const j = base.indexOf('?'), ruta = j < 0 ? base : base.slice(0, j);
      if (!(ruta === '' || ruta.endsWith('/') || ruta.endsWith('.html'))) return;
      const p = new URLSearchParams(j < 0 ? '' : base.slice(j + 1)); p.set('lang', L);
      a.setAttribute('href', ruta + '?' + p.toString() + frag);
    });
    pintaCifras(); pintaHuellas();
  }

  function aviso(txt) { const e = document.querySelector('[data-estado]'); if (e) e.textContent = txt; }
  function copiaTexto(txt) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(txt);
    return new Promise((ok, ko) => {
      const a = document.createElement('textarea'); a.value = txt; a.setAttribute('readonly', ''); a.className = 'oculto';
      document.body.appendChild(a); a.select();
      try { document.execCommand('copy') ? ok() : ko(); } catch (e) { ko(e); } finally { a.remove(); }
    });
  }
  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-copiar]');
    if (!b) return;
    const fuente = b.closest('.bloque').querySelector('[data-copiable]');
    copiaTexto(fuente.textContent.trim()).then(() => {
      b.textContent = T('common.copied'); aviso(T('common.copied'));
      setTimeout(() => { b.textContent = T('common.copy'); }, 1800);
    }).catch(() => { aviso(T('common.copyFail')); });
  });

  // lecturas de los ficheros publicados: si fallan (por ejemplo, abierto desde el disco), quedan los textos por defecto
  function leer(url) { return fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  if (document.querySelector('[data-cifra]')) {
    leer('descargas/general/catalogo.json').then(c => { cifras = c.cifras || null; pintaCifras(); }).catch(() => {});
  }
  if (document.querySelector('[data-huella]')) {
    ['general', 'equipo'].forEach(id => leer('descargas/' + id + '/huellas.json').then(h => { huellas[id] = h; pintaHuellas(); }).catch(() => {}));
  }
  pinta();

  // Un enlace a una ficha de ADR (#adr-005) abre su desplegable: sin esto el destino quedaría dentro de un <details> cerrado.
  function abreFicha() {
    const id = decodeURIComponent(location.hash.slice(1));
    const ficha = id && document.getElementById(id);
    const d = /^adr-\d{3}$/.test(id) && ficha && (ficha.closest('details') || ficha.querySelector('details')); // solo las anclas de ficha
    if (d) { d.open = true; ficha.scrollIntoView(); }
  }
  window.addEventListener('hashchange', abreFicha);
  abreFicha();

  // Descargas atadas al aviso legal: mientras la casilla «He leído y acepto el aviso legal» no esté marcada, los enlaces de
  // descarga no llevan destino (aria-disabled). Sin JavaScript funcionan, con el aviso justo encima. La casilla nunca viene
  // marcada: hay que marcarla en cada visita.
  const casilla = document.querySelector('[data-acepto-aviso]');
  if (casilla) {
    const enlaces = $$('a[data-descarga]');
    const estado = document.querySelector('[data-aceptar-estado]');
    enlaces.forEach(a => { a.setAttribute('data-href', a.getAttribute('href')); });
    const HECHO = T('descargas.aceptarHecho'), PENDIENTE = T('descargas.aceptarPendiente'), FALTA = T('descargas.aceptarFalta');
    const aplica = (anunciar) => {
      const si = casilla.checked;
      enlaces.forEach(a => {
        if (si) { a.setAttribute('href', a.getAttribute('data-href')); a.removeAttribute('aria-disabled'); }
        else { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); }
        a.classList.toggle('descarga--bloqueada', !si);
        if (si) a.removeAttribute('title'); else a.setAttribute('title', FALTA);
      });
      if (estado) estado.textContent = si ? HECHO : PENDIENTE;
      if (anunciar) aviso(si ? HECHO : PENDIENTE);
    };
    casilla.checked = false;
    aplica(false);
    casilla.addEventListener('change', () => aplica(true));
    // Un clic en una descarga desactivada lleva a la casilla y dice qué falta.
    document.addEventListener('click', ev => {
      const a = ev.target.closest('a[data-descarga][aria-disabled="true"]');
      if (!a) return;
      ev.preventDefault();
      if (estado) estado.textContent = FALTA;
      casilla.focus();
      casilla.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
  }

  // Vídeos: cada miniatura es local y YouTube (youtube-nocookie) solo se carga cuando la persona lo autoriza en el diálogo,
  // que es uno solo para toda la página. Hay un único reproductor activo: al activar otro vídeo se retira el anterior.
  // No se guarda ninguna preferencia: la autorización vale para ese vídeo y esta visita.
  const bloques = $$('[data-video]');
  const dialogo = document.querySelector('[data-video-dialogo]');
  if (bloques.length && dialogo && typeof dialogo.showModal === 'function') {
    let pendiente = null;
    const parte = (b, sel) => b.querySelector(sel);
    const descargar = (b) => {
      const f = parte(b, '.video__pantalla iframe'); if (f) f.remove();
      parte(b, '[data-video-quitar]').hidden = true;
      parte(b, '.video__pantalla').classList.remove('video__pantalla--activa');
    };
    const todos = () => bloques.forEach(descargar);
    const idDe = b => b.getAttribute(L === 'en' ? 'data-video-en' : 'data-video-es') || '';
    const tituloDe = b => b.getAttribute(L === 'en' ? 'data-video-titulo-en' : 'data-video-titulo') || ((b.querySelector('#video-t') || {}).textContent || '');
    bloques.forEach(b => {
      const id = idDe(b);
      if (!/^[\w-]{11}$/.test(id)) return;
      const play = parte(b, '[data-video-play]'), quitar = parte(b, '[data-video-quitar]'), estado = parte(b, '[data-video-estado]'), enlace = parte(b, '[data-video-enlace]');
      if (enlace) enlace.href = 'https://www.youtube.com/watch?v=' + id;
      play.hidden = false;
      play.addEventListener('click', () => { pendiente = b; dialogo.showModal(); });
      quitar.addEventListener('click', () => { descargar(b); estado.textContent = T('video.desactivado'); play.focus({ preventScroll: true }); });
    });
    dialogo.querySelector('[data-video-rechazar]').addEventListener('click', () => { pendiente = null; dialogo.close(); });
    dialogo.querySelector('[data-video-aceptar]').addEventListener('click', () => {
      dialogo.close();
      const b = pendiente; pendiente = null;
      if (!b) return;
      todos();
      const f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + idDe(b) + '?autoplay=1&playsinline=1&rel=0';
      f.title = tituloDe(b);
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      parte(b, '.video__pantalla').append(f);
      parte(b, '.video__pantalla').classList.add('video__pantalla--activa');
      parte(b, '[data-video-quitar]').hidden = false;
      parte(b, '[data-video-estado]').textContent = T('video.activado');
      f.focus({ preventScroll: true });
    });
    // No restaurar un reproductor activo desde la caché de atrás/adelante.
    window.addEventListener('pagehide', () => { todos(); if (dialogo.open) dialogo.close(); bloques.forEach(b => { parte(b, '[data-video-estado]').textContent = ''; }); });
  }
})();
