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
  const colorBloque = b => CAPITULO.get(b.capitulo).color;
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
  const color = (nodo, c) => { if (c) nodo.style.setProperty('--f', c); return nodo; };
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
  const textoBloque = b => b.partes.map(x => x.texto).join(' ');
  const PETICION = BLOQUES.map(textoBloque).join('\n\n');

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
  const botonCopiarTodo = (cls) => h('button', { type: 'button', class: 'boton-copiar ' + (cls || ''), onclick: () => copia(PETICION, T.copiado) }, T.copiarTodo);

  // ---------- textos fijos de la cabecera ----------
  document.documentElement.lang = L; document.title = T.pagina;
  document.querySelectorAll('[data-t]').forEach(e => { if (T[e.getAttribute('data-t')]) e.textContent = T[e.getAttribute('data-t')]; });
  document.querySelectorAll('[data-t-label]').forEach(e => e.setAttribute('aria-label', T[e.getAttribute('data-t-label')]));
  document.querySelectorAll('[data-idioma]').forEach(a => a.setAttribute('href', a.getAttribute('href') + '?lang=' + L));
  const meta = document.querySelector('[data-meta]');
  if (meta) meta.append(
    h('span', { class: 'sello sello--version' }, D.pieza + ' · ' + T.version + ' ', h('strong', null, D.version)),
    h('span', { class: 'sello sello--estado' }, T.estado),
    h('span', { class: 'sello' }, T.modeloSello + ' ' + D.modelo),
    h('span', { class: 'sello' }, T.catalogo + ' ' + D.catalogo),
    h('span', { class: 'idiomas', role: 'group', 'aria-label': T.idioma },
      ['es', 'en'].map(x => h('a', { href: '?lang=' + x + location.hash, lang: x, 'aria-current': x === L ? 'true' : null }, x.toUpperCase()))));

  // ---------- la herramienta elegida: filtra los ficheros que solo existen con una de ellas ----------
  let herramienta = 'claude';
  function eligeHerramienta(x) {
    herramienta = x;
    raiz.setAttribute('data-herramienta', x);
    document.querySelectorAll('[data-elige]').forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute('data-elige') === x)));
  }
  const selectorHerramienta = () => h('div', { class: 'herramientas', role: 'group', 'aria-label': T.herramienta },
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
  const clasesRuta = c => 'chip chip--ruta' + (c.entidad === 'decision' ? ' chip--adr' : /\/SKILL\.md$/.test(c.ruta || '') ? ' chip--ruta-skill' : /hooks/.test(c.ruta || '') ? ' chip--ruta-hook' : '');
  const rutaChip = c => {
    // lo que el modelo todavía no recoge no está en el árbol: se nombra, sin enlace
    if (c.pendiente) return h('span', { class: 'chip chip--ruta chip--pendiente', title: T.origen.pendiente }, h('code', null, c.ruta));
    // un patrón lleva a su ejemplo: un fichero del proyecto de ejemplo y, si no lo hay, la primera nota o carpeta de esa entidad
    const destino = c.patron ? (A.arbol.find(n => n.entidad === c.entidad && n.clase === 'trabajo' && !n.carpeta) || A.arbol.find(n => n.entidad === c.entidad) || {}).ruta : c.ruta;
    return h('a', { class: clasesRuta(c) + (c.origen === 'modelo' ? ' chip--modelo' : ''), title: T.origen[c.origen], href: destino ? '#nodo-' + destino : '#proyecto', 'data-herr': herrDe(c), 'data-solo': c.soloCodex ? 'codex' : null, onclick: ev => { if (destino) { ev.preventDefault(); irANodo(destino); } } },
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
        col('fichero', T.columnas.fichero, x.crea.length ? x.crea.map(c => nodo('r:' + c.ruta, 'rc__nodo--ruta' + (c.entidad === 'decision' ? ' rc__nodo--adr' : '') + (c.origen === 'modelo' ? ' rc__nodo--modelo' : c.pendiente ? ' rc__nodo--pendiente' : ''),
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
    const elegir = h('button', { type: 'button', class: 'boton-sec bp__elegir', onclick: () => { ponPanel(b, true); } }, T.verRecorrido);
    const rel = (t, ...dentro) => [h('dt', null, t), h('dd', null, dentro)];
    const art = color(h('article', { class: 'bp', id: 'bloque-' + b.id, 'aria-labelledby': 'bloque-' + b.id + '-t', 'data-n': String(b.n) },
      h('header', { class: 'bp__cab' },
        h('span', { class: 'bp__num' }, dos(b.n)),
        h('h4', { id: 'bloque-' + b.id + '-t' }, b.titulo),
        h('div', { class: 'bp__acciones' },
          h('button', { type: 'button', class: 'boton-copiar boton-copiar--bloque', onclick: () => copia(textoBloque(b), T.bloqueCopiado.replace('{n}', dos(b.n))) }, T.copiarBloque),
          elegir)),
      h('div', { class: 'bp__cuerpo' },
        h('div', { class: 'bp__texto' }, b.partes.map(x => [x.titulo ? h('p', { class: 'bp__rotulo', 'aria-hidden': 'true' }, x.titulo) : null, h('p', { class: 'texto-peticion' }, x.texto)])),
        h('div', { class: 'bp__explica' },
          h('h5', null, T.quePide), b.idea.map(t => p(t)),
          h('div', { class: 'ejemplo' }, h('h5', null, T.ejemplo), p(b.ejemplo)))),
      h('dl', { class: 'bp__rel' },
        rel(T.enElProyecto, b.crea.length ? ['peticion', 'modelo', 'pendiente'].filter(o => deja(o).length).map(o =>
          h('div', { class: 'bp__deja bp__deja--' + o }, h('span', { class: 'bp__origen' }, T.origen[o]), h('span', { class: 'mchips' }, deja(o).map(rutaChip)))) : h('span', { class: 'pie' }, T.ningunFichero)),
        rel(T.comprobacion, h('div', { class: 'comfichas' }, coms.map(comFicha))),
        rel(T.siLoQuitas, p(b.siLoQuitas, 'bp__quitar'))),
      capsIds.length || piezasIds.length || alternativasIds.length || b.hilos.some(x => x.ayudan) ? h('dl', { class: 'bp__rel bp__catalogo' },
        h('p', { class: 'bp__catalogo-t' }, T.tres.catalogo),
        capsIds.length ? rel(T.capacidades, h('span', { class: 'mchips' }, capsIds.map(capChip))) : null,
        relaciones.length ? rel(T.amplian, h('ul', { class: 'bp__repartos', role: 'list' }, relaciones.map(reparto))) : null,
        ayudanIds.length ? rel(T.ayudan.ficha, h('span', { class: 'mchips' }, ayudanIds.map(piezaChip))) : null) : null,
      b.alinear.length ? h('aside', { class: 'bp__nota bp__nota--alinear' }, h('h5', null, sustituir(T.alinear)), b.alinear.map(t => p(t))) : null,
      b.sinProteger.length ? h('aside', { class: 'bp__nota bp__nota--sin' }, h('h5', null, T.sinProteger), b.sinProteger.map(t => p(t))) : null,
      det), colorBloque(b));
    tarjetas.set(b.n, art);
    return art;
  }

  // el panel fijo de las pantallas anchas enseña el recorrido del bloque que se está leyendo
  const panel = h('aside', { class: 'panel-recorrido', 'aria-live': 'polite' });
  let enPanel = null;
  function ponPanel(b, desplazar) {
    const ancho = matchMedia('(min-width: 1700px)').matches;
    if (!ancho) {
      const det = tarjetas.get(b.n).querySelector('.bp__recorrido');
      det.open = true;
      if (desplazar) det.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    if (enPanel !== b.n) {
      enPanel = b.n;
      color(panel, colorBloque(b));
      panel.replaceChildren(h('p', { class: 'panel-recorrido__t' }, h('span', { class: 'bp__num' }, dos(b.n)), ' ', b.titulo), recorrido(b));
      for (const [n, t] of tarjetas) t.classList.toggle('bp--en-panel', n === b.n);
    }
    if (desplazar) tarjetas.get(b.n).scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    setTimeout(() => { li.scrollIntoView({ behavior: 'smooth', block: 'center' }); destella(li); }, 40);
  }
  function destella(nodo) { nodo.classList.remove('destello'); void nodo.offsetWidth; nodo.classList.add('destello'); }
  function irABloque(n) {
    const b = PORN.get(n), t = tarjetas.get(n);
    if (!t) return;
    t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    destella(t);
    ponPanel(b, false);
  }
  const enlaceBloque = (n, modelo) => color(h('a', { class: 'num-bloque' + (modelo ? ' num-bloque--modelo' : ''), href: '#bloque-' + PORN.get(n).id, title: PORN.get(n).titulo + (modelo ? ' · ' + T.concretaModelo : ''), onclick: ev => { ev.preventDefault(); irABloque(n); } }, dos(n)), colorBloque(PORN.get(n)));
  function arbol() {
    const lis = A.arbol.map(n => {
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
      const li = h('li', { class: `arbol__nodo arbol__nodo--${n.clase}${n.carpeta ? ' arbol__nodo--carpeta' : ''}`, id: 'nodo-' + n.ruta, 'data-nivel': String(Math.min(n.nivel, 6)), 'data-herr': n.herramienta || null, 'data-solo': n.soloCodex ? 'codex' : null }, fila);
      nodosArbol.set(n.ruta, li);
      return li;
    });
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
    cajaArbol.append(h('div', { class: 'demo__barra arbol__mandos' }, selectorHerramienta(), h('div', { class: 'herramientas', role: 'group' }, b1, b2)), nota, leyenda, h('ul', { class: 'arbol', role: 'list' }, lis));
    momento(true);
    return cajaArbol;
  }

  // ---------- los bloques generados de cada sección ----------
  const PINTA = {
    acciones() {
      return h('div', { class: 'acciones' },
        h('div', { class: 'acciones__botones' }, botonCopiarTodo('boton-copiar--grande'), h('a', { class: 'boton-sec boton-sec--grande', href: '#bloques' }, T.entender)),
        selectorHerramienta());
    },
    peticion() {
      const limpia = h('article', { class: 'peticion-limpia' }, D.capitulos.map(c => {
        const cap = CAPITULO.get(c.id);
        return [color(h('p', { class: 'peticion-limpia__cap', 'aria-hidden': 'true' }, cap.titulo), cap.color),
          c.bloques.map(n => { const b = PORN.get(n); return h('div', { class: 'peticion-limpia__par' }, color(h('a', { class: 'peticion-limpia__n', href: '#bloque-' + b.id, 'aria-label': T.bloque + ' ' + b.n, onclick: ev => { ev.preventDefault(); irABloque(n); } }, dos(n)), cap.color),
            h('div', { class: 'peticion-limpia__texto' }, b.partes.map(x => [x.titulo && b.partes.length > 1 ? h('p', { class: 'peticion-limpia__sub', 'aria-hidden': 'true' }, x.titulo) : null, h('p', { class: 'texto-peticion' }, x.texto)]))); })];
      }));
      const libro = h('div', { class: 'del-libro', hidden: true }, BLOQUES.map(b => {
        const trozos = b.segs.map((s, i) => ({ de: s[0], texto: s[1], orden: i + 1 }));
        const columna = (de, titulo, nada) => {
          const xs = trozos.filter(x => x.de === de);
          return h('div', { class: 'del-libro__col del-libro__col--' + (de ? 'anadido' : 'libro') }, h('h5', null, titulo),
            xs.length ? xs.map(x => h('div', { class: 'trozo' }, trozos.length > 1 ? h('span', { class: 'trozo__n', title: T.ordenTrozo }, String(x.orden)) : null,
              // un párrafo que entero es del libro o entero añadido se lee por apartados, como en la petición completa
              trozos.length === 1 && b.partes.length > 1 ? h('div', null, b.partes.map(y => [h('p', { class: 'peticion-limpia__sub', 'aria-hidden': 'true' }, y.titulo), h('p', { class: de ? 'texto-anadido' : 'texto-peticion' }, y.texto)]))
                : h('p', { class: de ? 'texto-anadido' : 'texto-peticion' }, x.texto))) : p(nada, 'pie'));
        };
        return color(h('section', { class: 'del-libro__bloque' + (trozos.length === 1 ? ' del-libro__bloque--uno' : '') }, h('h4', null, h('span', { class: 'bp__num' }, dos(b.n)), ' ', b.titulo),
          h('div', { class: 'del-libro__cols' }, columna(0, T.delLibro, T.nadaLibro), columna(1, T.anadido, T.nadaAnadido))), colorBloque(b));
      }));
      const v1 = h('button', { type: 'button', class: 'conmutador', 'aria-pressed': 'true', onclick: () => vista(true) }, T.vistaLimpia);
      const v2 = h('button', { type: 'button', class: 'conmutador', 'aria-pressed': 'false', onclick: () => vista(false) }, T.vistaLibro);
      function vista(lim) { limpia.hidden = !lim; libro.hidden = lim; v1.setAttribute('aria-pressed', String(lim)); v2.setAttribute('aria-pressed', String(!lim)); }
      return h('div', { class: 'peticion-caja' },
        h('div', { class: 'demo__barra peticion-caja__barra' }, h('div', { class: 'herramientas', role: 'group' }, v1, v2), botonCopiarTodo()),
        limpia, libro, h('p', { class: 'peticion-caja__pie' }, botonCopiarTodo()));
    },
    bloques() {
      const lista = h('div', { class: 'capitulos' }, D.capitulos.map((c, i) => {
        const cap = CAPITULO.get(c.id);
        return color(h('section', { class: 'capitulo', id: 'capitulo-' + c.id, 'aria-labelledby': 'capitulo-' + c.id + '-t' },
          h('header', { class: 'capitulo__cab' }, h('p', { class: 'capitulo__num' }, T.capitulo + ' ' + (i + 1)), h('h3', { id: 'capitulo-' + c.id + '-t' }, cap.titulo),
            h('p', { class: 'capitulo__entender' }, h('strong', null, T.queEntender + ': '), cap.entender)),
          c.bloques.map(n => tarjeta(PORN.get(n)))), cap.color);
      }));
      return h('div', { class: 'bloques-zona' }, lista, panel);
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
        h('tbody', null, BLOQUES.map(b => h('tr', null, h('th', { scope: 'row' }, enlaceBloque(b.n), ' ', b.titulo), h('td', null, celda(b, 'ejecuta')), h('td', null, celda(b, 'instruccion')), h('td', null, celda(b, 'sin')))))));
    },
    activar() {
      const usadas = [...new Set(BLOQUES.flatMap(b => b.hilos.map(x => x.com)))].filter(k => COM[k].tipo !== 'instruccion' && COM[k].activar);
      return h('ul', { class: 'mlista mlista--lectores activar' }, usadas.map(k => h('li', null, h('strong', null, COM[k].nombre + '. '), linea(COM[k].activar))));
    }
  };

  // ---------- las secciones y el menú ----------
  const COLORES = ['#0b8790', '#17365d', '#b02a63', '#34407f', '#753863'];
  function item(x) {
    if (typeof x === 'string') return p(x);
    if (x.h) return h('h3', null, linea(x.h));
    if (x.lista) return h('ul', { class: 'mlista mlista--lectores' }, x.lista.map(t => h('li', null, linea(t))));
    if (x.consejo) return h('p', { class: 'consejo' }, linea(x.consejo));
    if (x.bloque && PINTA[x.bloque]) return h('div', { class: 'bloque bloque--' + x.bloque }, PINTA[x.bloque]());
    return null;
  }
  const secciones = A.secciones.map((sec, i) => color(h('section', { class: 'msec', id: sec.id, 'aria-labelledby': sec.id + '-t' },
    h('header', { class: 'msec__cab' }, h('span', { class: 'msec__num' }, String(i + 1)), h('h2', { id: sec.id + '-t', tabindex: '-1' }, sec.titulo)),
    h('div', { class: 'msec__cuerpo msec__cuerpo--ancho' }, h('div', { class: 'prosa' }, sec.texto.map(item)))), COLORES[i % COLORES.length]));

  const enlaces = new Map();
  const abrir = h('button', { type: 'button', class: 'menu__abrir', 'aria-expanded': 'false', 'aria-controls': 'menu-cuerpo' }, T.menu);
  const progreso = h('span', { class: 'menu__progreso', 'aria-hidden': 'true' });
  const menuCuerpo = h('div', { class: 'menu__cuerpo', id: 'menu-cuerpo' },
    h('p', { class: 'menu__titulo' }, T.indice),
    h('ol', { class: 'menu__secciones' }, A.secciones.map((sec, i) => { const a = color(h('a', { href: '#' + sec.id, onclick: () => cerrarMenu() }, h('span', null, String(i + 1)), sec.titulo), COLORES[i % COLORES.length]); enlaces.set(sec.id, a); return h('li', null, a); })),
    h('p', { class: 'menu__titulo' }, T.capitulosMenu),
    D.capitulos.map(c => {
      const cap = CAPITULO.get(c.id);
      return color(h('div', { class: 'menu__familia' }, h('p', { class: 'menu__familia-t' }, cap.titulo),
        h('ul', { role: 'list' }, c.bloques.map(n => { const b = PORN.get(n); return h('li', null, h('a', { class: 'menu__bloque', href: '#bloque-' + b.id, onclick: ev => { ev.preventDefault(); cerrarMenu(); irABloque(n); } }, h('span', null, dos(n)), b.titulo)); }))), cap.color);
    }));
  const menu = h('nav', { class: 'menu', 'aria-label': T.indice }, progreso, abrir, menuCuerpo);
  function cerrarMenu() { menu.classList.remove('menu--abierto'); abrir.setAttribute('aria-expanded', 'false'); }
  abrir.addEventListener('click', () => { const si = !menu.classList.contains('menu--abierto'); menu.classList.toggle('menu--abierto', si); abrir.setAttribute('aria-expanded', String(si)); });

  raiz.replaceChildren(menu, h('main', { class: 'secciones' }, secciones));
  const huecoAcciones = document.querySelector('[data-acciones]');
  if (huecoAcciones) huecoAcciones.replaceChildren(PINTA.acciones());
  eligeHerramienta(herramienta);

  // la sección que se está leyendo queda marcada en el menú; en pantallas anchas, el panel sigue al bloque que se lee
  const zonaBloques = document.getElementById('bloques');
  function alDesplazar() {
    const corte = innerHeight * 0.3;
    let actual = secciones[0];
    for (const sec of secciones) if (sec.getBoundingClientRect().top <= corte) actual = sec;
    for (const [id, a] of enlaces) a.toggleAttribute('aria-current', !!actual && id === actual.id);
    const tot = document.documentElement.scrollHeight - innerHeight;
    progreso.style.setProperty('--leido', tot > 0 ? String(Math.min(1, scrollY / tot)) : '0');
    if (matchMedia('(min-width: 1700px)').matches && zonaBloques) {
      let leido = BLOQUES[0];
      for (const b of BLOQUES) if (tarjetas.get(b.n).getBoundingClientRect().top <= innerHeight * 0.4) leido = b;
      ponPanel(leido, false);
    }
  }
  addEventListener('scroll', alDesplazar, { passive: true });
  addEventListener('resize', alDesplazar, { passive: true });
  alDesplazar();
  if (location.hash) { const x = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (x) requestAnimationFrame(() => x.scrollIntoView()); }
})();
