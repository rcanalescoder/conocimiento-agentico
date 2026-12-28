// El mapa de la vista «Ficheros»: cada carpeta es una zona con sus ficheros dentro y cada fichero una ficha dibujada, con su
// clase de contenido, cuándo aparece, si ya está en el proyecto y con qué enlaza. Los datos salen de
// window.MODELO[idioma].inventario; el sitio de cada pieza lo calcula mapa-disposicion.js. plano.js crea el mapa, le pasa
// el momento y lo que se busca, y abre el contenido de un fichero cuando se pide.
(function () {
  'use strict';
  const { h, icono, norm, marca, rellena, presenciaEn, crearFicha, CLASES } = window.piezasFichero, { medir, partir, disponer, nombreDe } = window.mapaFicheros;
  const NS = 'http://www.w3.org/2000/svg';
  const COLOR = { azul: '#3768a4', naranja: '#c5783e', verde: '#4a825b', marino: '#17365d', violeta: '#80619d' };
  const CAPAS = { lector: ['capaLector', '#2f6da9'], referencia: ['capaReferencia', '#b66022'], estructura: ['capaEstructura', '#785397'] };
  const TIPOS = ['documento', 'datos', 'codigo', 'prueba', 'programa'], ESTADOS = ['esta', 'nuevo', 'falta'];
  // dibujos de 24 × 24
  const DIBUJO = {
    documento: 'M5 2.5h9l5 5v14H5z M14 2.5v5h5 M8.5 12h7 M8.5 16h7', datos: 'M9 3H7.5a2 2 0 0 0-2 2v4.5L3 12l2.5 2.5V19a2 2 0 0 0 2 2H9 M15 3h1.5a2 2 0 0 1 2 2v4.5L21 12l-2.5 2.5V19a2 2 0 0 1-2 2H15 M10 12h4',
    codigo: 'M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 4l-4 16', prueba: 'M4 3h16v18H4z M8 12.5l3 3 5.5-7', programa: 'M2.5 4h19v16h-19z M6.5 9l3.5 3-3.5 3 M12.5 15.5h5',
    carpeta: 'M2 6a2 2 0 0 1 2-2h5l2.5 2.7H20a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z M2 10.5h20'
  };
  const FORMA = {
    siempre: { tag: 'circle', cx: 0, cy: 0, r: 4.2 }, trabajo: { tag: 'path', d: 'M0-5L5 0L0 5L-5 0Z' }, herramienta: { tag: 'rect', x: -4, y: -4, width: 8, height: 8, rx: 1.2 },
    condicion: { tag: 'path', d: 'M0-4.8L5 4H-5Z' }, opcional: { tag: 'circle', cx: 0, cy: 0, r: 3.6 }
  };

  function s(tag, at, ...hijos) {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(at || {})) if (v !== null && v !== undefined && v !== false) e.setAttribute(k, v);
    for (const x of hijos.flat(3)) if (x !== null && x !== undefined && x !== false) e.append(x);
    return e;
  }
  const dibujo = (k, x, y, lado, cls) => s('path', { d: DIBUJO[k], transform: `translate(${x} ${y}) scale(${lado / 24})`, class: 'mapf__dib' + (cls ? ' ' + cls : '') });
  const forma = (c, x, y, k = 1) => { const { tag, ...at } = FORMA[c]; return s(tag, { ...at, transform: `translate(${x} ${y}) scale(${k})`, class: 'mapf__clase mapf__clase--' + c }); };
  const esDir = r => r.endsWith('/');

  /** Qué contiene un fichero, por su extensión y su carpeta: documento, datos, código, prueba o programa. */
  function tipoDe(ruta) {
    const nombre = ruta.split('/').pop();
    if (/\.feature$/.test(nombre) || (/\.mjs$/.test(nombre) && ruta.startsWith('tests/'))) return 'prueba';
    if (/\.mjs$/.test(nombre)) return 'codigo';
    if (/\.(json|ya?ml)$|^\.gitignore$|^CODEOWNERS$/.test(nombre)) return 'datos';
    return /\.(md|txt|html)$/.test(nombre) ? 'documento' : 'programa';
  }

  /**
   * Crea el mapa. `abrir(ruta)` enseña el contenido en el diagrama; `cambiarMomento(m)` cambia el de toda la página;
   * `rotulo` da los textos comunes del plano; `ampliado()` dice si ocupa la ventana; `alCambiar()` avisa de que ha
   * cambiado el tamaño, el árbol o la ruta trazada; `alLimpiar()`, de que se ha quitado la búsqueda.
   */
  window.crearMapaFicheros = function ({ datos, momento, abrir, cambiarMomento, rotulo, proyecto, ampliado, alCambiar, alLimpiar }) {
    const T = datos.textos, E = datos.entradas, porRuta = new Map(E.map(e => [e.ruta, e])), t = (k, v) => rellena(T[k], v);
    const color = z => COLOR[(datos.zonas.find(x => x.id === z) || {}).color] || COLOR.marino;
    const est = { momento, clase: null, estado: null, busca: '', ruta: null, camino: null, ocultas: new Set() };
    const indice = new Map(E.map(e => [e.ruta, norm([e.ruta, e.breve, e.sobre, e.nombre || ''].join(' '))]));
    const presencia = e => presenciaEn(e, est.momento);
    const todos = Object.fromEntries(Object.entries(datos.relaciones).map(([m, l]) => [m, l.map((a, i) => ({ ...a, i }))])), enlaces = () => todos[est.momento];
    const visibles = () => enlaces().filter(a => !est.ocultas.has(a.capa));
    const unidas = r => visibles().filter(a => a.de === r || a.a === r);
    const pasa = e => (!est.clase || e.clase === est.clase) && (!est.estado || presencia(e) === est.estado) && (!est.busca || indice.get(e.ruta).includes(est.busca));
    const quieto = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---------- las piezas de la página ----------
    const mundo = s('g'), fondo = s('g'), cables = s('g', { class: 'mapf__cables' }), vivos = s('g', { class: 'mapf__vivos' }), fichas = s('g'), encima = s('g');
    mundo.append(fondo, cables, vivos, fichas, encima); // los enlaces pasan por detrás de las fichas, para no tachar sus nombres
    const defs = s('defs', null, Object.entries(CAPAS).map(([k, v]) => s('marker', { id: 'mapf-m-' + k, viewBox: '0 0 9 10', refX: '8', refY: '5', markerWidth: '9', markerHeight: '10', markerUnits: 'userSpaceOnUse', orient: 'auto' }, s('path', { d: 'M0 0L9 5L0 10L2.4 5Z', fill: v[1] }))));
    const mapa = s('svg', { class: 'mapf__mapa', role: 'group', 'aria-label': t('mapaAria') }, defs, mundo);
    const mini = s('svg', { class: 'plano__mini mapf__mini', 'aria-label': rotulo('miniAria') }), nota = h('div', { class: 'plano__tip', hidden: true });
    const lienzo = h('div', { class: 'mapf__lienzo' }, mapa, mini, nota);
    const accion = (texto, al, at) => h('button', { type: 'button', onclick: al, ...at }, texto);
    const ramas = h('div', { class: 'plano__ramas' });
    const arbol = h('div', { class: 'plano__arbol mapf__arbol', role: 'group', 'aria-label': rotulo('arbolAria') },
      h('div', { class: 'plano__raiz' }, accion(proyecto, () => limpiar(true), { class: 'plano__raiz-nombre' }),
        accion('＋', () => { cerradas.clear(); pintarArbol(); }, { 'aria-label': rotulo('desplegar') }), accion('−', () => { for (const e of E) if (esDir(e.ruta)) cerradas.add(e.ruta); pintarArbol(); }, { 'aria-label': rotulo('recoger') })),
      ramas, h('div', { class: 'plano__estado' }, t('total', { rutas: E.length, ficheros: E.filter(e => !esDir(e.ruta)).length, carpetas: E.filter(e => esDir(e.ruta)).length })));
    const ficha = crearFicha({ datos, momento: () => est.momento, elegir: r => elegir(r, true), abrir, cambiarMomento });
    const selDe = h('select', { 'aria-label': rotulo('origenRuta'), onchange: () => trazar() }), selA = h('select', { 'aria-label': rotulo('destinoRuta'), onchange: () => trazar() });
    const soloFlechas = h('input', { type: 'checkbox', onchange: () => trazar() }), resultado = h('span', { class: 'mapf__resultado', role: 'status' });
    const barraRuta = h('div', { class: 'plano__ruta', hidden: true }, h('label', null, rotulo('de') + ' ', selDe),
      accion('⇄', () => { const a = selDe.value; selDe.value = selA.value; selA.value = a; trazar(); }, { 'aria-label': rotulo('intercambiar') }), h('label', null, rotulo('a') + ' ', selA),
      h('label', null, soloFlechas, ' ' + rotulo('soloFlechas')), resultado, accion('×', () => limpiar(), { 'aria-label': rotulo('cerrarRuta') }));
    const el = h('section', { class: 'fich mapf', 'aria-label': t('aria') }, arbol, h('div', { class: 'mapf__centro' }, barraRuta, lienzo), ficha.el);
    const barra = h('div', { class: 'mapf__filtros', role: 'group', 'aria-label': t('filtrosAria') }), leyenda = h('div', { class: 'mapf__leyenda' });

    // ---------- el dibujo ----------
    let plan = null, medidas = [0, 0], sitios = new Map(), raiz = null, lineas = new Map(), avances = [], z = 1, x = 0, y = 0, ajustado = true, volver = false, cuadro = 0, viaje = 0, senalada = null, conFoco = '';
    const cerradas = new Set();
    const ancho = () => lienzo.clientWidth || 1290, alto = () => lienzo.clientHeight || 760;
    // en pantallas estrechas la ficha se abre sobre el dibujo: lo que queda a la vista es lo de encima
    const altoLibre = () => {
      const f = ficha.el.getBoundingClientRect(), l = lienzo.getBoundingClientRect();
      return f.width && f.left < l.right - 2 && f.top < l.bottom ? Math.max(120, f.top - l.top) : alto();
    };
    const letra = (texto, maximo, w, minimo = 8) => Math.max(minimo, Math.min(maximo, maximo * w / medir(texto, maximo)));
    /** El mayor tamaño con el que un nombre cabe en `w` × `a`, partido si hace falta por sus guiones y puntos. */
    const parte = (texto, w, a) => {
      const seguido = Math.min(21, w / medir(texto, 1));
      if (seguido >= 16) return { tam: seguido, filas: [texto] };
      for (let tam = 19; ; tam -= 0.5) {
        const filas = partir(texto, w, tam, 3);
        if (tam <= 9 || (filas.length * (tam + 1) <= a && !filas.join('').endsWith('…') && filas.every(f => medir(f, tam) <= w))) return { tam, filas };
      }
    };

    function pintarFicheroEn(e, c) {
      const { w, h: a } = c, tipo = tipoDe(e.ruta), nombre = nombreDe(e.ruta), n = parte(nombre, w - 30, a - 15), b = partir(e.breve, w - 12, 10, 2);
      const alto1 = n.tam + 1, y1 = 12 + (a - 12 - alto1 * n.filas.length) / 2 + n.tam * 0.8;
      return s('g', { class: 'mapf__ficha mapf__ficha--' + tipo, 'data-ruta': e.ruta, role: 'button', tabindex: '-1', transform: `translate(${c.x} ${c.y})` },
        s('rect', { class: 'mapf__marco', width: w, height: a, rx: 5 }), s('path', { class: 'mapf__cabeza', d: `M0 12V5a5 5 0 0 1 5-5H${w - 5}a5 5 0 0 1 5 5v7Z` }),
        s('g', { class: 'mapf__n0' }, dibujo(tipo, w / 2 - 26, 19, 29), forma(e.clase, w / 2 + 22, 34, 1.8)),
        s('g', { class: 'mapf__n12' }, s('rect', { class: 'mapf__pestana', x: w - 19, y: 0.9, width: 14, height: 10.4, rx: 2.5 }), forma(e.clase, w - 12, 6, 0.86)),
        s('g', { class: 'mapf__n1' }, dibujo(tipo, 4, 25, 19), n.filas.map((f, i) => s('text', { x: 26, y: y1 + i * alto1, 'font-size': n.tam, class: 'mapf__nombre' }, f))),
        s('g', { class: 'mapf__n2' }, dibujo(tipo, 5, 1.6, 9, 'mapf__dib--cab'), s('text', { x: 18, y: 9, 'font-size': 7.6, class: 'mapf__tipo' }, t('tipo-' + tipo)), s('text', { x: 6, y: 25, 'font-size': letra(nombre, 12.5, w - 12), class: 'mapf__nombre' }, nombre),
          b.map((f, i) => s('text', { x: 6, y: 37 + i * 11.5, 'font-size': 10, class: 'mapf__breve' }, f))),
        s('g', { class: 'mapf__insignia', transform: `translate(${w - 29} 7)` }, s('path', { d: 'M-5 0h10M0-5v10' })));
    }
    function pintarCarpetaEn(e, c, zona) {
      const nombre = c.zona && !c.ruta ? t('raiz') : c.nombre, n = e || c.zona ? E.filter(q => (c.zona ? q.zona === c.ruta : q.ruta !== c.ruta && q.ruta.startsWith(c.ruta))) : [];
      const at = { transform: `translate(${c.x} ${c.y})`, class: 'mapf__carpeta' + (c.zona ? ' mapf__carpeta--zona' : '') };
      if (e) Object.assign(at, { 'data-ruta': e.ruta, role: 'button', tabindex: '-1' });
      const g = s('g', at, s('rect', { class: 'mapf__suelo', width: c.w, height: c.h, rx: c.zona ? 9 : 6 }));
      if (!c.zona) {
        const tam = letra(nombre, 16.5, c.w - 32 - (n.length > 1 ? 20 : 0));
        g.append(dibujo('carpeta', 8, 6, 16), s('text', { x: 29, y: 19.5, 'font-size': tam, class: 'mapf__rotulo' }, nombre));
        if (n.length > 1) g.append(s('text', { x: c.w - 9, y: 19.5, 'font-size': 14, 'text-anchor': 'end', class: 'mapf__cuantas' }, String(n.length)));
        return g;
      }
      const cuantas = n.length === 1 ? t('unaRuta') : t('nRutas', { n: n.length }), tope = 26 * (c.w - 40) / (medir(nombre, 26) + medir(cuantas, 18) + 22);
      const titulo = s('g', { class: 'mapf__titulo' }, dibujo('carpeta', 11, 10, 23), s('text', { x: 41, y: 31, class: 'mapf__rotulo' }, nombre), s('text', { x: c.w - 12, y: 31, 'text-anchor': 'end', class: 'mapf__cuantas' }, cuantas));
      titulo.style.setProperty('--tope', Math.min(34, tope));
      g.append(titulo, s('g', { class: 'mapf__sobre' }, c.sobre.map((f, i) => s('text', { x: 12, y: 54 + i * 18, 'font-size': 16.5 }, f))));
      const tramos = s('g', { class: 'mapf__avance' });
      avances.push([tramos, n, c]); g.append(tramos);
      return g;
    }
    /** En la cabecera de cada zona, cuánto existe ya, cuánto es nuevo y cuánto falta. */
    function pintarAvance([g, n, c]) {
      let bx = 12;
      g.replaceChildren(...ESTADOS.map(k => {
        const p = n.filter(q => presencia(q) === k).length * (c.w - 24) / n.length, r = p && s('rect', { class: 'mapf__tramo mapf__tramo--' + k, x: bx, y: c.cab - (k === 'nuevo' ? 15 : 13), width: Math.max(1, p - 2), height: k === 'nuevo' ? 9 : 5, rx: 2 });
        bx += p; return r;
      }).filter(Boolean));
    }

    // un enlace sale del borde que mira al otro extremo; en una carpeta, de su rótulo
    const ancla = r => { const c = sitios.get(r); return c && (c.carpeta ? { x: c.x, y: c.y, w: Math.min(c.w, 60 + medir(c.nombre, 16)), h: c.zona ? 40 : c.cab } : c); };
    function trazo(a) {
      const p = ancla(a.de), q = ancla(a.a);
      if (!p || !q) return null;
      if (a.de === a.a) { const r = p.x + p.w; return `M${r - 34} ${p.y}C${r - 34} ${p.y - 26} ${r + 26} ${p.y - 22} ${r + 1} ${p.y + 20}`; }
      const px = p.x + p.w / 2, py = p.y + p.h / 2, qx = q.x + q.w / 2, qy = q.y + q.h / 2, dx = qx - px, dy = qy - py;
      const reparto = ((a.i * 7) % 5 - 2) * 5;
      if (Math.abs(dy) * 1.1 > Math.abs(dx) || (dx > 0 ? q.x < p.x + p.w + 12 : p.x < q.x + q.w + 12)) {
        const v = Math.sign(dy) || 1, y1 = v > 0 ? p.y + p.h : p.y, y2 = v > 0 ? q.y - 2 : q.y + q.h + 2, k = v * Math.max(18, Math.min(150, Math.abs(y2 - y1) * 0.45));
        return `M${px + reparto} ${y1}C${px + reparto} ${y1 + k} ${qx + reparto} ${y2 - k} ${qx + reparto} ${y2}`;
      }
      const v = Math.sign(dx), x1 = v > 0 ? p.x + p.w : p.x, x2 = v > 0 ? q.x - 2 : q.x + q.w + 2, k = v * Math.max(14, Math.min(190, Math.abs(x2 - x1) * 0.45));
      return `M${x1} ${py + reparto}C${x1 + k} ${py + reparto} ${x2 - k} ${qy + reparto} ${x2} ${qy + reparto}`;
    }
    const pintarCable = (a, d) => s('g', { class: 'mapf__cable mapf__cable--' + a.capa, 'data-de': a.de, 'data-a': a.a, 'data-capa': a.capa },
      s('path', { class: 'mapf__halo', d }), s('path', { class: 'mapf__trazo', d, 'marker-end': `url(#mapf-m-${a.capa})` }));

    /** Coloca y dibuja el mapa entero para el tamaño del lienzo. */
    function componer() {
      medidas = [ancho(), alto()];
      plan = disponer(datos, { ancho: medidas[0], alto: medidas[1] });
      sitios = new Map(plan.sitio);
      const piezas = [];
      if (plan.franja) piezas.push(s('text', { class: 'mapf__franja', x: plan.franja.x + 2, y: plan.franja.y + 25, 'font-size': 22 }, t('recorrido')));
      for (const f of plan.flechas) {
        const v = f.x1 === f.x2, l = v ? f.y2 - f.y1 : f.x2 - f.x1, k = v ? 9 : 14;
        piezas.push(s('path', { class: 'mapf__flecha', transform: `translate(${f.x1} ${f.y1})` + (v ? ' rotate(90)' : ''), d: `M0 ${-k / 2}H${l - k}V${-k}L${l} 0L${l - k} ${k}V${k / 2}H0Z` }));
      }
      fondo.replaceChildren(...piezas);
      const nodos = [], tarjetas = [];
      avances = [];
      for (const c of plan.cajas) { const zona = (porRuta.get(c.ruta) || { zona: c.ruta }).zona, g = pintarCarpetaEn(porRuta.get(c.ruta), c, zona); g.style.setProperty('--c', color(zona)); nodos.push(g); if (!c.ruta) raiz = g; }
      for (const e of E) if (!esDir(e.ruta)) { const g = pintarFicheroEn(e, sitios.get(e.ruta)); g.style.setProperty('--c', color(e.zona)); tarjetas.push(g); }
      fondo.append(...nodos); fichas.replaceChildren(...tarjetas);
      lineas = new Map([...nodos, ...tarjetas].filter(g => g.getAttribute('data-ruta')).map(g => [g.getAttribute('data-ruta'), g]));
      mini.setAttribute('viewBox', `0 0 ${plan.ancho} ${plan.alto}`); mini.setAttribute('preserveAspectRatio', plan.columna ? 'none' : 'xMidYMid meet');
      for (const [q, c] of [[mini, 'mapf__mini--columna'], [mapa, 'mapf__mapa--columna']]) q.classList.toggle(c, plan.columna);
      mini.replaceChildren(...plan.cajas.filter(c => c.zona).map(c => { const r = s('rect', { class: 'mapf__mini-zona', x: c.x, y: c.y, width: c.w, height: c.h, rx: 14 }); r.style.setProperty('--c', color(c.ruta)); return r; }), s('rect', { class: 'mapf__ventana', x: 0, y: 0, width: 10, height: 10 }));
      conFoco = conFoco && lineas.has(conFoco) ? conFoco : 'intentions/';
      if (lineas.has(conFoco)) lineas.get(conFoco).setAttribute('tabindex', '0');
      pintarEstado();
    }
    /** Lo que cambia con el momento: qué existe, qué es nuevo, qué falta y qué enlaces hay. Las fichas no se mueven. */
    function pintarEstado() {
      for (const e of E) {
        const g = lineas.get(e.ruta), p = presencia(e);
        if (!g) continue;
        for (const k of ESTADOS) g.classList.toggle('es-' + k, k === p);
        g.setAttribute('aria-label', [e.ruta, e.breve.replace(/\.$/, ''), t('clase-' + e.clase), t(p)].join('. '));
      }
      cables.replaceChildren(...enlaces().map(a => { const d = trazo(a); return d && pintarCable(a, d); }).filter(Boolean));
      avances.forEach(pintarAvance); pintarBarras(); pintarArbol(); atenuar();
    }

    // ---------- filtros, leyenda y árbol ----------
    function pintarBarras() {
      barra.replaceChildren(...CLASES.map(c => h('button', { type: 'button', 'data-clase': c, title: t('clase-' + c + 'D'), 'aria-pressed': String(est.clase === c), onclick: () => { est.clase = est.clase === c ? null : c; refrescar(); } }, marca(c), h('span', null, t('clase-' + c)), h('b', null, String(E.filter(e => e.clase === c).length)))));
      const tipo = k => { const g = s('svg', { viewBox: '-1 -1 26 26', 'aria-hidden': 'true', class: 'fich__ic' }, s('path', { d: DIBUJO[k] })); return h('span', null, g, t('tipo-' + k)); };
      const cable = k => h('button', { type: 'button', 'data-capa': k, 'aria-pressed': String(!est.ocultas.has(k)), onclick: () => { if (est.ocultas.has(k)) est.ocultas.delete(k); else est.ocultas.add(k); refrescar(); } }, h('i', { class: 'mapf__muestra mapf__muestra--' + k, 'aria-hidden': 'true' }), rotulo(CAPAS[k][0]), h('b', null, String(enlaces().filter(a => a.capa === k).length)));
      const estado = k => { const n = E.filter(e => presencia(e) === k).length; return h('button', { type: 'button', 'data-estado': k, 'aria-pressed': String(est.estado === k), onclick: () => { est.estado = est.estado === k ? null : k; refrescar(); } }, h('i', { class: 'mapf__cuadro mapf__cuadro--' + k, 'aria-hidden': 'true' }), t(k), h('b', null, String(n))); };
      leyenda.replaceChildren(h('div', { class: 'mapf__tipos' }, TIPOS.map(tipo)), h('div', { role: 'group', 'aria-label': t('enEjemplo') }, ESTADOS.map(estado)), h('div', { role: 'group', 'aria-label': rotulo('capasAria') }, Object.keys(CAPAS).map(cable)));
    }
    function pintarArbol() {
      if (arbol.hidden) return;
      const scroll = ramas.scrollTop, elegida = est.ruta, filas = [];
      const poner = (r, nivel) => {
        const e = porRuta.get(r), cerrada = cerradas.has(r), p = e ? presencia(e) : 'esta';
        const b = h('button', { type: 'button', title: r, 'data-rama': r, 'aria-label': r + '. ' + t(p), 'aria-expanded': esDir(r) ? String(!cerrada) : null, class: (esDir(r) ? 'plano__rama' : 'plano__hoja') + ' es-' + p + (elegida === r ? ' elegida' : elegida && elegida.startsWith(r) ? ' padre' : '') + (e && !pasa(e) ? ' callada' : ''),
          onclick: ev => { if (esDir(r) && ev.target.tagName === 'I') { if (cerrada) cerradas.delete(r); else cerradas.add(r); pintarArbol(); return; } if (window.matchMedia('(max-width: 930px)').matches) verArbol(false); elegir(r, true); } },
        esDir(r) ? h('i', { 'aria-hidden': 'true' }, cerrada ? '›' : '⌄') : null, esDir(r) ? icono('carpeta') : icono('fichero'), h('span', null, nombreDe(r)), p === 'nuevo' ? h('small', { 'aria-hidden': 'true' }, '＋') : null);
        b.style.setProperty('--nivel', nivel); b.style.setProperty('--tc', color(e ? e.zona : ''));
        filas.push(b);
        if (esDir(r) && !cerrada) hijos(r, nivel + 1);
      };
      const hijos = (r, nivel) => { const de = E.map(e => e.ruta).filter(q => q !== r && q.startsWith(r) && !q.slice(r.length).replace(/\/$/, '').includes('/')); for (const q of [...de.filter(esDir), ...de.filter(q => !esDir(q))]) poner(q, nivel); };
      hijos('', 0);
      ramas.replaceChildren(...filas);
      ramas.scrollTop = scroll;
      const mia = elegida && filas.find(b => b.getAttribute('data-rama') === elegida);
      if (mia) { const d = mia.getBoundingClientRect().top - ramas.getBoundingClientRect().top; if (d < 0 || d > ramas.clientHeight - 30) ramas.scrollTop += d - 90; }
    }
    function verArbol(si) { arbol.hidden = !si; pintarArbol(); alCambiar(); }

    // ---------- qué destaca y qué se atenúa ----------
    function atenuar() {
      // al pasar por una carpeta se la nombra, pero no se apaga el resto: el puntero cruza carpetas todo el rato
      const foco = est.camino ? null : (senalada && !esDir(senalada) ? senalada : est.ruta), filtra = est.clase || est.estado || est.busca;
      const juntas = new Set(), claras = [];
      if (est.camino) { est.camino.rutas.forEach(r => juntas.add(r)); claras.push(...est.camino.pasos); } else if (foco) {
        juntas.add(foco);
        for (const a of unidas(foco)) { juntas.add(a.de); juntas.add(a.a); claras.push(a); }
        if (esDir(foco)) for (const e of E) if (e.ruta.startsWith(foco)) juntas.add(e.ruta);
      }
      const destaca = juntas.size > 0;
      mapa.classList.toggle('mapf__mapa--foco', destaca || !!filtra);
      for (const e of E) {
        const g = lineas.get(e.ruta);
        if (!g) continue;
        g.classList.toggle('callada', destaca ? !juntas.has(e.ruta) : filtra ? !pasa(e) : false);
        g.classList.toggle('unida', destaca && juntas.has(e.ruta) && e.ruta !== foco);
        g.classList.toggle('elegida', e.ruta === est.ruta);
        g.setAttribute('aria-pressed', String(e.ruta === est.ruta));
      }
      // la raíz es una zona sin ruta propia: se atenúa cuando ninguno de sus ficheros está encendido
      if (raiz) raiz.classList.toggle('callada', E.filter(e => e.zona === '').every(e => (destaca ? !juntas.has(e.ruta) : filtra ? !pasa(e) : false)));
      for (const c of cables.children) c.classList.toggle('oculta', est.ocultas.has(c.getAttribute('data-capa')));
      const numeros = est.camino ? est.camino.rutas.map((r, i) => { const a = ancla(r); return s('g', { class: 'mapf__paso', transform: `translate(${a.x} ${a.y})` }, s('circle', { r: 11 }), s('text', { y: 4.6, 'text-anchor': 'middle', 'font-size': 13 }, String(i + 1))); }) : [];
      vivos.replaceChildren(...claras.map(a => pintarCable(a, trazo(a)))); encima.replaceChildren(...numeros);
    }
    function refrescar() { pintarBarras(); pintarArbol(); atenuar(); if (est.camino) trazar(); }

    // ---------- la cámara ----------
    const zTodo = () => (plan.columna ? (ancho() - 24) / plan.ancho : Math.min(ancho() / plan.ancho, alto() / plan.alto));
    function colocar() {
      cuadro = 0;
      const m = 80;
      x = Math.max(m - plan.ancho * z, Math.min(ancho() - m, x)); y = Math.max(m - plan.alto * z, Math.min(alto() - m, y));
      mundo.setAttribute('transform', `translate(${x} ${y}) scale(${z})`);
      mapa.classList.toggle('mapf--lejos', z < 0.43); mapa.classList.toggle('mapf--medio', z >= 0.43 && z < 1.1); mapa.classList.toggle('mapf--cerca', z >= 1.1);
      mapa.style.setProperty('--kz', Math.max(22, Math.min(34, 15.5 / z)));
      mini.classList.toggle('plano__mini--oculto', !plan.columna && z <= zTodo() * 1.1);
      const v = mini.querySelector('.mapf__ventana');
      if (v) for (const [k, n] of Object.entries({ x: -x / z, y: -y / z, width: ancho() / z, height: alto() / z })) v.setAttribute(k, n);
      alCambiar();
    }
    const pedir = () => { if (!cuadro) cuadro = requestAnimationFrame(colocar); };
    const parar = () => { if (viaje) cancelAnimationFrame(viaje); viaje = 0; };
    function viajar(nz, nx, ny) {
      parar();
      if (quieto() || el.hidden || !window.performance) { z = nz; x = nx; y = ny; colocar(); return; }
      const de = [z, x, y], t0 = performance.now(), dura = 280;
      const paso = ahora => {
        const p = Math.min(1, (ahora - t0) / dura), k = 1 - (1 - p) ** 3;
        z = de[0] + (nz - de[0]) * k; x = de[1] + (nx - de[1]) * k; y = de[2] + (ny - de[2]) * k;
        viaje = p < 1 ? requestAnimationFrame(paso) : 0;
        colocar();
      };
      viaje = requestAnimationFrame(paso);
    }
    function ajustar(suave) {
      const k = zTodo(), nx = plan.columna ? 0 : (ancho() - plan.ancho * k) / 2, ny = plan.columna ? 0 : (alto() - plan.alto * k) / 2;
      ajustado = true; volver = false;
      if (suave) viajar(k, nx, ny); else { parar(); z = k; x = nx; y = ny; colocar(); }
    }
    function escalar(f, cx = ancho() / 2, cy = alto() / 2) {
      parar(); quitarNota(); ajustado = volver = false;
      const n = Math.max(Math.min(zTodo(), alto() / plan.alto) * 0.8, Math.min(4, z * f));
      x = cx + (x - cx) * n / z; y = cy + (y - cy) * n / z; z = n; pedir();
    }
    /** Encuadra unas rutas; si ya se ven con un tamaño que se lee, no se mueve nada. */
    function mirar(rutas, siempre) {
      const q = rutas.map(r => sitios.get(r)).filter(Boolean);
      if (!q.length) return;
      const l = Math.min(...q.map(c => c.x)), r = Math.max(...q.map(c => c.x + c.w)), a = Math.min(...q.map(c => c.y)), b = Math.max(...q.map(c => c.y + c.h));
      const libre = altoLibre(), dentro = l * z + x >= 0 && r * z + x <= ancho() && a * z + y >= 0 && b * z + y <= libre;
      if (dentro && !siempre) return;
      let nz = Math.min((ancho() - 40) / (r - l), (libre - 40) / (b - a), Math.max(z, 1.25));
      if (!siempre) nz = Math.max(nz, Math.min(z, zTodo()));
      nz = Math.max(plan.columna ? z : nz, zTodo()); volver = volver || ajustado; ajustado = false;
      // si no cabe todo, manda la primera, que es la elegida
      const alta = (b - a) * nz > libre - 30, c = q[0], arriba = 14 - a * nz, cabe = (c.y + c.h) * nz + arriba < libre;
      viajar(nz, plan.columna && nz <= zTodo() * 1.02 ? 0 : ancho() / 2 - (l + r) / 2 * nz, !alta ? libre / 2 - (a + b) / 2 * nz : cabe ? arriba : libre / 2 - (c.y + c.h / 2) * nz);
    }
    function reencajar() {
      if (!plan || el.hidden || !lienzo.clientWidth) return;
      const [w, a] = medidas;
      if (w === ancho() && a === alto()) return;
      // la ficha lateral estrecha el lienzo: el dibujo no se recoloca, solo se deja a la vista lo elegido
      if (est.ruta || est.camino) { const c = est.ruta && sitios.get(est.ruta); if (c && c.w * z < ancho()) mirar([est.ruta]); else pedir(); return; }
      if (ajustado || volver) { const suave = volver; componer(); ajustar(suave); } else pedir();
    }

    // ---------- elegir, buscar y trazar una ruta ----------
    function elegir(ruta, llevar) {
      const antes = est.ruta;
      est.ruta = ruta && porRuta.has(ruta) ? ruta : null; est.camino = null; barraRuta.hidden = true; senalada = null;
      if (est.ruta) {
        if (!pasa(porRuta.get(est.ruta))) { est.clase = est.estado = null; est.busca = ''; alLimpiar(); pintarBarras(); }
        for (let i = est.ruta.indexOf('/'); i >= 0; i = est.ruta.indexOf('/', i + 1)) if (i < est.ruta.length - 1) cerradas.delete(est.ruta.slice(0, i + 1));
      }
      quitarNota(); ficha.pintar(est.ruta); el.classList.toggle('fich--con-ficha', !!est.ruta);
      pintarArbol(); atenuar();
      if (est.ruta) { darFoco(est.ruta, llevar); mirar(llevar ? [est.ruta, ...(esDir(est.ruta) ? [] : unidas(est.ruta).flatMap(a => [a.de, a.a]))] : [est.ruta]); if (llevar && z < 0.43) mirar([est.ruta], true); } else { if (antes) darFoco(antes, el.contains(document.activeElement)); if (medidas[0] !== ancho() || medidas[1] !== alto()) reencajar(); else if (volver) ajustar(true); }
      alCambiar();
    }
    function darFoco(r, enfocar) {
      const g = lineas.get(r);
      if (!g) return;
      if (lineas.has(conFoco)) lineas.get(conFoco).setAttribute('tabindex', '-1');
      conFoco = r; g.setAttribute('tabindex', '0');
      if (enfocar) g.focus({ preventScroll: true });
    }
    function limpiar(todo) {
      if (todo) { est.clase = est.estado = null; est.busca = ''; est.ocultas.clear(); alLimpiar(); pintarBarras(); }
      elegir(null);
      if (todo) { componer(); ajustar(true); }
    }
    function buscar(q) { est.busca = norm(q.trim()); if (est.busca && (est.ruta || est.camino)) elegir(null); pintarArbol(); atenuar(); return est.busca ? E.filter(pasa).sort((a, b) => !norm(nombreDe(a.ruta)).startsWith(est.busca) - !norm(nombreDe(b.ruta)).startsWith(est.busca)) : E; }
    /** Abre el buscador de rutas entre dos piezas con enlaces, o lo cierra. */
    function ponerRuta(de, a) {
      if (!barraRuta.hidden && !de) { limpiar(); return; }
      const con = [...new Set(enlaces().flatMap(q => [q.de, q.a]))].sort(), inicial = de && con.includes(de) ? de : est.ruta && con.includes(est.ruta) ? est.ruta : con[0];
      const lejos = a || (con.filter(r => r !== inicial).map(r => camino(inicial, r)).filter(Boolean).sort((p, q) => q.rutas.length - p.rutas.length)[0] || { rutas: [con[con.length - 1]] }).rutas.slice(-1)[0];
      elegir(null);
      for (const [q, v] of [[selDe, inicial], [selA, lejos]]) { q.replaceChildren(...con.map(r => h('option', { value: r }, r))); q.value = v; }
      barraRuta.hidden = false; trazar();
    }
    function camino(de, a) {
      const previo = new Map([[de, null]]), cola = [de], pares = visibles();
      while (cola.length) {
        const r = cola.shift();
        if (r === a) { const rutas = [], pasos = []; for (let q = r; q; q = previo.get(q) && previo.get(q).desde) { rutas.unshift(q); if (previo.get(q)) pasos.unshift(previo.get(q).por); } return { rutas, pasos }; }
        for (const e of pares) for (const [p, q] of soloFlechas.checked ? [[e.de, e.a]] : [[e.de, e.a], [e.a, e.de]]) if (p === r && !previo.has(q)) { previo.set(q, { desde: r, por: e }); cola.push(q); }
      }
      return null;
    }
    function trazar() {
      const c = camino(selDe.value, selA.value);
      est.camino = c || { rutas: [selDe.value, selA.value], pasos: [] };
      resultado.textContent = !c ? rotulo('sinRuta') : c.pasos.length === 1 ? rotulo('unSalto') : rellena(rotulo('nSaltos'), { n: c.pasos.length });
      atenuar(); mirar(est.camino.rutas, true); alCambiar();
    }

    // ---------- puntero, rueda y teclado ----------
    const rutaEn = o => { const g = o.closest('[data-ruta]'); return g ? g.getAttribute('data-ruta') : null; };
    function quitarNota() { nota.hidden = true; if (senalada) { senalada = null; atenuar(); } }
    function senalar(ev) {
      const r = rutaEn(ev.target);
      if (!r) { quitarNota(); return; }
      if (senalada !== r) {
        senalada = r;
        // con una ficha elegida, al pasar por otras solo se nombra cada una
        if (!est.ruta && !est.camino) atenuar();
        const e = porRuta.get(r), n = unidas(r).length;
        nota.replaceChildren(h('b', null, r), h('span', null, e.breve), h('small', null, [esDir(r) ? null : t('tipo-' + tipoDe(r)), t('clase-' + e.clase), t(presencia(e)), n ? (n === 1 ? rotulo('unEnlace') : rellena(rotulo('nEnlaces'), { n })) : null].filter(Boolean).join(' · ')));
        nota.hidden = false;
      }
      const c = lienzo.getBoundingClientRect(), px = ev.clientX - c.left, py = ev.clientY - c.top;
      nota.style.setProperty('left', Math.max(2, Math.min(ancho() - nota.offsetWidth - 5, px + 15)) + 'px');
      nota.style.setProperty('top', Math.max(2, py + nota.offsetHeight + 23 < alto() ? py + 16 : py - nota.offsetHeight - 10) + 'px');
    }
    mapa.addEventListener('wheel', ev => {
      if (!ampliado() && !ev.ctrlKey && !ev.metaKey) return;
      ev.preventDefault();
      const r = lienzo.getBoundingClientRect();
      escalar(Math.exp(-Math.max(-0.28, Math.min(0.28, ev.deltaY * (ev.ctrlKey ? 0.012 : 0.002)))), ev.clientX - r.left, ev.clientY - r.top);
    }, { passive: false });
    const dedos = new Map();
    let arrastre = null, pellizco = 0;
    mapa.addEventListener('pointerdown', ev => {
      if (ev.button !== 0) return;
      parar(); quitarNota(); dedos.set(ev.pointerId, [ev.clientX, ev.clientY]);
      try { mapa.setPointerCapture(ev.pointerId); } catch (err) { /* sin captura */ }
      if (dedos.size > 1) { arrastre = null; pellizco = 0; return; }
      arrastre = { sx: ev.clientX, sy: ev.clientY, x, y, ruta: rutaEn(ev.target), movido: false };
    });
    mapa.addEventListener('pointermove', ev => {
      if (dedos.has(ev.pointerId)) dedos.set(ev.pointerId, [ev.clientX, ev.clientY]);
      if (dedos.size >= 2) {
        const [a, b] = dedos.values(), d = Math.hypot(a[0] - b[0], a[1] - b[1]), r = lienzo.getBoundingClientRect();
        if (pellizco && d) escalar(d / pellizco, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top);
        pellizco = d; return;
      }
      if (!arrastre) { if (!dedos.size && ev.pointerType !== 'touch') senalar(ev); return; }
      const dx = ev.clientX - arrastre.sx, dy = ev.clientY - arrastre.sy;
      if (Math.abs(dx) + Math.abs(dy) > 5) arrastre.movido = true;
      if (arrastre.movido) { ajustado = volver = false; mapa.classList.add('arrastrando'); x = arrastre.x + dx; y = arrastre.y + dy; pedir(); }
    });
    function soltar(ev) {
      const a = arrastre; arrastre = null; dedos.delete(ev.pointerId); mapa.classList.remove('arrastrando');
      if (!a || a.movido || ev.type !== 'pointerup') return;
      if (!a.ruta) { if (est.ruta) elegir(null); return; }
      if (!barraRuta.hidden && Array.from(selA.children).some(o => o.value === a.ruta)) { selA.value = a.ruta; trazar(); return; }
      elegir(est.ruta === a.ruta ? null : a.ruta);
    }
    mapa.addEventListener('pointerup', soltar); mapa.addEventListener('pointercancel', soltar); mapa.addEventListener('pointerleave', quitarNota);
    const saltar = ev => { const r = mini.getBoundingClientRect(), k = plan.columna ? [r.width / plan.ancho, r.height / plan.alto] : Array(2).fill(Math.min(r.width / plan.ancho, r.height / plan.alto)); parar(); ajustado = volver = false;
      if (!plan.columna) x = ancho() / 2 - (ev.clientX - r.left - (r.width - plan.ancho * k[0]) / 2) / k[0] * z;
      y = alto() / 2 - (ev.clientY - r.top - (r.height - plan.alto * k[1]) / 2) / k[1] * z; pedir(); };
    mini.addEventListener('pointerdown', ev => { mini.setPointerCapture(ev.pointerId); saltar(ev); });
    mini.addEventListener('pointermove', ev => { if (mini.hasPointerCapture(ev.pointerId)) saltar(ev); });
    // con las flechas se pasa a la pieza más cercana en esa dirección, y el mapa la sigue
    function vecina(r, tecla) {
      const c = ancla(r), cx = c.x + c.w / 2, cy = c.y + c.h / 2, h1 = /Left|Right/.test(tecla), v = /Right|Down/.test(tecla) ? 1 : -1;
      let mejor = null, coste = Infinity;
      for (const q of lineas.keys()) {
        if (q === r) continue;
        const d = ancla(q), dx = d.x + d.w / 2 - cx, dy = d.y + d.h / 2 - cy, recto = (h1 ? dx : dy) * v, lado = Math.abs(h1 ? dy : dx);
        if (recto > 6 && recto + lado * 2.4 < coste) { coste = recto + lado * 2.4; mejor = q; }
      }
      return mejor;
    }
    mapa.addEventListener('keydown', ev => {
      const r = rutaEn(ev.target);
      if (!r || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); elegir(est.ruta === r ? null : r); }
      if (/^Arrow/.test(ev.key)) { ev.preventDefault(); const q = vecina(r, ev.key); if (q) { darFoco(q, true); mirar([q]); } }
    });
    mapa.addEventListener('focusin', ev => { const r = rutaEn(ev.target); if (r && !est.ruta && !est.camino && ev.target.matches(':focus-visible')) { senalada = r; atenuar(); } });
    mapa.addEventListener('focusout', quitarNota);
    el.addEventListener('keydown', ev => { if (ev.key === 'Escape' && (est.ruta || est.camino)) { ev.stopPropagation(); elegir(null); } });

    // ---------- arranque ----------
    arbol.hidden = !!window.matchMedia && window.matchMedia('(max-width: 1500px)').matches;
    componer();
    if (window.ResizeObserver) new ResizeObserver(reencajar).observe(lienzo);
    return {
      el, barra, leyenda, buscar, elegir, limpiar, ponerRuta, reencajar, elegida: () => est.ruta, enRuta: () => !barraRuta.hidden, conArbol: () => !arbol.hidden, escala: () => z, plan: () => plan,
      /** Al ponerse delante: se recoloca para el sitio que hay de verdad y se ve entero. */
      mostrar() { componer(); ajustar(); },
      momento(m) { if (m === est.momento) return; est.momento = m; est.camino = null; barraRuta.hidden = true; if (est.estado === 'nuevo' && m === 'inicio') est.estado = null; pintarEstado(); ficha.pintar(est.ruta); alCambiar(); },
      acercar: f => escalar(f), real: () => escalar(1 / z), arbol: () => verArbol(arbol.hidden)
    };
  };
  window.crearMapaFicheros.tipoDe = tipoDe;
})();
