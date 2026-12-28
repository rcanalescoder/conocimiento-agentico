// El plano del modelo: el árbol del proyecto a la izquierda, el diagrama navegable en el centro y, a la derecha, el
// contenido, los campos y las relaciones del fichero elegido. Los datos se leen de window.MODELO[idioma].plano.
(function () {
  'use strict';
  const raiz = document.getElementById('plano');
  const pagina = window.modeloPagina;
  if (!raiz || !pagina || !window.MODELO) return;
  const L = pagina.idioma, MD = window.MODELO[L], PL = MD.plano, T = PL.textos, GRUPOS = PL.grupos;
  const NS = 'http://www.w3.org/2000/svg';
  const t = (k, v) => String(T[k] === undefined ? k : T[k]).replace(/\{(\w+)\}/g, (todo, n) => (v && n in v ? String(v[n]) : todo));
  const plural = (n, uno, varios) => t(n === 1 ? uno : varios, { n });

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
  function s(tag, at, ...hijos) {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(at || {})) if (v !== null && v !== undefined) e.setAttribute(k, v);
    for (const x of hijos.flat(4)) if (x !== null && x !== undefined && x !== false) e.append(x);
    return e;
  }
  const icono = (d, caja = '0 0 20 20') => s('svg', { viewBox: caja, fill: 'none', stroke: 'currentColor', 'stroke-width': '1.7', 'aria-hidden': 'true' }, s('path', { d }));
  const boton = (accion, contenido, cls, extra) => h('button', { type: 'button', class: cls || null, 'data-run': accion, ...(extra || {}) }, contenido);
  const tono = (el, c, v = '--tc') => { el.style.setProperty(v, c); return el; };
  const norm = x => String(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  // `q` está solo cuando otro campo de la misma caja se llama igual: dice además de qué parte es
  const enCaja = o => o.q || o.n;
  const recortar = (x, n) => (x.length > n ? x.slice(0, n - 1) + '…' : x);
  const nombreDe = r => r.split('/').filter(Boolean).pop() || r;
  const etiquetaRuta = (p, w) => {
    if (p.length <= w) return p;
    const partes = p.split('/').filter(Boolean);
    let fin = partes.pop() + (p.endsWith('/') ? '/' : '');
    if (partes.length > 1) {
      const cabeza = partes.shift() + '/…/';
      if ((cabeza + fin).length <= w) {
        while (partes.length && (cabeza + partes[partes.length - 1] + '/' + fin).length <= w) fin = partes.pop() + '/' + fin;
        return cabeza + fin;
      }
    }
    const corte = Math.ceil(w / 2);
    return p.slice(0, corte) + '…' + p.slice(corte + 1 - w);
  };
  const numSec = id => String(MD.secciones.findIndex(x => x.id === id) + 1).padStart(2, '0');
  const seccion = id => { const i = MD.secciones.findIndex(x => x.id === id); return i < 0 ? id : String(i + 1).padStart(2, '0') + ' ' + MD.secciones[i].titulo; };
  const CAPAS = {
    extra: [t('capaExtra'), '#368379', 'raya'],
    modelo: [t('capaModelo'), '#2f6da9', ''], calculada: [t('capaCalculada'), '#785397', 'raya'], regla: [t('capaRegla'), '#b66022', 'puntos'], documento: [t('capaDocumento'), '#b02a63', 'raya'],
    lector: [t('capaLector'), '#2f6da9', ''], referencia: [t('capaReferencia'), '#b66022', 'puntos'], estructura: [t('capaEstructura'), '#785397', 'raya']
  };
  const colorArista = e => CAPAS[e.capa][1];
  const colorNodo = n => GRUPOS[n.f.grupo] || GRUPOS[4];
  const simbolo = c => T.simbolos[c] || c;
  const sentido = card => T.sentidos[card] || (/^×/.test(card) ? '' : T.sentidos.cond);

  // ---------- el texto de cada fichero en cada momento ----------
  // El generador no repite lo que la página ya trae: los ficheros de ejemplo de cada pieza, los otros ficheros del
  // primer cambio y los del arranque. Recién arrancado, lo que no cambia se lee del primer cambio.
  const TEXTOS = { cambio: new Map(), inicio: new Map() };
  for (const e of MD.entidades) if (e.ejemplo && typeof e.ejemplo.texto === 'string') TEXTOS.cambio.set(e.ejemplo.ruta, e.ejemplo.texto);
  for (const f of MD.otrosFicheros || []) if (!f.carpeta && typeof f.texto === 'string') TEXTOS.cambio.set(f.ruta, f.texto);
  for (const [r, x] of PL.cambio.textos) TEXTOS.cambio.set(r, x);
  for (const f of MD.inicio.ficheros) if (!f.carpeta && typeof f.texto === 'string') TEXTOS.inicio.set(f.ruta, f.texto);
  for (const [r, x] of PL.inicio.textos) TEXTOS.inicio.set(r, x);
  const textoDe = (m, r) => (TEXTOS[m].has(r) ? TEXTOS[m].get(r) : m === 'inicio' ? TEXTOS.cambio.get(r) : undefined);

  // el texto de un documento opcional es el del ejemplo completo: el ejemplo mínimo del plano no lo necesita
  const opcionalDe = k => (MD.documentos || []).find(d => d.id === k);
  function construir(m) {
    const P = PL[m];
    const F = P.ficheros.map(f => ({ ...f, texto: f.rol === 'file' ? textoDe(m, f.ruta) || '' : f.rol === 'opcional' ? (opcionalDe(f.kind) || { ejemplo: { texto: '' } }).ejemplo.texto : '' }));
    const nodos = g => g.nodos.map(n => ({ ...n, f: F[n.f] }));
    const dirs = new Map([['', []]]);
    const carpeta = partes => {
      let padre = '';
      for (const c of partes) {
        const sub = padre + c + '/';
        if (!dirs.has(sub)) { dirs.set(sub, []); dirs.get(padre).push(sub); }
        padre = sub;
      }
      return padre;
    };
    for (const c of P.carpetas) carpeta(c.split('/').filter(Boolean));
    for (const f of F.filter(x => x.rol === 'file')) dirs.get(carpeta(f.ruta.split('/').slice(0, -1))).push(f);
    const yTipo = new Map(P.esquema.nodos.map(n => [n.id, n.y0]));
    return {
      m, F, dirs, yTipo, casos: P.casos, escenarios: P.escenarios, ausentes: P.ausentes, cifras: P.cifras,
      esquema: { nodos: nodos(P.esquema), aristas: P.esquema.aristas },
      proyecto: { nodos: nodos(P.proyecto), aristas: P.proyecto.aristas, proyecto: true },
      conjunto: { nodos: nodos(P.conjunto), aristas: P.conjunto.aristas, conjunto: true }
    };
  }

  // ---------- disposición por columnas y trazado ortogonal en una rejilla con obstáculos ----------
  function disponer(gr) {
    const pool = gr.aristas, conRefs = !!gr.conjunto && pool.some(e => e.capa === 'extra');
    const w = conCampos ? 304 : gr.conjunto ? 232 : 192;
    const gap = conRefs ? (conCampos ? 112 : 104) : (conCampos ? 96 : 72);
    const conMuestra = !!gr.conjunto && G.casos.length > 0;
    const ids = new Set(gr.nodos.map(n => n.id));
    const objs = gr.nodos.map(n => {
      const out = pool.filter(e => e.a === n.id && ids.has(e.b));
      const sueltos = conCampos ? n.f.campos.map((o, i) => ({ o, i })).filter(({ o }) => !out.some(e => e.capa !== 'documento' && e.src === o.n && (e.linea === o.l || e.etiqueta === enCaja(o)))) : [];
      const filas = [...out.map(e => ({ e })), ...sueltos];
      const pad = conMuestra && PL.fichasCaso.includes(n.id) ? 24 : 0;
      return { ...n, out, filas, h: 52 + pad + filas.length * 20, w, pad };
    });
    const at = new Map(objs.map(n => [n.id, n]));
    const ncol = 1 + Math.max(...G.esquema.nodos.map(n => n.col));
    const paso = w + gap, izq = 56;
    let fondo = 0;
    const situar = (n, col, yy) => {
      n.x = izq + paso * col; n.y = yy; n.col = col;
      fondo = Math.max(fondo, n.y + n.h);
      n.out.forEach((e, i) => { n.filas[i].y = yy + n.pad + 60 + 20 * i; });
    };
    const repartir = (resto, desde, hueco) => {
      const alturas = Array(ncol).fill(desde);
      for (const n of resto) { const c = alturas.indexOf(Math.min(...alturas)); situar(n, c, alturas[c]); alturas[c] += n.h + hueco; }
    };
    let sueltosDesde = null, docsDesde = null;
    if (!gr.proyecto) {
      for (let c = 0; c < ncol; c++) {
        let bajo = 0;
        for (const n of objs.filter(o => !o.extra && !o.opcional && o.col === c).sort((a, b) => a.y0 - b.y0)) {
          situar(n, c, Math.max(n.y0, bajo));
          bajo = n.y + n.h + (conCampos ? 72 : conRefs ? 32 : 24);
        }
      }
      // los documentos opcionales, en su franja bajo las columnas y por filas
      const docs = objs.filter(o => o.opcional);
      if (docs.length) {
        docsDesde = fondo + 84;
        const bajo = Array(ncol).fill(docsDesde);
        for (const n of docs.sort((a, b) => a.y0 - b.y0 || a.col - b.col)) { situar(n, n.col, bajo[n.col]); bajo[n.col] = n.y + n.h + (conCampos ? 56 : 28); }
      }
      if (gr.conjunto) {
        const extra = objs.filter(n => n.extra).sort((a, b) => b.out.length - a.out.length || (a.f.ruta < b.f.ruta ? -1 : 1));
        sueltosDesde = fondo + 60;
        repartir(extra, sueltosDesde, conCampos ? 44 : 16);
      }
    } else {
      // los ficheros de una pieza, en la columna de su tipo; los demás (notas, plantillas, órdenes), donde haya sitio
      const conTipo = objs.filter(n => G.yTipo.has(n.f.kind));
      for (let c = 0; c < ncol; c++) {
        let yy = 24;
        for (const n of conTipo.filter(o => o.col === c).sort((a, b) => G.yTipo.get(a.f.kind) - G.yTipo.get(b.f.kind) || (a.f.ruta < b.f.ruta ? -1 : 1))) {
          situar(n, c, yy); yy += n.h + (conCampos ? 72 : 40);
        }
      }
      repartir(objs.filter(n => !G.yTipo.has(n.f.kind)).sort((a, b) => (a.f.ruta < b.f.ruta ? -1 : 1)), fondo + 48, 20);
    }
    const alto = fondo + 40, anchoTotal = izq * 2 + (ncol - 1) * paso + w;
    const trazar = rejilla(objs, anchoTotal, alto);
    const pedidas = objs.flatMap(n => n.filas.filter(r => r.e).map(r => ({ a: n, b: at.get(r.e.b), y: r.y, e: r.e })));
    pedidas.forEach(r => { r.coste = Math.abs(r.a.x - r.b.x) + Math.abs(r.y - r.b.y - 24); });
    // los vínculos de los documentos opcionales se trazan al final: los demás conservan su recorrido
    const tarde = r => (r.e.capa === 'documento' ? 1 : 0);
    pedidas.sort((p, q) => tarde(p) - tarde(q) || p.coste - q.coste);
    const enlaces = pedidas.map(r => ({ ...r, pts: trazar(r) }));
    return { nodos: objs, at, enlaces, alto, ancho: anchoTotal, sueltosDesde, docsDesde };
  }

  function rejilla(nodos, ancho, alto) {
    const W = ancho / 8 + 1, H = alto / 4 + 1, N = W * H;
    const bloqueado = new Uint8Array(N), hor = new Uint8Array(N), ver = new Uint8Array(N);
    const coste = new Int32Array(N * 2), previo = new Int32Array(N * 2), hecho = new Uint8Array(N * 2);
    const sitio = (x, y) => x / 8 + W * (y / 4);
    for (const n of nodos) for (let y = n.y - 8; y <= n.y + n.h + 8; y += 4) for (let x = n.x - 8; x <= n.x + n.w + 8; x += 8) bloqueado[sitio(x, y)] = 1;
    const usados = new Set();
    function recto({ a, b, y }) {
      const sale = b.x > a.x ? a.x + a.w : a.x, llega = b.x > a.x ? b.x : b.x + b.w, medio = (sale + llega) / 2;
      return [[sale, y], [medio, y], [medio, b.y + 36], [llega, b.y + 36]];
    }
    return function trazar(pedido) {
      try { return buscar(pedido); } catch (err) { return recto(pedido); }
    };
    function buscar({ a, b, y }) {
      const monton = [];
      const ofrecer = (i, c, p) => {
        if (coste[i] <= c) return;
        coste[i] = c; previo[i] = p;
        let k = monton.length;
        while (k) { const pa = (k - 1) >> 1; if (monton[pa][0] <= c) break; monton[k] = monton[pa]; k = pa; }
        monton[k] = [c, i];
      };
      const sacar = () => {
        const res = monton[0], ultimo = monton.pop();
        if (monton.length) {
          let k = 0;
          while (k * 2 + 1 < monton.length) {
            let l = 2 * k + 1; const r = l + 1;
            if (r < monton.length && monton[r][0] < monton[l][0]) l = r;
            if (monton[l][0] >= ultimo[0]) break;
            monton[k] = monton[l]; k = l;
          }
          monton[k] = ultimo;
        }
        return res;
      };
      hecho.fill(0); coste.fill(1000000000);
      const destino = new Map(), inicio = new Map();
      for (const lado of [-1, 1]) {
        const ax = a.x + (lado === 1 ? a.w : 0), bx = b.x + (lado === 1 ? b.w : 0);
        const origen = sitio(ax + lado * 16, y);
        ofrecer(origen, hor[origen] ? 140 : 0, -1);
        inicio.set(origen, [ax, y]);
        for (const d of [36, 24, 12, 44, 4, 16, 32, 40, 8, 28, 20]) {
          if (usados.has(b.id + '/' + lado + '/' + d)) continue;
          const fin = sitio(bx + lado * 16, b.y + d);
          destino.set(fin, { clave: b.id + '/' + lado + '/' + d, pt: [bx, b.y + d], extra: (d === 36 ? 0 : 4) + (d % 8 === 0 ? 18 : 0) + (hor[fin] ? 115 : 0) });
        }
      }
      let mejor = null, tope = Infinity;
      while (monton.length) {
        const [c, i] = sacar();
        if (c >= tope) break;
        if (hecho[i]) continue;
        hecho[i] = 1;
        const id = i % N, dir = i >= N ? 1 : 0, x = id % W;
        const fin = destino.get(id);
        if (fin) { const v = c + fin.extra + dir * 11; if (v < tope) { mejor = [i, fin]; tope = v; } }
        for (const d of [1, -1, W, -W]) {
          if ((x < 2 && d === -1) || (x >= W - 2 && d === 1)) continue;
          const p = id + d;
          if (p < W || p >= N - W || bloqueado[p]) continue;
          const sig = Math.abs(d) === W ? 1 : 0, ix = p + N * sig;
          if (hecho[ix]) continue;
          const giro = dir === sig ? 0 : 24;
          let viaje = sig ? 4 : 8;
          if (sig ? ver[p] : hor[p]) viaje += 210;
          if (sig ? hor[p] : ver[p]) viaje += 46;
          if (!sig && (hor[p - W] || hor[p + W])) viaje += 20;
          if (sig ? ver[p - 1] || ver[p + 1] : hor[p - W * 2] || hor[p + W * 2]) viaje += 1;
          ofrecer(ix, c + giro + viaje, i);
        }
      }
      if (!mejor) throw new Error('sin trazado');
      let [i, fin] = mejor;
      usados.add(fin.clave);
      const pts = [fin.pt];
      while (i >= 0) {
        const id = i % N, j = previo[i];
        pts.push([id % W * 8, Math.floor(id / W) * 4]);
        if (i >= N) ver[id] = 1; else hor[id] = 1;
        if (j >= 0) { if (i >= N) ver[j % N] = 1; else hor[j % N] = 1; } else pts.push(inicio.get(id));
        i = j;
      }
      const limpio = [];
      for (const p of pts.reverse()) {
        const u = limpio[limpio.length - 2], v = limpio[limpio.length - 1];
        if (u && ((p[0] === v[0] && v[0] === u[0]) || (p[1] === v[1] && v[1] === u[1]))) limpio.pop();
        limpio.push(p);
      }
      return limpio;
    }
  }

  // ---------- el marco: navegación, cabecera, herramientas, mesa y pie ----------
  const ICONOS = {
    modelo: ['M2 2h10v8H2zM16 16h10v8H16zM7 10v10h9M12 6h9v10', '0 0 28 26'],
    ruta: ['M4 13a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM16 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM6 15h6a2.5 2.5 0 0 0 0-5H8a2.5 2.5 0 0 1 0-5h6'],
    ampliar: ['M2 7V2h5m6 0h5v5M2 13v5h5m6 0h5v-5'],
    carpeta: ['M2 5h6l2 2h8v10H2zM2 10h16'],
    fichero: ['M3 1h6l4 4v11H3zM9 1v5h4M5 9h6m-6 3h4', '0 0 16 17'],
    todo: ['M2 3h16v14H2zM6 7h8v6H6z']
  };
  const ic = k => icono(...ICONOS[k]);
  const fichaEnlace = h('a', { href: '#piezas', class: 'plano__nav-ficha' }, numSec('piezas') + ' ' + t('navFichas'));
  const volverOrigen = h('button', { type: 'button', class: 'plano__nav-volver', hidden: true });
  const titulo = h('strong', { class: 'plano__nav-titulo' });
  const nav = h('div', { class: 'plano__nav' }, titulo, pagina.conmutadorMomento(), volverOrigen,
    h('a', { href: '#recorrido', title: seccion('recorrido') }, numSec('recorrido') + ' ' + t('navRecorrido')), h('a', { href: '#grafo', title: seccion('grafo') }, numSec('grafo') + ' ' + t('navConsultas')), fichaEnlace,
    h('a', { href: '#contenido' }, t('leerGuia')));
  const vistas = h('div', { class: 'plano__vistas', role: 'group', 'aria-label': t('vistasAria') },
    boton('modo:conjunto', t('vistaConjunto'), null, { title: t('vistaConjuntoTitulo') }), boton('modo:esquema', t('vistaEsquema'), null, { title: t('vistaEsquemaTitulo') }),
    boton('modo:ficheros', t('vistaFicheros'), null, { title: t('vistaFicherosTitulo') }));
  const buscador = h('input', { type: 'search', class: 'plano__buscar', 'aria-label': t('buscarAria'), placeholder: t('buscar'), autocomplete: 'off' });
  const coincidencias = h('div', { class: 'plano__coinc', hidden: true });
  const botonRuta = boton('ruta', [ic('ruta'), h('span', null, t('buscarRuta'))], 'plano__boton-ruta', { 'aria-pressed': 'false' });
  const botonAmpliar = boton('ampliar', [ic('ampliar'), h('span', null, t('ampliar'))], 'plano__ampliar', { 'aria-pressed': 'false', title: t('ampliarTitulo') });
  const cab = h('div', { class: 'plano__cab' },
    h('h2', { class: 'plano__marca' }, ic('modelo'), t('titulo')), vistas, h('span', { class: 'plano__hueco' }),
    h('div', { class: 'plano__caja-buscar' }, buscador, coincidencias), botonRuta, botonAmpliar);
  const botonArbol = boton('arbol', [ic('carpeta'), h('span', null, t('carpetas'))], 'plano__boton-arbol', { 'aria-pressed': 'true' });
  const capasX = h('div', { class: 'plano__capas', role: 'group', 'aria-label': t('capasAria') });
  const botonOraculo = boton('oraculo', t('seguirOraculo'), 'plano__oraculo', { 'aria-pressed': 'false' });
  const porcentaje = boton('real', '100 %', 'plano__pc', { 'aria-label': t('tamanoReal') });
  // «Ficheros» se abre con el mapa de todo el proyecto; el diagrama de enlaces y la lista quedan cada uno a un botón
  const TF = MD.inventario.textos;
  const VISTAS_FICH = ['mapa', 'enlaces', 'lista'];
  let vistaFich = 'mapa', mapaF = null;
  const segFich = h('div', { class: 'plano__seg plano__segfich', role: 'group', 'aria-label': TF.nivelAria }, VISTAS_FICH.map(v => boton('inventario:' + v, TF[v])));
  const herr = h('div', { class: 'plano__herr' }, segFich, botonArbol,
    h('div', { class: 'plano__seg', role: 'group', 'aria-label': t('detalleAria') }, boton('detalle:enlaces', t('soloEnlaces')), boton('detalle:campos', t('conCampos'))),
    capasX, botonOraculo, h('span', { class: 'plano__hueco' }),
    h('div', { class: 'plano__seg plano__escala' }, boton('alejar', '−', null, { 'aria-label': t('alejar') }), porcentaje, boton('acercar', '+', null, { 'aria-label': t('acercar') })),
    boton('todo', [ic('todo'), h('span', null, t('verTodo'))], 'plano__todo'));
  const selDe = h('select', { 'aria-label': t('origenRuta') }), selA = h('select', { 'aria-label': t('destinoRuta') });
  const soloFlechas = h('input', { type: 'checkbox' });
  const buscaRuta = h('div', { class: 'plano__ruta', hidden: true },
    h('label', null, t('de') + ' ', selDe), boton('cambiar', '⇄', null, { 'aria-label': t('intercambiar') }),
    h('label', null, t('a') + ' ', selA), h('label', null, soloFlechas, ' ' + t('soloFlechas')),
    boton('ruta', '×', null, { 'aria-label': t('cerrarRuta') }));
  const ramas = h('div', { class: 'plano__ramas' }), estadoArbol = h('div', { class: 'plano__estado', 'aria-live': 'polite' });
  const arbolX = h('aside', { class: 'plano__arbol', 'aria-label': t('arbolAria') },
    h('div', { class: 'plano__raiz' }, boton('raiz', MD.arranque.proyecto, 'plano__raiz-nombre'), boton('desplegar', '＋', null, { 'aria-label': t('desplegar') }), boton('recoger', '−', null, { 'aria-label': t('recoger') })),
    ramas, estadoArbol);
  const defs = s('defs', null, Object.entries(CAPAS).map(([k, v]) => s('marker', { id: 'plano-m-' + k, viewBox: '0 0 9 10', refX: '8', refY: '5', markerWidth: '9', markerHeight: '10', markerUnits: 'userSpaceOnUse', orient: 'auto' }, s('path', { d: 'M0 0L9 5L0 10L2.4 5Z', fill: v[1] }))));
  const mundo = s('g');
  const mapa = s('svg', { class: 'plano__mapa', role: 'group', 'aria-label': t('mapaAria'), tabindex: '0' }, defs, mundo);
  const mini = s('svg', { class: 'plano__mini', 'aria-label': t('miniAria') });
  const nota = h('div', { class: 'plano__tip', hidden: true });
  const lienzo = h('div', { class: 'plano__lienzo' }, mapa, mini, nota);
  const atras = boton('atras', '←', null, { 'aria-label': t('volverSeleccion') });
  const capTexto = h('span', { class: 'plano__cap-texto' });
  const ensanchar = boton('ensanchar', t('ensanchar'), 'plano__ensanchar', { 'aria-pressed': 'false', hidden: true });
  const barraFichero = h('div', { class: 'plano__fichero', hidden: true });
  const info = h('div', { class: 'plano__info' });
  const barraLinea = h('div', { class: 'plano__linea', hidden: true });
  const panel = h('aside', { class: 'plano__panel', 'aria-label': t('panelAria'), hidden: true },
    h('div', { class: 'plano__cap' }, atras, capTexto, ensanchar, boton('cerrar', '×', null, { 'aria-label': t('cerrarDetalle') })),
    barraFichero, info, barraLinea);
  const cuenta = h('span', { class: 'plano__cuenta', 'aria-live': 'polite' }), pista = h('span', { class: 'plano__pista' });
  const pie = h('div', { class: 'plano__pie' }, cuenta, pista, boton('ayuda', t('comoLeer')));
  const app = h('div', { class: 'plano__app' }, cab, herr, buscaRuta, h('div', { class: 'plano__mesa' }, arbolX, lienzo, panel), pie);
  raiz.replaceChildren(nav, app);
  const fich = window.crearInventario({
    datos: MD.inventario, momento: pagina.momento(), abrir: abrirDelInventario, cambiarMomento: m => pagina.ponerMomento(m),
    alPintar: ({ limpiaBusca }) => { if (enInventario() && limpiaBusca) buscador.value = ''; }
  });
  /** El mapa de todos los ficheros se crea la primera vez que hace falta. */
  function conMapa() {
    if (mapaF) return mapaF;
    mapaF = window.crearMapaFicheros({
      datos: MD.inventario, momento: pagina.momento(), abrir: abrirDelInventario, cambiarMomento: m => pagina.ponerMomento(m),
      rotulo: t, proyecto: MD.arranque.proyecto, ampliado: () => entero, alCambiar: marcarMapa, alLimpiar: () => { buscador.value = ''; }
    });
    mapaF.el.hidden = true;
    app.querySelector('.plano__mesa').append(mapaF.el);
    botonArbol.after(mapaF.barra); pie.prepend(mapaF.leyenda);
    return mapaF;
  }
  function marcarMapa() {
    if (!mapaF || !enMapa()) return;
    porcentaje.textContent = Math.round(mapaF.escala() * 100) + ' %';
    pulsado(botonArbol, mapaF.conArbol()); pulsado(botonRuta, mapaF.enRuta());
  }
  fich.el.hidden = true;
  app.querySelector('.plano__mesa').append(fich.el);
  const volverAlPlano = h('a', { href: '#plano', class: 'plano__volver', hidden: true }, '↑ ' + t('volverPlano'));
  document.body.append(volverAlPlano);

  // ---------- estado ----------
  let momento = pagina.momento(), G = construir(momento);
  let modo = 'conjunto', conCampos = false, referencias = false, ocultas = new Set(), grafo, plan, sel = null, rastro = [], enRuta = false, pasos = null;
  let x = 0, y = 0, z = 1, zAjuste = 1, ajustado = true, arrastre = null, encima = null, antW = 0, antH = 0, cuadro = 0;
  let caso = 0, simulando = false, ancho = false, entero = false, scrollAntes = 0, origen = null, actualPagina = null;
  const cache = new Map(), abiertas = new Set();
  const NODOS_CASO = ['case-set', 'test', 'protected-test-entry', 'code-file', 'requirement', 'closing', 'execution'];
  const anchoMapa = () => mapa.clientWidth || 800, altoMapa = () => mapa.clientHeight || 600;
  const nodo = id => plan.at.get(id), arista = id => grafo.aristas.find(e => e.id === id);
  const visibles = () => grafo.aristas.filter(e => !ocultas.has(e.capa) && plan.at.has(e.a) && plan.at.has(e.b));
  const unidas = (id, pool = visibles()) => pool.filter(e => e.a === id || e.b === id);
  const otro = (e, id) => (e.a === id ? e.b : e.a);
  const pulsado = (el, si) => el.setAttribute('aria-pressed', String(si));
  const rotulo = e => nodo(e.a).nombre + ' · ' + e.etiqueta + ' → ' + nodo(e.b).nombre;
  const contar = pool => pool.reduce((a, e) => a + ((e.registros && e.registros.length) || 1), 0);
  const tipoDe = f => grafo.nodos.find(n => n.f.id === f.id);
  const hayCasos = () => G.casos.length > 0;
  const lineasDe = f => {
    const ls = f.texto.split('\n');
    if (ls[ls.length - 1] === '') ls.pop();
    // durante la simulación, la línea del inventario se lee con el valor cambiado en memoria; el proyecto no se toca
    const sim = simulando && G.escenarios[0];
    if (sim && sim.f === f.id) ls[sim.l - 1] = ls[sim.l - 1].replace(new RegExp(sim.antes.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$'), sim.despues);
    return ls;
  };
  const lineaTexto = (f, l) => (lineasDe(f)[l - 1] || '').trim();
  const abrirPorDefecto = () => {
    abiertas.clear();
    for (const [r, hijos] of G.dirs) if (r && (r.split('/').length === 2 || hijos.length <= 4)) abiertas.add(r);
  };
  abrirPorDefecto();

  // ---------- el árbol de carpetas ----------
  function filasArbol(ruta = '', nivel = 0) {
    const valores = G.dirs.get(ruta) || [], fuera = [];
    for (const p of valores.filter(v => typeof v === 'string')) {
      const abierta = abiertas.has(p), n = G.F.filter(f => f.rol === 'file' && f.ruta.startsWith(p)).length;
      const b = boton('dir:' + p, [h('i', { 'data-run': 'plegar:' + p, 'aria-hidden': 'true' }, abierta ? '⌄' : '›'), ic('carpeta'), h('span', null, nombreDe(p)), h('small', null, String(n))],
        'plano__rama', { title: p, 'aria-expanded': String(abierta) });
      b.style.setProperty('--nivel', nivel);
      fuera.push(b);
      if (abierta) fuera.push(...filasArbol(p, nivel + 1));
    }
    for (const f of valores.filter(v => typeof v !== 'string')) {
      const b = boton('hoja:' + f.id, [ic('fichero'), h('span', null, nombreDe(f.ruta))], 'plano__hoja', { title: f.ruta, 'aria-label': f.ruta });
      b.style.setProperty('--nivel', nivel);
      fuera.push(tono(b, GRUPOS[f.grupo]));
    }
    return fuera;
  }
  function pintarArbol(revelar = true) {
    if (arbolX.hidden) return;
    const elegidos = (sel && sel.id ? [nodo(sel.id)] : sel && sel.r ? [nodo(arista(sel.r).a), nodo(arista(sel.r).b)]
      : enRuta ? [nodo(selDe.value), ...(pasos || []).map(r => nodo(r.to))] : sel && sel.oraculo ? NODOS_CASO.map(nodo) : []).filter(Boolean);
    const ids = new Set(elegidos.map(n => n.f.id)), rutas = elegidos.map(n => n.f.ruta);
    const ref = destinoDeLinea();
    if (ref) rutas.push(ref.f.ruta);
    if (revelar) for (const p of G.dirs.keys()) if (p && rutas.some(r => r.startsWith(p))) abiertas.add(p);
    const scroll = ramas.scrollTop;
    ramas.replaceChildren(...filasArbol());
    for (const el of ramas.querySelectorAll('button')) {
      const [k, v] = el.getAttribute('data-run').split(':');
      if (k === 'dir') {
        el.classList.toggle('elegida', v === (sel && sel.carpeta) || rutas.includes(v));
        el.classList.toggle('padre', rutas.some(r => r.startsWith(v)));
      } else {
        const f = G.F[Number(v)];
        el.classList.toggle('elegida', ids.has(f.id));
        el.classList.toggle('enlazada', !!ref && ref.f.id === f.id && !ids.has(f.id));
        el.classList.toggle('dentro', !!(sel && sel.carpeta) && f.ruta.startsWith(sel.carpeta));
      }
    }
    ramas.scrollTop = scroll;
    const marca = ramas.querySelector('.plano__hoja.elegida') || ramas.querySelector('.plano__rama.elegida');
    if (marca && revelar) {
      const d = marca.getBoundingClientRect().top - ramas.getBoundingClientRect().top;
      if (d < 0 || d > ramas.clientHeight - 32) ramas.scrollTop += d - 78;
    }
    const dir = sel && sel.carpeta, total = G.F.filter(f => f.rol === 'file' && (!dir || f.ruta.startsWith(dir))).length;
    estadoArbol.textContent = (dir || plural(G.dirs.size - 1, 'unaCarpeta', 'nCarpetas')) + ' · ' + plural(total, 'unFichero', 'nFicheros');
  }

  // ---------- el diagrama ----------
  function etiquetaMuestra(id) {
    const c = G.casos[caso], sim = simulando && G.escenarios.find(e => e.caso === c.id);
    const codigo = G.F.find(f => f.kind === 'code-file' && f.rol === 'file');
    const funcion = codigo && (/function\s+(\w+)/.exec(codigo.texto) || [])[1];
    return {
      'case-set': t('muestraCasos', { entrada: c.entrada + t('unidadEntrada'), esperado: c.esperado + t('unidadSalida') }), test: t('muestraPrueba', { v: c.prueba.v }),
      'protected-test-entry': t(sim ? 'muestraSimulada' : 'muestraProtegida', { v: sim ? sim.despues : c.proteccion.v }),
      'code-file': funcion ? funcion + '(' + c.entrada + ')' : c.entrada, closing: c.corto + ' · ' + c.resultado[2], execution: c.corto + ' · ' + c.ejecucion.v
    }[id];
  }
  function pintarCable(r) {
    const e = r.e, d = r.pts.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join(' '), estilo = CAPAS[e.capa][2];
    return s('g', { class: 'cable' + (e.capa === 'documento' ? ' cable--documento' : ''), 'data-rel': e.id, 'aria-label': rotulo(e) },
      s('path', { class: 'halo', d }),
      s('path', { class: 'trazo', d, stroke: colorArista(e), 'stroke-dasharray': estilo === 'raya' ? '7 5' : estilo ? '2 5' : 'none', 'marker-end': 'url(#plano-m-' + e.capa + ')' }),
      s('path', { class: 'diana', d }));
  }
  function pintarNodo(n) {
    const { w, f } = n;
    const sub = modo === 'conjunto' ? etiquetaRuta(f.ruta, conCampos ? 39 : 30) : modo === 'ficheros' ? (n.sub.length > 27 ? '…' + n.sub.slice(-25) : n.sub) : n.sub;
    const g = tono(s('g', { class: 'nodo' + (f.rol === 'ausente' || f.rol === 'chat' || f.rol === 'opcional' ? ' nodo--sin-fichero' : ''), 'data-id': n.id, transform: 'translate(' + n.x + ' ' + n.y + ')' },
      s('rect', { class: 'marco', width: w, height: n.h, rx: 7 }),
      s('path', { class: 'cabeza', d: 'M0 29V7Q0 0 7 0H' + (w - 7) + 'Q' + w + ' 0 ' + w + ' 7V29Z' }),
      s('text', { class: 'titulo', x: 10, y: 20 }, recortar(n.nombre, conCampos ? 32 : modo === 'ficheros' ? 17 : 20)),
      s('text', { class: 'lado', 'text-anchor': 'end', x: w - 9, y: 20 }, f.campos.length ? String(f.campos.length) : ''),
      s('text', { class: 'clave', x: 10, y: 45 }, recortar(sub, conCampos ? 42 : modo === 'conjunto' ? 30 : 25))), colorNodo(n));
    if (n.pad) {
      const fallo = sel && sel.oraculo && simulando && n.id === 'protected-test-entry';
      g.append(s('g', { 'data-muestra': 'true' }, s('rect', { class: 'muestra' + (fallo ? ' muestra--simulada' : ''), x: 1, y: 51, width: w - 2, height: 22 }),
        s('text', { class: 'muestra-texto', x: 10, y: 67 }, etiquetaMuestra(n.id))));
    }
    if (n.filas.length) g.append(s('path', { class: 'separa', d: 'M1 ' + (51 + n.pad) + 'H' + (w - 1) }));
    n.filas.forEach((fila, i) => {
      const yy = 50 + n.pad + i * 20, e = fila.e, o = fila.o;
      const cabe = conCampos ? 31 : e && e.card.length > 4 ? 15 : 17;
      const nombre = e ? e.etiqueta : o.corto || enCaja(o);
      const corto = modo === 'conjunto' && !conCampos ? recortar(nombre, e && e.card.length > 4 ? 20 : 21) : recortar(nombre, cabe);
      g.append(s('g', { class: 'campo', ...(e ? { 'data-rel': e.id } : { 'data-campo': String(fila.i) }) },
        s('rect', { class: 'fondo-fila', x: 1, y: yy, width: w - 2, height: 20 }),
        s('text', { class: e ? 'fk' : 'atributo', x: 10, y: yy + 15 }, corto),
        s('text', { class: 'cuantos', 'text-anchor': 'end', x: w - 10, y: yy + 15, fill: e ? colorArista(e) : '#536980' }, (e && e.observadas && e.observadas.length ? '●  ' : '') + (e ? simbolo(e.card) : recortar(o.t, 10)))));
    });
    return g;
  }
  function pintar() {
    grafo = modo === 'conjunto' ? { ...G.conjunto, aristas: G.conjunto.aristas.filter(e => referencias || e.capa !== 'extra') } : modo === 'ficheros' ? G.proyecto : G.esquema;
    const k = momento + '-' + modo + '-' + referencias + '-' + conCampos;
    if (!cache.has(k)) cache.set(k, disponer(grafo));
    plan = cache.get(k);
    const puertos = plan.enlaces.map(r => s('circle', { 'data-rel': r.e.id, class: 'puerto', cx: r.pts[0][0], cy: r.pts[0][1], r: 3.3, stroke: 'white', fill: colorArista(r.e) }));
    const sueltos = plan.nodos.filter(n => n.extra);
    const leyenda = modo === 'conjunto' && sueltos.length ? s('text', { class: 'leyenda', x: Math.min(...sueltos.map(n => n.x)), y: plan.sueltosDesde - 15 }, t('otrosFicheros', { n: sueltos.length })) : null;
    const deDocs = plan.docsDesde ? s('text', { class: 'leyenda', x: 56, y: plan.docsDesde - 22 }, t('franjaDocumentos')) : null;
    mundo.replaceChildren(s('g', { class: 'cables' }, [...plan.enlaces.filter(x => x.e.capa === 'documento'), ...plan.enlaces.filter(x => x.e.capa !== 'documento')].map(pintarCable)), leyenda || '', deDocs || '', ...plan.nodos.map(pintarNodo), ...puertos);
    mini.setAttribute('viewBox', '0 0 ' + plan.ancho + ' ' + plan.alto);
    mini.replaceChildren(...plan.nodos.map(n => s('rect', { x: n.x, y: n.y, width: n.w, height: n.h, fill: colorNodo(n), 'fill-opacity': '.72' })),
      s('rect', { class: 'ventana', stroke: '#163554', 'stroke-width': '2', 'vector-effect': 'non-scaling-stroke', fill: 'none' }));
    for (const b of herr.querySelectorAll('[data-run^="detalle:"]')) pulsado(b, (b.getAttribute('data-run') === 'detalle:campos') === conCampos);
    for (const b of vistas.querySelectorAll('button')) pulsado(b, b.getAttribute('data-run') === 'modo:' + modo);
    const opciones = () => plan.nodos.slice().sort((a, b) => a.nombre.localeCompare(b.nombre, L)).map(n => h('option', { value: n.id }, n.nombre + (modo !== 'esquema' ? ' · ' + n.f.ruta : '')));
    for (const [el, kind] of [[selDe, 'intention'], [selA, 'protected-test-entry']]) {
      const antes = el.value;
      el.replaceChildren(...opciones());
      const def = plan.nodos.find(n => n.f.kind === kind) || plan.nodos[0];
      el.value = plan.at.has(antes) ? antes : def.id;
    }
    refrescar();
  }
  function filtros() {
    const claves = modo === 'ficheros' ? ['lector', 'referencia', 'estructura'] : ['modelo', 'calculada', 'regla', 'documento'];
    const raya = (c, estilo) => tono(h('i', { class: estilo || 'lleno' }), c, '--c');
    capasX.replaceChildren(...claves.map(k => boton('capa:' + k, [raya(CAPAS[k][1], CAPAS[k][2]), CAPAS[k][0] + ' ', h('b', null, String(contar(grafo.aristas.filter(e => e.capa === k)))) ], null, { 'aria-pressed': String(!ocultas.has(k)) })));
    if (modo === 'conjunto') capasX.append(boton('extra', [raya(CAPAS.extra[1], 'raya'), t('capaExtra')], 'plano__extra', { 'aria-pressed': String(referencias) }));
    botonOraculo.hidden = !hayCasos();
    pulsado(botonOraculo, !!(sel && sel.oraculo));
    const pool = visibles(), c = G.cifras;
    cuenta.textContent = enInventario() ? '' : modo === 'ficheros' ? t('cuentaFicheros', { ficheros: c.ficheros, carpetas: c.conCarpeta, total: c.carpetas, refs: contar(pool), lineas: pool.length })
      : modo === 'esquema' ? t('cuentaEsquema', { tipos: c.tipos, docs: c.documentos || 0, rel: pool.length, sueltos: plan.nodos.filter(n => !unidas(n.id, pool).length).length })
        : t('cuentaConjunto', { tipos: c.tipos, docs: c.documentos || 0, ficheros: c.ficheros, conexiones: pool.length });
    pista.textContent = (modo === 'conjunto' ? t('pistaConjunto') + ' · ' : '') + (entero ? t('pistaEntero') : t('pistaPagina'));
  }
  function atenuar(sobre) {
    const ns = new Set(), es = new Set(), foco = sobre && sobre.r ? arista(sobre.r) : !sobre && sel && sel.r ? arista(sel.r) : null;
    if (foco) { ns.add(foco.a); ns.add(foco.b); es.add(foco.id); }
    else if (!sobre && sel && (sel.carpeta || sel.oraculo)) {
      for (const id of sel.oraculo ? NODOS_CASO : familia(sel.carpeta).map(n => n.id)) ns.add(id);
      for (const e of visibles()) if (sel.oraculo ? ns.has(e.a) && ns.has(e.b) && e.a !== e.b : ns.has(e.a) || ns.has(e.b)) es.add(e.id);
    } else if (!sobre && enRuta) {
      ns.add(selDe.value); ns.add(selA.value);
      for (const p of pasos || []) { ns.add(p.to); es.add(p.e.id); }
    } else {
      const id = (sobre && sobre.id) || (sel && sel.id);
      if (id) { ns.add(id); for (const r of unidas(id)) { es.add(r.id); ns.add(otro(r, id)); } }
    }
    const grupo = !!foco || (!sobre && !!(enRuta || (sel && (sel.carpeta || sel.oraculo))));
    for (const el of mundo.querySelectorAll('.nodo')) {
      const id = el.getAttribute('data-id');
      el.classList.toggle('callado', !!ns.size && !ns.has(id));
      el.classList.toggle('elegido', (sobre && sobre.id === id) || (sel && sel.id === id) || (grupo && ns.has(id)));
    }
    for (const el of mundo.querySelectorAll('[data-rel]')) {
      const id = el.getAttribute('data-rel'), e = arista(id), activa = !!e && !ocultas.has(e.capa), esCampo = el.classList.contains('campo');
      if (!esCampo) el.classList.toggle('oculta', !activa);
      el.classList.toggle('apagada', !activa || (!!ns.size && !es.has(id) && !esCampo));
      el.classList.toggle('elegido', activa && es.has(id));
      if (esCampo) el.classList.toggle('inerte', !activa);
    }
    if (ns.size) for (const id of es) { const c = mundo.querySelector('.cable[data-rel="' + id + '"]'); if (c) c.parentNode.append(c); }
  }

  // ---------- la cámara ----------
  function limites() { zAjuste = Math.max(0.025, Math.min((anchoMapa() - 8) / plan.ancho, (altoMapa() - 8) / plan.alto, 1.9)); }
  function colocar() {
    cuadro = 0;
    mundo.setAttribute('transform', 'translate(' + x + ' ' + y + ') scale(' + z + ')');
    if (!enMapa()) porcentaje.textContent = Math.round(z * 100) + ' %';
    mini.classList.toggle('plano__mini--oculto', z <= zAjuste * 1.14);
    const v = mini.querySelector('.ventana');
    if (v) for (const [k, val] of Object.entries({ x: -x / z, y: -y / z, width: anchoMapa() / z, height: altoMapa() / z })) v.setAttribute(k, val);
    antW = anchoMapa(); antH = altoMapa();
  }
  const pedir = () => { if (!cuadro) cuadro = requestAnimationFrame(colocar); };
  function ajustar() { limites(); ajustado = true; z = zAjuste; x = (anchoMapa() - z * plan.ancho) / 2; y = (altoMapa() - z * plan.alto) / 2; colocar(); }
  function escalar(f, cx = anchoMapa() / 2, cy = altoMapa() / 2) {
    quitarNota(); ajustado = false;
    const sig = Math.max(zAjuste * 0.72, Math.min(3.6, z * f));
    x = cx + (x - cx) * sig / z; y = cy + (y - cy) * sig / z; z = sig; pedir();
  }
  function mirar(ids, escala) {
    const q = ids.map(nodo).filter(Boolean);
    if (!q.length) return ajustar();
    const l = Math.min(...q.map(n => n.x)), r = Math.max(...q.map(n => n.x + n.w)), tp = Math.min(...q.map(n => n.y)), b = Math.max(...q.map(n => n.y + n.h));
    limites(); ajustado = false;
    z = Math.max(zAjuste, escala || Math.min(1.7, (anchoMapa() - 64) / (r - l + 44), (altoMapa() - 50) / (b - tp + 40)));
    x = anchoMapa() / 2 - (l + r) * z / 2; y = altoMapa() / 2 - (tp + b) * z / 2;
    if (q.length === 1 && q[0].h * z > altoMapa() - 40) y = 20 - tp * z;
    colocar();
  }
  function reencajar() {
    if (!plan) return;
    limites();
    if (ajustado) return ajustar();
    x += (anchoMapa() - antW) / 2; y += (altoMapa() - antH) / 2;
    colocar();
  }

  // ---------- el lector de la derecha ----------
  const botonPieza = (n, campo) => tono(boton('nodo:' + n.id, [n.nombre, campo ? h('code', null, campo) : null], 'plano__destino'), colorNodo(n));
  function evidencia(f, linea, texto) {
    const n = tipoDe(f);
    return n && f.texto ? boton('leer:' + n.id + ':' + (linea || 1), texto, 'plano__enlace-linea') : h('span', null, texto);
  }
  const hojaActual = n => (sel.hoja || (sel.idx >= 0 ? 'campos' : n.f.texto ? 'fuente' : 'enlaces'));
  function prepararHoja(n) {
    const conFichero = !!(n && n.f.texto), leyendo = conFichero && hojaActual(n) === 'fuente';
    barraFichero.hidden = !n;
    ensanchar.hidden = !conFichero;
    ensanchar.textContent = ancho ? t('reducir') : t('ensanchar');
    pulsado(ensanchar, ancho);
    panel.classList.toggle('con-fichero', conFichero);
    panel.classList.toggle('ancho', conFichero && ancho);
    info.classList.toggle('leyendo', leyendo);
    barraLinea.hidden = !leyendo;
    if (!n) { barraFichero.replaceChildren(); return; }
    const hoja = hojaActual(n);
    const hojas = [...(conFichero ? [['fuente', t('contenido')]] : []), ['campos', t('campos'), n.f.campos.length], ['enlaces', t('relaciones'), unidas(n.id).length]];
    barraFichero.replaceChildren(h('code', { class: 'plano__ruta-fichero' }, n.f.ruta),
      h('div', { class: 'plano__hojas', role: 'group', 'aria-label': t('hojasAria') }, hojas.map(([k, r, num]) => boton('hoja-panel:' + k, [r, num != null ? h('small', null, String(num)) : null], null, { 'aria-pressed': String(k === hoja) }))),
      leyendo ? h('div', { class: 'plano__en-fichero' }, h('input', { type: 'search', class: 'plano__dentro', 'aria-label': t('buscarEnFichero'), placeholder: t('buscarEnFichero') + '…', autocomplete: 'off' }),
        h('span', { class: 'plano__dentro-cuenta', 'aria-live': 'polite' }), boton('coincidencia:-1', '↑', null, { 'aria-label': t('anterior') }), boton('coincidencia:1', '↓', null, { 'aria-label': t('siguiente') })) : '');
  }
  const camposEn = (n, l) => n.f.campos.map((o, i) => ({ o, i })).filter(({ o }) => o.l === l || (o.filas && o.filas.some(r => r[0] === l)));
  const destinosEn = (n, l) => visibles().filter(e => e.a === n.id && (((e.registros || e.observadas || []).some(r => r.l === l)) || e.linea === l));
  function pintarFuente(n) {
    const f = n.f, marcadas = new Set();
    for (const o of f.campos) { if (o.l) marcadas.add(o.l); for (const r of o.filas || []) marcadas.add(r[0]); }
    for (const e of unidas(n.id)) if (e.a === n.id) { if (e.linea) marcadas.add(e.linea); for (const r of e.observadas || e.registros || []) marcadas.add(r.l); }
    const clave = /^(\s*(?:-\s+)?)([A-Za-z_][\w.-]*|"[^"]+")(:)(?=\s|$)/;
    const sim = simulando && G.escenarios[0] && G.escenarios[0].f === f.id ? G.escenarios[0].l : 0;
    return h('div', { class: 'plano__fuente', 'aria-label': t('contenidoAria') }, lineasDe(f).map((txt, i) => {
      const l = i + 1, m = txt.match(clave);
      const cont = m ? [m[1], h('b', null, m[2]), txt.slice(m[1].length + m[2].length)] : /^#{1,6}\s/.test(txt) ? h('strong', null, txt) : txt;
      const num = marcadas.has(l) ? boton('linea:' + l, String(l), null, { 'aria-label': t('verLinea', { l }), title: t('verLinea', { l }) }) : h('i', { 'aria-hidden': 'true' }, String(l));
      return h('div', { class: 'ln' + (l === sim ? ' ln--simulada' : ''), 'data-l': String(l) }, num, h('code', null, cont));
    }));
  }
  function destinoDeLinea() {
    if (!sel || !sel.id || !sel.linea) return null;
    const n = nodo(sel.id);
    if (!n || !n.f.texto || hojaActual(n) !== 'fuente') return null;
    const d = destinosEn(n, sel.linea);
    return d.length === 1 ? nodo(d[0].b) : null;
  }
  function encuadrarLinea(n, dest) {
    if (!dest || conCampos || dest === n) return;
    const dx = Math.abs(n.x - dest.x) + n.w, dy = Math.max(n.y + n.h, dest.y + dest.h) - Math.min(n.y, dest.y);
    mirar([n.id, dest.id], Math.min(1.24, (anchoMapa() - 60) / dx, (altoMapa() - 60) / dy));
  }
  // la fila que corresponde a un caso en cada pieza del oráculo
  function casoEn(f, linea) {
    if (!(linea > 0) || !hayCasos()) return -1;
    const campo = f.campos.find(o => o.l === linea);
    let id = campo && campo.g;
    if (f.kind === 'execution' && campo) { const k = campo.n.replace(/\.[^.]+$/, '.case'); id = (f.campos.find(o => o.n === k) || {}).v; }
    return G.casos.findIndex(c => c.id === id || (f.kind === 'case-set' && c.linea === linea) || (f.kind === 'closing' && c.resultado[0] === linea));
  }
  function filaDeCaso(c, kind) { return { 'case-set': c.linea, test: c.prueba.l, 'protected-test-entry': c.proteccion.l, execution: c.ejecucion.l, closing: c.resultado[0] }[kind]; }
  function verLinea(l, mover = true) {
    const n = nodo(sel.id), fila = info.querySelector('[data-l="' + l + '"]');
    const actual = info.querySelector('.ln.actual');
    if (actual) actual.classList.remove('actual');
    sel.linea = fila ? l : 0;
    avisarPagina(n);
    pintarArbol();
    for (const el of mundo.querySelectorAll('.nodo[data-id="' + n.id + '"] .campo[data-campo]')) el.classList.remove('elegido');
    if (!fila) {
      atenuar();
      barraLinea.replaceChildren(h('span', null, t('lineasAyuda', { n: info.querySelectorAll('.ln').length })));
      return;
    }
    fila.classList.add('actual');
    if (mover) info.scrollTop += fila.getBoundingClientRect().top - info.getBoundingClientRect().top - Math.min(104, info.clientHeight * 0.3);
    const campos = camposEn(n, l), destinos = destinosEn(n, l), ic0 = casoEn(n.f, l);
    const acciones = [...campos.map(({ o, i }) => boton('alcampo:' + i, enCaja(o))),
      ...destinos.map(e => {
        const dest = nodo(e.b), regs = e.registros || e.observadas || [], reg = regs.find(r => r.l === l) || regs[0];
        const filaCaso = ic0 >= 0 ? filaDeCaso(G.casos[ic0], dest.f.kind) : 0;
        const lin = filaCaso || (reg && reg.destinoLinea) || (dest.f.texto ? 1 : 0);
        return boton(lin && dest.f.texto ? 'leer:' + e.b + ':' + lin : 'nodo:' + e.b, '→ ' + (dest.f.texto ? nombreDe(dest.f.ruta) + (lin > 1 ? ':' + lin : '') : dest.nombre));
      })];
    barraLinea.replaceChildren(h('span', null, 'L' + l), ...(acciones.length ? acciones : [h('span', null, t('textoFichero'))]));
    for (const el of mundo.querySelectorAll('.nodo[data-id="' + n.id + '"] .campo[data-campo]')) el.classList.toggle('elegido', campos.some(v => v.i === Number(el.getAttribute('data-campo'))));
    atenuar(destinos.length === 1 ? { r: destinos[0].id } : undefined);
    encuadrarLinea(n, destinoDeLinea());
  }
  function buscarEnFichero(delta = 0) {
    const entrada = barraFichero.querySelector('.plano__dentro');
    if (!entrada) return;
    const q = norm(entrada.value), filas = Array.from(info.querySelectorAll('.ln'));
    const hits = q ? filas.filter(r => norm(r.querySelector('code').textContent).includes(q)) : [];
    const en = hits.findIndex(r => r.classList.contains('actual'));
    const pos = hits.length ? (delta && en >= 0 ? (en + delta + hits.length) % hits.length : 0) : -1;
    barraFichero.querySelector('.plano__dentro-cuenta').textContent = q ? (hits.length ? pos + 1 + ' / ' + hits.length : t('sinResultados')) : '';
    for (const b of barraFichero.querySelectorAll('.plano__en-fichero button')) b.disabled = hits.length < 2;
    verLinea(pos < 0 ? 0 : Number(hits[pos].getAttribute('data-l')));
  }
  barraFichero.addEventListener('input', ev => { if (ev.target.classList.contains('plano__dentro')) buscarEnFichero(); });
  barraFichero.addEventListener('keydown', ev => {
    if (!ev.target.classList.contains('plano__dentro')) return;
    if (ev.key === 'Enter') { ev.preventDefault(); buscarEnFichero(ev.shiftKey ? -1 : 1); }
    if (ev.key === 'Escape') { ev.stopPropagation(); ev.target.value = ''; buscarEnFichero(); ev.target.blur(); }
  });
  info.addEventListener('click', ev => {
    const c = ev.target.closest('.ln code');
    if (c && !String(window.getSelection ? window.getSelection() : '')) verLinea(Number(c.parentElement.getAttribute('data-l')), false);
  });
  // ---------- el detalle de un campo: qué es, su tipo y multiplicidad, sus valores, su relación, quién lo escribe y el ejemplo ----------
  const entidadDe = n => MD.entidades.find(x => x.id === n.f.kind) || MD.entidades.find(x => x.id === n.id) || null;
  const tipoModelo = k => (MD.tipos || []).find(x => x.tipo === k) || null;
  const sinIndice = n => n.replace(/\[\d+\]/g, '[]');
  // las relaciones de un campo: las de su nodo que salen por él, en la vista que se ve
  const relacionesDe = (n, o) => grafo.aristas.filter(e => e.a === n.id && (e.src === o.n || e.src === sinIndice(o.n)) && e.capa !== 'extra' && (!e.linea || !o.l || e.linea === o.l || e.capa === 'regla'));
  // el campo de una relación del modelo, si la relación sale de un campo con nombre
  function campoDeArista(e) {
    const n = nodo(e.a);
    if (!n || !['modelo', 'regla', 'lector', 'documento'].includes(e.capa)) return -1;
    // `plan[].case` es el campo que en el ejemplo aparece como `plan[0].case`
    const suyo = o => o.n === e.src || sinIndice(o.n) === e.src;
    const i = n.f.campos.findIndex(o => suyo(o) && (!e.linea || o.l === e.linea));
    return i >= 0 ? i : n.f.campos.findIndex(suyo);
  }
  // el destino de un identificador: la pieza que lo lleva o, si es un prefijo de otra numeración, el propio prefijo
  function destinoDe(de) {
    const id = MD.identidad || {}, partes = String(de).split(/,\s*/);
    return partes.map(x => {
      // un término vive en el glosario
      const ent = MD.entidades.find(e => e.id === (x === 'term' ? 'glossary' : x)) || MD.entidades.find(e => (e.ficha.prefijos || []).includes(x));
      const sec = (id.secuencias || []).find(q => q.prefijo === x);
      const patron = sec ? sec.patron : id[x] && id[x].patron ? id[x].patron : null;
      return { x, nombre: ent ? ent.nombre : null, nodo: ent && plan.at.has(ent.id) ? ent.id : null, patron };
    });
  }
  const parrafo = (...x) => h('p', null, ...x);
  const dato = (r, v) => h('p', { class: 'plano__dato' }, h('b', null, r + ' · '), v);
  // el texto del modelo marca el código entre acentos graves
  const enLinea = x => String(x || '').split(/`([^`]*)`/).map((y, j) => (j % 2 ? h('code', null, y) : y));
  const juntar = xs => (xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + t('fEscY') + xs[xs.length - 1]);
  // quién escribe, quién lee y qué ADR lo justifica, tal como lo declara el modelo
  const escriben = u => dato(t('fEscriben'), juntar(u.esc.map(x => t('fEsc_' + x))));
  const leen = u => h('div', { class: 'plano__dato' }, h('b', null, t('fLeen') + ' · '), h('ul', { class: 'plano__lectores' }, u.lectores.map(x =>
    h('li', null, t('fLee_' + x.q.replace(/-/g, '_')), h('small', null, ' · ' + t('fComo_' + x.c)), x.por ? h('small', { class: 'plano__por' }, ': ', enLinea(x.por)) : null))));
  function adrsDe(u, pieza) {
    if (!u || !u.adr) return [];
    return [h('h3', null, t((u.adr.length > 1 ? 'fAdrs' : 'fAdr') + (pieza ? 'Pieza' : ''))), ...u.adr.map(id => {
      const a = (MD.adr || {})[id];
      return h('p', null, h('a', { class: 'plano__adr', href: '/conocimiento-agentico/arquitectura.html?lang=' + L + (a ? '#' + a.ancla : '') }, id + (a ? ' · ' + a.titulo : '')));
    })];
  }
  // la pieza del modelo que representa el nodo: su descripción, quién la escribe y quién la lee
  function sobreEntidad(n, entera) {
    const ent = entidadDe(n);
    if (!ent || !ent.uso || (n.f.kind !== ent.id && n.id !== ent.id)) return [];
    const u = ent.uso, r = [h('p', { class: 'plano__miga' }, t('fEntidad') + ' · ' + ent.nombre), parrafo(enLinea(u.d))];
    if (entera) { if (u.esc) r.push(escriben(u)); if (u.lectores) r.push(leen(u)); r.push(...adrsDe(u, true)); }
    return [h('div', { class: 'plano__entidad' }, r)];
  }
  function verCampos(n, idx) {
    const f = n.f;
    if (!f.campos.length) return [h('p', null, t('sinCampos'))];
    if (idx >= 0 && f.campos[idx]) return verCampo(n, idx);
    return [...sobreEntidad(n, false), h('h3', null, t('camposN', { n: f.campos.length })), ...f.campos.map((o, i) => {
      const k = enCaja(o);
      return boton('alcampo:' + i, [h('span', { class: 'plano__campo-nombre' }, k, h('small', null, o.t)), h('span', { class: 'plano__campo-que' }, o.rotulo ? h('b', null, o.rotulo + (o.d ? ' · ' : '')) : null, String(o.d || '').replace(/`/g, ''))], 'plano__campo', { 'data-item': String(i) });
    })];
  }
  function verCampo(n, i) {
    const f = n.f, o = f.campos[i], ent = entidadDe(n), tm = tipoModelo(o.t), rels = relacionesDe(n, o);
    const esColumna = !!o.columna;
    const fuera = [boton('alcampo:-1', t('todosLosCampos'), 'plano__volver-campos'),
      h('p', { class: 'plano__miga' }, n.nombre + (o.g ? ' › ' + o.g : '')), h('h2', null, o.n)];
    if (o.rotulo) fuera.push(dato(t('fEnDocumento'), o.rotulo));
    if (o.d) fuera.push(parrafo(enLinea(o.d)));

    // tipo y multiplicidad
    const tipo = [];
    const nombreTipo = tm ? tm.nombre : o.t;
    tipo.push(parrafo(h('b', null, t('fTipoEs', { nombre: nombreTipo })), nombreTipo !== o.t ? [' (', h('code', null, o.t), ')'] : '', tm && tm.regla && !(esColumna && o.t === 'empty') ? '. ' + tm.regla : ''));
    if (o.de && o.de !== '-') {
      const ds = destinoDe(o.de), rel = rels.find(e => nodo(e.b));
      // con un solo destino y una relación, el destino es el de la relación
      for (const d of ds) { const nombre = d.nombre || (ds.length === 1 && rel ? nodo(rel.b).nombre : null); tipo.push(parrafo(nombre ? t('fApunta', { destino: nombre }) : t('fApuntaCodigo', { destino: d.x }))); }
    }
    if (o.t === 'section') tipo.push(parrafo(o.opcional ? t('fApartadoOpcional') : o.vacio ? t('fApartadoVacio') : t('fApartado')));
    else if (esColumna) {
      tipo.push(parrafo(o.t === 'empty' ? t('fCeldaVacia') : o.obligatoria ? t('fCelda') : o.vacio ? t('fVacio', { cuando: o.vacio }) : t('fCeldaSinDecir')));
      if (o.contenedor && (o.contenedor.opcional || o.contenedor.vacio)) tipo.push(parrafo(t(o.contenedor.opcional ? 'fTablaOpcional' : 'fTablaVacia', { a: o.contenedor.titulo })));
    } else if (o.def || o.obligatoria != null || o.opcional || o.vacio !== undefined) {
      if (o.n.startsWith('ratified-')) tipo.push(parrafo(t('fFirma')));
      else if (n.f.kind === 'agent-knowledge' && /^pieces\[.*?\]\.path$/.test(o.n)) tipo.push(parrafo(t('fRutaPieza')));
      else if (n.f.kind === 'piece-contract' && ['output.channel', 'output.path', 'output.source'].includes(o.n)) tipo.push(parrafo(t('fSalida')));
      else tipo.push(parrafo(o.opcional ? t('fClaveOpcional') : t('fClave') + ' ' + (o.vacio ? (o.vacio === true ? t('fVacioSi') : t('fVacio', { cuando: o.vacio })) : o.t === 'list' ? '' : t('fSinVacio'))));
    }
    if (o.t === 'list') tipo.push(parrafo(o.min ? t('fListaMin', { n: o.min }) : t('fLista')));
    else if (o.t !== 'section' && o.t !== 'object' && o.t !== 'empty') tipo.push(parrafo(t('fUnValor')));
    for (const e of rels) if (e.card) tipo.push(parrafo(h('b', null, t('cardinalidad') + ' · '), sentido(e.card)));
    fuera.push(h('h3', null, t('fTipo')), ...tipo);

    // valores y formato
    const valores = [];
    if (o.valores && o.valores.length) valores.push(dato(t('valoresAdmitidos'), o.valores.map((v, j) => [j ? ' · ' : '', h('code', null, v)])));
    if (o.fijo !== undefined) valores.push(dato(t('valorFijo'), h('code', null, String(o.fijo))));
    if (o.patron) valores.push(dato(t('patron'), h('code', null, o.patron)));
    if (o.de) for (const d of destinoDe(o.de)) if (d.patron && !o.patron) valores.push(dato(t('fPatronDestino') + (destinoDe(o.de).length > 1 ? ' ' + d.x : ''), h('code', null, d.patron)));
    if (o.min && o.t !== 'list') valores.push(dato(t('fMinimo'), String(o.min)));
    if (o.especial) valores.push(dato(t('fEspecial'), h('code', null, o.especial)));
    if (o.unidad) valores.push(dato(t('fUnidad'), o.unidad));
    if (valores.length) fuera.push(h('h3', null, t('fValores')), ...valores);

    // la relación, con lo útil del panel de la relación: ir al destino, encuadrar, la inversa y la evidencia
    for (const e of rels) {
      const b = nodo(e.b);
      fuera.push(h('h3', null, t('fRelacion') + ' · ' + CAPAS[e.capa][0]), botonPieza(n, e.src), tono(h('div', { class: 'plano__paso' }, '↓ ' + e.etiqueta + ' · ' + simbolo(e.card)), colorArista(e), '--ec'));
      if (b) fuera.push(botonPieza(b, e.destino));
      if (e.d && e.d !== o.d) fuera.push(parrafo(e.d));
      fuera.push(h('div', { class: 'plano__acciones' }, boton('par:' + e.id, t('encuadrarRelacion')), b ? boton('nodo:' + b.id, t('irA', { n: b.nombre })) : null));
    }

    // qué se comprueba
    fuera.push(h('h3', null, t('fComprueba')));
    if (o.r) fuera.push(dato(t('fReglaCampo'), o.r));
    if (o.vacio && o.vacio !== true && esColumna) fuera.push(parrafo(o.vacio));
    if (tm) fuera.push(parrafo(t('fReglaTipo', { tipo: tm.nombre })));
    else if (!o.r) fuera.push(parrafo(t('fSinRegla')));

    // quién lo escribe y quién lo lee: solo lo que dicen el modelo y el lector
    const quien = [], u = o.uso || {};
    if (u.de) quien.push(parrafo(t('fUsoDe', { a: u.de })));
    if (u.esc) quien.push(escriben(u));
    const est = ent && ent.estados;
    const trans = est && est.transiciones || [];
    const clave = o.n.split('.').pop();
    if (trans.length && clave === 'status') quien.push(parrafo(t('fEscribeEstado', { lista: trans.map(x => t('fTransicion', { de: x.de || t('fNuevo'), a: x.a, quien: x.quien })).join(' · ') })));
    for (const x of trans) if (!clave.startsWith('ratified-') && (x.rellena || []).includes(clave)) quien.push(parrafo(t('fRellena', { quien: x.quien, de: x.de || t('fNuevo'), a: x.a })));
    const quienRe = L === 'es' ? /(agente|persona|escribe|rellena)/i : /(agent|person|writes|written|fills)/i;
    const frases = txt => String(txt || '').split(/(?<=\.)\s+/).filter(x => quienRe.test(x));
    for (const x of frases(o.r)) quien.push(parrafo(t('fEscribeRegla', { texto: x })));
    if (!u.esc) {
      const delFichero = ((ent && ent.ficha && ent.ficha.reglas) || []).flatMap(frases).filter(x => (L === 'es' ? /La escribe|lo escribe/ : /written by|writes it/).test(x));
      for (const x of delFichero.slice(0, 1)) quien.push(parrafo(t('fEscribeFichero', { texto: x })));
      if (quien.length === (u.de ? 1 : 0)) quien.push(parrafo(t('fEscribeSinDato')));
    }
    if (u.lectores) quien.push(leen(u));
    else if (tm || o.def) quien.push(parrafo(t('fLeeComprobador')));
    for (const e of rels) if (e.lector && e.lector.length) {
      quien.push(parrafo(t('fLeeLector', { k: e.lector.join(', ') })));
      if (e.inversa) quien.push(parrafo(t('fLeeInversa', { inv: e.inversa })));
    }
    fuera.push(h('h3', null, t('fQuien')), ...quien, ...adrsDe(u));

    // el ejemplo del momento
    fuera.push(h('h3', null, t('fEnEjemplo', { proyecto: t('proyecto') })));
    const aviso = dondeSeRepresenta(f);
    if (aviso && f.rol !== 'dir') fuera.push(aviso);
    else if (!f.texto && f.rol !== 'dir') fuera.push(parrafo(t('fSinFichero')));
    else if (o.filas && o.filas.length) for (const [l, nom, val] of o.filas) fuera.push(evidencia(f, l, 'L' + l + ' · ' + nom + (val !== nom ? ' · ' + val : '')), h('br'));
    else if (o.l) {
      if (o.v !== '' && o.v != null) fuera.push(String(o.v).includes('\n') ? h('pre', null, o.v) : dato(t('fValorEjemplo').split(' · ')[0], h('code', null, String(o.v))));
      else fuera.push(parrafo(t('fVacioEjemplo')));
      fuera.push(evidencia(f, o.l, f.ruta + ' · ' + t('lineaN', { l: o.l })));
    } else fuera.push(parrafo(t('fNoEnEjemplo')));
    for (const e of rels) for (const r of (e.observadas || []).filter(r => r.l)) {
      const b = nodo(e.b);
      if (b && b.f.texto && r.destinoLinea) fuera.push(h('br'), evidencia(b.f, r.destinoLinea, '→ ' + b.f.ruta + ' · ' + t('lineaN', { l: r.destinoLinea })));
    }

    // datos técnicos, plegados
    const tec = [];
    if (o.def) tec.push(dato(t('fDefinicion'), h('code', null, o.def)));
    for (const e of rels) {
      if (e.fuente && e.fuente !== o.def) tec.push(dato(t('fFuenteRelacion'), h('code', null, e.fuente)));
      if (e.lector && e.lector.length) tec.push(dato(t('fRelacionLector'), h('code', null, e.lector.join(', ') + (e.inversa ? ' ↔ ' + e.inversa : ''))));
    }
    tec.push(dato(t('fNombreInterno'), h('code', null, o.n)));
    if (o.g) tec.push(dato(t('fGrupo'), o.g));
    fuera.push(h('details', { class: 'plano__tecnico' }, h('summary', null, t('fTecnico')), ...tec));
    return fuera;
  }
  function dondeSeRepresenta(f) {
    if (f.rol === 'chat') return h('div', { class: 'plano__aviso' }, h('h3', null, t('dondeVive')), h('p', null, t('enConversacion')));
    if (f.rol === 'ausente') {
      const cond = (G.ausentes.find(a => a[0] === f.ruta) || [])[1];
      return h('div', { class: 'plano__aviso' }, h('h3', null, t('dondeVive')), h('p', null, t(momento === 'inicio' ? 'aunNoExisteInicio' : 'aunNoExiste', { ruta: f.ruta })),
        cond ? h('p', null, t('condicion') + ' · ' + cond) : null, momento === 'inicio' ? boton('momento:cambio', t('verConCambio')) : null);
    }
    if (f.rol === 'opcional') return h('div', { class: 'plano__aviso' }, h('h3', null, t('dondeVive')), h('p', null, t('documentoOpcional', { ruta: f.ruta, ejemplo: opcionalDe(f.kind).ejemplo.ruta })));
    if (f.rol === 'dir') return h('p', null, t('carpetaConFicha'));
    return null;
  }
  function verNodo(n, idx) {
    const f = n.f, enl = unidas(n.id);
    if (hojaActual(n) === 'fuente') return [pintarFuente(n)];
    if (hojaActual(n) === 'campos') return verCampos(n, idx);
    const fuera = [h('div', { class: 'plano__acciones' }, boton('centrar:' + n.id, t('centrar')), boton('vecinos:' + n.id, t('vecinos')), boton('desde:' + n.id, t('rutaDesde')))];
    if (hayCasos() && ['case-set', 'test', 'protected-test-entry'].includes(f.kind)) fuera.push(h('div', { class: 'plano__acciones' }, boton('oraculo', t('seguirOraculoCaso'))));
    const pieza = sobreEntidad(n, true);
    fuera.push(...(pieza.length ? pieza : [h('p', null, String(f.sobre).replace(/`/g, ''))]), dondeSeRepresenta(f));
    const mas = modo === 'conjunto' && !referencias ? unidas(n.id, G.conjunto.aristas).filter(e => e.capa === 'extra').length : 0;
    if (mas) fuera.push(h('div', { class: 'plano__acciones' }, boton('extra', mas === 1 ? t('verOtraRef') : t('verOtrasRefs', { n: mas }))));
    if (!enl.length && !mas) fuera.push(h('p', null, t('sinEnlaces')));
    for (const sale of [true, false]) {
      const rel = enl.filter(e => (sale ? e.a === n.id : e.b === n.id && e.a !== n.id));
      if (rel.length) fuera.push(h('h3', null, t(sale ? 'saleHacia' : 'llegaDesde', { n: rel.length })));
      for (const e of rel) {
        const flecha = tono(h('b', { class: 'plano__flecha' }, sale ? '→' : '←'), colorArista(e), '--ec');
        fuera.push(boton('arista:' + e.id, [flecha, ' ' + e.etiqueta, h('small', null, nodo(otro(e, n.id)).nombre + ' · ' + simbolo(e.card))], 'plano__asoc'));
      }
    }
    return fuera;
  }
  function verArista(e) {
    const a = nodo(e.a), b = nodo(e.b);
    const fuera = [botonPieza(a, e.src), tono(h('div', { class: 'plano__paso' }, '↓ ' + e.etiqueta + ' · ' + simbolo(e.card)), colorArista(e), '--ec'), botonPieza(b, e.destino),
      h('div', { class: 'plano__acciones' }, boton('par:' + e.id, t('encuadrarRelacion')), campoDeArista(e) >= 0 ? boton('vercampo:' + e.id, t('verCampo', { c: e.src })) : null), h('p', null, e.d)];
    if (e.registros) {
      fuera.push(h('h3', null, t('referenciasN', { n: e.registros.length })));
      for (const r of e.registros) {
        fuera.push(h('p', null, r.k + (r.campo && r.campo !== r.k ? ' · ' + r.campo : '') + (r.inversa ? ' · ' + t('inversa') + ' ' + r.inversa : '')));
        if (r.l) fuera.push(evidencia(a.f, r.l, 'L' + r.l + ' · ' + lineaTexto(a.f, r.l)));
      }
      if (!e.linea && a.f.texto) fuera.push(evidencia(a.f, 1, t('consultarFuente')));
      if (e.capa === 'referencia') fuera.push(h('p', { class: 'plano__nota' }, t('mencionNoDemuestra')));
    } else {
      fuera.push(h('h3', null, t('cardinalidad')), h('p', null, sentido(e.card)));
      if (modo === 'conjunto' && e.capa !== 'documento') {
        fuera.push(h('h3', null, t('enElEjemplo', { proyecto: t('proyecto') })), h('code', { class: 'plano__camino' }, a.f.ruta + ' → ' + b.f.ruta));
        for (const r of e.observadas || []) {
          if (r.l) fuera.push(evidencia(a.f, r.l, 'L' + r.l + ' · ' + lineaTexto(a.f, r.l)), h('br'));
          else fuera.push(evidencia(b.f, 1, t('abrir') + ' ' + nombreDe(b.f.ruta)));
        }
        if (!(e.observadas && e.observadas.length)) fuera.push(h('p', null, t('sinReferenciaDirecta')));
      }
      if (e.inversa) fuera.push(h('p', null, t('inversaLector') + ' · ', h('code', null, e.inversa)));
      if (a.f.texto && (modo !== 'conjunto' || e.capa === 'documento' || !(e.observadas && e.observadas.length))) fuera.push(evidencia(a.f, e.linea, t('abrir') + ' ' + nombreDe(a.f.ruta) + (e.linea ? ' · ' + t('lineaN', { l: e.linea }) : '')));
      if (e.linea && a.f.texto) fuera.push(h('pre', null, lineasDe(a.f).slice(e.linea - 1, e.linea + (/^relations\./.test(e.src) || e.src === 'uses-terms' ? 1 : 0)).join('\n')));
      else if (e.capa === 'regla') fuera.push(h('p', null, t('reglaSinValor')));
      // la ruta interna de la relación es un dato técnico: va plegada, al final
      fuera.push(h('details', { class: 'plano__tecnico' }, h('summary', null, t('fTecnico')), dato(t('fFuenteRelacion'), h('code', null, e.fuente)),
        e.lector && e.lector.length ? dato(t('fRelacionLector'), h('code', null, e.lector.join(', ') + (e.inversa ? ' ↔ ' + e.inversa : ''))) : null));
    }
    return fuera;
  }
  function verRuta() {
    const a = selDe.value, b = selA.value;
    pasos = ruta(visibles(), a, b, soloFlechas.checked);
    if (!pasos) return [h('h2', null, t('sinRuta')), h('p', null, t('sinRutaTexto', { de: nodo(a).nombre, a: nodo(b).nombre })), botonPieza(nodo(a)), h('br'), botonPieza(nodo(b))];
    const fuera = [h('h2', null, plural(pasos.length, 'unSalto', 'nSaltos')), h('p', null, t('rutaTexto')), botonPieza(nodo(a))];
    for (const { e, from, to } of pasos) fuera.push(tono(boton('arista:' + e.id, (from === e.a ? '↓ ' : '↑ ') + e.etiqueta + (from !== e.a ? ' · ' + t('inversa') : ''), 'plano__paso'), colorArista(e), '--ec'), botonPieza(nodo(to)));
    fuera.push(h('div', { class: 'plano__acciones' }, boton('encuadrar-ruta', t('encuadrarRuta'))), h('p', null, t('rutaVolver')));
    return fuera;
  }
  function ruta(pool, a, b, dirigida) {
    const caminos = new Map([[a, []]]);
    for (const [k, camino] of caminos) {
      if (k === b) return camino;
      for (const e of pool) {
        const o = e.a === k ? e.b : !dirigida && e.b === k ? e.a : null;
        if (o && !caminos.has(o)) caminos.set(o, [...camino, { e, from: k, to: o }]);
      }
    }
    return null;
  }
  function verOraculo() {
    const c = G.casos[caso], fuente = (k, l, r) => evidencia(nodo(k).f, l, r + ' · L' + l);
    const esc = G.escenarios.find(e => e.caso === c.id);
    const fp = nodo('test').f, fc = nodo('code-file').f;
    return [h('h2', null, t('oraculoTitulo')),
      h('div', { class: 'plano__seg' }, G.casos.map((x2, i) => boton('caso:' + i, x2.corto + ' · ' + x2.entrada + t('unidadEntrada'), null, { 'aria-pressed': String(i === caso) }))),
      h('h3', null, t('oraculoCaso')), h('div', { class: 'plano__grados' }, c.entrada + t('unidadEntrada') + ' → ' + c.esperado + t('unidadSalida')), h('p', null, t('oraculoCasoTexto')),
      fuente('case-set', c.linea, nodo('case-set').f.ruta),
      h('h3', null, t('prueba')), h('pre', null, lineaTexto(fp, c.prueba.l)), h('p', null, t('oraculoPruebaTexto', { v: c.prueba.v })),
      fuente('test', c.prueba.l, fp.ruta), h('br'), evidencia(fc, 1, fc.ruta),
      h('h3', null, t('pruebaProtegida')), h('p', null, t('oraculoDienteTexto', { id: c.id, version: c.version })),
      fuente('protected-test-entry', c.proteccion.l, nodo('protected-test-entry').f.ruta),
      esc ? h('div', { class: 'plano__acciones' }, boton('simular', simulando ? t('restaurar', { v: esc.antes }) : t('simular', { v: esc.despues }))) : null,
      simulando && esc ? h('div', { class: 'plano__alerta', role: 'status' }, t('simulacionTexto', { despues: esc.despues, esperado: c.esperado }), h('pre', null, esc.texto), h('p', null, t('simulacionNoEscribe'))) : null,
      h('h3', null, t('evidenciaOriginal')), fuente('execution', c.ejecucion.l, nombreDe(nodo('execution').f.ruta) + ' · ' + c.ejecucion.v), h('br'),
      fuente('closing', c.resultado[0], nombreDe(nodo('closing').f.ruta) + ' · ' + c.resultado[2])];
  }
  function ayuda() {
    const c = G.cifras;
    return [h('h2', null, t('comoLeer')), h('p', null, t('ayuda1')), h('h3', null, t('ayudaEsquemaT')), h('p', null, t('ayuda2')), h('p', null, t('ayuda3')),
      h('p', null, t('ayuda4')), h('p', null, t('ayuda5', c)), c.documentos ? h('p', null, t('ayudaDocumentos', c)) : null, h('p', null, t('ayuda6')),
      h('h3', null, t('ayudaFicherosT', { proyecto: t('proyecto') })), h('p', null, t('ayuda7', { ficheros: c.ficheros, carpetas: c.carpetas, conCarpeta: c.conCarpeta })),
      h('h3', null, t('ayudaRecorrerT')), h('p', null, t('ayuda8')), h('p', null, t('ayuda9')), h('p', null, t('ayudaVersion', { version: window.MODELO.version }))];
  }

  // ---------- refrescar, recordar y elegir ----------
  const enInventario = () => modo === 'ficheros' && vistaFich !== 'enlaces', enMapa = () => modo === 'ficheros' && vistaFich === 'mapa';
  const vistaTodos = () => (enMapa() ? conMapa() : fich);
  function marcarVista() {
    raiz.classList.toggle('plano--ficheros', modo === 'ficheros'); raiz.classList.toggle('plano--inventario', enInventario()); raiz.classList.toggle('plano--mapa', enMapa());
    fich.el.hidden = !enInventario() || enMapa();
    if (enMapa()) { const estaba = !conMapa().el.hidden; mapaF.el.hidden = false; if (!estaba) mapaF.mostrar(); marcarMapa(); } else {
      if (mapaF) mapaF.el.hidden = true;
      pulsado(botonArbol, !arbolX.hidden);
    }
    segFich.querySelectorAll('button').forEach((b, i) => pulsado(b, vistaFich === VISTAS_FICH[i]));
    if (enInventario()) { cuenta.textContent = ''; coincidencias.hidden = true; }
  }
  /** Del inventario al diagrama, con el contenido del fichero abierto. */
  function abrirDelInventario(ruta) {
    vistaFich = 'enlaces'; marcarVista(); ajustar();
    const n = grafo.nodos.find(x2 => x2.f.ruta === ruta);
    if (n) elegirItem({ id: n.id, idx: -1, hoja: n.f.texto ? 'fuente' : 'enlaces' }, true);
  }
  function ponerInventario(vista) {
    if (vista === vistaFich) return;
    const antes = vistaFich, f = antes === 'enlaces' && sel && sel.id ? nodo(sel.id).f : null, r = antes === 'enlaces' ? f && f.ruta : vistaTodos().elegida();
    buscador.value = ''; vistaTodos().buscar('');
    vistaFich = vista;
    if (vista !== 'enlaces') { marcarVista(); vistaTodos().elegir(r, true); return; }
    const n = r && grafo.nodos.find(x2 => x2.f.ruta === r);
    if (n) abrirDelInventario(r); else { sel = null; marcarVista(); pintar(); ajustar(); }
  }
  function refrescar() {
    // la simulación vive mientras se mira el oráculo o el inventario que cambia; al salir se deshace sola
    const esc = G.escenarios[0];
    if (simulando && !(sel && (sel.oraculo || (sel.id && plan.at.has(sel.id) && esc && nodo(sel.id).f.id === esc.f)))) { simulando = false; pintar(); return; }
    quitarNota(); filtros();
    buscaRuta.hidden = !enRuta; pulsado(botonRuta, enRuta);
    panel.hidden = (!sel || !!sel.carpeta) && !enRuta;
    const activo = sel && sel.id ? nodo(sel.id) : null;
    prepararHoja(activo);
    if (!panel.hidden) {
      atras.disabled = rastro.length === 0;
      const e = sel && sel.r ? arista(sel.r) : null;
      capTexto.textContent = enRuta ? t('recorrido') : sel && sel.oraculo ? t('oraculoCap') : e ? CAPAS[e.capa][0] : activo ? activo.nombre : t('guia');
      // replaceChildren escribe «null» si recibe un hueco: se quitan antes
      info.replaceChildren(...(enRuta ? verRuta() : sel && sel.oraculo ? verOraculo() : e ? verArista(e) : activo ? verNodo(activo, sel.idx) : ayuda()).flat(4).filter(x => x !== null && x !== undefined && x !== false));
      info.scrollTop = 0;
      // con la simulación puesta, el aviso del lector queda a la vista
      const alerta = sel && sel.oraculo && simulando ? info.querySelector('.plano__alerta') : null;
      if (alerta) info.scrollTop = alerta.getBoundingClientRect().top - info.getBoundingClientRect().top - 60;
      const a = sel && sel.idx >= 0 ? info.querySelector('[data-item="' + sel.idx + '"]') : null;
      if (a) info.scrollTop = a.getBoundingClientRect().top - info.getBoundingClientRect().top - 9;
    } else info.replaceChildren();
    const leyendo = activo && hojaActual(activo) === 'fuente';
    if (!leyendo) pintarArbol();
    atenuar(); reencajar();
    if (leyendo) {
      for (const b of barraFichero.querySelectorAll('.plano__en-fichero button')) b.disabled = true;
      verLinea(sel.linea || 0);
    } else avisarPagina(activo);
  }
  function recordar() {
    rastro.push({ sel: sel ? { ...sel } : null, enRuta, x, y, z, ajustado, conCampos, caso, simulando, capas: [...ocultas], de: selDe.value, a: selA.value, flechas: soloFlechas.checked, scroll: info.scrollTop, modo, momento });
    if (rastro.length > 50) rastro.shift();
  }
  function elegirItem(item, centrar = false) {
    recordar(); enRuta = false; sel = item; refrescar();
    if (item && item.id) {
      const n = nodo(item.id);
      if (!conCampos && destinoDeLinea() && destinoDeLinea() !== n) return;
      if (centrar || !ajustado || z < 0.48) mirar([item.id], Math.max(1.05, Math.min(1.5, z)));
      if (item.idx >= 0 && conCampos) {
        const d = n.filas.findIndex(r => r.i === item.idx);
        if (d >= 0) { y = altoMapa() / 2 - (n.y + n.pad + 60 + 20 * d) * z; colocar(); }
      }
    } else if (item && item.r && !ajustado) { const e = arista(item.r); mirar([e.a, e.b]); }
  }
  function ponerRuta(de, a) {
    recordar();
    if (de) selDe.value = de;
    if (a) selA.value = a;
    sel = null; enRuta = true; refrescar(); encuadrarRuta();
  }
  const encuadrarRuta = () => mirar([selDe.value, selA.value, ...(pasos || []).map(p => p.to)]);
  const familia = p => plan.nodos.filter(n => n.f.ruta.startsWith(p));
  function limpiar(todo = false) {
    sel = null; enRuta = false; rastro = []; buscador.value = ''; coincidencias.hidden = true;
    if (todo) { ocultas.clear(); conCampos = false; referencias = false; simulando = false; pintar(); ajustar(); } else refrescar();
  }
  // al cambiar de vista se conserva lo elegido: el mismo fichero, la misma línea y la misma hoja
  function ponerModo(m) {
    const deInventario = enInventario() && vistaTodos().elegida(), antes = sel;
    const f = deInventario ? G.F.find(x2 => x2.ruta === deInventario && tipoDe(x2)) || null : enInventario() ? null : sel && sel.id ? nodo(sel.id).f : null;
    modo = m; sel = null; enRuta = false; ocultas.clear(); rastro = []; buscador.value = ''; conCampos = false;
    if (f) {
      const g = m === 'conjunto' ? G.conjunto : m === 'ficheros' ? G.proyecto : G.esquema;
      const n = g.nodos.find(x2 => x2.f.id === f.id) || g.nodos.find(x2 => x2.f.kind && x2.f.kind === f.kind);
      if (n) sel = { ...antes, id: n.id };
    }
    fich.buscar('');
    if (mapaF) mapaF.buscar('');
    if (m === 'ficheros') vistaFich = 'mapa';
    marcarVista();
    pintar(); ajustar();
    if (enInventario()) { conMapa().elegir(f ? f.ruta : null, !!f); return; }
    if (sel && sel.id) mirar([sel.id], 1.1);
  }
  function verCarpeta(p) {
    if (modo === 'esquema') ponerModo('conjunto');
    if (abiertas.has(p) && sel && sel.carpeta === p) abiertas.delete(p); else abiertas.add(p);
    recordar(); sel = { carpeta: p }; enRuta = false; refrescar();
    mirar(familia(p).map(n => n.id));
  }
  function verOraculoCaso(i = caso, simular = false) {
    if (!hayCasos()) return;
    if (modo !== 'conjunto') ponerModo('conjunto');
    if (!(sel && sel.oraculo)) recordar();
    const repinta = simular !== simulando || i !== caso;
    caso = i; simulando = simular; sel = { oraculo: true }; conCampos = false; enRuta = false; ocultas.clear();
    if (repinta) pintar(); else refrescar();
    mirar(NODOS_CASO);
  }
  // el momento lo comparte toda la página; al cambiarlo se busca lo elegido por su ruta
  function alCambiarMomento(m) {
    if (m === momento) return;
    const f = sel && sel.id ? nodo(sel.id).f : null, antes = sel, hoja = f && hojaActual(nodo(sel.id));
    // el mismo campo puede estar en otra línea del otro momento: se busca por su nombre y su parte, no por el número
    const campo = f && (hoja === 'campos' ? f.campos[sel.idx] : sel.linea ? f.campos.find(o => o.l === sel.linea) : null);
    fich.momento(m); if (mapaF) mapaF.momento(m);
    momento = m; G = construir(m); cache.clear(); rastro = []; simulando = false; caso = 0; abrirPorDefecto();
    sel = null; enRuta = false;
    pintar();
    const n = f && grafo.nodos.find(x2 => x2.f.ruta === f.ruta);
    if (n) {
      const i = campo ? n.f.campos.findIndex(o => o.n === campo.n && o.g === campo.g) : -1;
      const linea = i >= 0 ? n.f.campos[i].l || 0 : campo || !antes.linea || n.f.texto !== f.texto ? 0 : antes.linea;
      const nueva = hoja === 'campos' && i < 0 && !n.f.texto ? 'enlaces' : hoja === 'fuente' && !n.f.texto ? 'enlaces' : hoja;
      elegirItem({ id: n.id, linea: nueva === 'fuente' ? linea : 0, hoja: nueva, idx: nueva === 'campos' ? i : -1 }, true);
    } else ajustar();
    rastro = [];
    titular();
  }
  pagina.alCambiarMomento(alCambiarMomento);
  // el momento lo dice el conmutador de al lado; el título solo nombra el proyecto
  function titular() { titulo.textContent = t('proyecto'); titulo.title = t('proyecto') + ' · ' + (momento === 'inicio' ? t('momentoInicio') : t('momentoCambio')); }

  // ---------- ampliar y volver a la página ----------
  function ampliar(si) {
    if (si === entero) return;
    if (si) scrollAntes = window.scrollY || 0;
    entero = si;
    raiz.classList.toggle('plano--entero', si);
    document.body.classList.toggle('plano-abierto', si);
    pulsado(botonAmpliar, si);
    botonAmpliar.querySelector('span').textContent = si ? t('volverPagina') : t('ampliar');
    botonAmpliar.title = si ? t('volverPaginaTitulo') : t('ampliarTitulo');
    if (!si) window.scrollTo(0, scrollAntes);
    filtros(); actualizarVolver();
    requestAnimationFrame(reencajar);
  }
  function actualizarVolver() {
    const r = raiz.getBoundingClientRect();
    volverAlPlano.hidden = entero || r.bottom >= 100;
  }
  window.addEventListener('scroll', actualizarVolver, { passive: true });

  // ---------- la página: secciones 03, 06 y 07 ----------
  function avisarPagina(n) {
    const linea = n ? (hojaActual(n) === 'campos' ? (n.f.campos[sel.idx] || {}).l : sel.linea) : 0;
    actualPagina = n ? { kind: n.f.kind, ruta: n.f.ruta, nombre: n.nombre, linea, rol: n.f.rol, campo: hojaActual(n) === 'campos' ? enCaja(n.f.campos[sel.idx] || {}) : null } : null;
    const i = n ? casoEn(n.f, linea) : -1;
    if (i >= 0 && caso !== i) {
      caso = i;
      for (const tx of mundo.querySelectorAll('[data-muestra] text')) tx.textContent = etiquetaMuestra(tx.closest('[data-id]').getAttribute('data-id'));
    }
    const conFicha = actualPagina && actualPagina.kind && pagina.tiene(actualPagina.kind);
    fichaEnlace.textContent = numSec('piezas') + ' ' + (conFicha ? t('fichaDe', { nombre: pagina.nombre(actualPagina.kind) }) : t('navFichas'));
  }
  fichaEnlace.addEventListener('click', ev => {
    if (!actualPagina || !actualPagina.kind || !pagina.tiene(actualPagina.kind)) return;
    ev.preventDefault();
    const sitio = actualPagina.rol === 'file' || actualPagina.rol === 'dir' ? { ruta: actualPagina.ruta, etiqueta: nombreDe(actualPagina.ruta) + (actualPagina.linea ? ':' + actualPagina.linea : ''), ...(actualPagina.linea ? { lineas: [actualPagina.linea, actualPagina.linea], momento } : {}) } : null;
    if (entero) ampliar(false);
    pagina.irAFicha(actualPagina.kind, { momento, sitio, campo: actualPagina.campo });
  });
  volverOrigen.addEventListener('click', () => {
    const o = origen; origen = null; volverOrigen.hidden = true;
    if (entero) ampliar(false);
    if (o && o.el) { o.el.scrollIntoView({ block: 'center' }); if (o.el.focus) o.el.focus({ preventScroll: true }); }
  });
  function existeEn(m, k, sitio) {
    const F = PL[m].ficheros;
    if (sitio && sitio.ruta) return F.some(f => f.ruta === sitio.ruta && (f.rol === 'file' || f.rol === 'dir'));
    return F.some(f => f.kind === k && (f.rol === 'file' || f.rol === 'dir'));
  }
  function localizar({ ruta: r, kind, campo, linea, oraculo }) {
    if (oraculo) { verOraculoCaso(0); return true; }
    if (modo !== 'conjunto') ponerModo('conjunto');
    const n = (r && grafo.nodos.find(x2 => x2.f.ruta === r)) || grafo.nodos.find(x2 => x2.id === kind) || grafo.nodos.find(x2 => x2.f.kind === kind);
    if (!n) return false;
    const c = campo ? String(campo).split('|').pop() : null;
    const suyo = c ? [o => o.q === c, o => o.n === c, o => o.rotulo === c.replace(/^(?:## |\| )/, ''), o => o.n.endsWith('.' + c)].map(vale => n.f.campos.findIndex(vale)) : [];
    const idx = suyo.find(i => i >= 0) ?? -1;
    const fila = Number(linea) || (idx >= 0 ? n.f.campos[idx].l : 0) || 0;
    elegirItem({ id: n.id, idx: fila ? -1 : idx, linea: fila, hoja: n.f.texto ? 'fuente' : idx >= 0 ? 'campos' : 'enlaces' }, true);
    return true;
  }
  function llevarAlPlano() {
    raiz.scrollIntoView({ block: 'start' });
    mapa.focus({ preventScroll: true });
    actualizarVolver();
  }
  // lo llaman los enlaces de las secciones 03 y 06 y el botón del explorador: abren el mismo plano con su contexto
  window.planoPagina = {
    abrir(k, campo, sitio, desde) {
      let m = (sitio && sitio.momento) || (sitio && sitio.lineas ? 'cambio' : momento);
      if (!existeEn(m, k, sitio) && existeEn('cambio', k, sitio)) m = 'cambio';
      if (m !== momento) pagina.ponerMomento(m);
      const ok = localizar({ ruta: sitio && sitio.ruta, kind: k, campo, linea: sitio && sitio.lineas && sitio.lineas[0] });
      if (!ok) return false;
      const sec = desde && desde.closest ? desde.closest('.msec') : null;
      origen = sec ? { el: desde, id: sec.id } : null;
      volverOrigen.hidden = !origen;
      if (origen) volverOrigen.textContent = '← ' + t('volverA', { sitio: seccion(origen.id) });
      llevarAlPlano();
      return true;
    }
  };
  const irDesdeFicha = h('button', { type: 'button', class: 'plano__desde-ficha' }, t('verEnPlano') + ' ↑');
  irDesdeFicha.addEventListener('click', () => {
    const e = pagina.estado();
    // las líneas que se leyeron en el otro momento no valen en este
    const { lineas, ...resto } = e.sitio || {}, valen = lineas && (resto.momento || 'cambio') === e.momento;
    const sitio = { ...resto, ...(valen ? { lineas } : {}), momento: e.momento };
    window.planoPagina.abrir(e.k, e.campo, sitio, irDesdeFicha);
  });
  const sitioFicha = document.querySelector('#explorador .explorador__momento');
  if (sitioFicha) sitioFicha.append(irDesdeFicha);

  // ---------- acciones ----------
  function hacer(accion, desde) {
    const [k, v, idx] = accion.split(':');
    coincidencias.hidden = true;
    if (enMapa()) {
      const delMapa = { arbol: () => mapaF.arbol(), ruta: () => mapaF.ponerRuta(), todo: () => mapaF.limpiar(true), real: () => mapaF.real(), alejar: () => mapaF.acercar(1 / 1.26), acercar: () => mapaF.acercar(1.26), cerrar: () => mapaF.limpiar() }[k];
      if (delMapa) { delMapa(); return desde; }
    }
    switch (k) {
      case 'modo': ponerModo(v); break;
      case 'inventario': ponerInventario(v); break;
      case 'ir': buscador.value = ''; conMapa().buscar(''); mapaF.elegir(v, true); break;
      case 'ampliar': ampliar(!entero); break;
      case 'ensanchar':
        ancho = !ancho; prepararHoja(sel && sel.id ? nodo(sel.id) : null); reencajar();
        if (sel && sel.linea && hojaActual(nodo(sel.id)) === 'fuente') verLinea(sel.linea);
        break;
      case 'hoja-panel': {
        const n = nodo(sel.id);
        if (v === hojaActual(n)) break;
        const i2 = v === 'campos' ? ((camposEn(n, sel.linea)[0] || {}).i ?? sel.idx) : sel.idx;
        sel = { ...sel, hoja: v, idx: i2 };
        refrescar(); break;
      }
      case 'leer': elegirItem({ id: v, linea: Number(idx), hoja: 'fuente', idx: -1 }, v !== (sel && sel.id)); break;
      case 'alcampo': elegirItem({ ...sel, idx: Number(v), hoja: 'campos' }); break;
      case 'vercampo': { const e = arista(v); elegirItem({ id: e.a, idx: campoDeArista(e), hoja: 'campos' }); break; }
      case 'linea': verLinea(Number(v), false); break;
      case 'coincidencia': buscarEnFichero(Number(v)); break;
      case 'arbol': arbolX.hidden = !arbolX.hidden; pulsado(botonArbol, !arbolX.hidden); pintarArbol(); reencajar(); break;
      case 'desplegar': for (const p of G.dirs.keys()) if (p) abiertas.add(p); pintarArbol(false); break;
      case 'recoger': abiertas.clear(); pintarArbol(false); break;
      case 'raiz': limpiar(true); break;
      case 'plegar': if (abiertas.has(v)) abiertas.delete(v); else abiertas.add(v); pintarArbol(false); break;
      case 'dir': verCarpeta(v); break;
      case 'hoja': {
        const f = G.F[Number(v)];
        if (!tipoDe(f)) ponerModo('conjunto');
        if (window.matchMedia('(max-width: 930px)').matches) hacer('arbol');
        elegirItem({ id: tipoDe(f).id, idx: -1, hoja: f.texto ? 'fuente' : 'enlaces' }, true);
        break;
      }
      case 'extra':
        referencias = !referencias; rastro = [];
        if (sel && sel.r && (arista(sel.r) || {}).capa === 'extra') sel = null;
        pintar();
        if (enRuta) encuadrarRuta(); else if (sel && sel.oraculo) mirar(NODOS_CASO); else if (sel && sel.carpeta) mirar(familia(sel.carpeta).map(n => n.id));
        else if (sel && sel.id) hacer('vecinos:' + sel.id); else ajustar();
        break;
      case 'oraculo': if (sel && sel.oraculo) limpiar(true); else verOraculoCaso(); break;
      case 'caso': verOraculoCaso(Number(v), false); break;
      case 'simular': verOraculoCaso(caso, !simulando); break;
      case 'momento': pagina.ponerMomento(v); break;
      case 'detalle':
        conCampos = v === 'campos'; pintar();
        if (!conCampos) ajustar();
        else if (enRuta) encuadrarRuta();
        else if (sel && sel.carpeta) mirar(familia(sel.carpeta).map(n => n.id));
        else if (sel && sel.oraculo) mirar(NODOS_CASO);
        else if (sel && sel.r) { const e = arista(sel.r); mirar([e.a, e.b]); }
        else mirar([(sel && sel.id) || (plan.nodos.find(n => n.f.kind === 'requirement') || plan.nodos[0]).id], Math.max(1, Math.min(1.18, anchoMapa() / 355)));
        break;
      case 'capa':
        if (ocultas.has(v)) ocultas.delete(v); else ocultas.add(v);
        if (sel && sel.r && ocultas.has((arista(sel.r) || {}).capa)) sel = null;
        refrescar(); if (enRuta) encuadrarRuta(); break;
      case 'ruta': if (enRuta) limpiar(); else ponerRuta(sel && sel.id); break;
      case 'desde': ponerRuta(v); break;
      case 'cambiar': ponerRuta(selA.value, selDe.value); break;
      case 'encuadrar-ruta': encuadrarRuta(); break;
      case 'todo': limpiar(true); break;
      case 'real': escalar(1 / z); break;
      case 'alejar': escalar(1 / 1.26); break;
      case 'acercar': escalar(1.26); break;
      case 'nodo': elegirItem({ id: v, idx: -1 }, true); break;
      case 'buscado': buscador.value = ''; elegirItem({ id: v, idx: Number(idx), hoja: Number(idx) >= 0 ? 'campos' : undefined }, true); break;
      case 'vecinos': mirar([v, ...unidas(v).map(e => otro(e, v))]); break;
      case 'centrar': mirar([v], Math.min(1.65, anchoMapa() / (nodo(v).w + 32))); break;
      case 'arista': elegirItem({ r: v }); break;
      case 'par': { const e = arista(v); mirar([e.a, e.b]); break; }
      case 'cerrar': limpiar(); break;
      case 'ayuda': elegirItem({ ayuda: true }); break;
      case 'atras': {
        const o = rastro.pop();
        if (!o) break;
        if (o.momento !== momento) break;
        const repinta = o.conCampos !== conCampos || o.caso !== caso || o.simulando !== simulando || o.modo !== modo;
        ({ sel, enRuta, x, y, z, ajustado, conCampos, caso, simulando, modo } = o);
        ocultas = new Set(o.capas); selDe.value = o.de; selA.value = o.a; soloFlechas.checked = o.flechas;
        if (repinta) pintar(); else refrescar();
        colocar();
        if (!panel.hidden) info.scrollTop = o.scroll;
        break;
      }
      default: break;
    }
    return desde;
  }
  function buscar() {
    if (enMapa()) {
      const hay = mapaF.buscar(buscador.value).slice(0, 55);
      coincidencias.replaceChildren(...(hay.length ? hay.map(e => boton('ir:' + e.ruta, [e.ruta, h('small', null, e.breve)])) : [h('p', null, t('sinCoincidencias'))]));
      coincidencias.hidden = false; return;
    }
    if (enInventario()) { fich.buscar(buscador.value); return; }
    const q = norm(buscador.value.trim()), opciones = [];
    for (const n of plan.nodos) {
      const porNombre = norm(n.nombre + ' ' + n.f.ruta + ' ' + n.f.kind + (n.f.kind === 'case-set' ? ' ' + t('oraculo') + ' ' + G.casos.map(c => c.id).join(' ') : '')).includes(q);
      if (porNombre) opciones.push({ n, idx: -1, rango: norm(n.nombre).startsWith(q) ? 0 : 1 });
      if (q) n.f.campos.forEach((f, i) => { if (norm(enCaja(f) + ' ' + (f.rotulo || '')).includes(q)) opciones.push({ n, idx: i, rango: norm(f.n) === q ? 0 : 2 }); });
    }
    const lista = opciones.sort((a, b) => a.rango - b.rango).slice(0, 55).map(({ n, idx }) => {
      const f = n.f.campos[idx];
      return boton('buscado:' + n.id + ':' + idx, [n.nombre + (f ? ' · ' + enCaja(f) : ''), h('small', null, (f && f.g) || n.f.ruta)]);
    });
    coincidencias.replaceChildren(...(lista.length ? lista : [h('p', null, t('sinCoincidencias'))]));
    coincidencias.hidden = false;
  }
  buscador.addEventListener('input', buscar);
  buscador.addEventListener('focus', buscar);
  raiz.addEventListener('click', ev => {
    const b = ev.target.closest('[data-run]');
    if (!b || !raiz.contains(b) || b.closest('.plano__mapa')) return;
    ev.preventDefault();
    const accion = b.getAttribute('data-run');
    hacer(accion, b);
    // con el teclado (detail 0) el botón pulsado puede haberse vuelto a pintar: el foco vuelve a su sustituto o al panel
    if (ev.detail === 0 && !raiz.contains(document.activeElement)) {
      const igual = Array.from(raiz.querySelectorAll('[data-run]')).find(x => x.getAttribute('data-run') === accion && x.offsetParent !== null);
      const destino = igual || (!panel.hidden && (barraFichero.querySelector('[aria-pressed="true"]') || atras)) || mapa;
      destino.focus({ preventScroll: true });
    }
  });
  document.addEventListener('click', ev => { if (!ev.target.closest('.plano__caja-buscar')) coincidencias.hidden = true; });
  raiz.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') {
      if (!coincidencias.hidden) { coincidencias.hidden = true; buscador.blur(); }
      else if (entero && !/INPUT|SELECT|TEXTAREA/.test(ev.target.tagName)) ampliar(false);
      else if (enMapa()) mapaF.limpiar(); else limpiar();
      ev.stopPropagation(); return;
    }
    if (!coincidencias.hidden && ev.target.closest('.plano__caja-buscar')) {
      if (ev.key === 'Enter' && ev.target === buscador) { ev.preventDefault(); const p = coincidencias.querySelector('button'); if (p) p.click(); buscador.blur(); }
      if (ev.key === 'ArrowDown') { ev.preventDefault(); const sig = ev.target === buscador ? coincidencias.querySelector('button') : ev.target.nextElementSibling; if (sig) sig.focus(); }
      if (ev.key === 'ArrowUp') { ev.preventDefault(); (ev.target.previousElementSibling || buscador).focus(); }
      return;
    }
    if (/INPUT|SELECT|TEXTAREA/.test(ev.target.tagName) || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (ev.key === '/') { ev.preventDefault(); buscador.focus(); buscar(); }
    if (ev.key === '+' || ev.key === '=') hacer('acercar');
    if (ev.key === '-') hacer('alejar');
    if (ev.key === '0') hacer('todo');
    if (ev.target === mapa && /^Arrow/.test(ev.key)) {
      ev.preventDefault(); ajustado = false;
      const d = 60;
      if (ev.key === 'ArrowLeft') x += d; if (ev.key === 'ArrowRight') x -= d; if (ev.key === 'ArrowUp') y += d; if (ev.key === 'ArrowDown') y -= d;
      pedir();
    }
  });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && entero && !raiz.contains(ev.target)) ampliar(false); });
  selDe.addEventListener('change', () => { refrescar(); encuadrarRuta(); });
  selA.addEventListener('change', () => { refrescar(); encuadrarRuta(); });
  soloFlechas.addEventListener('change', () => { refrescar(); encuadrarRuta(); });

  // ---------- el puntero sobre el diagrama ----------
  function itemEn(objetivo) {
    if (objetivo.closest('[data-muestra]')) return { muestra: true, id: objetivo.closest('[data-id]').getAttribute('data-id') };
    // la fila de un campo que es una relación abre el campo, con su relación dentro; la flecha abre la relación
    const fila = objetivo.closest('.campo[data-rel]');
    if (fila) { const e = arista(fila.getAttribute('data-rel')), i = e ? campoDeArista(e) : -1; if (i >= 0) return { id: e.a, idx: i }; }
    const r = (objetivo.closest('[data-rel]') || { getAttribute: () => null }).getAttribute('data-rel');
    if (r && !ocultas.has((arista(r) || {}).capa)) return { r };
    const el = objetivo.closest('[data-id]');
    if (!el) return null;
    const c = objetivo.closest('[data-campo]');
    return { id: el.getAttribute('data-id'), idx: c ? Number(c.getAttribute('data-campo')) : -1 };
  }
  function quitarNota() { nota.hidden = true; if (encima) { encima = null; if (!sel && !enRuta) atenuar(); } }
  function senalar(ev) {
    const item = itemEn(ev.target);
    if (!item) { quitarNota(); return; }
    const k = item.r || item.id + ':' + item.idx;
    if (encima !== k) {
      encima = k;
      if (!sel && !enRuta) atenuar(item);
      const n = item.id ? nodo(item.id) : null, e = item.r ? arista(item.r) : null, f = n && item.idx >= 0 ? n.f.campos[item.idx] : null;
      nota.replaceChildren(...(item.muestra ? [t('seguirOraculoDe', { id: G.casos[caso].id })]
        : e ? [rotulo(e), h('small', null, e.registros ? t('nReferencias', { n: e.registros.length }) + ' · ' + CAPAS[e.capa][0] : sentido(e.card))]
          : f ? [f.n, h('small', null, f.d)] : [n.nombre + ' · ' + plural(unidas(n.id).length, 'unEnlace', 'nEnlaces'), h('small', null, n.f.ruta)]));
      nota.hidden = false;
    }
    const r = mapa.getBoundingClientRect(), tx = ev.clientX - r.left, ty = ev.clientY - r.top;
    nota.style.setProperty('left', Math.max(2, Math.min(anchoMapa() - nota.offsetWidth - 5, tx + 15)) + 'px');
    nota.style.setProperty('top', Math.max(2, ty + nota.offsetHeight + 23 < altoMapa() ? ty + 16 : ty - nota.offsetHeight - 10) + 'px');
  }
  // en la página la rueda desplaza la página; con Ctrl o ⌘, o con el plano ampliado, acerca y aleja
  mapa.addEventListener('wheel', ev => {
    if (!entero && !ev.ctrlKey && !ev.metaKey) return;
    ev.preventDefault();
    const r = mapa.getBoundingClientRect();
    escalar(Math.exp(-Math.max(-0.28, Math.min(0.28, ev.deltaY * (ev.ctrlKey ? 0.012 : 0.002)))), ev.clientX - r.left, ev.clientY - r.top);
  }, { passive: false });
  const puntos = new Map();
  let pellizco = 0;
  mapa.addEventListener('pointerdown', ev => {
    if (ev.button !== 0) return;
    quitarNota(); puntos.set(ev.pointerId, [ev.clientX, ev.clientY]);
    try { mapa.setPointerCapture(ev.pointerId); } catch (err) { /* sin captura */ }
    if (puntos.size > 1) { arrastre = null; pellizco = 0; return; }
    arrastre = { sx: ev.clientX, sy: ev.clientY, x, y, item: itemEn(ev.target), movido: false };
  });
  mapa.addEventListener('pointermove', ev => {
    if (puntos.has(ev.pointerId)) puntos.set(ev.pointerId, [ev.clientX, ev.clientY]);
    if (puntos.size >= 2) {
      const [a, b] = puntos.values(), d = Math.hypot(a[0] - b[0], a[1] - b[1]), r = mapa.getBoundingClientRect();
      if (pellizco && d) escalar(d / pellizco, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top);
      pellizco = d; return;
    }
    if (!arrastre) { if (!puntos.size && ev.pointerType !== 'touch') senalar(ev); return; }
    const dx = ev.clientX - arrastre.sx, dy = ev.clientY - arrastre.sy;
    if (Math.abs(dx) + Math.abs(dy) > 4) arrastre.movido = true;
    if (arrastre.movido) { ajustado = false; mapa.classList.add('arrastrando'); x = arrastre.x + dx; y = arrastre.y + dy; pedir(); }
  });
  function soltar(ev) {
    const a = arrastre; arrastre = null; puntos.delete(ev.pointerId); mapa.classList.remove('arrastrando');
    if (!a || a.movido || ev.type !== 'pointerup') return;
    const it = a.item;
    if (!it) { limpiar(); return; }
    if (it.muestra) verOraculoCaso();
    else if (it.id && ev.shiftKey && sel && sel.id) ponerRuta(sel.id, it.id);
    else if (enRuta && it.id) ponerRuta(selDe.value, it.id);
    else elegirItem(it.r ? it : { ...it, hoja: it.idx >= 0 ? 'campos' : undefined });
  }
  mapa.addEventListener('pointerup', soltar);
  mapa.addEventListener('pointercancel', soltar);
  mapa.addEventListener('pointerleave', quitarNota);
  function saltar(ev) {
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(mini.getScreenCTM().inverse());
    x = anchoMapa() / 2 - p.x * z; y = altoMapa() / 2 - p.y * z; ajustado = false; pedir();
  }
  mini.addEventListener('pointerdown', ev => { mini.setPointerCapture(ev.pointerId); saltar(ev); });
  mini.addEventListener('pointermove', ev => { if (mini.hasPointerCapture(ev.pointerId)) saltar(ev); });

  // ---------- arranque ----------
  arbolX.hidden = window.matchMedia('(max-width: 930px)').matches;
  pulsado(botonArbol, !arbolX.hidden);
  titular();
  pintar(); ajustar();
  if (window.ResizeObserver) new ResizeObserver(reencajar).observe(mapa);
  const q = new URLSearchParams(location.search);
  if (location.hash === '#oraculo') {
    if (momento !== 'cambio') pagina.ponerMomento('cambio');
    verOraculoCaso(0);
    requestAnimationFrame(llevarAlPlano);
  } else if (q.has('fichero')) {
    const r = q.get('fichero');
    if (!existeEn(momento, null, { ruta: r }) && existeEn('cambio', null, { ruta: r })) pagina.ponerMomento('cambio');
    localizar({ ruta: r, linea: q.get('linea') });
    requestAnimationFrame(llevarAlPlano);
  }
  if (q.get('vista') === 'ficheros') { ponerModo('ficheros'); conMapa().elegir(q.get('ruta'), true); requestAnimationFrame(llevarAlPlano); }
  actualizarVolver();
})();
