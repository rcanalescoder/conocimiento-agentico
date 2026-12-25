// La petición de inicio, explicada. Todo lo que se pinta sale de arranque-datos.js, que genera
// build/arranque-pagina.mjs desde la petición publicada, el catálogo y el modelo del proyecto.
(function () {
  'use strict';
  const D = window.ARRANQUE;
  const L = (function () {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'es' || q === 'en') return q;
    try { const g = localStorage.getItem('catalogosdd-idioma'); if (g === 'es' || g === 'en') return g; } catch (e) { /* sin almacenamiento */ }
    for (const l of navigator.languages || []) { const c = String(l).slice(0, 2).toLowerCase(); if (c === 'es' || c === 'en') return c; }
    return 'es';
  })();
  const raiz = document.querySelector('[data-arranque]');
  if (!raiz || !D || !D[L]) return;
  const A = D[L], T = A.textos;
  const catalogo = frag => `../?lang=${L}#/${frag}`;
  const BLOQUES = A.bloques, PORN = new Map(BLOQUES.map(b => [b.n, b]));
  const CAPITULO = new Map(D.capitulos.map((c, i) => [c.id, { ...c, ...A.capitulos[i] }]));
  const dos = n => String(n).padStart(2, '0');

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
  const SUST = { version: D.version, modelo: D.modelo, bloques: BLOQUES.length, capitulos: D.capitulos.length };
  const sustituir = t => String(t).replace(/\{([a-z]+)\}/g, (todo, k) => (SUST[k] !== undefined ? String(SUST[k]) : todo));
  // `código`, **negrita** y las piezas del catálogo citadas en la prosa (H-02 en naranja, P-071 en verde), que llevan a su ficha
  function linea(t) {
    // un texto puede ir por partes, y una parte puede cambiar con la herramienta: { claude, codex }
    if (Array.isArray(t)) return t.map((x, i) => (i ? [' ', linea(x)] : linea(x)));
    if (t && typeof t === 'object') return ['claude', 'codex'].map(k => h('span', { class: 'segun', 'data-herr': k }, h('span', { class: 'segun__t' }, T.herramientas[k] + ': '), linea(t[k])));
    return sustituir(t).split(/(`[^`]+`|\*\*[^*]+\*\*|\b(?:P-\d{3}|H-\d{2})\b)/).map((p, i) => {
      if (i % 2 === 0) return p;
      if (p.startsWith('`')) return h('code', null, p.slice(1, -1));
      if (p.startsWith('**')) return h('strong', null, p.slice(2, -2));
      return h('a', { class: 'chip chip--' + (p[0] === 'P' ? 'peticion' : 'hook'), href: catalogo((p[0] === 'P' ? 'p/' : 'h/') + p) }, p);
    });
  }
  const p = (t, cls) => h('p', { class: cls }, linea(t));
  // El texto de una parte, seguido, con lo que ya pedía el libro (verde) y lo añadido (negro). Un salto de línea tras cada
  // frase para leerlo mejor; los saltos son solo de presentación y no entran en lo que se copia.
  function textoMarcado(x) {
    const tiradas = []; let pos = 0;
    for (const [de, n] of x.marcas) { tiradas.push([de, x.texto.slice(pos, pos + n)]); pos += n; }
    const cortes = new Set([...x.texto.matchAll(/[.?!]\s+(?=[A-ZÁÉÍÓÚÑ¿«(])/g)].map(m => m.index + m[0].length));
    const lineas = [[]]; pos = 0;
    for (const [de, t] of tiradas) {
      let ini = 0;
      for (let i = 0; i < t.length; i++) if (cortes.has(pos + i + 1)) { lineas.at(-1).push([de, t.slice(ini, i + 1)]); lineas.push([]); ini = i + 1; }
      if (ini < t.length) lineas.at(-1).push([de, t.slice(ini)]);
      pos += t.length;
    }
    return h('p', { class: 'texto-peticion' }, lineas.filter(l => l.length).map(l => h('span', { class: 'linea' }, l.map(([de, t]) => h('span', { class: de ? 'es-anadido' : 'es-libro' }, t)))));
  }
  const leyendaColores = () => h('p', { class: 'clave-colores' }, h('span', { class: 'es-libro' }, T.leyendaLibro), h('span', { class: 'es-anadido' }, T.leyendaAnadido));
  const textoBloque = b => b.partes.map(x => x.texto).join(' ');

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
      try { document.execCommand('copy'); aviso(msg); } catch (e2) { aviso(T.copiaFallo); }
      ta.remove();
    }
  }
  const botonCopiarBreve = (cls) => h('button', { type: 'button', class: 'boton-copiar ' + (cls || ''), onclick: () => copia(A.breve.texto, T.copiado) }, T.copiarBreve);

  // ---------- textos fijos de la cabecera ----------
  document.documentElement.lang = L; document.title = T.pagina;
  document.querySelectorAll('[data-t]').forEach(e => { if (T[e.getAttribute('data-t')]) e.textContent = T[e.getAttribute('data-t')]; });
  document.querySelectorAll('[data-t-label]').forEach(e => e.setAttribute('aria-label', T[e.getAttribute('data-t-label')]));
  document.querySelectorAll('[data-idioma]').forEach(a => a.setAttribute('href', a.getAttribute('href') + '?lang=' + L));
  document.querySelector('.local__cab').append(
    h('span', { class: 'idiomas', role: 'group', 'aria-label': T.idioma },
      ['es', 'en'].map(x => h('a', { href: '?lang=' + x + location.hash, lang: x, 'aria-current': x === L ? 'true' : null }, x.toUpperCase()))));
  const meta = document.querySelector('[data-meta]');
  if (meta) meta.append(
    h('span', { class: 'sello sello--version' }, A.breve.pieza + ' · ' + T.version + ' ', h('strong', null, A.breve.version)),
    h('span', { class: 'sello sello--estado' }, T.estado),
    h('a', { class: 'sello', href: '/conocimiento-agentico/modelo-3-en-obras.html' }, T.modeloSello + ' ', h('strong', null, D.modelo + ' · ' + T.enObras)),
    h('span', { class: 'sello' }, T.catalogo + ' ', h('strong', null, D.catalogo))
  );

  // ---------- la herramienta elegida: filtra los ficheros que solo existen con una de ellas ----------
  let herramienta = 'claude';
  function eligeHerramienta(x) {
    herramienta = x;
    raiz.setAttribute('data-herramienta', x);
    document.querySelectorAll('[data-elige]').forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute('data-elige') === x)));
  }
  const selectorHerramienta = () => h('div', { class: 'herramientas herramientas--selector', role: 'group', 'aria-label': T.herramienta },
    h('span', { class: 'herramientas__t' }, T.herramienta), ['claude', 'codex', 'ambas'].map(x =>
      h('button', { type: 'button', class: 'conmutador', 'data-elige': x, 'aria-pressed': String(x === herramienta), onclick: () => eligeHerramienta(x) }, T.herramientas[x])));

  // ---------- piezas pequeñas: capacidades, piezas, ficheros y comprobaciones ----------
  const LETRA = { peticion: 'p', skill: 's', hook: 'h' };
  const capChip = id => { const c = A.capacidades[id]; return h('a', { class: 'chip chip--cap', href: catalogo('c/' + id), title: c.nombre }, h('span', { class: 'chip__id' }, id), ' ', c.nombre); };
  const piezaChip = id => {
    const x = A.piezas[id];
    return h('a', { class: 'chip chip--' + x.tipo, href: catalogo(LETRA[x.tipo] + '/' + id), title: (T[x.tipo] || '') + ' · ' + x.titulo },
      h('span', { class: 'chip__id' }, id), x.tipo !== 'skill' ? ' ' + x.titulo : null, x.propuesta ? h('span', { class: 'chip__estado' }, T.propuestaPieza) : null);
  };
  const herrDe = c => c.herramienta || null;
  const rutaChip = c => {
    const clase = 'chip chip--ruta' + (c.ruta.endsWith('/') ? ' chip--carpeta' : ' chip--fichero');
    // lo que el modelo todavía no recoge no está en el árbol: se nombra, sin enlace
    // un patrón lleva a su ejemplo: un fichero del proyecto de ejemplo y, si no lo hay, la primera nota o carpeta de esa entidad
    const destino = c.patron ? (A.arbol.find(n => n.entidad === c.entidad && n.clase === 'trabajo' && !n.carpeta) || A.arbol.find(n => n.entidad === c.entidad) || {}).ruta : c.ruta;
    return h('a', { class: clase + (c.origen === 'modelo' ? ' chip--modelo' : ''), title: T.origen[c.origen], href: destino ? '#nodo-' + destino : '#proyecto', 'data-herr': herrDe(c), 'data-solo': c.soloCodex ? 'codex' : null, onclick: ev => { if (destino) { ev.preventDefault(); irANodo(destino); } } },
      c.patron ? [h('span', { class: 'chip__entidad' }, c.nombre), ' ', h('code', null, c.ruta)] : h('code', null, c.ruta));
  };
  const COM = A.comprobaciones;
  const comEtiqueta = k => { const c = COM[k]; return h('span', { class: 'com com--' + c.tipo }, c.nombre, c.soloAvisa ? h('span', { class: 'com__extra' }, T.soloAvisa) : null, c.tipo === 'remota' ? h('span', { class: 'com__extra' }, T.cuandoActives) : null); };
  function comFicha(k) {
    const c = COM[k];
    const filas = [['quien', c.quien], ['cuando', c.cuando], ['evidencia', c.evidencia], ['activar', c.activar], ['limite', c.limite]].filter(f => f[1]);
    return h('details', { class: 'comficha comficha--' + c.tipo },
      h('summary', null, comEtiqueta(k), h('span', { class: 'comficha__tipo' }, T.tipos[c.tipo])),
      h('dl', null, filas.map(([t, v]) => [h('dt', null, T[t]), h('dd', null, linea(v))])));
  }

  // ---------- el recorrido de un bloque: frase → lo que deja en el proyecto → comprobación; el catálogo, aparte ----------
  function recorrido(b) {
    let activa = null;
    const filas = [];
    const nodo = (clave, cls, contenido, herr, titulo, solo) => h('button', { type: 'button', class: 'rc__nodo ' + cls, 'data-clave': clave, 'data-herr': herr || null, 'data-solo': solo || null, title: titulo || null, onclick: () => marca(clave) }, contenido);
    function marca(clave) {
      activa = activa === clave ? null : clave;
      for (const [f, claves] of filas) f.classList.toggle('rc__fila--apagada', !!activa && !claves.includes(activa));
      caja.querySelectorAll('.rc__nodo').forEach(n => n.classList.toggle('rc__nodo--activo', !!activa && n.getAttribute('data-clave') === activa));
    }
    const vacio = t => h('span', { class: 'rc__vacio' }, t);
    const flecha = () => h('span', { class: 'rc__flecha', 'aria-hidden': 'true' });
    const col = (clase, nombre, ...dentro) => h('div', { class: 'rc__celda rc__celda--' + clase, 'data-col': nombre }, dentro);
    const cab = h('div', { class: 'rc__cab', 'aria-hidden': 'true' }, h('span', null, T.columnas.frase), h('span'), h('span', null, T.columnas.fichero), h('span'), h('span', null, T.columnas.comprobacion), h('span', { class: 'rc__cab-catalogo' }, T.columnas.catalogo));
    // qué cubre la pieza y qué añade la petición (en una alternativa: qué hace y en qué se diferencia)
    // se despliega bajo demanda, para que la columna del catálogo no se alargue
    const repartoDe = (x, id, rel) => x.reparto && x.reparto[id] ? h('details', { class: 'rc__reparto' },
      h('summary', null, rel === 'alternativa' ? T.reparto.verAlt : T.reparto.ver),
      h('span', null, h('strong', null, (rel === 'alternativa' ? T.reparto.hace : T.reparto.cubre) + ': '), linea(x.reparto[id].cubre)), ' ',
      h('span', null, h('strong', null, (rel === 'alternativa' ? T.reparto.diferencia : T.reparto.anade) + ': '), linea(x.reparto[id].anade))) : null;
    // «También ayudan»: debajo de la frase, plegado, una línea por pieza y sin flechas
    const ayudanDe = x => h('div', { class: 'rc__ayudan' }, h('details', null,
      h('summary', null, T.ayudan.titulo.replace('{n}', String(x.ayudan.length))),
      h('ul', { class: 'rc__ayudan-lista', role: 'list' }, x.ayudan.map(y => h('li', null, piezaChip(y.id), y.alternativa ? h('span', { class: 'rc__rel' }, T.alternativa) : null, ' ', linea(y.texto))))));
    const piezaNodo = (id, rel) => nodo('p:' + id, 'rc__nodo--' + A.piezas[id].tipo + (rel === 'alternativa' ? ' rc__nodo--alternativa' : ''),
      [rel === 'alternativa' ? h('span', { class: 'rc__rel' }, T.alternativa) : null, h('span', { class: 'chip__id' }, id), A.piezas[id].tipo !== 'skill' ? ' ' + A.piezas[id].titulo : '']);
    const cuerpo = b.hilos.map((x, i) => {
      // un trozo tiene su propia clave: pulsarlo enciende solo su recorrido, no el de los otros trozos de la frase
      const fk = 'f:' + x.frase + (x.trozo ? ':' + i : '');
      const claves = [fk, ...x.caps.map(c => 'c:' + c), ...x.piezas.map(id => 'p:' + id), ...x.alternativas.map(id => 'p:' + id), ...x.crea.map(c => 'r:' + c.ruta), 'k:' + x.com].filter(Boolean);
      const catalogo = [...x.caps.map(c => nodo('c:' + c, 'rc__nodo--cap', [h('span', { class: 'chip__id' }, c), ' ', A.capacidades[c].nombre])),
        ...x.piezas.flatMap(id => [piezaNodo(id, 'amplia'), repartoDe(x, id, 'amplia')]), ...x.alternativas.flatMap(id => [piezaNodo(id, 'alternativa'), repartoDe(x, id, 'alternativa')])].filter(Boolean);
      const fila = h('div', { class: 'rc__fila' },
        col('frase', T.columnas.frase, nodo(fk, 'rc__nodo--frase', [h('span', { class: 'rc__n' }, String(x.frase)), x.trozo ? '… ' + x.texto + ' …' : x.texto], null, x.trozo ? T.trozo : null)), flecha(),
        col('fichero', T.columnas.fichero, x.crea.length ? x.crea.map(c => nodo('r:' + c.ruta, 'rc__nodo--ruta' + (c.entidad === 'decision' ? ' rc__nodo--adr' : '') + (c.origen === 'modelo' ? ' rc__nodo--modelo' : ''),
          [c.patron ? [h('span', { class: 'chip__entidad' }, c.nombre), ' ', h('code', null, c.ruta)] : h('code', null, c.ruta), c.origen !== 'peticion' ? h('span', { class: 'rc__origen' }, T.origen[c.origen]) : null], herrDe(c), null, c.soloCodex ? 'codex' : null)) : vacio(x.com === 'instruccion' ? T.porInstruccion : T.sinFichero)), flecha(),
        col('comprobacion', T.columnas.comprobacion, nodo('k:' + x.com, 'rc__nodo--com rc__nodo--' + COM[x.com].tipo, COM[x.com].nombre)),
        col('catalogo', T.columnas.catalogo, catalogo.length ? catalogo : vacio(x.ayudan ? T.sinCubre : T.sinCatalogo)));
      filas.push([fila, claves]);
      if (!x.ayudan) return fila;
      const ay = ayudanDe(x);
      filas.push([ay, claves]);
      return [fila, ay];
    });
    const caja = h('div', { class: 'rc', role: 'group', 'aria-label': T.recorridoDe.replace('{n}', dos(b.n)) }, cab, cuerpo, h('p', { class: 'pie rc__pista' }, T.recorridoPista));
    return caja;
  }

  // ---------- un bloque ----------
  const tarjetas = new Map();
  function tarjeta(b) {
    const capsIds = [...new Set(b.hilos.flatMap(x => x.caps))];
    const piezasIds = [...new Set(b.hilos.flatMap(x => x.piezas))];
    const alternativasIds = [...new Set(b.hilos.flatMap(x => x.alternativas))];
    const relaciones = b.hilos.flatMap(x => [...x.piezas.map(id => [x, id, 'amplia']), ...x.alternativas.map(id => [x, id, 'alternativa'])]);
    const reparto = ([x, id, r]) => h('li', { class: 'bp__reparto' + (r === 'alternativa' ? ' bp__reparto--alternativa' : '') }, h('details', null,
      h('summary', { class: 'bp__reparto-cab' }, h('span', { class: 'bp__reparto-frase', title: T.reparto.frase + ' ' + x.frase }, String(x.frase)), piezaChip(id), r === 'alternativa' ? h('span', { class: 'rc__rel' }, T.alternativa) : null),
      h('span', null, h('strong', null, (r === 'alternativa' ? T.reparto.hace : T.reparto.cubre) + ': '), linea(x.reparto[id].cubre)), ' ',
      h('span', null, h('strong', null, (r === 'alternativa' ? T.reparto.diferencia : T.reparto.anade) + ': '), linea(x.reparto[id].anade))));
    const ayudanIds = [...new Set(b.hilos.flatMap(x => (x.ayudan || []).map(y => y.id)))];
    const deja = o => b.crea.filter(c => c.origen === o);
    const coms = [...new Set(b.hilos.map(x => x.com))];
    const det = h('details', { class: 'bp__recorrido' }, h('summary', null, T.verRecorrido));
    det.addEventListener('toggle', () => { if (det.open && det.children.length === 1) det.append(recorrido(b)); });
    const rel = (t, ...dentro) => [h('dt', null, t), h('dd', null, dentro)];
    const fila = (tipo, titulo, contenido) => h('div', { class: 'bp__fila bp__fila--' + tipo }, rel(titulo, contenido));
    const art = h('article', { class: 'bp', id: 'bloque-' + b.id, 'aria-labelledby': 'bloque-' + b.id + '-t', 'data-n': String(b.n) },
      h('header', { class: 'bp__cab' },
        h('span', { class: 'bp__num' }, dos(b.n)),
        h('h4', { id: 'bloque-' + b.id + '-t' }, b.titulo),
        h('div', { class: 'bp__acciones' },
          h('button', { type: 'button', class: 'boton-copiar boton-copiar--bloque', onclick: () => copia(textoBloque(b), T.bloqueCopiado.replace('{n}', dos(b.n))) }, T.copiarBloque))),
      h('div', { class: 'bp__cuerpo' },
        h('div', null, h('h5', { class: 'bp__peticion' }, T.vistaLimpia),
          h('div', { class: 'bp__texto' }, b.partes.map(x => [x.titulo ? h('p', { class: 'bp__rotulo', 'aria-hidden': 'true' }, x.titulo) : null, textoMarcado(x)]))),
        h('div', { class: 'bp__explica' },
          h('h5', null, T.quePide), b.idea.map(t => p(t)),
          h('div', { class: 'ejemplo' }, h('h5', null, T.ejemplo), p(b.ejemplo)))),
      h('dl', { class: 'bp__rel' },
        fila('rutas', T.enElProyecto, b.crea.length ? ['peticion', 'modelo'].filter(o => deja(o).length).map(o =>
          h('div', { class: 'bp__deja bp__deja--' + o }, h('span', { class: 'bp__origen' }, T.origen[o]), h('span', { class: 'mchips' }, deja(o).map(rutaChip)))) : h('span', { class: 'pie' }, T.ningunFichero)),
        fila('pruebas', T.comprobacion, h('div', { class: 'comfichas' }, coms.map(comFicha))),
        fila('riesgo', T.siLoQuitas, p(b.siLoQuitas, 'bp__quitar'))),
      b.sinProteger.length ? h('aside', { class: 'bp__nota bp__nota--sin' }, h('h5', null, T.sinProteger), b.sinProteger.map(t => p(t))) : null,
      det,
      capsIds.length || piezasIds.length || alternativasIds.length || b.hilos.some(x => x.ayudan) ? h('details', { class: 'bp__catalogo' },
        h('summary', null, T.tres.catalogo),
        h('dl', { class: 'bp__rel' },
          capsIds.length ? rel(T.capacidades, h('span', { class: 'mchips' }, capsIds.map(capChip))) : null,
          relaciones.length ? rel(T.amplian, h('ul', { class: 'bp__repartos', role: 'list' }, relaciones.map(reparto))) : null,
          ayudanIds.length ? rel(T.ayudan.ficha, h('span', { class: 'mchips' }, ayudanIds.map(piezaChip))) : null)) : null);
    tarjetas.set(b.n, art);
    return art;
  }

  // ---------- el árbol ----------
  const nodosArbol = new Map();
  let cajaArbol = null, momentoInicio = null;
  function irANodo(ruta) {
    const li = nodosArbol.get(ruta);
    if (!li) return;
    const n = A.arbol.find(x => x.ruta === ruta);
    if (n && n.clase === 'trabajo' && momentoInicio) momentoInicio(false);
    if (n && n.herramienta && herramienta !== 'ambas' && herramienta !== n.herramienta) eligeHerramienta(n.herramienta);
    // el cambio de momento o de herramienta reordena el árbol: se desplaza cuando ya está colocado
    li.getBoundingClientRect();
    setTimeout(() => { li.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' }); destella(li); }, 40);
  }
  function destella(nodo) { nodo.classList.remove('destello'); void nodo.offsetWidth; nodo.classList.add('destello'); }
  function abreCapituloDe(el) { const d = el.closest && el.closest('details.capitulo'); if (d) d.open = true; }
  function abreDesdeHash() {
    const m = /^#(bloque|capitulo)-(.+)$/.exec(location.hash); if (!m) return;
    const el = document.getElementById(m[1] + '-' + decodeURIComponent(m[2])); if (!el) return;
    abreCapituloDe(el); if (el.matches('details.capitulo')) el.open = true; el.scrollIntoView();
  }
  addEventListener('hashchange', abreDesdeHash);
  function irABloque(n) {
    const t = tarjetas.get(n);
    if (!t) return;
    abreCapituloDe(t);
    t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    destella(t);
  }
  const enlaceBloque = (n, modelo) => h('a', { class: 'num-bloque' + (modelo ? ' num-bloque--modelo' : ''), href: '#bloque-' + PORN.get(n).id, title: PORN.get(n).titulo + (modelo ? ' · ' + T.concretaModelo : ''), onclick: ev => { ev.preventDefault(); irABloque(n); } }, dos(n));
  function arbol() {
    const raiz = h('ul', { class: 'arbol', role: 'list' });
    const niveles = [raiz];
    for (const n of A.arbol) {
      const etq = [];
      if (n.cerrada) etq.push(h('span', { class: 'etq etq--cerrada' }, T.cerrada));
      if (n.pieza === 'skill') etq.push(h('span', { class: 'etq etq--skill' }, T.skill));
      if (n.pieza === 'hook') etq.push(h('span', { class: 'etq etq--hook' }, T.hook));
      if (n.entidad === 'decision') etq.push(h('span', { class: 'etq etq--adr' }, T.adr));
      if (n.condicion) etq.push(h('span', { class: 'etq etq--condicion', title: n.condicion }, T.soloSi + '…'));
      if (n.delModelo) etq.push(h('span', { class: 'etq etq--modelo' }, T.delModelo));
      const fila = h('span', { class: 'arbol__fila' },
        h('span', { class: 'arbol__nombre' }, n.nombre),
        n.entidadNombre ? h('span', { class: 'arbol__pieza' }, n.entidadNombre) : null,
        etq, n.bloques.length ? h('span', { class: 'arbol__bloques', title: (n.bloques.length > 1 ? T.lopiden : T.lopide) }, n.bloques.map(k => enlaceBloque(k, n.origen === 'modelo'))) : null,
        n.guarda ? h('span', { class: 'arbol__guarda' }, n.guarda) : null,
        n.condicion ? h('span', { class: 'arbol__guarda arbol__guarda--condicion' }, T.soloSi + ' ' + n.condicion) : null);
      const li = h('li', { class: `arbol__nodo arbol__nodo--${n.clase}${n.clase === 'trabajo' ? ' arbol__nodo--despues' : ''}${n.carpeta ? ' arbol__nodo--carpeta' : ''}`, id: 'nodo-' + n.ruta, 'data-nivel': String(Math.min(n.nivel, 6)), 'data-herr': n.herramienta || null, 'data-solo': n.soloCodex ? 'codex' : null }, fila);
      nodosArbol.set(n.ruta, li);
      niveles[n.nivel].append(li);
      if (n.carpeta) {
        const sub = h('ul', { class: 'arbol__sub', role: 'list' });
        niveles[n.nivel + 1] = sub;
        li.append(sub);
      }
    }
    cajaArbol = h('div', { class: 'arbol-caja arbol-caja--arranque' });
    const nota = h('p', { class: 'pie arbol__momento' });
    const b1 = h('button', { type: 'button', class: 'conmutador', 'aria-pressed': 'true', onclick: () => momento(true) }, T.momentoInicio);
    const b2 = h('button', { type: 'button', class: 'conmutador', 'aria-pressed': 'false', onclick: () => momento(false) }, T.momentoCambio);
    function momento(inicio) {
      cajaArbol.classList.toggle('arbol-caja--arranque', inicio);
      b1.setAttribute('aria-pressed', String(inicio)); b2.setAttribute('aria-pressed', String(!inicio));
      nota.textContent = inicio ? T.notaInicio : T.notaCambio;
    }
    momentoInicio = momento;
    const leyenda = h('ul', { class: 'leyenda', role: 'list' }, ['siempre', 'herramienta', 'condicion', 'trabajo'].map(c => h('li', { class: 'leyenda__' + c }, T.leyenda[c])), h('li', { class: 'leyenda__concreta' }, T.concretaModelo), h('li', { class: 'leyenda__modelo' }, T.delModelo));
    cajaArbol.append(h('div', { class: 'demo__barra arbol__mandos' }, selectorHerramienta(), h('div', { class: 'herramientas momentos', role: 'group' }, b1, b2)), nota, leyenda, raiz);
    momento(true);
    return cajaArbol;
  }

  // ---------- los bloques generados de cada sección ----------
  const PINTA = {
    acciones() {
      return h('div', { class: 'acciones' },
        h('div', { class: 'acciones__botones' }, botonCopiarBreve('boton-copiar--grande'), h('a', { class: 'boton-sec boton-sec--grande', href: '#antes' }, T.entender)),
        selectorHerramienta());
    },
    peticion() {
      const limpia = h('article', { class: 'peticion-limpia' }, D.capitulos.map(c => {
        const cap = CAPITULO.get(c.id);
        return [h('p', { class: 'peticion-limpia__cap', 'aria-hidden': 'true' }, cap.titulo),
          c.bloques.map(n => { const b = PORN.get(n); return h('div', { class: 'peticion-limpia__par' }, h('a', { class: 'peticion-limpia__n', href: '#bloque-' + b.id, 'aria-label': T.bloque + ' ' + b.n, onclick: ev => { ev.preventDefault(); irABloque(n); } }, dos(n)),
            h('div', { class: 'peticion-limpia__texto' }, b.partes.map(x => [x.titulo && b.partes.length > 1 ? h('p', { class: 'peticion-limpia__sub', 'aria-hidden': 'true' }, x.titulo) : null, textoMarcado(x)]))); })];
      }));
      return h('div', { class: 'peticion-caja' },
        leyendaColores(), h('details', { class: 'peticion-plegable' }, h('summary', null, T.leerMetodo), limpia));
    },
    bloques() {
      const lista = h('div', { class: 'capitulos' }, D.capitulos.map((c, i) => {
        const cap = CAPITULO.get(c.id);
        const det = h('details', { class: 'capitulo', id: 'capitulo-' + c.id, 'aria-labelledby': 'capitulo-' + c.id + '-t', open: i === 0 },
          h('summary', { class: 'capitulo__cab' }, h('span', { class: 'capitulo__num' }, T.capitulo + ' ' + dos(i + 1) + ' · ' + c.bloques.length + ' ' + (L === 'es' ? 'bloques' : 'blocks')), h('h3', { id: 'capitulo-' + c.id + '-t' }, cap.titulo),
            h('span', { class: 'capitulo__entender' }, h('strong', null, T.queEntender + ': '), cap.entender)),
          c.bloques.map(n => tarjeta(PORN.get(n))));
        return det;
      }));
      const bt = (txt, abierto) => h('button', { type: 'button', class: 'boton-sec capitulos-barra__boton', onclick: () => lista.querySelectorAll('details.capitulo').forEach(d => { d.open = abierto; }) }, txt);
      const barra = h('div', { class: 'capitulos-barra' }, bt(L === 'es' ? 'Desplegar los seis capítulos' : 'Expand all chapters', true), bt(L === 'es' ? 'Plegar todos' : 'Collapse all', false));
      return h('div', { class: 'bloques-zona' }, leyendaColores(), barra, lista);
    },
    arbol,
    alTerminar() {
      const X = A.alTerminar;
      return h('div', { class: 'dos' },
        h('div', { class: 'caja' }, p(X.estado), h('ul', { class: 'mlista' }, X.vacias.map(v => h('li', null, linea(v))))),
        h('div', { class: 'caja' }, h('ul', { class: 'mlista mlista--rutas' }, X.condiciones.map(c => h('li', null, h('span', { class: 'mchips' }, c.rutas.map(r => h('code', null, r))), ' ', h('span', { class: 'pie' }, T.soloSi + ': ' + c.condicion))))));
    },
    demostraciones() {
      return h('ol', { class: 'demos', role: 'list' }, A.demostraciones.map((d, i) => h('li', { class: 'demo-p' },
        h('p', { class: 'demo-p__t' }, h('span', { class: 'paso__num' }, String(i + 1)), d.titulo),
        h('dl', null, h('dt', null, T.intento), h('dd', null, linea(d.intento)), h('dt', null, T.loPara), h('dd', null, linea(d.loPara)), h('dt', null, T.veras), h('dd', null, linea(d.veras))))));
    },
    recorridoRequisito() {
      return h('ol', { class: 'cadena', role: 'list' }, A.recorrido.map(x => h('li', { class: 'cadena__paso' + (x.entidad === 'decision' ? ' cadena__paso--adr' : '') + (!x.entidad ? ' cadena__paso--codigo' : '') },
        h('span', { class: 'cadena__nombre' }, x.nombre), h('code', null, x.ruta))));
    },
    tabla() {
      const celda = (b, que) => {
        const coms = [...new Set(b.hilos.map(x => x.com))].filter(k => COM[k].tabla !== false);
        const xs = que === 'ejecuta' ? coms.filter(k => COM[k].tipo !== 'instruccion').map(comEtiqueta)
          : que === 'instruccion' ? coms.filter(k => COM[k].tipo === 'instruccion').map(comEtiqueta)
          : b.sinProteger.map(t => h('span', { class: 'sin-proteger' }, linea(t)));
        return xs.length ? h('ul', { class: 'celda-lista' }, xs.map(x => h('li', null, x))) : h('span', { class: 'pie' }, T.nada);
      };
      return h('div', { class: 'tabla-envoltura' }, h('table', { class: 'mtabla tabla-final' },
        h('thead', null, h('tr', null, ['bloque', 'ejecuta', 'instruccion', 'sin'].map(k => h('th', { scope: 'col' }, T.tabla[k])))),
        h('tbody', null, BLOQUES.map(b => h('tr', null, h('th', { scope: 'row' }, enlaceBloque(b.n), ' ', b.titulo), h('td', { 'data-etiqueta': T.tabla.ejecuta }, celda(b, 'ejecuta')), h('td', { 'data-etiqueta': T.tabla.instruccion }, celda(b, 'instruccion')), h('td', { 'data-etiqueta': T.tabla.sin }, celda(b, 'sin')))))));
    },
    activar() {
      const usadas = [...new Set(BLOQUES.flatMap(b => b.hilos.map(x => x.com)))].filter(k => COM[k].tipo !== 'instruccion' && COM[k].activar);
      return h('ul', { class: 'mlista mlista--lectores activar' }, usadas.map(k => h('li', null, h('strong', null, COM[k].nombre + '. '), linea(COM[k].activar))));
    }
  };

  // ---------- las secciones y el menú ----------
  function item(x) {
    if (typeof x === 'string') return p(x);
    if (x.h) return h('h3', null, linea(x.h));
    if (x.lista) return h('ul', { class: 'mlista mlista--lectores' }, x.lista.map(t => h('li', null, linea(t))));
    if (x.consejo) return h('p', { class: 'consejo' }, linea(x.consejo));
    if (x.bloque && PINTA[x.bloque]) return h('div', { class: 'bloque bloque--' + x.bloque }, PINTA[x.bloque]());
    return null;
  }
  const secciones = A.secciones.map((sec, i) => h('section', { class: 'msec', id: sec.id, 'aria-labelledby': sec.id + '-t' },
    h('header', { class: 'msec__cab' }, h('span', { class: 'msec__num' }, dos(i + 1)), h('h2', { id: sec.id + '-t', tabindex: '-1' }, sec.titulo)),
    h('div', { class: 'msec__cuerpo msec__cuerpo--ancho' }, h('div', { class: 'prosa' }, sec.texto.map(item)))));

  const enlaces = new Map();
  const abrir = h('button', { type: 'button', class: 'menu__abrir', 'aria-expanded': 'false', 'aria-controls': 'menu-cuerpo' }, T.menu);
  const progreso = h('span', { class: 'menu__progreso', 'aria-hidden': 'true' });
  const menuCuerpo = h('div', { class: 'menu__cuerpo', id: 'menu-cuerpo' },
    h('p', { class: 'menu__titulo' }, T.indice),
    h('ol', { class: 'menu__secciones' }, A.secciones.map((sec, i) => { const a = h('a', { href: '#' + sec.id, onclick: () => cerrarMenu() }, h('span', null, dos(i + 1)), sec.titulo); enlaces.set(sec.id, a); return h('li', null, a); })),
    h('p', { class: 'menu__titulo' }, T.capitulosMenu),
    D.capitulos.map(c => {
      const cap = CAPITULO.get(c.id);
      return h('div', { class: 'menu__familia' }, h('p', { class: 'menu__familia-t' }, cap.titulo),
        h('ul', { role: 'list' }, c.bloques.map(n => { const b = PORN.get(n); return h('li', null, h('a', { class: 'menu__bloque', href: '#bloque-' + b.id, onclick: ev => { ev.preventDefault(); cerrarMenu(); irABloque(n); } }, h('span', null, dos(n)), b.titulo)); })));
    }));
  const menu = h('nav', { class: 'menu', 'aria-label': T.indice }, progreso, abrir, menuCuerpo);
  function cerrarMenu() { menu.classList.remove('menu--abierto'); abrir.setAttribute('aria-expanded', 'false'); }
  abrir.addEventListener('click', () => { const si = !menu.classList.contains('menu--abierto'); menu.classList.toggle('menu--abierto', si); abrir.setAttribute('aria-expanded', String(si)); });

  // Un único texto de inicio. El resto de la página explica el método.
  const breve = h('section', { class: 'breve', id: 'breve', 'aria-labelledby': 'breve-titulo' },
    h('h2', { id: 'breve-titulo' }, T.breveTitulo + ' · ' + A.breve.pieza),
    h('p', null, T.breveTexto),
    h('figure', { class: 'breve__recorrido' }, h('img', { src: '../recursos/recorrido-' + L + '.webp', alt: T.recorridoAlt, width: 2000, height: 1125, loading: 'lazy', decoding: 'async' }), h('figcaption', null, T.recorridoPie)),
    p(T.revision),
    h('p', null, h('a', { href: '/conocimiento-agentico/mapa-de-activos.html?lang=' + L + (L === 'es' ? '#en-un-proyecto' : '#in-a-project') }, T.mapa), ' · ',
      h('a', { href: '/conocimiento-agentico/descargas.html?lang=' + L + '#mapa' }, T.paquete)),
    h('div', { class: 'breve__caja' }, A.breve.texto),
    h('div', { class: 'acciones__botones' }, botonCopiarBreve()));
  raiz.replaceChildren(menu, h('main', { class: 'secciones' }, breve, secciones));
  abreDesdeHash();
  const huecoAcciones = document.querySelector('[data-acciones]');
  if (huecoAcciones) huecoAcciones.replaceChildren(PINTA.acciones());
  eligeHerramienta(herramienta);

  // El índice sigue la lectura sin abrir el recorrido ni alterar la altura del bloque.
  const enlacesBloques = menu.querySelectorAll('.menu__bloque');
  iniciarIndice({ raiz, menu, abrir, progreso, secciones, enlaces }, (actual, corte) => {
    let leido = null;
    if (actual.id === 'bloques') {
      for (const [n, tarjeta] of tarjetas) if (tarjeta.getBoundingClientRect().top <= corte) leido = n;
    }
    enlacesBloques.forEach((a, i) => a.toggleAttribute('aria-current', BLOQUES[i].n === leido));
  });
})();
