// El modelo del proyecto se lee de modelo-datos.js.
(function () {
  'use strict';
  const D = window.MODELO, NS = 'http://www.w3.org/2000/svg';
  const L = (function () {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'es' || q === 'en') return q;
    try { const g = localStorage.getItem('catalogosdd-idioma'); if (g === 'es' || g === 'en') return g; } catch (e) { /* sin almacenamiento */ }
    for (const l of navigator.languages || []) { const c = String(l).slice(0, 2).toLowerCase(); if (c === 'es' || c === 'en') return c; }
    return 'es';
  })();
  const M = D[L], T = M.textos;
  const raiz = document.querySelector('[data-modelo]');
  if (!raiz) return;
  const catalogo = frag => `../?lang=${L}#/${frag}`;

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
  function s(tag, at, ...hijos) { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(at || {})) e.setAttribute(k, v); for (const x of hijos) e.append(x); return e; }
  const texto = x => (x && typeof x === 'object' && !Array.isArray(x) ? x.es : x);   // un texto del modelo aún sin traducir llega como { es }
  const sinTraducir = x => !!(x && typeof x === 'object' && !Array.isArray(x) && x.es);
  // Solo las decisiones tienen un color de pieza propio en el modelo.
  const color = (nodo, c) => { if (c) { nodo.style.setProperty('--f', c); nodo.setAttribute('data-color', ''); } return nodo; };
  const piezasDe = f => [...f.entidades, ...(f.documentos || [])];
  const familia = Object.fromEntries(D.familias.flatMap(f => piezasDe(f).map(k => [k, f])));
  const colorFamilia = f => f?.id === 'decision' ? 'var(--cat-adr)' : 'var(--cat-titulo)';
  const colorDe = k => colorFamilia(familia[k]);
  const nombre = k => M.nombresEntidad[k] || k;
  // Se conservan los dos trazos del grafo al precisar el rótulo de la procedencia.
  const claseProcedencia = p => p === 'extraida' ? 'deducida' : p === 'auxiliar' ? 'declarada' : p;
  const ENTIDADES = new Map([...M.entidades, ...M.documentos].map(e => [e.id, e]));

  const num = x => Number(x).toLocaleString(L === 'es' ? 'es-ES' : 'en-GB', { maximumFractionDigits: 1 });
  const EV = D.evolucion, R0 = EV.rondas[0] || {}, RN = EV.rondas[EV.rondas.length - 1] || {};
  // las cifras entre llaves ({g.relaciones}, {c.total}…) llegan calculadas del generador en M.cifrasTexto; aquí solo
  // quedan los porcentajes, que se escriben con la coma o el punto del idioma, y los textos que se insertan enteros
  const CT = M.cifrasTexto;
  const SUSTITUTOS = {
    'e.primera': () => num(R0.es), 'e.primeraen': () => num(R0.en), 'e.primeraversion': () => R0.version, 'e.ultima': () => num(RN.es), 'e.ultimaversion': () => RN.version, 'e.ultimaen': () => num(RN.en), 'e.roturas': () => num(RN.roturas),
    version: () => D.version, contenido: () => texto(M.contenido), 'idiomas.regla': () => texto(M.idiomas.regla),
    'cita.ejemplo': () => M.identidad.cita.ejemplo, 'cita.regla': () => texto(M.identidad.cita.regla)
  };
  const sustituir = t => String(t).replace(/\{([a-zA-Z.]+)\}/g, (todo, k) => (k in CT ? String(CT[k]) : SUSTITUTOS[k] ? String(SUSTITUTOS[k]()) : todo));
  // `código`, **negrita**, [enlaces](../otra/), [[skill:nombre]] en violeta y las piezas del catálogo (P-142 en verde,
  // H-09 en naranja), que llevan a su ficha. Un enlace a otra página del catálogo conserva el idioma.
  function linea(t) {
    const marcado = sinTraducir(t);
    const partes = sustituir(texto(t)).split(/(`[^`]+`|\*\*[^*]+\*\*|\[\[skill:[^\]]+\]\]|\[[^\]]+\]\([^)]+\)|\b(?:P-\d{3}|H-\d{2})\b)/);
    const nodos = partes.map((p, i) => {
      if (i % 2 === 0) return p;
      // un código corto no se parte por sus guiones (`---`, `FR-001-C01`); una ruta larga sí puede partirse
      if (p.startsWith('`')) return h('code', p.length <= 26 && !/\s/.test(p) ? { class: 'sin-corte' } : null, p.slice(1, -1));
      if (p.startsWith('**')) return h('strong', null, p.slice(2, -2));
      if (p.startsWith('[[skill:')) return h('span', { class: 'chip chip--skill', title: T.skill }, p.slice(8, -2));
      if (p.startsWith('[')) { const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(p); return h('a', { href: /^\.\.\//.test(m[2]) && !m[2].includes('?') ? m[2] + '?lang=' + L : m[2] }, m[1]); }
      return h('a', { class: 'chip chip--' + (p[0] === 'P' ? 'peticion' : 'hook'), href: catalogo('p/' + p), title: p[0] === 'P' ? T.peticion : T.hook }, p);
    });
    return marcado ? [h('span', { lang: 'es' }, nodos)] : nodos;
  }
  const p = (t, cls) => h('p', { class: cls }, linea(t));
  const codigo = t => h('code', null, t);
  const tabla = (cabeza, filas, cls) => h('div', { class: 'tabla-envoltura' }, h('table', { class: 'mtabla ' + (cls || '') },
    h('thead', null, h('tr', null, cabeza.map(c => h('th', { scope: 'col' }, c)))),
    h('tbody', null, filas.map(f => h('tr', null, f.map(c => h('td', null, c)))))));
  const lista = (items, cls) => h('ul', { class: 'mlista ' + (cls || '') }, items.map(x => h('li', null, typeof x === 'string' || sinTraducir(x) ? linea(x) : x)));
  const caja = (titulo, ...hijos) => h('div', { class: 'caja' }, titulo ? h('h4', null, titulo) : null, hijos);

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
    h('span', { class: 'sello sello--version' }, T.modelo + ' ', h('strong', null, D.version)),
    h('span', { class: 'sello sello--estado' }, T.propuesta),
    h('span', { class: 'sello' }, T.fecha + ' ', h('time', { datetime: D.fecha }, D.fecha)),

    h('p', { class: 'aviso' }, T.aviso, D.paginaEstado ? [' ', h('a', { href: D.paginaEstado + '?lang=' + L }, T.verEstado + ' →')] : null)
  );

  // ---------- estado: la pieza elegida ----------
  // lo elegido es la pieza y, si se llegó a un fichero, una fila o un bloque concretos, su sitio; el campo marcado se
  // apunta al pulsarlo. «Volver» recupera todo, no solo la pieza.
  // el momento del proyecto que se enseña: recién arrancado o con el primer cambio; lo comparten el árbol y el explorador
  let momento = 'inicio';
  const alCambiarMomento = [];
  const INICIO = new Map(M.inicio.ficheros.map(f => [f.ruta, f]));
  function ponerMomento(m, sinVolverAPintar) {
    if (m !== 'inicio' && m !== 'cambio') return;
    const cambia = m !== momento;
    momento = m;
    for (const f of alCambiarMomento) f(m);
    if (cambia && !sinVolverAPintar) for (const f of oyentes) f(elegida, { ...actual, repintar: true });
  }
  // en qué momentos existe lo que abre un enlace a una pieza: recién arrancado, si ese fichero ya está y el enlace no cita
  // unas líneas (se citan del proyecto con el primer cambio); con el primer cambio, siempre, porque ahí está toda pieza.
  // Cada enlace lo lleva escrito (data-momentos) y, al pulsarlo, se queda en el momento que se ve si existe en él.
  const momentosDe = (k, sitio) => {
    if (ENTIDADES.get(k)?.opcional) return ['inicio', 'cambio']; // la ficha usa el ejemplo completo, independiente del momento
    if (sitio && sitio.momento) return [sitio.momento];
    const r = sitio ? sitio.ruta : M.inicio.ejemplos[k], m = [];
    if (r && INICIO.has(r) && !(sitio && sitio.lineas)) m.push('inicio');
    if (sitio || ENTIDADES.get(k).ejemplo) m.push('cambio');
    return m;
  };
  const conMomentos = (k, sitio, attrs) => ({ ...attrs, 'data-momentos': momentosDe(k, sitio).join(' ') });
  // se empieza por el propósito: existe en los dos momentos, así que la página abre recién arrancada como dice el arranque
  let elegida = 'purpose', actual = {};
  const oyentes = [], historial = [];
  // sin sitio es lo mismo tanto si llega null como undefined: elegir otra vez la misma ficha no añade nada al historial
  // el fichero de ejemplo de la pieza, sin líneas concretas, es la ficha general: abrirlo desde el árbol o desde el índice es lo mismo
  const sitioPropio = (k, st) => { const e = ENTIDADES.get(k); const r = momento === 'inicio' ? M.inicio.ejemplos[k] : e && e.ejemplo && e.ejemplo.ruta; return st && !st.lineas && st.ruta === r ? null : st; };
  const mismoSitio = (a, b) => ((a && a.ruta) || null) === ((b && b.ruta) || null) && String((a && a.lineas) || null) === String((b && b.lineas) || null);
  function elegir(k, opciones) {
    if (!ENTIDADES.has(k)) return;
    const o = opciones || {};
    if (o.volver) historial.pop();
    else if ((k !== elegida || !mismoSitio(sitioPropio(k, o.sitio), sitioPropio(elegida, actual.sitio))) && oyentes.length) { historial.push({ k: elegida, o: { ...actual, momento } }); if (historial.length > 20) historial.shift(); }
    // al volver se recupera el momento que había; un enlace se queda en el que se ve si lo que abre existe en él
    const ms = o.momento ? [o.momento] : momentosDe(k, o.sitio);
    if (ms.length && !ms.includes(momento)) ponerMomento(ms[0], true);
    elegida = k; actual = { sitio: o.sitio || null, campo: o.campo || null };
    for (const f of oyentes) f(k, o);
  }
  const apuntarCampo = c => { actual.campo = c; };
  const nombreSitio = st => (st ? ' · ' + (st.etiqueta || st.ruta.replace(/\/$/, '').split('/').pop() + (st.ruta.endsWith('/') ? '/' : '')) : '');
  const OTROS = new Map((M.otrosFicheros || []).map(f => [f.ruta, f]));
  // campo: la clave que se marca al abrir la ficha; sitio: las líneas de una fila o de un bloque dentro del fichero de ejemplo
  function irAFicha(k, opciones) {
    elegir(k, { ...(opciones || {}), abrirFicha: true });
    // en el móvil el selector de piezas ocupa casi toda la pantalla: se llega al momento y a la ficha elegida, con el selector plegado encima
    const estrecha = window.matchMedia('(max-width: 899px)').matches;
    const x = document.querySelector(estrecha ? '#explorador .explorador__momento' : '#explorador');
    if (x) x.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  // desde el recorrido (03) y las consultas (06) una pieza se abre en el plano de arriba, con su fichero y su línea; el
  // plano lleva a la ficha (07) y deja volver a la sección. Sin plano, se va a la ficha como siempre.
  function irAlExplorador(k, campo, sitio, boton) {
    const desde = boton && boton.closest ? boton.closest('#recorrido, #grafo') : null;
    if (desde && window.planoPagina && window.planoPagina.abrir(k, campo, sitio, boton)) return;
    irAFicha(k, { campo, sitio });
  }
  const botonPieza = (k, extra, campo, sitio) => color(h('button', conMomentos(k, sitio, { type: 'button', class: 'pieza-enlace', onclick: ev => irAlExplorador(k, campo, sitio, ev && ev.currentTarget), title: T.verEnExplorador }), extra || nombre(k)), colorDe(k));

  // ---------- árbol de carpetas (sección 2 y vista «Carpeta») ----------
  function arbol(marcar, alPulsar) {
    const filas = [];
    // cada carpeta lleva dentro a sus descendientes, para que al repartir el árbol en columnas no se separen
    const ul = h('ul', { class: 'arbol', role: 'list' });
    const pila = [ul];
    for (const n of M.arbol) {
      const etiquetas = [];
      if (n.cerrada) etiquetas.push(h('span', { class: 'etq etq--cerrada' }, T.cerrada));
      if (n.orden) etiquetas.push(h('span', { class: 'etq' }, T.orden));
      if (n.pieza === 'skill') etiquetas.push(h('span', { class: 'etq etq--skill' }, T.skill));
      if (n.pieza === 'hook') etiquetas.push(h('span', { class: 'etq etq--hook' }, T.hook));
      if (n.plantilla) etiquetas.push(h('span', { class: 'etq' }, T.plantilla));
      if (n.copiaDelModelo) etiquetas.push(h('span', { class: 'etq' }, T.copiaModelo));
      if (n.libre) etiquetas.push(h('span', { class: 'etq' }, T.libre));
      if (n.condicion) etiquetas.push(h('span', { class: 'etq etq--condicion', title: texto(n.condicion) }, T.soloSi + '…'));
      const cuerpo = [h('span', { class: 'arbol__nombre' }, n.nombre), n.entidad ? h('span', { class: 'arbol__pieza' }, nombre(n.entidad)) : null, etiquetas, n.guarda ? h('span', { class: 'arbol__guarda' }, n.guarda) : null];
      const fila = n.entidad
        ? color(h('button', conMomentos(n.entidad, n.destino, { type: 'button', class: 'arbol__fila', onclick: () => alPulsar(n.entidad, n.destino) }), cuerpo), colorDe(n.entidad))
        : h('span', { class: 'arbol__fila' }, cuerpo);
      // lo que aún no existe al terminar el arranque se oculta en ese momento; lo que el agente propuso al arrancar se distingue
      const cuando = !n.alArrancar ? ' arbol__nodo--despues' : n.clase === 'trabajo' ? ' arbol__nodo--propuesta' : '';
      const li = h('li', { class: `arbol__nodo arbol__nodo--${n.clase}${n.carpeta ? ' arbol__nodo--carpeta' : ''}${cuando}`, 'data-nivel': String(Math.min(n.nivel, 6)) }, fila);
      filas.push([n, li]);
      pila.length = Math.min(n.nivel, pila.length - 1) + 1;
      pila[pila.length - 1].append(li);
      if (n.carpeta) { const sub = h('ul', { class: 'arbol__sub', role: 'list' }); li.append(sub); pila.push(sub); }
    }
    // con un sitio se marca solo su fila del árbol; sin él, todas las de la pieza
    const marcarAhora = (k, ruta) => { let primera = null; for (const [n, li] of filas) { const si = marcar && (ruta && filas.some(([x]) => x.ruta === ruta) ? n.ruta === ruta : n.entidad === k); li.classList.toggle('marcado', si); if (si && !primera) primera = li; } return primera; };
    return { nodo: ul, marcar: marcarAhora };
  }
  const leyendaArbol = () => h('ul', { class: 'leyenda', role: 'list' }, ['siempre', 'herramienta', 'condicion', 'propuesta', 'trabajo'].map(c => h('li', { class: 'leyenda__' + c }, T.leyenda[c])));
  // los dos botones del momento; cada copia (en el árbol del arranque y en el explorador) se mantiene al día
  function conmutadorMomento() {
    const b = m => h('button', { type: 'button', class: 'conmutador', 'aria-pressed': String(m === momento), onclick: () => ponerMomento(m) }, m === 'inicio' ? T.recienArrancado : T.conPrimerCambio);
    const bi = b('inicio'), bc = b('cambio');
    alCambiarMomento.push(m => { bi.setAttribute('aria-pressed', String(m === 'inicio')); bc.setAttribute('aria-pressed', String(m === 'cambio')); });
    return h('div', { class: 'demo__barra momentos', role: 'group', 'aria-label': T.momentoAria }, bi, bc);
  }

  // lo que escribieron dos agentes sin modelo y la clave que fija el modelo; sin límite, la tabla completa
  function tablaClaves(limite) {
    const grupos = new Map();
    for (const { de, a } of M.aliasClaves.claves) { if (!grupos.has(a)) grupos.set(a, []); grupos.get(a).push(de); }
    const filas = [...grupos].map(([a, des]) => [h('span', { class: 'mchips' }, des.map(codigo)), a === null ? '—' : codigo(a)]);
    if (!limite) filas.push([h('span', { class: 'mchips' }, M.aliasClaves.ignoradas.map(codigo)), h('em', null, T.yaNo)]);
    return tabla([T.escribio, T.fija], limite ? filas.slice(0, limite) : filas, 'mtabla--alias mtabla--claves');
  }

  // ---------- bloques generados ----------
  const BLOQUES = {
    cifras() {
      return h('p', { class: 'cifras' }, ['entidades', 'claves', 'siempre', 'codigos'].filter(k => M.cifras[k]).map((k, i) => [i ? ' · ' : '', h('strong', null, String(M.cifras[k])), ' ' + T.cifras[k]]));
    },
    dosAgentes() {
      return caja(null, tablaClaves(4), p(T.verClaves, 'pie'));
    },
    arbol() {
      const a = arbol(false, (k, d) => irAlExplorador(k, null, d));
      const caja = h('div', { class: 'arbol-caja arbol-caja--arranque' });
      const nota = h('p', { class: 'pie arbol__momento' });
      // el momento es el de toda la página: el explorador lee el mismo proyecto que enseña el árbol
      const barra = conmutadorMomento();
      alCambiarMomento.push(m => {
        caja.classList.toggle('arbol-caja--arranque', m === 'inicio');
        nota.replaceChildren(...linea(m === 'inicio' ? T.notaArrancado : T.notaPrimerCambio));
      });
      caja.append(barra, nota, h('p', { class: 'arbol__raiz' }, M.arranque.proyecto + '/'), leyendaArbol(), a.nodo);
      ponerMomento(momento, true);
      return caja;
    },
    cerradas() {
      return caja(null, h('p', { class: 'mchips' }, M.arranque.cerradas.map(c => h('code', { class: 'chip-carpeta' }, c))), p(M.arranque.reglaCarpetas, 'pie'));
    },
    herramientas() {
      const col = k => h('div', null, h('h4', null, T.herramientas[k]), lista(M.arranque.herramientas[k].map(r => {
        const tipo = /\/SKILL\.md$/.test(r) ? 'skill' : /hooks/.test(r) ? 'hook' : null;
        return h('span', null, codigo(r), tipo ? h('span', { class: 'etq etq--' + tipo }, T[tipo]) : null);
      }), 'mlista--rutas'));
      return caja(null, h('div', { class: 'dos' }, col('claude'), col('codex')), p(M.arranque.reglaHerramientas, 'pie'));
    },
    condiciones() {
      return tabla([T.vive, T.cuando], M.arranque.siCondicion.map(c => [h('span', { class: 'mchips' }, c.rutas.map(codigo)), h('span', null, linea(c.condicion), c.quien ? h('span', { class: 'pie' }, ' (', linea(c.quien), ')') : null)]));
    },
    excepciones() {
      return caja(T.carpetasEspeciales, h('p', { class: 'mchips' }, M.arranque.excepciones.map(c => h('code', { class: 'chip-carpeta' }, c))));
    },
    ordenes() {
      const o = M.arranque.ordenes;
      const chips = xs => h('p', { class: 'mchips' }, xs.map(n => botonPieza('commands', n, n)));
      return h('div', null, caja(o.nombres.join(', '), p(o.forma), p(o.comprobacion, 'pie'), p(M.arranque.enlaces, 'pie')),
        caja(T.siempreOrdenes, chips(o.siempre), h('strong', null, T.sinRemoto), chips(o.sinRemoto), p(ENTIDADES.get('commands').resumen, 'pie')));
    },
    documentos() {
      return h('div', { class: 'opcionales' }, D.familias.map(f => {
        const ids = (f.documentos || []).filter(k => k !== 'commands');
        return ids.length ? color(h('div', { class: 'familia-x' }, h('span', { class: 'familia-x__titulo' }, T.familias[f.id]),
          ids.map(k => botonPieza(k))), colorFamilia(f)) : null;
      }));
    },
    alTerminar() {
      return caja(null, p(T.alTerminarEstado), lista(M.arranque.vacias), h('h4', null, T.rechaza), lista(T.alTerminarRechaza));
    },
    idiomas() {
      return h('details', { class: 'mas' }, h('summary', null, T.verPares.replace('{n}', M.idiomas.pares.length)), tabla([T.parEs, T.parEn], M.idiomas.pares.map(([a, b]) => [codigo(a), codigo(b)]), 'mtabla--pares'));
    },
    alias() {
      return h('details', { class: 'mas' }, h('summary', null, T.verAlias.replace('{n}', M.alias.lista.length)),
        h('h5', null, T.aliasDeClaves), tablaClaves(), p(M.aliasClaves.nota, 'pie'), h('h5', null, T.aliasDeRutas),
        tabla([T.alias, T.ruta], M.alias.lista.map(x => [h('span', null, codigo(x.alias), x.soloEn ? h('span', { class: 'pie' }, ' (' + T.soloProyecto[x.soloEn] + ')') : null, x.cuando ? h('span', { class: 'pie' }, ' (', linea(x.cuando), ')') : null), codigo(x.ruta)]), 'mtabla--alias'),
        p(M.alias.nota, 'pie'),
        tabla([T.estado, T.seLeeComo], M.alias.estados.map(x => [h('span', { class: 'mchips' }, x.alias.map(a => h('code', { class: 'tachado' }, a))), codigo(x.estado)]), 'mtabla--alias'),
        p(M.alias.notaEstados, 'pie'));
    },
    migracion() {
      return h('details', { class: 'mas' }, h('summary', null, T.verMigracion), h('pre', { class: 'codigo-suelto' }, M.migracion));
    },
    recorrido() {
      return h('ol', { class: 'recorrido', role: 'list' }, M.recorrido.map((x, i) => color(h('li', { class: 'paso' },
        x.enlace ? h('p', { class: 'paso__enlace' }, x.enlace.desde
          ? [nombre(x.enlace.desde), ' ' + T.enlaceDesde + ' ', codigo(x.enlace.por)]
          : x.enlace.cita ? [T.enlaceCita + ' ', codigo(x.enlace.por)]
          : [T.enlaceA + ' ', h('strong', null, nombre(x.enlace.a)), ' ' + T.enlacePor + ' ', codigo(x.enlace.por)]) : null,
        h('div', { class: 'paso__cab' }, h('span', { class: 'paso__num' }, String(i + 1)), botonPieza(x.entidad, null, null, { ...x.destino, etiqueta: x.ruta.split('/').pop() + ':' + x.linea })),
        h('p', { class: 'paso__ruta' }, codigo(x.ruta + ':' + x.linea + (x.hasta > x.linea ? '–' + x.hasta : ''))),
        h('pre', { class: 'paso__texto' }, x.texto)), colorDe(x.entidad))));
    },
    secuencias() {
      const ejemplo = pt => { if (/\\d\{4\}-[HQP]\(/.test(pt)) return 'REV-0001-' + /-([HQP])\(/.exec(pt)[1] + '01'; if (/^\^[QP]\(/.test(pt)) return pt[1] + '01'; const m = /\\d\{(\d)\}\$$/.exec(pt); if (/-C/.test(pt)) return 'FR-001-C01'; const pre = (/\^\(?([A-Z|]+)\)?-/.exec(pt) || [])[1] || ''; return pre.split('|')[0] + '-' + '1'.padStart(m ? Number(m[1]) : 3, '0'); };
      return tabla([T.prefijo, T.patron, T.ejemploId, T.maximo, T.ambito], M.identidad.secuencias.map(x => [codigo(x.prefijo), h('code', { class: 'patron' }, x.patron), codigo(ejemplo(x.patron)), String(x.maximo), x.ambito ? linea(x.ambito) : '—']));
    },
    cuenta() {
      const json = JSON.stringify({ sequences: M.identidad.cuenta.ejemplo }, null, 2);
      return h('div', { class: 'dos' },
        caja(null, h('p', { class: 'pie' }, linea(M.identidad.cuenta.donde)), h('pre', { class: 'codigo-suelto' }, json)),
        caja(null, M.identidad.siguiente.length ? tabla([T.siguiente, T.responde], M.identidad.siguiente.map(x => [codigo(x.tipo), codigo(x.esperado)])) : null, lista(M.identidad.reglas)),
        h('details', { class: 'mas dos__todo' }, h('summary', null, T.reglasCuenta), lista(M.identidad.cuenta.reglas)));
    },
    glosario() {
      const G = M.glosario;
      return caja(null,
        h('p', { class: 'pie' }, codigo(G.ruta), ' · ', G.contextos.map(c => codigo('## ' + c))),
        h('blockquote', { class: 'fijo' }, G.parrafos.map(t => h('p', null, t))),
        lista([G.cuerpo, G.retirada, M.identidad.termino.regla].filter(Boolean)));
    },
    nombres() {
      const N = M.identidad.nombres;
      const fila = (k, ...v) => [h('dt', null, k), h('dd', null, v)];
      return h('div', { class: 'dos' },
        caja(T.nombres, h('dl', { class: 'datos' }, fila(T.seAplica, N.seAplicaA.map((x, i) => [i ? ', ' : '', linea(x)])), fila(T.patron, h('code', { class: 'patron' }, N.patron)), fila(T.largo, String(N.largoMaximo)),
          fila(T.reservados, h('span', { class: 'mchips' }, N.reservados.map(r => h('code', { class: 'tachado' }, r))))), p(N.regla, 'pie')),
        caja(T.citaFuera, h('dl', { class: 'datos' }, fila(T.ejemploId, codigo(M.identidad.cita.ejemplo)), fila(T.patron, h('code', { class: 'patron' }, M.identidad.cita.patron))), p(M.identidad.cita.regla, 'pie')));
    },
    relaciones() {
      // El botón lleva a la ficha que guarda el dato; el rótulo nombra la entidad exacta que declara el modelo
      const extremo = (k, exacta) => (k === 'code-file' ? h('span', { class: 'pieza-enlace pieza-enlace--libre' }, nombre('code-file')) : botonPieza(k, exacta ? `${nombre(exacta)} (${T.relDentro} ${nombre(k)})` : undefined));
      return tabla([T.relDesde, T.relEnlace, T.relDonde, T.relCuantas, T.fuente], M.relaciones.map(r => [
        h('span', { class: 'rel-de' }, extremo(r.de, r.deExacta)),
        h('span', { class: 'flecha flecha--' + (r.escrita ? 'escrita' : 'calculada') }, codigo(r.nombre), ' → ', extremo(r.a, r.aExacta)),
        r.escrita ? T.donde[r.donde] : linea(r.como),
        T.cuantas[r.cuantas],
        h('code', { class: 'fuente' }, r.fuente)
      ]), 'mtabla--relaciones');
    },
    fragmentos() {
      const rq = ENTIDADES.get('requirement').ejemplo, cs = ENTIDADES.get('case-set').ejemplo;
      return h('div', { class: 'dos' },
        h('div', null, vistaCodigo(rq.ruta, rq.texto, new Set(M.marcas.relacionesFR)), p(T.marcasFR, 'pie')),
        h('div', null, vistaCodigo(cs.ruta, cs.texto, new Set(M.marcas.casos)), p(T.marcasCasos, 'pie')));
    },
    relacionesCabecera() {
      const rq = ENTIDADES.get('requirement').ejemplo;
      const ls = rq.texto.split('\n'), fin = ls.indexOf('---', 1);
      return h('div', { class: 'cabecera-rel' }, vistaCodigo(rq.ruta, ls.slice(0, fin + 1).join('\n'), new Set(M.marcas.relacionesFR)), p(T.marcasRelCab, 'pie'));
    },
    firmaFR() {
      const rq = ENTIDADES.get('requirement').ejemplo;
      const ls = rq.texto.split('\n'), fin = ls.indexOf('---', 1);
      return h('div', null, vistaCodigo(rq.ruta, ls.slice(0, fin + 1).join('\n'), new Set(M.marcas.firmaFR)), p(T.marcasFirma, 'pie'));
    },
    glosarioFichero() {
      return h('div', null, vistaCodigo(M.glosario.ruta, M.glosario.texto, new Set(M.marcas.glosario)), p(T.marcasGlosario, 'pie'));
    },
    glosarioFila() {
      const G = M.glosario, fila = G.filas[0] || [];
      return tabla([T.columna, T.enElEjemplo, T.paraQue], G.columnas.map((c, i) => [h('strong', null, c.titulo), fila[i] ? h('span', { class: 'valor' }, fila[i]) : h('span', { class: 'pie' }, T.celdaVacia), linea(T.papeles[i] || '')]), 'mtabla--fila');
    },
    glosarioComprueba() {
      const G = M.glosario;
      return h('div', null,
        tabla([T.campos.codigo, T.nivel, T.fallaCuando], G.codigos.map(c => [h('span', { class: 'mchips' }, c.codigos.map(codigo)), c.nivel, linea(c.cuando)]), 'mtabla--codigos'),
        h('details', { class: 'mas' }, h('summary', null, T.casosGlosario.replace('{n}', G.variantes.length)),
          tabla([T.caso, T.base, T.debeEscribir], G.variantes.map(v => [h('code', { class: 'variante__nombre' }, v.nombre), 'base-' + v.base, h('span', { class: 'mchips' }, v.codigos.map(codigo))]))));
    },
    grafo: () => grafoDibujo(),
    grafoVocabulario() {
      const Gr = M.grafo;
      const tipo = t => T.tiposGrafo[t] || nombre(t);
      return h('div', null,
        h('h4', null, T.entidadesGrafo),
        h('p', { class: 'mchips' }, Gr.tipos.map(t => color(h('span', { class: 'cuenta-tipo' }, h('strong', null, String(t.n)), ' ' + tipo(t.tipo)), colorGrafo(t.tipo)))),
        h('h4', null, T.relacionesGrafo),
        tabla([T.relacionGrafo, T.deA, T.procedencia, T.inversa, T.enElEjemplo], Gr.vocabulario.map(r => [
          h('span', null, codigo(r.tipo), T.relTexto[r.tipo] ? h('span', { class: 'pie rel-texto' }, linea(T.relTexto[r.tipo])) : null),
          r.de.split(', ').map(tipo).join(', ') + ' → ' + r.a.split(', ').map(tipo).join(', '),
          h('span', { class: 'procedencia procedencia--' + claseProcedencia(r.procedencia) }, T.procedencias[r.procedencia]),
          r.inversa ? h('span', null, codigo(r.inversa), ' ', h('span', { class: 'procedencia procedencia--deducida' }, T.procedencias.deducida)) : '—',
          h('span', null, String(r.n) + (r.inversa ? ' + ' + r.nInversa : ''), h('span', { class: 'pie' }, ' · ' + r.ejemplo))
        ]), 'mtabla--grafo'),
        Gr.sinUsar.length ? p(T.sinUsar.replace('{lista}', Gr.sinUsar.map(x => '`' + x.tipo + '`' + (x.inversa ? ' (`' + x.inversa + '`)' : '')).join(', ')), 'pie') : null);
    },
    preguntas() {
      const fila = x => typeof x === 'string' || sinTraducir(x) ? h('li', null, linea(x)) : h('li', { class: 'respuesta__pieza' }, codigo(x.id), x.status ? h('span', { class: 'etq' }, x.status) : null, x.titulo ? ' ' + x.titulo.replace(/^\S+ — /, '') : '', x.ruta ? h('span', { class: 'pie' }, ' · ' + x.ruta) : null);
      // primero la respuesta y debajo cómo se calcula; las comprobaciones que acompañan a una consulta van en su propia tarjeta
      return h('div', { class: 'preguntas' }, M.grafo.preguntas.flatMap(q => q.partes.map((x, i) => h('article', { class: 'pregunta pregunta--' + q.familia + (i ? ' pregunta--aparte' : '') },
        h('p', { class: 'pregunta__familia' }, T.familiasPregunta[q.familia]),
        h('h4', null, linea(i ? x.titulo : q.pregunta)),
        h('ul', { class: 'respuesta', role: 'list' }, x.respuesta.map(fila)),
        h('div', { class: 'pregunta__recorre' }, h('p', null, T.seRecorre), h('ol', null, x.recorre.map(r => h('li', null, linea(r)))))))));
    },
    evolucion: () => graficoEvolucion(),
    usuarios() {
      const dato = id => {
        const U = M.usuarios;
        if (id === 'check-names') return h('p', { class: 'mchips' }, U.copia.map(codigo));
        if (id === 'viewer') return h('div', null, p(T.visorDato, 'pie'), h('p', { class: 'pie' }, T.vigiladoVer + ' ', codigo('watched-values'), ' · ', botonPieza('requirement', T.verEnExplorador + ' →', 'watched-values')));
        if (id === 'templates') return h('p', { class: 'mchips' }, U.plantillas.map(r => codigo(r.split('/').pop())));
        if (id === 'migrator') return h('p', null, h('a', { class: 'descarga__enlace', href: '../arranque/?lang=' + L }, T.verArranque + ' →'));
        if (id === 'diagram') return h('p', { class: 'pie' }, T.webDato.replace('{v}', D.version).replace('{f}', D.fecha));
        return null;
      };
      return h('div', { class: 'usuarios' }, T.usuarios.map(u => h('article', { class: 'usuario' }, h('h4', null, u.titulo), p(u.texto), dato(u.id))));
    },
    proxima() {
      const X = M.proxima;
      const grupo = (k, cls) => X[k].length ? h('div', { class: 'proxima proxima--' + cls }, h('h4', null, T.proximaGrupos[k]), lista(X[k])) : null;
      return h('div', null, grupo('decidido', 'decidido'), grupo('pendiente', 'pendiente'), grupo('propuesto', 'propuesto'));
    },
    explorador: () => explorador(),
    descarga() {
      const d = D.descarga;
      return h('div', { class: 'descarga' },
        h('a', { class: 'descarga__enlace', href: d.ruta, download: 'modelo-' + D.version + '.zip' }, '↓ ' + T.descargar),
        p(T.descargaDetalle.replace('{n}', d.ficheros).replace('{kb}', Math.round(d.bytes / 1024)), 'pie'),
        h('p', { class: 'pie descarga__huella' }, T.huella + ': ', h('code', null, d.sha256)),
        // la descripción completa, en el idioma de la página, sin abrir el zip; la otra lengua, al lado
        d.descrito ? (() => {
          const x = d.descrito[L], otra = L === 'es' ? 'en' : 'es', y = d.descrito[otra], nombre = r => r.split('/').pop();
          return h('div', { class: 'descarga__descrito' },
            h('a', { class: 'descarga__enlace', href: x.ruta, download: nombre(x.ruta) }, '↓ ' + T.descargarDescrito),
            p(T.descritoDetalle.replace('{kb}', Math.round(x.bytes / 1024)), 'pie'),
            h('p', { class: 'pie' }, T.descritoOtro + ' ', h('a', { href: y.ruta, download: nombre(y.ruta), hreflang: otra }, nombre(y.ruta))),
            h('p', { class: 'pie descarga__huella' }, T.huella + ': ', h('code', null, x.sha256)));
        })() : null);
    },
    formas() {
      return h('div', { class: 'dos' },
        h('details', { class: 'mas' }, h('summary', null, T.codificaciones), tabla([T.forma, T.reglas], M.codificaciones.map(c => [h('strong', null, c.nombre), h('div', null, c.reglas.map(r => p(r)), c.patron ? h('code', { class: 'patron' }, c.patron) : null)]))),
        h('details', { class: 'mas' }, h('summary', null, T.tipos), tabla([T.tipo, T.reglas], M.tipos.map(t => [h('strong', null, t.nombre), linea(t.regla)]))));
    },
    firmas() {
      const E = M.estados;
      return caja(null, lista([E.ratificacion, E.firmas, E.responsable, E.firmasDistintas, E.ciclos]));
    },
    estados() {
      return h('div', null, diagramaEstados(M.estados.transiciones, M.estados.valores), h('h4', null, T.noSePuede), lista(M.estados.prohibidas));
    },
    cambio() {
      const c = ENTIDADES.get('change');
      return caja(null,
        tabla([T.ficherosCambio, T.cuando], c.ficha.ficheros.map(f => [h('span', null, codigo(f.nombre), ' ', botonPieza(f.entidad)), linea(f.desde)])),
        h('p', { class: 'pie' }, c.rutas.map((r, i) => [i ? ' · ' : '', codigo(r)])),
        lista(c.ficha.reglas));
    },
    deducidos() {
      return tabla([T.vistas.estados, T.seDeduce], M.estados.deducidos.flatMap(d => d.valores.map(v => [h('span', null, botonPieza(d.de === 'delta' ? 'deltas' : d.de), ' ', codigo(v.valor)), linea(v.cuando)])));
    },
    dientes() {
      const e = ENTIDADES.get('protected-test-entry'), pr = ENTIDADES.get('test');
      return h('div', { class: 'dos' },
        e.ejemplo ? vistaCodigo(e.ejemplo.ruta, e.ejemplo.texto) : null,
        pr.ejemplo ? vistaCodigo(pr.ejemplo.ruta, pr.ejemplo.texto) : null,
        h('div', { class: 'dos__todo' }, lista(e.ficha.reglas), p(ENTIDADES.get('deliberate-failure').resumen), botonPieza('deliberate-failure', T.verEnsayo)));
    },
    demo: () => demo(),
    codigos() {
      return h('details', { class: 'mas' }, h('summary', null, T.codigos + ' (' + M.cifras.codigos + ')'),
        tabla([T.campos.codigo, T.nivel, T.fallaCuando], M.comprobador.codigos.map(c => [h('span', { class: 'mchips' }, c.codigos.map(codigo)), c.nivel, linea(c.cuando)]), 'mtabla--codigos'));
    },
    conformidad() {
      const es = L === 'es';
      const TX = es
        ? { buscar: 'Buscar un caso por nombre o código', abrir: 'Desplegar todos', cerrar: 'Plegar todos', pasa: 'Casos que pasan', casos: 'casos', mostrados: 'Mostrando {n} de {t} casos', ninguno: 'Ningún caso coincide con la búsqueda.' }
        : { buscar: 'Search a case by name or code', abrir: 'Expand all', cerrar: 'Collapse all', pasa: 'Cases that pass', casos: 'cases', mostrados: 'Showing {n} of {t} cases', ninguno: 'No case matches the search.' };
      const variantes = M.comprobador.variantes;
      const claveDe = v => (v.esperado.length ? String(v.esperado[0].codigo).split('/')[0] : '');
      const fila = v => {
        const el = h('details', { class: 'variante' },
          h('summary', null, h('code', { class: 'variante__nombre' }, v.nombre), h('span', { class: 'variante__base' }, 'base-' + v.base + (v.argumentos.length ? ' ' + v.argumentos.join(' ') : '')),
            h('span', { class: 'variante__codigos' }, v.esperado.length ? v.esperado.map(x => codigo(x.codigo)) : codigo('—')), h('span', { class: 'variante__salida salida--' + v.salida }, T.saleCon + ' ' + v.salida)),
          h('div', { class: 'variante__cuerpo' }, cambiosDe(v), salidaDe(v)));
        el.setAttribute('data-buscar', (v.nombre + ' ' + v.esperado.map(x => x.codigo).join(' ')).toLowerCase());
        return el;
      };
      const grupos = new Map();
      variantes.forEach(v => { const k = claveDe(v); if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(v); });
      const orden = [...grupos.keys()].sort((a, b) => (a === '') - (b === '') || grupos.get(b).length - grupos.get(a).length || a.localeCompare(b));
      const bloques = orden.map(k => {
        const cuerpo = h('div', { class: 'variantes' }, grupos.get(k).map(fila));
        const d = h('details', { class: 'variante-grupo' },
          h('summary', null, h('strong', null, k === '' ? TX.pasa : k), h('span', { class: 'variante-grupo__n' }, grupos.get(k).length + ' ' + TX.casos)), cuerpo);
        return d;
      });
      const campo = h('input', { type: 'search', class: 'variantes-barra__buscar', placeholder: TX.buscar, 'aria-label': TX.buscar });
      const bAbrir = h('button', { type: 'button', class: 'variantes-barra__boton' }, TX.abrir);
      const bCerrar = h('button', { type: 'button', class: 'variantes-barra__boton' }, TX.cerrar);
      const estado = h('p', { class: 'variantes-barra__estado', role: 'status' }, '');
      const ninguno = h('p', { class: 'pie', hidden: '' }, TX.ninguno);
      const todos = h('div', { class: 'variantes-grupos' }, bloques, ninguno);
      const filtrar = () => {
        const q = campo.value.trim().toLowerCase();
        let n = 0;
        bloques.forEach(g => {
          let dentro = 0;
          g.querySelectorAll('.variante').forEach(f => { const ok = !q || f.getAttribute('data-buscar').includes(q); f.hidden = !ok; if (ok) dentro++; });
          g.hidden = dentro === 0; n += dentro;
          if (q && dentro) g.open = true;
        });
        ninguno.hidden = n !== 0;
        estado.textContent = q ? TX.mostrados.replace('{n}', n).replace('{t}', variantes.length) : '';
      };
      campo.addEventListener('input', filtrar);
      bAbrir.addEventListener('click', () => bloques.forEach(g => { if (!g.hidden) { g.open = true; g.querySelectorAll('.variante:not([hidden])').forEach(f => { f.open = true; }); } }));
      bCerrar.addEventListener('click', () => bloques.forEach(g => { g.querySelectorAll('.variante').forEach(f => { f.open = false; }); g.open = false; }));
      return h('div', null, p(M.comprobador.notaVariantes, 'pie'),
        h('div', { class: 'variantes-barra' }, campo, bAbrir, bCerrar, estado), todos, p(M.comprobador.nota, 'pie'));
    }
  };

  // ---------- el grafo del proyecto de ejemplo, tal como lo devuelve el lector ----------
  const FAMILIA_GRAFO = { case: 'case-set', term: 'glossary', 'code-file': 'codigo' };
  const colorGrafo = t => (t === 'codigo' || t === 'code-file' ? 'var(--cat-secundario)' : colorDe(FAMILIA_GRAFO[t] || t));
  function grafoDibujo() {
    const Gr = M.grafo, Gd = Gr.dibujo, R = Gr.relaciones;
    // cada relación se enseña una vez, en el sentido en que se escribe; su inversa va debajo, como dato técnico
    const inversaDe = Object.fromEntries(Gr.vocabulario.filter(v => v.inversa).map(v => [v.tipo, v.inversa]));
    const inversas = new Set(Object.values(inversaDe).concat(Gr.ausentes.map(x => x.inversa)));
    const directas = R.filter(r => !inversas.has(r.tipo));
    const tipoDe = t => T.tiposGrafo[t] || nombre(t);
    const piezas = new Map(Gd.nodos.map(n => [n.clave, n]));
    for (const o of Gr.omitidas) piezas.set(o.clave, o);
    const pieza = k => piezas.get(k) || { clave: k, etiqueta: k, tipo: 'codigo' };
    // dos piezas pueden compartir identificador (un caso y su entrada protegida): entonces el nombre lleva su tipo
    const repetidas = new Set([...piezas.values()].map(n => n.etiqueta).filter((e, i, xs) => xs.indexOf(e) !== i));
    const nombreNodo = k => { const n = pieza(k); return repetidas.has(n.etiqueta) ? n.etiqueta + ' · ' + tipoDe(n.tipo) : n.etiqueta; };

    // ---- el selector: todas las piezas, también las que no tienen enlaces propios ----
    const chips = new Map();
    const chip = (n, fuera) => {
      const b = color(h('button', { type: 'button', class: 'foco__chip' + (fuera ? ' foco__chip--fuera' : ''), onclick: () => marcar(n.clave, true), 'aria-pressed': 'false' },
        n.etiqueta, repetidas.has(n.etiqueta) ? h('span', { class: 'foco__chip-tipo' }, tipoDe(n.tipo)) : null), colorGrafo(n.tipo));
      chips.set(n.clave, b); return b;
    };
    const selector = h('div', { class: 'foco__selector' },
      h('p', { class: 'foco__selector-t' }, T.eligePieza),
      h('div', { class: 'foco__chips' }, Gd.nodos.map(n => chip(n, false))),
      h('p', { class: 'foco__selector-t' }, linea(T.fueraDibujo)),
      h('div', { class: 'foco__chips' }, Gr.omitidas.map(n => chip(n, true))));

    // ---- la vista principal: la pieza elegida en el centro, lo que le apunta a un lado y aquello a lo que apunta al otro ----
    const foco = h('div', { class: 'foco', 'aria-live': 'polite' });
    // las relaciones del mismo tipo con la misma pieza comparten tarjeta, y la tarjeta dice cuántas son
    const agrupar = (lista, otro) => {
      const m = new Map();
      for (const r of lista) {
        const k = otro(r) + '|' + r.tipo;
        if (!m.has(k)) m.set(k, { tipo: r.tipo, otro: otro(r), procedencia: r.procedencia, sitios: [] });
        m.get(k).sitios.push([r.ruta, r.linea]);
      }
      return [...m.values()];
    };
    const sitios = xs => [...new Set(xs.map(x => x[0]))].map(ruta => ruta + ':' + xs.filter(x => x[0] === ruta).map(x => x[1]).join(', ')).join(' · ');
    const frase = (tipo, n) => (n > 1 ? (T.relVarias[tipo] ? T.relVarias[tipo].replace('{n}', n) : (T.relFrase[tipo] || tipo) + ' (' + T.relVeces.replace('{n}', n) + ')') : T.relFrase[tipo] || tipo);
    const motivo = o => T.motivos[o.motivo].replace('{con}', o.con.map(nombreNodo).join(', '));
    const ir = k => h('button', { type: 'button', class: 'vecino__pieza', onclick: () => marcar(k, true), title: T.irPieza.replace('{id}', nombreNodo(k)) },
      h('strong', null, pieza(k).etiqueta), h('span', null, tipoDe(pieza(k).tipo)));
    // lo que sale se lee «frase → vecino»; lo que llega, «vecino → frase → esta pieza», para que la frase diga siempre quién hace qué
    function vecino(g, llega, aqui) {
      return color(h('li', { class: 'vecino vecino--' + claseProcedencia(g.procedencia) },
        llega ? ir(g.otro) : null,
        h('span', { class: 'vecino__frase' }, frase(g.tipo, g.sitios.length), llega ? h('span', { class: 'vecino__aqui' }, ' ' + aqui) : null),
        h('span', { class: 'vecino__clave' }, codigo(g.tipo), inversaDe[g.tipo] ? h('span', null, ' · ' + T.alReves + ' ', codigo(inversaDe[g.tipo])) : null),
        llega ? null : ir(g.otro),
        h('span', { class: 'vecino__sitio' }, T.procedencias[g.procedencia] + ' · ' + sitios(g.sitios))), colorGrafo(pieza(g.otro).tipo));
    }
    // un caso o un término se abren en la fila de su fichero; una entrada protegida, en su bloque
    const enExplorador = n => {
      const x = n.destino;
      return x && ENTIDADES.has(x.pieza) ? h('p', { class: 'foco__explorador' }, botonPieza(x.pieza, T.verEnExplorador + ' →', null, { ...x, etiqueta: n.etiqueta, momento: 'cambio' })) : null;
    };
    let centro = null;
    function marcar(k, mover) {
      const n = pieza(k);
      const fuera = Gr.omitidas.includes(n);
      for (const [c, b] of chips) b.setAttribute('aria-pressed', String(c === k));
      const sale = directas.filter(r => r.de === k), llega = directas.filter(r => r.a === k);
      const columna = (cls, titulo, rs) => {
        const gs = agrupar(rs, cls === 'llegan' ? r => r.de : r => r.a);
        const cuenta = gs.length === rs.length ? String(rs.length) : T.relTarjetas.replace('{r}', rs.length).replace('{t}', gs.length);
        return h('div', { class: 'foco__col foco__col--' + cls }, h('h5', null, titulo + ' (' + cuenta + ')'),
          gs.length ? h('ul', { class: 'foco__vecinos', role: 'list' }, gs.map(g => vecino(g, cls === 'llegan', n.etiqueta))) : p(T.ninguna, 'pie'));
      };
      centro = color(h('div', { class: 'foco__centro', tabindex: '-1' },
        h('p', { class: 'explorador__familia' }, tipoDe(n.tipo)),
        h('h4', null, n.etiqueta),
        n.titulo && n.titulo !== n.etiqueta ? h('p', { class: 'foco__titulo' }, n.titulo.replace(/^\S+ — /, '')) : null,
        h('p', { class: 'pie' }, codigo(n.ruta + (n.linea > 1 ? ':' + n.linea : '')), n.status ? [' ', h('span', { class: 'etq' }, n.status)] : null),
        fuera ? h('p', { class: 'foco__motivo' }, motivo(n)) : null,
        enExplorador(n)), colorGrafo(n.tipo));
      foco.replaceChildren(columna('llegan', T.llegan, llega), centro, columna('salen', T.salen, sale));
      // al cambiar de pieza, la nueva queda a la vista: en móvil puede haber quedado por encima o por debajo de la pantalla
      if (mover) {
        const r = centro.getBoundingClientRect();
        if (r.top < 70 || r.top > window.innerHeight * 0.6) centro.scrollIntoView({ block: 'start' });
        centro.focus({ preventScroll: true });
      }
    }
    marcar((Gd.nodos.find(n => n.tipo === 'requirement') || Gd.nodos[0]).clave);

    // ---- todas las relaciones, en una tabla: sustituye al dibujo completo, que con tantas flechas no se leía ----
    const celda = (etiqueta, ...hijos) => h('td', { 'data-etiqueta': etiqueta }, hijos);
    const todas = h('details', { class: 'mas grafo__todas' }, h('summary', null, linea(T.todasT)),
      h('div', { class: 'tabla-envoltura' }, h('table', { class: 'mtabla mtabla--todas' },
        h('thead', null, h('tr', null, [T.desdeCol, T.relacionCol, T.haciaCol, T.dondeCol].map(t => h('th', null, t)))),
        h('tbody', null, directas.map(r => h('tr', { class: 'todas--' + claseProcedencia(r.procedencia) },
          celda(T.desdeCol, ir(r.de)),
          celda(T.relacionCol, h('span', { class: 'vecino__frase' }, T.relFrase[r.tipo] || r.tipo), h('br'), codigo(r.tipo), inversaDe[r.tipo] ? h('span', { class: 'pie' }, ' · ' + T.alReves + ' ', codigo(inversaDe[r.tipo])) : null),
          celda(T.haciaCol, ir(r.a)),
          celda(T.dondeCol, h('span', { class: 'pie' }, T.procedencias[r.procedencia] + ' · ' + r.ruta + ':' + r.linea))))))),
      p(T.todasPie, 'pie'));
    // ---- las entidades sin enlaces propios, con su motivo ----
    const omitidas = h('details', { class: 'mas grafo__omitidas' }, h('summary', null, linea(T.omitidasT)),
      tabla([T.pieza, T.tipo, T.porQue], Gr.omitidas.map(o => [h('button', { type: 'button', class: 'grafo__ir', onclick: () => marcar(o.clave, true) }, o.etiqueta), tipoDe(o.tipo), motivo(o)])));
    return h('div', { class: 'grafo-caja' }, selector, foco, p(T.focoNota, 'pie foco__nota'), todas, omitidas);
  }

  // ---------- la coincidencia entre dos comprobadores escritos a ciegas, ronda a ronda ----------
  function graficoEvolucion() {
    // en pantallas estrechas el gráfico es más angosto y la leyenda va arriba, para que se lea sin desplazarlo
    const estrecho = window.matchMedia('(max-width: 599px)').matches;
    const Rd = EV.rondas, an = estrecho ? 400 : 680, al = estrecho ? 310 : 290, iz = 44, de = estrecho ? 34 : 130, ar = estrecho ? 50 : 26, ab = 56, dentro = estrecho ? 26 : 34;
    const x = i => iz + dentro + (Rd.length === 1 ? 0 : i * (an - iz - de - dentro) / (Rd.length - 1));
    const y = v => ar + (100 - v) * (al - ar - ab) / 40;
    const svg = s('svg', { viewBox: `0 0 ${an} ${al}`, class: 'evolucion', role: 'img', 'aria-label': T.evolucionAria });
    const txt = (xx, yy, t, cls, ancla) => { const e = s('text', { x: String(Math.round(xx)), y: String(Math.round(yy)), class: cls, 'text-anchor': ancla || 'middle' }); e.textContent = t; return e; };
    for (const v of [60, 70, 80, 90, 100]) svg.append(s('line', { x1: String(iz), x2: String(an - de + 10), y1: String(y(v)), y2: String(y(v)), class: 'evolucion__rejilla' }), txt(iz - 8, y(v) + 4, v + ' %', 'evolucion__eje', 'end'));
    Rd.forEach((r, i) => svg.append(txt(x(i), al - ab + 22, r.version, 'evolucion__version'), txt(x(i), al - ab + 40, T.nCasos.replace('{n}', r.casos), 'evolucion__eje')));
    // en cada versión, la cifra más alta va encima de su punto y la otra debajo, para que no se pisen
    // el castellano con círculos y el inglés con cuadrados, para distinguirlos también sin color
    const marca = (k, cx, cy) => (k === 'es' ? s('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: '4.5', class: 'evolucion__punto evolucion__punto--es' })
      : s('rect', { x: (cx - 4).toFixed(1), y: (cy - 4).toFixed(1), width: '8', height: '8', class: 'evolucion__punto evolucion__punto--en' }));
    // las dos series van un poco separadas en horizontal, para que un cuadrado no tape al círculo cuando las cifras se acercan
    const sep = estrecho ? 4.5 : 3.5, xs = (k, i) => x(i) + (k === 'es' ? -sep : sep);
    for (const k of ['es', 'en']) {
      const otro = k === 'es' ? 'en' : 'es';
      svg.append(s('polyline', { points: Rd.map((r, i) => xs(k, i).toFixed(1) + ',' + y(r[k]).toFixed(1)).join(' '), class: 'evolucion__linea evolucion__linea--' + k }));
      Rd.forEach((r, i) => { const arriba = r[k] > r[otro] || (r[k] === r[otro] && k === 'es');
        svg.append(marca(k, xs(k, i), y(r[k])), (() => {
          // la cifra de abajo se corre a la derecha, para no pisar el tramo que llega; la de arriba, a la izquierda si el
          // tramo que sale sube, para que la línea no la atraviese; en la última versión las dos quedan centradas
          const ultimo = i === Rd.length - 1, sube = !ultimo && Rd[i + 1][k] > r[k];
          const dx = ultimo ? 0 : arriba ? (sube ? -8 : 0) : 8, ancla = dx > 0 ? 'start' : dx < 0 ? 'end' : 'middle';
          return txt(xs(k, i) + dx, y(r[k]) + (arriba ? -11 : 21), num(r[k]) + ' %', 'evolucion__valor evolucion__valor--' + k, ancla); })()); });
      const u = Rd[Rd.length - 1], arriba = u[k] > u[otro] || (u[k] === u[otro] && k === 'es');
      if (estrecho) { const lx = k === 'es' ? iz : iz + 130; svg.append(s('line', { x1: String(lx), x2: String(lx + 22), y1: '12', y2: '12', class: 'evolucion__linea evolucion__linea--' + k }), marca(k, lx + 11, 12), txt(lx + 30, 16, T.basesNombre[k], 'evolucion__serie evolucion__serie--' + k, 'start')); }
      else svg.append(txt(x(Rd.length - 1) + 40, y(u[k]) + (arriba ? -4 : 14), T.basesNombre[k], 'evolucion__serie evolucion__serie--' + k, 'start'));
    }
    return h('div', { class: 'evolucion-caja' }, h('div', { class: 'diagrama-caja' }, svg),
      // en móvil se ocultan las columnas de casos y de proyectos rotos, y los casos pasan debajo de la versión
      tabla([T.version, T.casosConformidad, ...['es', 'en'].map(k => T.basesNombre[k][0].toUpperCase() + T.basesNombre[k].slice(1)), T.roturas],
        Rd.map(r => [h('span', null, codigo(r.version), h('span', { class: 'pie evolucion__casos' }, T.casosLinea.replace('{n}', r.casos)), h('span', { class: 'pie evolucion__casos evolucion__roturas' }, r.roturas ? T.roturasLinea.replace('{n}', num(r.roturas)) : T.sinRoturas)), String(r.casos), num(r.es) + ' %', num(r.en) + ' %', r.roturas ? num(r.roturas) : '—']), 'mtabla--evolucion'),
      p(T.evolucionPie, 'pie'));
  }

  // ---------- el diagrama de estados ----------
  let numeroDiagrama = 0;
  function diagramaEstados(trans, valores) {
    const punta = 'punta-' + (++numeroDiagrama);
    const X = { proposed: 110, ratified: 330, deprecated: 550, integrated: 550, abandoned: 550 };
    const ancho = 660, alto = 230, y = 115;
    const svg = s('svg', { viewBox: `0 72 ${ancho} ${alto - 72}`, class: 'diagrama', role: 'img', 'aria-label': valores.join(', ') });
    svg.append(s('defs', null, s('marker', { id: punta, viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse' }, s('path', { d: 'M0 0L10 5L0 10z', class: 'punta' }))));
    const etiqueta = (x, yy, t, cls) => { const e = s('text', { x: String(x), y: String(yy), class: cls || 'diagrama__texto', 'text-anchor': 'middle' }); e.textContent = t; return e; };
    for (const t of trans) {
      if (t.de === null) { svg.append(s('path', { d: `M14 ${y} H${X[t.a] - 62}`, class: 'diagrama__flecha', 'marker-end': `url(#${punta})` }), etiqueta(40, y - 12, '∅')); continue; }
      const a = X[t.de], b = X[t.a];
      if (b - a > 300) {
        svg.append(s('path', { d: `M${a} ${y + 26} C ${a + 40} ${y + 100}, ${b - 40} ${y + 100}, ${b} ${y + 26}`, class: 'diagrama__flecha', 'marker-end': `url(#${punta})`, fill: 'none' }), etiqueta((a + b) / 2, y + 96, t.quien + (t.rellena.length ? ' · ' + t.rellena.length + ' ' + T.rellena.toLowerCase() : '')));
      } else {
        svg.append(s('path', { d: `M${a + 62} ${y} H${b - 64}`, class: 'diagrama__flecha', 'marker-end': `url(#${punta})` }), etiqueta((a + b) / 2, y - 12, t.quien));
      }
    }
    for (const v of valores) {
      svg.append(s('rect', { x: String(X[v] - 60), y: String(y - 24), width: '120', height: '48', rx: '10', class: 'diagrama__estado diagrama__estado--' + v }), etiqueta(X[v], y + 6, v, 'diagrama__nombre'));
    }
    // Si no cabe el diagrama, la lista también recoge las transiciones sin notas.
    const filas = trans.map(t => h('li', { class: t.rellena.length || t.como ? null : 'solo-estrecha' }, codigo((t.de || '∅') + ' → ' + t.a), ' · ', t.quien, t.rellena.length ? [' · ' + T.rellena + ': ', t.rellena.map((r, i) => [i ? ', ' : '', codigo(r)])] : null, t.como ? [' · ', linea(t.como)] : null));
    return h('div', { class: 'estados' }, h('div', { class: 'diagrama-caja' }, svg), filas.length ? h('ul', { class: 'mlista mlista--transiciones' }, filas) : null);
  }

  // lleva un elemento a la vista dentro de su caja con scroll, sin mover la página
  function desplazarDentro(caja, el) {
    const d = el.getBoundingClientRect().top - caja.getBoundingClientRect().top;
    caja.scrollTop = Math.max(0, caja.scrollTop + d - caja.clientHeight / 3);
  }

  // ---------- un fichero con números de línea ----------
  function vistaCodigo(ruta, txt, marcadas) {
    const ls = String(txt).replace(/\n$/, '').split('\n');
    const pre = h('pre', { class: 'codigo', tabindex: '0' }, ls.map((l, i) => {
      const n = i + 1;
      const m = /^(\s*-?\s*)([A-Za-z_][\w-]*)(:)(.*)$/.exec(l);
      const cont = /^#{1,3} /.test(l) ? h('b', null, l) : m && !/^\s*(Petición|Request|Decidimos|We decided|Supuestos|Assumptions)$/.test(m[2]) ? [m[1], h('span', { class: 'clave' }, m[2]), m[3], m[4]] : l;
      return h('span', { class: 'codigo__l' + (marcadas && marcadas.has(n) ? ' marcada' : ''), 'data-n': String(n) }, h('span', { class: 'codigo__n', 'aria-hidden': 'true' }, String(n)), h('span', { class: 'codigo__t' }, cont || ' '));
    }));
    return h('figure', { class: 'fichero' }, h('figcaption', null, codigo(ruta)), pre);
  }

  // ---------- el explorador de piezas ----------
  function explorador() {
    const raizX = h('div', { class: 'explorador', id: 'explorador' });
    const botones = new Map();
    const indice = h('div', { class: 'explorador__indice', role: 'group', 'aria-label': T.piezas }, D.familias.map(f => color(h('div', { class: 'familia-x' },
      h('span', { class: 'familia-x__titulo' }, T.familias[f.id] || f.id),
      piezasDe(f).map(k => { const b = color(h('button', conMomentos(k, null, { type: 'button', class: 'pieza-boton' + (ENTIDADES.get(k).opcional ? ' pieza-boton--opcional' : ''), 'aria-pressed': 'false', onclick: () => elegir(k) }), nombre(k)), colorFamilia(f)); botones.set(k, b); return b; })), colorFamilia(f))));
    indice.append(p(T.ampliaciones, 'pie'));
    const cab = h('div', { class: 'explorador__cab', 'aria-live': 'polite' });
    // en pantallas estrechas el selector se pliega tras un botón; al elegir una pieza se vuelve a plegar
    const plegar = abierto => { raizX.classList.toggle('explorador--eligiendo', abierto); otra.setAttribute('aria-expanded', String(abierto)); };
    const otra = h('button', { type: 'button', class: 'explorador__otra', 'aria-expanded': 'false', onclick: () => plegar(!raizX.classList.contains('explorador--eligiendo')) }, T.otraPieza);
    const vistas = ['ficha', 'carpeta', 'relaciones', 'estados'];
    const paneles = Object.fromEntries(vistas.map(v => [v, h('section', { class: 'vista vista--' + v, id: 'vista-' + v, role: 'tabpanel', 'aria-labelledby': 'pestana-' + v })]));
    let activa = 'ficha';
    const pestanas = h('div', { class: 'pestanas', role: 'tablist' }, vistas.map(v => h('button', { type: 'button', role: 'tab', id: 'pestana-' + v, 'aria-controls': 'vista-' + v, 'aria-selected': v === activa ? 'true' : 'false', onclick: () => activar(v) }, T.vistas[v])));
    pestanas.addEventListener('keydown', ev => {
      const i = vistas.indexOf(activa);
      const siguiente = { ArrowRight: (i + 1) % vistas.length, ArrowLeft: (i + vistas.length - 1) % vistas.length, Home: 0, End: vistas.length - 1 }[ev.key];
      if (siguiente === undefined) return;
      ev.preventDefault();
      activar(vistas[siguiente]);
      pestanas.children[siguiente].focus();
    });
    function activar(v) {
      activa = v;
      for (const b of pestanas.children) {
        const elegida = b.id === 'pestana-' + v;
        b.setAttribute('aria-selected', String(elegida));
        b.tabIndex = elegida ? 0 : -1;
      }
      for (const [k, pnl] of Object.entries(paneles)) pnl.classList.toggle('vista--activa', k === v);
    }
    activar('ficha');
    const arbolX = arbol(true, (k, d) => elegir(k, d ? { sitio: d } : undefined));
    const cajaArbol = h('div', { class: 'vista__arbol' }, h('p', { class: 'arbol__raiz' }, M.arranque.proyecto + '/'), arbolX.nodo);
    const selector = [h('span', { class: 'pie' }, T.momentoExplorador), conmutadorMomento()];
    const momentoX = h('div', { class: 'explorador__momento' }, selector);
    alCambiarMomento.push(m => cajaArbol.classList.toggle('arbol-caja--arranque', m === 'inicio'));
    cajaArbol.classList.toggle('arbol-caja--arranque', momento === 'inicio');
    raizX.append(otra, indice, momentoX, cab, pestanas, h('div', { class: 'vistas' }, Object.values(paneles)));

    oyentes.push((k, o) => {
      const e = ENTIDADES.get(k), c = colorDe(k);
      color(raizX, c);
      momentoX.replaceChildren(...(e.opcional ? [h('span', { class: 'pie' }, T.completo + ' · ' + T.opcional)] : selector));
      for (const [x, b] of botones) b.setAttribute('aria-pressed', String(x === k));
      plegar(false);
      const anterior = historial[historial.length - 1];
      cab.replaceChildren(
        anterior ? h('button', { type: 'button', class: 'volver', 'data-momentos': anterior.o.momento, onclick: () => elegir(anterior.k, { ...anterior.o, volver: true }) }, '← ' + (anterior.k !== k ? T.volverA + ' ' + nombre(anterior.k) + nombreSitio(anterior.o.sitio) : anterior.o.sitio ? T.volverA + nombreSitio(anterior.o.sitio).slice(2) : T.volverFicha)) : '',
        h('p', { class: 'explorador__familia' }, T.familias[e.familia] || ''),
        h('h3', null, e.nombre),
        h('p', { class: 'explorador__resumen' }, linea(e.resumen)),
        h('p', { class: 'explorador__rutas' }, h('span', null, T.vive + ': '), e.rutas.map((r, i) => [i ? ' · ' : '', codigo(r)]), e.ficha.codificacion ? [' · ' + T.forma + ': ', h('strong', null, (M.codificaciones.find(x => x.id === e.ficha.codificacion) || {}).nombre || e.ficha.codificacion)] : null));
      if (e.opcional) cab.append(h('p', { class: 'explorador__rutas' }, T.responsables + ' · ' + e.escriben.map(x => T.autores[x]).join(', ')));
      paneles.ficha.replaceChildren(h('h4', { class: 'vista__titulo' }, T.vistas.ficha), ficha(e, o));
      if (o.campo || o.sitio || o.abrirFicha) activar('ficha');
      paneles.carpeta.replaceChildren(h('h4', { class: 'vista__titulo' }, T.vistas.carpeta), e.opcional
        ? h('div', null, p(T.completo, 'pie'), [e.ejemplo, ...e.adicionales].map(f => h('details', { class: 'mas' }, h('summary', null, codigo(f.ruta)), vistaCodigo(f.ruta, f.texto))))
        : cajaArbol);
      const marcado = arbolX.marcar(k, o.sitio && o.sitio.ruta);
      if (marcado) requestAnimationFrame(() => desplazarDentro(cajaArbol, marcado));
      paneles.relaciones.replaceChildren(h('h4', { class: 'vista__titulo' }, T.vistas.relaciones), relacionesDe(k));
      paneles.estados.replaceChildren(h('h4', { class: 'vista__titulo' }, T.vistas.estados), estadosDe(e));
    });
    return raizX;
  }

  function ficha(e, opciones) {
    const F = e.ficha, o = opciones || {};
    // si se llega desde una pieza concreta (una fila, una entrada protegida), se marcan sus líneas y no las de la primera;
    // en un bloque repetido, cada campo se corre hasta el bloque elegido
    // si el sitio es otro fichero de la misma pieza (otra nota de carpeta, una carpeta), se enseña ese fichero; las líneas de
    // los campos son las del ejemplo, así que entonces no se numeran. Recién arrancado, todo se lee del proyecto de ese
    // momento: lo que aún no existe no se enseña, y los campos solo se numeran si el fichero conserva sus claves en su sitio.
    const enInicio = !e.opcional && momento === 'inicio';
    const vista = f => (!f ? null : f.carpeta || f.ruta.endsWith('/') ? { ruta: f.ruta, carpeta: f.carpeta ? f.carpeta.split('\n') : [] } : { ruta: f.ruta, texto: f.texto });
    let ej, numerar, otro = null;
    if (enInicio) {
      const f = INICIO.get(o.sitio ? o.sitio.ruta : M.inicio.ejemplos[e.id]);
      ej = vista(f);
      numerar = !!(f && M.inicio.ejemplos[e.id] === f.ruta);
      otro = f && !numerar ? f : null;
    } else {
      otro = o.sitio && (!e.ejemplo || e.ejemplo.ruta !== o.sitio.ruta) ? OTROS.get(o.sitio.ruta) : null;
      ej = otro ? vista(otro) : e.ejemplo;
      numerar = !otro;
    }
    // las líneas de un sitio valen en el momento en que se leyeron: el mismo fichero cambia de un momento a otro
    const delMomento = o.sitio && (e.opcional || !o.sitio.lineas || (o.sitio.momento || 'cambio') === momento);
    const sitio = delMomento && (enInicio ? ej && o.sitio.lineas : otro || (e.ejemplo && e.ejemplo.ruta === o.sitio.ruta)) ? o.sitio : null;
    const desp = sitio && numerar ? sitio.desplazamiento || 0 : 0;
    // la línea de cada campo es la del fichero del momento que se ve: recién arrancado, la calculada sobre ese fichero
    const lineaDe = c => (!numerar ? null : enInicio ? c.linea0 || null : c.linea ? c.linea + desp : null);
    const campos = [];   // [etiqueta, nivel, linea, detalle]
    const det = c => {
      const d = [];
      if (c.tipo) d.push([T.tipo, (M.tipos.find(t => t.tipo === c.tipo) || {}).nombre || c.tipo]);
      if (c.de) d.push([T.de, c.de]);
      if (c.valor !== undefined) d.push([T.valorFijo, String(c.valor)]);
      if (c.valores) d.push([T.valores, c.valores.join(' · ')]);
      if (c.especial) d.push([T.especial, c.especial]);
      if (c.minimo) d.push([T.minimo, String(c.minimo)]);
      if (c.patron) d.push([T.patron, c.patron]);
      if (c.obligatoria !== undefined) d.push([T.vacio, c.obligatoria ? '—' : T.opcional]);
      if (c.vacio) d.push([T.vacio, c.vacio]);
      if (c.opcional) d.push([T.vacio, T.opcional]);
      if (c.uso?.d && e.id === 'protected-test-entry') d.push(['', c.uso.d]);
      if (c.regla) d.push([T.reglas, c.regla]);
      if (c.tipo) { const t = M.tipos.find(x => x.tipo === c.tipo); if (t) d.push(['', t.regla]); }
      return d;
    };
    // cada campo se recuerda con su grupo: hay claves con el mismo nombre en grupos distintos (version de la cabecera y de cada pieza)
    const grupo = (titulo, items) => { if (items.length) campos.push({ grupo: titulo }); for (const x of items) campos.push({ ...x, id: titulo + '|' + x.etiqueta }); };
    // el plano llama `header.owner` o `findings.id` al campo que comparte nombre con otro de la misma pieza
    const deParte = (parte, clave) => parte + '.' + clave;
    const deCabecera = (lst, nivel, parte = 'header') => lst.flatMap(c => [{ etiqueta: c.clave, q: deParte(parte, c.clave), nivel, linea: c.linea, linea0: c.lineaInicio, detalle: det(c), vacia: !!c.vacio }, ...(c.hijos ? deCabecera(c.hijos, nivel + 1, parte) : [])]);
    // el título cambia con el idioma del documento; el identificador, no
    const conId = (x, detalle) => (x.ancla ? [[T.identificador, x.ancla], ...detalle] : detalle);
    const esJson = e.ejemplo && e.ejemplo.ruta && /\.json$/.test(e.ejemplo.ruta);
    grupo(e.ficha.codificacion === 'ficha' ? T.cabecera : T.claves, deCabecera(F.cabecera, 0));
    if (F.pieza) grupo(T.clavesPieza, deCabecera(F.pieza, 1, 'pieces'));
    if (F.titulo) grupo(T.tituloFicha, [{ etiqueta: F.titulo.forma, linea: F.titulo.linea, linea0: F.titulo.lineaInicio, detalle: F.titulo.regla ? [[T.reglas, F.titulo.regla]] : [], codigo: true }]);
    if (F.parrafos) grupo(T.parrafos, F.parrafos.map((t, i) => ({ etiqueta: '¶ ' + (i + 1), detalle: [['', t], [T.reglas, F.parrafosRegla]] })));
    if (F.apartados.length) grupo(T.apartados, F.apartados.flatMap(a => [{ etiqueta: '## ' + a.titulo, clave: a.ancla, linea: a.linea, linea0: a.lineaInicio, detalle: conId(a, [a.vacio ? [T.vacio, '✓'] : null, a.regla ? [T.reglas, a.regla] : null].filter(Boolean)), codigo: true },
      ...(a.tabla ? a.tabla.columnas.map(c => ({ etiqueta: '| ' + c.titulo, clave: c.ancla, q: deParte(a.ancla, c.ancla), nivel: 1, linea: a.tabla.linea, linea0: a.tabla.lineaInicio, detalle: conId(c, det(c)) })) : [])]));
    if (F.tabla) grupo(T.columnas, F.tabla.columnas.map(c => ({ etiqueta: '| ' + c.titulo, clave: c.ancla, q: deParte('columns', c.ancla), linea: F.tabla.linea, linea0: F.tabla.lineaInicio, detalle: conId(c, det(c)) })));
    if (F.tarea) grupo(T.lineaTarea, [{ etiqueta: F.tarea.estados.join(' '), detalle: [[T.identificador, F.tarea.id], [T.patron, F.tarea.patron], ['', F.tarea.requisitos]] }]);
    if (F.entrada) grupo(T.entrada, [{ etiqueta: '## …', detalle: [['', F.entrada.forma], [T.reglas, F.entrada.orden]] }]);
    if (F.delta) grupo(T.delta, [{ etiqueta: '### …', detalle: [['', F.delta.forma], ...F.delta.reglas.map(r => [T.reglas, r])] }]);
    if (F.ficheros) grupo(T.ficherosCambio, F.ficheros.map(f => ({ etiqueta: f.nombre, detalle: [[T.cuando, f.desde]], entidad: f.entidad })));
    if (F.alternativa) grupo(T.alternativa, [{ etiqueta: F.alternativa.fichero, detalle: [[T.cuando, F.alternativa.cuando], [T.reglas, F.alternativa.regla]] }]);
    if (F.patronDeCita) grupo(T.cita, [{ etiqueta: 'FR-001-C01', detalle: [[T.patron, F.patronDeCita]] }]);
    if (F.extensiones) grupo(T.extensiones, [{ etiqueta: F.extensiones.join(' '), detalle: F.extensionesRegla ? [['', F.extensionesRegla]] : [] }]);
    if (F.calculadas) grupo(T.calculadas, F.calculadas.map(c => ({ etiqueta: c.nombre, detalle: [['', c.como]] })));

    const detalle = h('div', { class: 'campo-detalle', 'aria-live': 'polite' }, p(campos.some(c => !c.grupo && lineaDe(c)) ? T.pulsaCampo : T.pulsaRegla, 'pie'));
    let vistaFichero = null;
    const lineasConCampo = new Map();
    const botones = [];
    const pintarDetalle = c => {
      detalle.replaceChildren(h('p', { class: 'campo-detalle__nombre' }, h('code', null, c.etiqueta), lineaDe(c) ? h('span', { class: 'pie' }, ' · ' + T.linea + ' ' + lineaDe(c)) : null),
        h('dl', null, c.detalle.map(([k, v]) => [k ? h('dt', null, k) : null, h('dd', { class: k ? null : 'dd--suelto' }, linea(v))])),
        ...(c.entidad ? [botonPieza(c.entidad)] : []));
    };
    function marcar(c, desdeCodigo) {
      for (const [b, x] of botones) b.setAttribute('aria-pressed', String(x === c));
      apuntarCampo(c.id);
      pintarDetalle(c);
      if (e.id === 'commands') {
        const f = [e.ejemplo, ...e.adicionales].find(x => x.ruta === c.etiqueta);
        if (f) { const nuevo = vistaCodigo(f.ruta, f.texto); vistaFichero.replaceWith(nuevo); vistaFichero = nuevo; }
      }
      if (vistaFichero) {
        for (const l of vistaFichero.querySelectorAll('.codigo__l')) l.classList.toggle('marcada', Number(l.getAttribute('data-n')) === lineaDe(c));
        const l = vistaFichero.querySelector(`.codigo__l[data-n="${lineaDe(c)}"]`);
        const pre = vistaFichero.querySelector('pre');
        if (l && pre && !desdeCodigo) desplazarDentro(pre, l);
      }
    }
    const ul = h('ul', { class: 'campos', role: 'list' }, campos.map(c => {
      if (c.grupo) return h('li', { class: 'campos__grupo' }, c.grupo);
      const b = h('button', { type: 'button', class: 'campo' + (c.codigo ? ' campo--codigo' : ''), 'aria-pressed': 'false', 'data-nivel': String(c.nivel || 0), onclick: () => marcar(c) },
        h('code', null, c.etiqueta), c.vacia ? h('span', { class: 'campo__vacio', title: T.puedeVacio }, '∅') : null, lineaDe(c) ? h('span', { class: 'campo__linea' }, String(lineaDe(c))) : null);
      botones.push([b, c]);
      if (lineaDe(c) && !lineasConCampo.has(lineaDe(c))) lineasConCampo.set(lineaDe(c), c);
      return h('li', null, b);
    }));
    let muestra;
    // lo que se enseña: el fichero elegido si es otro, y si no, el ejemplo de la pieza en el momento elegido
    if (ej && ej.texto !== undefined) {
      vistaFichero = vistaCodigo(ej.ruta, ej.texto);
      vistaFichero.addEventListener('click', ev => { const l = ev.target.closest('.codigo__l'); if (l && lineasConCampo.has(Number(l.getAttribute('data-n')))) marcar(lineasConCampo.get(Number(l.getAttribute('data-n'))), true); });
      muestra = h('div', { class: 'mficha__muestra' }, h('p', { class: 'pie' }, e.opcional ? T.completo : T.ejemplo), vistaFichero);
      if (e.id === 'characterisation') for (const f of e.adicionales) muestra.append(vistaCodigo(f.ruta, f.texto));
      if (e.id === 'protected-test-entry') muestra.append(botonPieza('deliberate-failure', T.verEnsayo));
    } else if (ej && ej.carpeta) {
      muestra = h('div', { class: 'mficha__muestra' }, h('p', { class: 'pie' }, T.ejemplo), h('figure', { class: 'fichero' }, h('figcaption', null, codigo(ej.ruta)), h('ul', { class: 'mlista mlista--rutas' }, ej.carpeta.map(x => h('li', null, codigo(x))))));
    } else if (enInicio) muestra = h('div', { class: 'mficha__muestra mficha__muestra--aun' }, p(T.noExisteAun, 'pie'),
      h('button', { type: 'button', class: 'conmutador', onclick: () => ponerMomento('cambio') }, T.verConCambio));
    else muestra = h('div', { class: 'mficha__muestra' }, p(T.sinEjemplo, 'pie'));
    const reglas = F.reglas.length ? h('div', { class: 'mficha__reglas' }, h('h5', null, T.reglas), lista(F.reglas)) : null;
    // la pieza elegida: sus líneas marcadas en el fichero y, en el detalle, qué es y dónde empieza
    // qué se ha resaltado: una fila de tabla (se pulsan sus columnas), una entrada de una lista (sus campos) o unas líneas
    // citadas (un párrafo, un título, una prueba), que no tienen columnas ni campos propios
    function queSitio(a, b) {
      const l = ej && ej.texto !== undefined ? (ej.texto.split('\n')[a - 1] || '').trim() : '';
      if (a === b) return l.startsWith('|') ? T.sitioFila : T.sitioLinea;
      return /^-\s/.test(l) ? T.sitioBloque : T.sitioLineas;
    }
    function marcarSitio() {
      const [a, b] = sitio.lineas;
      for (const [x] of botones) x.setAttribute('aria-pressed', 'false');
      detalle.replaceChildren(h('p', { class: 'campo-detalle__nombre' }, h('code', null, sitio.etiqueta), h('span', { class: 'pie' }, ' · ' + (a === b ? T.linea + ' ' + a : T.lineas + ' ' + a + '–' + b))),
        p(queSitio(a, b), 'pie'));
      resaltar(a, b);
    }
    function resaltar(a, b) {
      if (!vistaFichero) return;
      for (const l of vistaFichero.querySelectorAll('.codigo__l')) { const n = Number(l.getAttribute('data-n')); l.classList.toggle('marcada', n >= a && n <= b); }
      const l = vistaFichero.querySelector(`.codigo__l[data-n="${a}"]`), pre = vistaFichero.querySelector('pre');
      if (l && pre) desplazarDentro(pre, l);
    }
    // al volver se recupera el campo que estaba marcado; si no, la fila o el bloque elegidos; si no, el primer campo
    // El dibujo pide `findings.id`, `FR-001-C01.owner` o `type`. Primero se busca el nombre entero y luego la clave sin su parte,
    // que vale si solo hay una y la parte no es un apartado de esta ficha (el `reason` de otro apartado no sirve). Entre varios
    // campos iguales gana el que está en la línea pedida.
    const pedido = String(o.campo || ''), parte = pedido.split('.')[0], desdeDibujo = sitio && sitio.lineas;
    const llamados = clave => botones.filter(([, c]) => c.etiqueta === clave || c.clave === clave);
    const enLinea = v => v.find(([, c]) => desdeDibujo && lineaDe(c) === sitio.lineas[0]) || v[0];
    const porId = pedido && botones.find(([, c]) => c.id === pedido);
    const sinParte = pedido.includes('.') && !F.apartados.some(a => a.ancla === parte) ? llamados(pedido.slice(parte.length + 1)) : [];
    const conCampo = pedido && (porId || enLinea(botones.filter(([, c]) => c.q === pedido)) || enLinea(llamados(pedido)) || (sinParte.length === 1 ? sinParte[0] : undefined));
    const primero = botones.find(([, c]) => lineaDe(c)) || (e.id === 'commands' && botones[0]);
    // al marcar sin que nadie pulse se conserva el campo tal como se pidió (`pieces[1].id`): así, al volver o al cambiar de
    // momento y regresar, se encuentra otra vez el mismo y no el primero que se llama igual
    const marcarSolo = c => { marcar(c); if (o.campo || (o.sitio && o.sitio.lineas)) apuntarCampo(o.campo || null); };
    // sin campos que pulsar (una nota de carpeta) no se invita a pulsarlos: se explica la forma del fichero
    const sinCampos = () => detalle.replaceChildren(...(F.forma ? [h('p', { class: 'campo-detalle__nombre' }, T.formaFichero), p(F.forma)] : [p(T.sinCampos, 'pie')]));
    if (!botones.length) queueMicrotask(sinCampos);
    else if (conCampo) queueMicrotask(() => {
      marcarSolo(conCampo[1]);
      if (!desdeDibujo || porId) return;
      // el campo es ese, pero en el fichero puede repetirse (un caso, una prueba): la línea es la que se pidió
      resaltar(...sitio.lineas);
      const pie = detalle.querySelector('.campo-detalle__nombre .pie');
      if (pie) pie.textContent = ' · ' + T.linea + ' ' + sitio.lineas[0];
    });
    else if (sitio && sitio.lineas) queueMicrotask(marcarSitio);
    else if (otro) queueMicrotask(() => detalle.replaceChildren(p(ej && ej.carpeta ? T.sitioCarpeta : enInicio ? T.sitioInicio : T.sitioOtro, 'pie')));
    else if (primero && numerar) queueMicrotask(() => marcarSolo(primero[1]));
    return h('div', { class: 'mficha' }, h('div', { class: 'mficha__campos' }, ul, detalle), muestra, reglas);
  }

  function relacionesDe(k) {
    const R = M.relaciones;
    const refs = [...new Set([...(ENTIDADES.get(k).relacionados || []), ...M.documentos.filter(d => d.relacionados.includes(k)).map(d => d.id)])];
    const enlaces = refs.length ? caja(T.relacionados, h('p', { class: 'mchips' }, refs.map(x => ENTIDADES.has(x) ? botonPieza(x) : codigo(nombre(x))))) : null;
    const fila = (r, lado) => h('li', { class: 'rel rel--' + (r.escrita ? 'escrita' : 'calculada') },
      lado === 'entra' ? (r.de === 'code-file' ? nombre('code-file') : h('button', conMomentos(r.de, null, { type: 'button', class: 'rel__pieza', onclick: () => elegir(r.de) }), color(h('span', null, nombre(r.de)), colorDe(r.de)))) : null,
      h('span', { class: 'rel__flecha' }, h('code', null, r.nombre), h('small', null, T.cuantas[r.cuantas] + (r.escrita ? ' · ' + T.donde[r.donde] : ''), r.deExacta || r.aExacta ? ' · ' + [r.deExacta || r.de, r.aExacta || r.a].map(nombre).join(' → ') : null)),
      lado === 'sale' ? (r.a === 'code-file' ? h('span', { class: 'rel__pieza rel__pieza--libre' }, nombre('code-file')) : h('button', conMomentos(r.a, null, { type: 'button', class: 'rel__pieza', onclick: () => elegir(r.a) }), color(h('span', null, nombre(r.a)), colorDe(r.a)))) : null);
    const sale = R.filter(r => r.de === k && r.escrita), entra = R.filter(r => r.a === k && r.escrita), calc = R.filter(r => !r.escrita && r.de === k);
    if (!sale.length && !entra.length && !calc.length) return enlaces || p(T.sinRelaciones, 'pie');
    return h('div', { class: 'relaciones' },
      h('div', { class: 'relaciones__mapa' },
        h('div', { class: 'relaciones__col' }, entra.length ? [h('h5', null, T.laCitan), h('ul', { role: 'list' }, entra.map(r => fila(r, 'entra')))] : null),
        color(h('div', { class: 'relaciones__centro' }, nombre(k)), colorDe(k)),
        h('div', { class: 'relaciones__col' }, sale.length ? [h('h5', null, T.escribe), h('ul', { role: 'list' }, sale.map(r => fila(r, 'sale')))] : null)),
      calc.length ? h('div', { class: 'relaciones__calc' }, h('h5', null, T.seCalcula), h('ul', { role: 'list' }, calc.map(r => h('li', { class: 'rel rel--calculada' },
        r.a === 'code-file' ? h('span', { class: 'rel__pieza rel__pieza--libre' }, nombre('code-file')) : h('button', conMomentos(r.a, null, { type: 'button', class: 'rel__pieza', onclick: () => elegir(r.a) }), color(h('span', null, nombre(r.a)), colorDe(r.a))),
        h('span', { class: 'rel__como' }, codigo(r.nombre), ' · ', linea(r.como)))))) : null,
      h('p', { class: 'leyenda-rel' }, h('span', { class: 'leyenda-rel__escrita' }, T.escrita), h('span', { class: 'leyenda-rel__calculada' }, T.calculada)), enlaces);
  }

  function estadosDe(e) {
    const S = e.estados;
    if (!S) return p(T.sinEstados, 'pie');
    if (S.tipo === 'acuerdo') return h('div', null, diagramaEstados(S.transiciones, S.valores), S.deQuien === 'term' ? p(T.firmaGlosario, 'pie') : null, S.nota ? p(S.nota, 'pie') : null, h('h5', null, T.noSePuede), lista(S.prohibidas));
    if (S.tipo === 'deducido') return h('div', null, p(T.seDeduce + ':', 'pie'), tabla([T.estado, T.cuando], S.cuando.map(x => [codigo(x.valor), linea(x.cuando)])));
    if (S.tipo === 'propios') return h('div', null, h('p', { class: 'mchips' }, S.valores.map(codigo)), lista(e.ficha.reglas));
    if (S.tipo === 'casilla') return h('div', null, h('p', { class: 'mchips' }, S.valores.map(codigo)), p(T.casilla, 'pie'));
    if (S.tipo === 'resultado') return h('div', null, h('p', { class: 'mchips' }, S.valores.map(v => codigo('outcome: ' + v))), p(T.resultado, 'pie'), lista(S.reglas));
    return null;
  }

  // ---------- la demostración del comprobador ----------
  function cambiosDe(v) {
    if (!v.cambios.length) return p(T.sinCambios, 'pie');
    return h('div', { class: 'cambios' }, v.cambios.map(c => {
      const cab = h('p', { class: 'cambio__cab' }, T.accion[c.accion] + ' ', codigo(c.ruta), c.permisos ? ' (' + c.permisos + ')' : '');
      if (c.accion === 'sustituir') {
        const antes = c.antes || [], despues = c.despues || [];
        const lineas = [];
        const n = Math.max(antes.length, despues.length);
        for (let i = 0; i < n; i++) {
          const a = antes[i], d = despues[i];
          if (a === d) lineas.push(h('span', { class: 'dif dif--igual' }, h('span', { class: 'codigo__n' }, String(c.desde + i)), a));
          else {
            if (a !== undefined) lineas.push(h('span', { class: 'dif dif--fuera' }, h('span', { class: 'codigo__n' }, '−'), a));
            if (d !== undefined) lineas.push(h('span', { class: 'dif dif--dentro' }, h('span', { class: 'codigo__n' }, '+'), d));
          }
        }
        return h('div', { class: 'cambio' }, cab, h('pre', { class: 'codigo codigo--dif' }, lineas));
      }
      if (c.accion === 'escribir') return h('div', { class: 'cambio' }, cab, h('pre', { class: 'codigo codigo--dif' }, c.despues.map(l => h('span', { class: 'dif dif--dentro' }, h('span', { class: 'codigo__n' }, '+'), l))));
      return h('div', { class: 'cambio' }, cab);
    }));
  }
  const descripcion = cod => { const c = M.comprobador.codigos.find(x => x.codigos.includes(cod)); return c ? texto(c.cuando).replace(/`/g, '') : ''; };
  function salidaDe(v) {
    const ejemplo = 'examples/converter-' + v.base;
    const orden = 'node tools/check-names.mjs ' + (v.cambios.length ? (v.base === 'es' ? '<copia-de-converter-es>' : '<copy-of-converter-en>') : ejemplo) + ' --lang ' + v.base;
    const errores = v.esperado.filter(x => x.nivel === 'error').length, avisos = v.esperado.length - errores;
    const num = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
    const resumen = v.base === 'es' ? `resultado: ${num(errores, 'error', 'errores')}, ${num(avisos, 'aviso', 'avisos')}` : `result: ${num(errores, 'error', 'errors')}, ${num(avisos, 'warning', 'warnings')}`;
    return h('div', { class: 'terminal', role: 'group', 'aria-label': T.escribeSalida },
      h('pre', null,
        h('span', { class: 'terminal__orden' }, '$ ' + orden),
        v.esperado.map(x => h('span', { class: 'terminal__l terminal__l--' + x.nivel, title: descripcion(x.codigo) },
          h('span', { class: 't-nivel' }, x.nivel), ' ', h('span', { class: 't-id' }, x.id), ' ', h('span', { class: 't-ruta' }, x.ruta + (x.linea ? ':' + x.linea : '')), x.detalle ? ' ' + x.detalle : '')),
        h('span', { class: 'terminal__resumen' }, resumen),
        h('span', { class: 'terminal__salida' }, '$ echo $?  → ' + v.salida)),
      v.esperado.length ? h('ul', { class: 'mlista mlista--explica' }, v.esperado.map(x => h('li', null, codigo(x.codigo), ' · ', descripcion(x.codigo)))) : null);
  }
  function demo() {
    const V = M.comprobador.variantes;
    const correcto = V.find(v => v.nombre === 'base-' + L) || V[0];
    const defecto = V.find(v => v.nombre === 'caso-sin-prueba') || V.find(v => v.salida === 1);
    const cuerpo = h('div', { class: 'demo__cuerpo', 'aria-live': 'polite' });
    const botones = [];
    const selector = h('select', { class: 'demo__otros', 'aria-label': T.otroDefecto, onchange: ev => { const v = V.find(x => x.nombre === ev.target.value); if (v) mostrar(v, null); } },
      h('option', { value: '' }, T.otroDefecto + '…'), V.filter(v => v.salida || v.esperado.length).map(v => h('option', { value: v.nombre }, v.nombre)));
    function mostrar(v, boton) {
      for (const b of botones) b.setAttribute('aria-pressed', String(b === boton));
      if (boton) selector.value = '';
      const arreglo = v.cambios.map(c => codigo(c.ruta + (c.linea ? ':' + c.linea : '')));
      const donde = v.esperado.length && arreglo.length ? h('p', { class: 'demo__donde' },
        h('span', null, h('strong', null, T.seDetecta + ': '), [...new Set(v.esperado.map(x => x.ruta + (x.linea ? ':' + x.linea : '')))].map((r, i) => [i ? ', ' : '', codigo(r)])),
        h('span', null, h('strong', null, T.seCorrige + ': '), arreglo.map((x, i) => [i ? ', ' : '', x]))) : null;
      cuerpo.replaceChildren(donde || '', h('div', { class: 'demo__lado' }, h('h4', null, T.cambia), cambiosDe(v)), h('div', { class: 'demo__lado' }, h('h4', null, T.salidaEsperada), salidaDe(v)));
    }
    const bCorrecto = h('button', { type: 'button', class: 'conmutador', 'aria-pressed': 'false', onclick: () => mostrar(correcto, bCorrecto) }, T.correcto);
    const bDefecto = h('button', { type: 'button', class: 'conmutador conmutador--defecto', 'aria-pressed': 'false', onclick: () => mostrar(defecto, bDefecto) }, T.conDefecto);
    botones.push(bCorrecto, bDefecto);
    mostrar(defecto, bDefecto);
    return h('div', { class: 'demo' }, h('div', { class: 'demo__barra', role: 'group' }, bCorrecto, bDefecto, selector), cuerpo);
  }

  // ---------- las secciones y el menú ----------
  function item(x) {
    if (typeof x === 'string' || sinTraducir(x)) return p(x);
    if (x.h) return h('h3', null, linea(x.h));
    if (x.lista) return lista(x.lista, 'mlista--lectores');
    if (x.consejo) return h('p', { class: 'consejo' }, linea(x.consejo));
    if (x.bloque) return bloque(x.bloque);
    if (x.nota) return h('aside', { class: 'mnota' }, h('h4', null, x.nota.titulo), x.nota.texto.map(t => p(t)), x.nota.bloque ? bloque(x.nota.bloque) : null);
    return null;
  }
  function bloque(nombre) {
    const f = BLOQUES[nombre];
    return f ? h('div', { class: 'bloque bloque--' + nombre }, f()) : null;
  }
  const secciones = M.secciones.map((sec, i) => {
    const cab = h('header', { class: 'msec__cab' }, h('span', { class: 'msec__num' }, String(i + 1).padStart(2, '0')), h('h2', { tabindex: '-1' }, sec.titulo));
    let cuerpo;
    if (sec.ancho) cuerpo = h('div', { class: 'msec__cuerpo msec__cuerpo--ancho' }, h('div', { class: 'prosa' }, sec.texto.map(item)), (sec.bloques || []).map(bloque), sec.despues ? h('div', { class: 'prosa prosa--despues' }, sec.despues.map(item)) : null);
    else {
      // Solo las muestras breves comparten fila con la explicación.
      const breve = sec.muestra?.some(k => k === 'glosarioFichero' || k === 'estados');
      // la sección puede pedir que la muestra aparezca antes (corte), por ejemplo justo después del primer párrafo
      const limite = sec.texto.findIndex(x => x && (x.h || (breve && x.bloque)));
      const corte = sec.corte || (limite < 0 ? 3 : Math.min(limite, 3));
      const hay = (sec.muestra || []).length;
      cuerpo = h('div', { class: 'msec__cuerpo' + (breve ? ' msec__cuerpo--pareja' : '') },
        h('div', { class: 'prosa prosa--intro' }, sec.texto.slice(0, corte).map(item)),
        hay ? h('div', { class: 'muestra' }, sec.muestra.map(bloque), sec.muestraExtra ? h('div', { class: 'muestra__texto' }, sec.muestraExtra.map(item)) : null) : null,
        h('div', { class: 'prosa prosa--resto' }, sec.texto.slice(corte).map(item)));
    }
    return h('section', { class: 'msec', id: sec.id, 'aria-labelledby': sec.id + '-t' }, cab, cuerpo);
  });
  secciones.forEach(sec => { const h2 = sec.querySelector('h2'); h2.id = sec.id + '-t'; });

  const enlaces = new Map();
  const buscador = h('input', { type: 'search', placeholder: T.buscar, 'aria-label': T.buscar, autocomplete: 'off' });
  const sinRes = h('p', { class: 'pie', hidden: true }, T.sinResultados);
  const piezasMenu = D.familias.map(f => {
    const items = piezasDe(f).map(k => h('li', { 'data-busca': [nombre(k), k, ...ENTIDADES.get(k).rutas, ...ENTIDADES.get(k).ficha.cabecera.map(c => c.clave)].join(' ').toLowerCase() },
      h('button', conMomentos(k, null, { type: 'button', onclick: () => { irAlExplorador(k); cerrarMenu(); } }), nombre(k))));
    return h('div', { class: 'menu__familia' }, h('p', { class: 'menu__familia-t' }, T.familias[f.id] || f.id), h('ul', { role: 'list' }, items));
  });
  buscador.addEventListener('input', () => {
    const q = buscador.value.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    let hay = 0;
    for (const li of document.querySelectorAll('.menu__familia li')) { const si = !q || li.getAttribute('data-busca').normalize('NFD').replace(/[̀-ͯ]/g, '').includes(q); li.hidden = !si; if (si) hay++; }
    for (const f of document.querySelectorAll('.menu__familia')) f.hidden = ![...f.querySelectorAll('li')].some(li => !li.hidden);
    sinRes.hidden = hay > 0;
  });
  const abrir = h('button', { type: 'button', class: 'menu__abrir', 'aria-expanded': 'false', 'aria-controls': 'menu-cuerpo' }, T.menu);
  const progreso = h('span', { class: 'menu__progreso', 'aria-hidden': 'true' });
  const menuCuerpo = h('div', { class: 'menu__cuerpo', id: 'menu-cuerpo' },
    h('p', { class: 'menu__titulo' }, T.indice),
    h('ol', { class: 'menu__secciones' }, M.secciones.map((sec, i) => { const a = h('a', { href: '#' + sec.id, onclick: () => cerrarMenu() }, h('span', null, String(i + 1).padStart(2, '0')), sec.titulo); enlaces.set(sec.id, a); return h('li', null, a); })),
    h('p', { class: 'menu__titulo' }, T.piezas), buscador, piezasMenu, sinRes);
  const menu = h('nav', { class: 'menu', 'aria-label': T.indice }, progreso, abrir, menuCuerpo);
  function cerrarMenu() { menu.classList.remove('menu--abierto'); abrir.setAttribute('aria-expanded', 'false'); }
  abrir.addEventListener('click', () => { const si = !menu.classList.contains('menu--abierto'); menu.classList.toggle('menu--abierto', si); abrir.setAttribute('aria-expanded', String(si)); });

  raiz.replaceChildren(menu, h('main', { class: 'secciones' }, secciones));
  elegir(elegida, { momento });

  iniciarIndice({ raiz, menu, abrir, progreso, secciones, enlaces });
  // lo que comparte la página con el plano (plano.js): el idioma, el momento del proyecto y la pieza elegida
  window.modeloPagina = {
    idioma: L, momento: () => momento, ponerMomento, alCambiarMomento: f => alCambiarMomento.push(f), conmutadorMomento,
    elegir, irAFicha, tiene: k => ENTIDADES.has(k), nombre, estado: () => ({ k: elegida, ...actual, momento })
  };
})();
