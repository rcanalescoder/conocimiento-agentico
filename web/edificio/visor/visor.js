// La página «Visor»: la galería de capturas con su explicación al lado, de dónde sale lo que se ve, qué contiene vista.json
// y cómo usar el visor en un proyecto propio. Todo lo que se pinta sale de visor-datos.js, que genera build/visor-pagina.mjs.
(function () {
  'use strict';
  const D = window.VISOR_PAGINA;
  const L = (function () {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'es' || q === 'en') return q;
    try { const g = localStorage.getItem('catalogosdd-idioma'); if (g === 'es' || g === 'en') return g; } catch (e) { /* sin almacenamiento */ }
    for (const l of navigator.languages || []) { const c = String(l).slice(0, 2).toLowerCase(); if (c === 'es' || c === 'en') return c; }
    return 'es';
  })();
  const raiz = document.querySelector('[data-visor]');
  if (!raiz || !D || !D[L]) return;
  const P = D[L], T = P.textos, G = T.galeria, U = T.usa, C = T.contenido, O = T.origen;
  const ESCENAS = P.escenas;

  // ---------- utilidades ----------
  function h(tag, at, ...hijos) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(at || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
    }
    for (const x of hijos.flat(4)) if (x !== null && x !== undefined && x !== false) e.append(x);
    return e;
  }
  const conIdioma = href => (/^(\.\.\/|\.\/)/.test(href) ? href + (href.includes('?') ? '&' : '?') + 'lang=' + L : href);
  // `código`, **negrita** y [[destino|texto]]
  function linea(t) {
    return String(t).split(/(`[^`]+`|\*\*[^*]+\*\*|\[\[[^\]]+\]\])/).map((p, i) => {
      if (i % 2 === 0) return p;
      if (p.startsWith('`')) return h('code', null, p.slice(1, -1));
      if (p.startsWith('**')) return h('strong', null, p.slice(2, -2));
      const [dest, txt] = p.slice(2, -2).split('|');
      return h('a', { href: conIdioma(dest) }, txt);
    });
  }
  const parrafo = t => h('p', null, linea(t));
  const visorUrl = hash => 'app/?lang=' + L + (hash ? '#' + hash : '');
  const kb = n => (n >= 1048576 ? (n / 1048576).toLocaleString(L, { maximumFractionDigits: 1 }) + ' MB' : Math.max(1, Math.round(n / 1024)).toLocaleString(L) + ' KB');

  // ---------- copiar ----------
  const avisoNodo = document.querySelector('[data-aviso]');
  let avisoReloj = null;
  function aviso(m) {
    if (!avisoNodo) return;
    avisoNodo.textContent = m; avisoNodo.classList.add('aviso-copia--visible');
    clearTimeout(avisoReloj); avisoReloj = setTimeout(() => avisoNodo.classList.remove('aviso-copia--visible'), 3200);
  }
  async function copia(texto, msg) {
    try { await navigator.clipboard.writeText(texto); aviso(msg); }
    catch (e) {
      const ta = h('textarea', { class: 'oculto', 'aria-hidden': 'true' }); ta.value = texto; document.body.append(ta); ta.select();
      try { document.execCommand('copy'); aviso(msg); } catch (e2) { aviso(U.copiaFallo); }
      ta.remove();
    }
  }

  // ---------- cabecera ----------
  document.documentElement.lang = L; document.title = T.pagina;
  document.querySelectorAll('[data-t]').forEach(e => { if (T[e.getAttribute('data-t')]) e.textContent = T[e.getAttribute('data-t')]; });
  document.querySelectorAll('[data-t-label]').forEach(e => e.setAttribute('aria-label', T[e.getAttribute('data-t-label')]));
  document.querySelectorAll('[data-idioma]').forEach(a => a.setAttribute('href', a.getAttribute('href') + '?lang=' + L));
  document.querySelector('.local__cab').append(
    h('span', { class: 'idiomas', role: 'group', 'aria-label': T.idioma },
      ['es', 'en'].map(x => h('a', { href: '?lang=' + x + location.hash, lang: x, 'aria-current': x === L ? 'true' : null }, x.toUpperCase()))));

  // ---------- galería ----------
  // ?captura=3 abre la galería en esa captura
  let actual = Math.max(0, Math.min(ESCENAS.length - 1, (parseInt(new URLSearchParams(location.search).get('captura'), 10) || 1) - 1));
  const cuenta = h('span', { class: 'galeria__cuenta', 'aria-hidden': 'true' });
  const escena = h('div', { class: 'galeria__escena' });
  const tira = h('ul', { class: 'galeria__tira', 'aria-label': G.miniaturas });
  const vivo = h('p', { class: 'oculto', role: 'status', 'aria-live': 'polite' });
  let marcasVisibles = true;
  const dialogo = h('dialog', { class: 'ampliacion', 'aria-label': G.ampliar });
  const dlgTitulo = h('span'), dlgLienzo = h('div', { class: 'ampliacion__lienzo' }), dlgTexto = h('div', { class: 'ampliacion__texto' });
  const dlgImg = h('img', { alt: '', width: 2400, height: 1425 });
  dlgLienzo.append(dlgImg);
  dlgLienzo.addEventListener('click', () => dlgLienzo.classList.toggle('es-grande'));
  dialogo.append(
    h('div', { class: 'ampliacion__cab' }, dlgTitulo, h('button', { type: 'button', class: 'vmini', onclick: () => dialogo.close() }, G.cerrar)),
    dlgLienzo, dlgTexto);
  dialogo.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight') ir(actual + 1); else if (ev.key === 'ArrowLeft') ir(actual - 1); });
  dialogo.addEventListener('click', ev => { if (ev.target === dialogo) dialogo.close(); });

  function activar(n, on) {
    escena.querySelectorAll(`[data-marca="${n}"]`).forEach(e => e.classList.toggle('es-activa', on));
  }
  function textoDe(e) {
    return [h('h3', null, e.titulo), e.texto.map(parrafo),
      h('ol', { class: 'galeria__marcas' }, e.marcas.map(m => h('li', { 'data-marca': m.n, onmouseenter: () => activar(m.n, true), onmouseleave: () => activar(m.n, false) },
        h('span', { class: 'n', 'aria-hidden': 'true' }, String(m.n)), h('span', null, linea(m.texto)))))];
  }
  function pintar() {
    const e = ESCENAS[actual];
    cuenta.textContent = G.cuenta.replace('{n}', actual + 1).replace('{t}', ESCENAS.length);
    const img = h('img', { src: `capturas/${e.id}.webp`, width: 2400, height: 1425, alt: e.alt, decoding: 'async' });
    const lienzo = h('div', { class: 'galeria__imagen', 'data-marcas': marcasVisibles ? 'si' : 'no' },
      img,
      h('button', { type: 'button', class: 'galeria__ampliar', 'aria-label': G.ampliar + ': ' + e.titulo, onclick: ampliar }),
      e.marcas.map(m => h('div', { class: 'marca', 'data-marca': m.n, 'data-x': m.x, 'data-y': m.y, 'data-w': m.w, 'data-h': m.h },
        h('span', { class: 'marca__zona' }),
        h('button', { type: 'button', class: 'marca__num', 'aria-label': `${m.n}: ${m.texto}`, onmouseenter: () => activar(m.n, true), onmouseleave: () => activar(m.n, false), onfocus: () => activar(m.n, true), onblur: () => activar(m.n, false) }, String(m.n)))));
    const marco = h('figure', { class: 'galeria__marco' }, lienzo,
      h('div', { class: 'galeria__pie' },
        h('p', null, G.captura),
        h('button', { type: 'button', class: 'vmini', 'aria-pressed': marcasVisibles ? 'true' : 'false', title: G.marcasAyuda, onclick: () => { marcasVisibles = !marcasVisibles; pintar(); } }, G.marcas)));
    const texto = h('div', { class: 'galeria__texto' }, textoDe(e),
      h('div', { class: 'galeria__enlaces' },
        h('button', { type: 'button', class: 'vmini', onclick: ampliar }, G.ampliar),
        h('a', { class: 'vmini', href: visorUrl(e.visor) }, G.abrirAqui)));
    escena.replaceChildren(marco, texto);
    medirZonas(lienzo);
    tira.querySelectorAll('button').forEach((b, i) => { if (i === actual) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    vivo.textContent = `${G.cuenta.replace('{n}', actual + 1).replace('{t}', ESCENAS.length)}: ${e.titulo}`;
  }
  // el recuadro de cada zona se dimensiona con el tamaño real de la imagen, que cambia con la ventana
  function medirZonas(lienzo) {
    const f = () => { lienzo.style.setProperty('--ancho-img', lienzo.clientWidth + 'px'); lienzo.style.setProperty('--alto-img', lienzo.clientHeight + 'px'); };
    // la política de contenido de la página no admite estilos escritos en el HTML: se ponen por el modelo de estilos
    lienzo.querySelectorAll('.marca').forEach(m => {
      m.style.left = m.dataset.x + '%'; m.style.top = m.dataset.y + '%';
      const z = m.firstChild; z.style.width = m.dataset.w + 'cqw'; z.style.height = m.dataset.h + 'cqh';
      // el número va en la esquina superior derecha de la zona, o en la izquierda si la zona llega al borde de la imagen
      if (+m.dataset.x + +m.dataset.w < 95) m.lastChild.style.left = m.dataset.w + 'cqw';
    });
    f();
    if (window.ResizeObserver) new ResizeObserver(f).observe(lienzo);
  }
  function ir(i) { actual = (i + ESCENAS.length) % ESCENAS.length; pintar(); if (dialogo.open) llenarDialogo(); }
  function llenarDialogo() {
    const e = ESCENAS[actual];
    dlgTitulo.textContent = `${G.cuenta.replace('{n}', actual + 1).replace('{t}', ESCENAS.length)} · ${e.titulo}`;
    dlgImg.src = `capturas/${e.id}.webp`; dlgImg.alt = e.alt;
    dlgTexto.replaceChildren(...textoDe(e).flat(2), h('p', { class: 'ampliacion__pista' }, G.zoom));
    dlgLienzo.classList.remove('es-grande'); dlgLienzo.scrollTo(0, 0);
  }
  function ampliar() { llenarDialogo(); if (!dialogo.open) dialogo.showModal(); }

  ESCENAS.forEach((e, i) => tira.append(h('li', null,
    h('button', { type: 'button', class: 'mini', onclick: () => ir(i) }, h('img', { src: `capturas/${e.id}.webp`, alt: '', width: 400, height: 238, loading: 'lazy' }), h('span', null, `${i + 1}. ${e.corto}`)))));
  const galeria = h('section', { class: 'vseccion galeria', 'aria-label': G.etiqueta, id: 'galeria', tabindex: -1 },
    h('div', { class: 'galeria__cab' }, h('h2', null, G.titulo), cuenta),
    escena,
    h('div', { class: 'galeria__mandos' }, tira,
      h('div', { class: 'galeria__nav' },
        h('button', { type: 'button', class: 'vboton-sec', onclick: () => ir(actual - 1) }, '← ' + G.anterior),
        h('button', { type: 'button', class: 'vboton-sec', onclick: () => ir(actual + 1) }, G.siguiente + ' →'))),
    vivo,
    h('div', { class: 'galeria__nota' }, h('p', null, G.nota),
      h('div', { class: 'vacciones' },
        h('a', { class: 'vboton', href: visorUrl('caso=' + P.casoPrincipal) }, G.boton),
        h('a', { class: 'vboton-sec', href: visorUrl('caso=' + P.casoOtro) }, G.botonSec))));
  galeria.addEventListener('keydown', ev => {
    if (ev.target.closest('dialog') || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    if (ev.key === 'ArrowRight') { ev.preventDefault(); ir(actual + 1); } else if (ev.key === 'ArrowLeft') { ev.preventDefault(); ir(actual - 1); }
  });

  // ---------- origen ----------
  const origen = h('section', { class: 'vseccion', id: 'origen' },
    h('div', { class: 'dos-col' },
      h('div', null, h('h2', null, O.titulo), O.parrafos.map(parrafo)),
      h('div', null, h('h3', { id: 'falta' }, O.faltaTitulo), O.falta.map(parrafo))));

  // ---------- contenido de vista.json ----------
  const tabla = (cab, filas, cls) => h('div', { class: 'vtabla-marco' }, h('table', { class: 'vtabla' + (cls ? ' ' + cls : '') },
    h('thead', null, h('tr', null, cab.map(c => h('th', { scope: 'col' }, c)))),
    h('tbody', null, filas.map(f => h('tr', null, f.map((c, i) => h(i === 0 ? 'th' : 'td', i === 0 ? { scope: 'row' } : { 'data-r': cab[i] }, c)))))));
  const contenido = h('section', { class: 'vseccion', id: 'contenido-json' },
    h('h2', { id: 'contenido' }, C.titulo), parrafo(C.intro),
    tabla(C.cabecera, C.secciones.map(([k, v]) => [h('code', null, k), v]), 'vtabla--fichas'),
    h('div', { class: 'dos-col' },
      h('div', null, h('h3', null, C.procedenciaTitulo), parrafo(C.procedenciaTexto),
        tabla(C.procedenciaCabecera, C.procedencia.map(([k, v]) => [h('span', { class: 'prov' }, k), v]))),
      h('div', null, h('h3', null, C.nivelesTitulo), parrafo(C.nivelesTexto), tabla(C.nivelesCabecera, C.niveles, 'vtabla--fichas'))));

  // ---------- úsalo en tu proyecto ----------
  const F = Object.fromEntries(D.ficheros.map(f => [f.id, f]));
  const dir = f => `descargas/${f.nombre}`;
  const abs = f => `${D.origen}/${dir(f)}`;
  const acciones = f => {
    const a = [];
    if (f.id === 'contrato') a.push(h('a', { class: 'vmini', href: dir(f) }, U.leer));
    if (f.id.startsWith('ejemplo-')) a.push(h('a', { class: 'vmini', href: visorUrl('caso=' + f.nombre.replace('.vista.json', '')) }, U.abrirEjemplo));
    a.push(h('a', { class: 'vmini', href: dir(f), download: f.nombre }, U.descargar));
    a.push(h('button', { type: 'button', class: 'vmini', onclick: () => copia(abs(f), U.enlaceCopiado) }, U.copiarEnlace));
    return h('div', { class: 'acc' }, a);
  };
  const ficheros = ['extractor', 'contrato', 'esquema', 'ejemplo-es', 'ejemplo-en'].map(id => F[id]);
  const peticionTexto = P.peticion.join('\n\n');
  const usa = h('section', { class: 'vseccion', id: 'usalo' },
    h('h2', null, U.titulo), parrafo(U.intro),
    h('div', { class: 'caminos' },
      h('div', { class: 'camino' }, h('h3', null, U.tengoTitulo), U.tengo.map(parrafo),
        h('div', { class: 'vacciones' },
          h('a', { class: 'vboton', href: visorUrl('') }, U.abrir),
          h('a', { class: 'vboton-sec', href: visorUrl('caso=' + P.casoPrincipal) }, U.abrirEjemplo1),
          h('a', { class: 'vboton-sec', href: visorUrl('caso=' + P.casoOtro) }, U.abrirEjemplo2))),
      h('div', { class: 'camino' }, h('h3', null, U.noTengoTitulo), U.noTengo.map(parrafo),
        h('div', { class: 'peticion', id: 'peticion' },
          h('div', { class: 'peticion__cab' },
            h('h4', null, U.peticionTitulo, h('span', { class: 'etiqueta-borrador' }, U.borrador)),
            h('button', { type: 'button', class: 'vboton-copiar', onclick: () => copia(peticionTexto, U.copiado) }, U.copiar)),
          h('div', { class: 'peticion__texto', role: 'group', 'aria-label': U.peticionTitulo }, P.peticion.map(t => h('p', null, linea(t)))),
          h('p', { class: 'peticion__nota' }, linea(U.borradorNota))))),
    h('h3', { id: 'ficheros' }, U.ficherosTitulo),
    tabla(U.ficherosCabecera, ficheros.map(f => {
      const [nombre, para] = U.ficheros[f.id];
      return [h('span', null, nombre, ' ', h('code', null, f.nombre)), linea(para), h('span', { class: 'num' }, kb(f.bytes)), h('code', null, f.huella), acciones(f)];
    }), 'vtabla--fichas'),
    h('p', { class: 'aviso-sensible' }, linea(U.aviso)),
    h('p', { class: 'limite' }, U.limite));
  // las filas de la tabla de ficheros llevan el tamaño y la huella como celdas de datos
  usa.querySelectorAll('.vtabla--fichas tbody tr').forEach(tr => { const c = tr.children; if (c[2]) c[2].classList.add('num'); if (c[3]) c[3].classList.add('num'); });

  raiz.append(galeria, origen, contenido, usa, dialogo);
  pintar();
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
})();
