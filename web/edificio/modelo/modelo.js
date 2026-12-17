// El modelo del proyecto: las piezas unidas por flechas, el árbol de carpetas y el fichero de ejemplo. Todo sale de modelo-datos.js.
(function () {
  'use strict';
  const M = window.MODELO, NS = 'http://www.w3.org/2000/svg';
  const L = (function () {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'es' || q === 'en') return q;
    try { const g = localStorage.getItem('catalogosdd-idioma'); if (g === 'es' || g === 'en') return g; } catch (e) { /* sin almacenamiento */ }
    for (const l of navigator.languages || []) { const c = String(l).slice(0, 2).toLowerCase(); if (c === 'es' || c === 'en') return c; }
    return 'es';
  })();
  const TEXTOS = {
    es: {
      salto: 'Saltar al contenido', titulo: 'El modelo del proyecto', pestana: 'Modelo del proyecto', barra: 'Catálogo del libro SDD', explorar: 'Explorar', glosario: 'Glosario', guia: 'Guía explicada',
      pagina: 'El modelo del proyecto · Catálogo SDD · hardMent',
      entradilla: 'Qué piezas tiene un proyecto, cómo se llaman, en qué carpeta vive cada una y cómo se unen. Pulsa una pieza o un fichero para ver su pareja y un ejemplo.',
      piezas: 'Las piezas y cómo se unen', carpetas: 'Dónde está cada una', proyecto: 'mi-arkanoid/', vive: 'Está en', ident: 'Se identifica con', estado: 'Estado', quien: 'Quién decide', enCatalogo: 'En el catálogo', une: 'Se une con',
      esquema: 'El esquema base', esquemaTexto: 'Cómo trabajan juntos la persona, el agente y los programas. Los hooks avisan mientras se construye; la verja y los responsables impiden que entre lo que no se ha acordado.', avisa: 'Avisa, en tu ordenador', impide: 'Impide, en el repositorio', limites: 'La primera vez no hay nada en la rama principal con que comparar: esa preparación la revisas y la integras tú. Y si el proyecto no tiene repositorio remoto, la comprobación avisa, pero se puede saltar.', vuelve: 'Lo aprendido y lo que falte vuelve como una petición nueva',
      ejemplo: 'Ejemplo: como mucho, 200 bolas a la vez', recorrido: 'El recorrido de un cambio', recorridoTexto: 'Cada paso deja algo escrito en su carpeta, y tú apareces en tres: al pedir, al ratificar y al integrar.',
      persona: 'Tú', agente: 'El agente', programa: 'Un programa', deja: 'Deja', palabras: 'Palabras que se confunden', palabrasTexto: 'Úsalas siempre con este sentido, aunque en otros sitios las veas con otro.', palabra: 'Palabra', quiere: 'Qué quiere decir', ojo: 'Con qué no hay que confundirla',
      empezar: 'Que tu proyecto nazca así', empezarTexto: 'La petición inicial ya lleva estas carpetas y estas palabras. Cópiala y dásela a tu agente.', nueva: 'Empezar una aplicación nueva', existe: 'Ya tengo una aplicación', suelta: 'Solo las carpetas (P-017)', siempre: 'Los nombres de las carpetas no cambian de un proyecto a otro. Los ficheros de dentro son los del ejemplo.'
    },
    en: {
      salto: 'Skip to content', titulo: 'The project model', pestana: 'Project model', barra: 'SDD book catalogue', explorar: 'Explore', glosario: 'Glossary', guia: 'Explanatory guide',
      pagina: 'The project model · SDD catalogue · hardMent',
      entradilla: 'Which pieces a project has, what they are called, which folder each one lives in and how they are joined. Select a piece or a file to see its partner and an example.',
      piezas: 'The pieces and how they are joined', carpetas: 'Where each one is', proyecto: 'my-arkanoid/', vive: 'It is in', ident: 'Identified by', estado: 'Status', quien: 'Who decides', enCatalogo: 'In the catalogue', une: 'Joined to',
      esquema: 'The base scheme', esquemaTexto: 'How the person, the agent and the programs work together. Hooks warn while the work is being done; the gate and the owners stop anything that has not been agreed from getting in.', avisa: 'Warns, on your computer', impide: 'Stops, in the repository', limites: 'The first time there is nothing in the main branch to compare with: you review and merge that preparation yourself. And if the project has no remote repository, the check warns, but it can be bypassed.', vuelve: 'What has been learnt, and whatever is missing, comes back as a new request',
      ejemplo: 'Example: 200 balls at once, at most', recorrido: 'The path of a change', recorridoTexto: 'Each step leaves something written in its folder, and you appear in three of them: when asking, when ratifying and when merging.',
      persona: 'You', agente: 'The agent', programa: 'A program', deja: 'Leaves', palabras: 'Words that get mixed up', palabrasTexto: 'Always use them in this sense, even if you see them used differently elsewhere.', palabra: 'Word', quiere: 'What it means', ojo: 'What not to confuse it with',
      empezar: 'Start your project this way', empezarTexto: 'The starting prompt already carries these folders and these words. Copy it and give it to your agent.', nueva: 'Start a new application', existe: 'I already have an application', suelta: 'Just the folders (P-017)', siempre: 'The folder names do not change from one project to another. The files inside are the ones in the example.'
    }
  };
  const T = k => TEXTOS[L][k], I = L === 'en' ? 1 : 0, t = par => par[I];
  const raiz = document.querySelector('[data-modelo]'), catalogo = frag => `../?lang=${L}#/${frag}`;
  document.documentElement.lang = L; document.title = T('pagina');
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = T(e.getAttribute('data-t')); });
  document.querySelectorAll('[data-t-label]').forEach(e => e.setAttribute('aria-label', T(e.getAttribute('data-t-label'))));
  document.querySelectorAll('[data-idioma]').forEach(a => a.setAttribute('href', a.getAttribute('href') + '?lang=' + L));

  function h(tag, at, ...hijos) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(at || {})) if (v !== null && v !== undefined) { if (k === 'onclick') e.addEventListener('click', v); else e.setAttribute(k, v); }
    for (const x of hijos.flat(3)) if (x !== null && x !== undefined) e.append(x);
    return e;
  }
  function s(tag, at, ...hijos) { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(at || {})) e.setAttribute(k, v); for (const x of hijos) e.append(x); return e; }
  const DIBUJOS = {
    diana: 'M20 6a14 14 0 1 0 .1 0M20 13a7 7 0 1 0 .1 0M20 19a1 1 0 1 0 .1 0M20 20L34 6M29 6h5v5',
    bocadillo: 'M5 8h30v19H19l-8 7v-7H5zM11 15h18M11 20h12',
    carpeta: 'M4 10h12l4 4h16v19H4zM14 24h12M20 18v12',
    ficha: 'M8 4h18l7 7v25H8zM26 4v7h7M13 17h15M13 23h15M13 29h9',
    cruce: 'M20 36V22L8 10M20 22L32 10M8 17v-7h7M25 10h7v7',
    tabla: 'M5 8h30v25H5zM5 16h30M5 24.5h30M16 8v25',
    enchufe: 'M4 20h9M27 20h9M13 12h7v16h-7zM27 12h-7v16h7M13 16h-4M13 24h-4',
    codigo: 'M14 10L4 20l10 10M26 10l10 10-10 10M23 7l-6 26',
    diente: 'M5 30V16l6 8 5-12 5 12 5-12 4 12 5-8v14zM5 34h30',
    sello: 'M20 4l12 5v10c0 8-5 13-12 17C13 32 8 27 8 19V9zM14 19l5 5 8-10'
  };
  const dibujo = n => s('svg', { viewBox: '0 0 40 40', 'aria-hidden': 'true', focusable: 'false' }, s('path', { d: DIBUJOS[n] }));
  const E = new Map(M.entidades.map(e => [e.id, e]));
  // los ejemplos marcan con ==así== el número que se repite de una pieza a otra
  const conMarcas = txt => txt.split(/==(.+?)==/).map((p, i) => i % 2 ? h('mark', null, p) : p);
  const pieza = id => h('a', { class: 'pieza pieza--' + id[0].toLowerCase(), href: catalogo('p/' + id) }, id);
  const color = (nodo, c) => { nodo.style.setProperty('--f', c); return nodo; };

  let elegida = null; const cartas = new Map(), filas = [], flechas = [];
  const panel = h('section', { class: 'detalle', 'aria-live': 'polite' });

  // ---- las piezas ----
  const rejilla = h('div', { class: 'piezas' });
  for (const e of M.entidades) {
    const suyos = M.vinculos.filter(v => v.de === e.id).map(v => h('span', { class: 'carta__une' }, `${t(v.verbo)} → ${t(E.get(v.a).nombre)}`));
    const b = color(h('button', { type: 'button', class: `carta f${e.fila} c${e.col}`, 'data-color': e.id, 'data-entidad': e.id, 'aria-pressed': 'false', onclick: () => elige(e.id, true) },
      dibujo(e.dibujo), h('span', { class: 'carta__texto' }, h('b', null, t(e.nombre)), h('span', { class: 'carta__corta' }, t(e.corta)), h('code', null, t(e.fichero).replace(/[^/]+$/, '')), suyos)), e.color);
    cartas.set(e.id, b); rejilla.append(b);
  }
  const lienzo = s('svg', { class: 'flechas', 'aria-hidden': 'true', focusable: 'false' });
  rejilla.prepend(lienzo);

  function trazo(v) {
    const base = rejilla.getBoundingClientRect(), caja = id => { const r = cartas.get(id).getBoundingClientRect(); return { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height }; };
    const a = caja(v.de), b = caja(v.a), A = E.get(v.de), B = E.get(v.a);
    if (v.rodeo) { // por fuera de la tarjeta que queda en medio
      const x = a.x + a.w, fuera = x + 20, y1 = a.y + a.h / 2, y2 = b.y + b.h / 2;
      return { d: `M${x} ${y1}H${fuera}V${y2}H${x + 7}`, x: fuera, y: (y1 + y2) / 2, vertical: true };
    }
    if (A.fila === B.fila) {
      const izq = A.col < B.col, x1 = izq ? a.x + a.w : a.x, x2 = izq ? b.x - 7 : b.x + b.w + 7, y = a.y + a.h / 2;
      return { d: `M${x1} ${y}H${x2}`, x: (x1 + x2) / 2, y };
    }
    const baja = A.fila < B.fila, x = a.x + a.w / 2, y1 = baja ? a.y + a.h : a.y, y2 = baja ? b.y - 7 : b.y + b.h + 7;
    return { d: `M${x} ${y1}V${y2}`, x, y: (y1 + y2) / 2 };
  }
  function dibuja() {
    lienzo.replaceChildren(); flechas.length = 0;
    rejilla.querySelectorAll('.verbo').forEach(x => x.remove());
    const r = rejilla.getBoundingClientRect(); if (getComputedStyle(lienzo).display === 'none' || !r.width) return;
    lienzo.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
    const punta = (id, c) => s('marker', { id, viewBox: '0 0 10 10', refX: '8', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse' }, s('path', { d: 'M0 0L10 5L0 10z', class: c }));
    lienzo.append(s('defs', null, punta('punta', 'punta'), punta('punta-viva', 'punta punta--viva')));
    for (const v of M.vinculos) {
      const f = trazo(v), p = s('path', { d: f.d, class: 'flecha' }), q = h('span', { class: 'verbo' + (f.vertical ? ' verbo--vertical' : '') }, t(v.verbo));
      q.style.left = (100 * f.x / r.width) + '%'; q.style.top = (100 * f.y / r.height) + '%'; lienzo.append(p); rejilla.append(q); flechas.push({ v, p, q });
    }
    enciende();
  }
  function enciende() {
    for (const { v, p, q } of flechas) { const viva = v.de === elegida || v.a === elegida; p.setAttribute('class', 'flecha' + (viva ? ' flecha--viva' : '')); q.classList.toggle('verbo--vivo', viva); }
  }

  // ---- las carpetas ----
  const arbol = h('ul', { class: 'arbol' });
  for (const [nivel, nombre, id, nota] of M.arbol) {
    const carpeta = t(nombre).endsWith('/'), cont = [h('span', { class: 'arbol__nombre' + (carpeta ? ' es-carpeta' : '') }, t(nombre)), id ? h('span', { class: 'arbol__pieza' }, t(E.get(id).nombre)) : nota ? h('span', { class: 'arbol__nota' }, t(nota)) : null];
    const nodo = id ? color(h('button', { type: 'button', 'data-color': id, 'data-fichero': id, 'aria-pressed': 'false', onclick: () => elige(id, true) }, cont), E.get(id).color) : h('span', { class: 'arbol__quieto' }, cont);
    if (id) filas.push(nodo);
    arbol.append(h('li', { class: 'n' + nivel }, nodo));
  }

  // ---- el fichero de ejemplo ----
  function dato(k, v) { return [h('dt', null, T(k)), h('dd', null, v)]; }
  function elige(id, pulsada) {
    const dentro = panel.contains(document.activeElement); elegida = id; const e = E.get(id);
    cartas.forEach((b, k) => b.setAttribute('aria-pressed', String(k === id)));
    filas.forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute('data-fichero') === id)));
    const uniones = M.vinculos.filter(v => v.de === id || v.a === id).map(v => {
      const otra = v.de === id ? v.a : v.de, suya = h('button', { type: 'button', class: 'enlace', onclick: () => elige(otra, true) }, t(E.get(otra).nombre));
      return h('li', null, v.de === id ? [`${t(e.nombre)} → ${t(v.verbo)} → `, suya] : [suya, ` → ${t(v.verbo)} → ${t(e.nombre)}`]);
    });
    color(panel, e.color).replaceChildren(
      h('header', { class: 'detalle__cab' }, dibujo(e.dibujo), h('h2', { tabindex: '-1' }, t(e.nombre))),
      h('p', { class: 'detalle__que' }, t(e.que)),
      h('p', { class: 'ejemplo-comun' }, T('ejemplo')),
      h('div', { class: 'fichero' }, h('p', { class: 'fichero__ruta' }, t(e.fichero)), h('pre', { tabindex: '0' }, conMarcas(t(e.codigo)))),
      h('dl', null, dato('ident', t(e.ident)), dato('estado', t(e.estados)), dato('quien', t(e.quien)), dato('une', h('ul', null, uniones)), dato('enCatalogo', e.piezas.map(x => [pieza(x), ' ']))));
    panel.setAttribute('data-color', id);
    enciende();
    if (dentro) panel.querySelector('h2').focus({ preventScroll: true });   // el botón pulsado ya no existe
    if (pulsada) {
      try { history.replaceState(null, '', location.pathname + location.search + '#' + id); } catch (x) { /* sin historial */ }
      const r = panel.getBoundingClientRect(); if (r.top > innerHeight - 120 || r.bottom < 120) panel.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }

  // ---- el esquema base: cuatro estaciones con su dibujo ----
  // cada trazo: forma, color (a: el de la estación, t: tinta, v: verde, n: naranja) y relleno suave si lleva «r»
  const dientes = Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12 - 1.57, q = i % 2 ? 27 : 37; return `${(82 + q * Math.cos(a + (i % 2 ? 0 : 0.16))).toFixed(1)} ${(60 + q * Math.sin(a + (i % 2 ? 0 : 0.16))).toFixed(1)}`; }).join('L');
  const ESCENAS = {
    acordar: [['M60 24a11 11 0 1 0 .1 0M40 66c0-13 8-20 20-20s20 7 20 20', 't'], ['M180 24a11 11 0 1 0 .1 0M160 66c0-13 8-20 20-20s20 7 20 20', 't'], ['M34 68h172l-9 32H43z', 'a', 'r'], ['M92 76h56v16H92zM100 81h18M100 87h30M128 81h12', 'a'], ['M120 14a9 9 0 0 1 5 16v9h11v10h-32V39h11v-9a9 9 0 0 1 5-16z', 'a', 'r']],
    construir: [['M30 18h76v66H30zM30 32h76M38 25h1M46 25h1', 't'], ['M42 46l10 9-10 9M60 65h20', 'a'], ['M128 20h82v18h-82z', 'a', 'r'], ['M128 46h82v18h-82z', 'v'], ['M128 72h82v18h-82z', 'n'], ['M136 29h38M136 55h50M136 81h30', 't'], ['M106 50h16', 't']],
    comprobar: [['M' + dientes + 'z', 't'], ['M82 44a16 16 0 1 0 .1 0M82 55a5 5 0 1 0 .1 0', 'a'], ['M30 14l20 15M27 9a5 5 0 1 0 .1 0', 'n'], ['M150 100V34M206 100V34M140 100h20M196 100h20', 't'], ['M150 44h56v14h-56z', 'a', 'r'], ['M160 58l8-14M174 58l8-14M188 58l8-14', 'a'], ['M168 76l8 8 14-16', 'v']],
    integrar: [['M48 22a12 12 0 1 0 .1 0M26 72c0-15 9-24 22-24s22 9 22 24', 't'], ['M36 92l8 8 16-18', 'v'], ['M82 60h24M99 53l8 7-8 7', 'a'], ['M134 18h70v52h-70zM128 26v50h70M122 34v50h70', 't'], ['M134 30h70', 't'], ['M160 42l-8 8 8 8M178 42l8 8-8 8', 'a'], ['M122 96h82', 'v']]
  };
  const escena = id => s('svg', { class: 'escena', viewBox: '0 0 236 112', 'aria-hidden': 'true', focusable: 'false' }, ...ESCENAS[id].map(([d, c, r]) => s('path', { d, class: 'tz tz--' + c + (r ? ' tz--r' : '') })));
  const estacion = e => color(h('li', { class: 'estacion', 'data-color': e.id },
    h('div', { class: 'estacion__cab' }, escena(e.id), h('h3', null, t(e.nombre)), h('p', null, t(e.lema))),
    h('ul', null, e.puntos.map(([a, b, ps]) => h('li', null, h('b', null, t(a)), ' ', h('span', null, t(b)), ps.length ? h('span', { class: 'estacion__piezas' }, ps.map(x => [pieza(x), ' '])) : null))),
    e.sale ? h('p', { class: 'estacion__sale' }, t(e.sale)) : null), e.color);
  const esquema = h('section', { class: 'esquema' }, h('h2', null, T('esquema')), h('p', null, T('esquemaTexto')),
    h('ol', { class: 'estaciones' }, M.esquema.map(estacion)),
    h('div', { class: 'franjas' }, h('p', { class: 'franja franja--avisa' }, T('avisa')), h('p', { class: 'franja franja--impide' }, T('impide'))),
    h('p', { class: 'vuelta' }, T('vuelve')), h('p', { class: 'limites' }, T('limites')));

  // ---- la página ----
  const QUIEN = { persona: 'M20 5a7 7 0 1 0 .1 0M7 35c0-8 5-13 13-13s13 5 13 13', agente: 'M8 13h24v18H8zM20 13V6M20 5a1 1 0 1 0 .1 0M15 20v4M25 20v4M4 19v7M36 19v7', programa: 'M4 8h32v24H4zM10 15l6 5-6 5M20 26h9' };
  raiz.append(
    h('div', { class: 'plano' },
      h('section', { class: 'bloque bloque--piezas' }, h('h2', null, T('piezas')), rejilla),
      h('section', { class: 'bloque bloque--arbol' }, h('h2', null, T('carpetas')), h('p', { class: 'arbol__raiz' }, T('proyecto')), arbol, h('p', { class: 'arbol__pie' }, T('siempre'))),
      h('div', { class: 'bloque--detalle' }, panel)),
    esquema,
    h('section', { class: 'recorrido' }, h('h2', null, T('recorrido')), h('p', null, T('recorridoTexto')),
      h('ol', { class: 'pasos' }, M.pasos.map(p => h('li', { class: 'paso paso--' + p.quien },
        h('p', { class: 'paso__quien' }, s('svg', { viewBox: '0 0 40 40', 'aria-hidden': 'true', focusable: 'false' }, s('path', { d: QUIEN[p.quien] })), T(p.quien)),
        h('h3', null, t(p.titulo)), h('p', null, t(p.texto)), h('p', { class: 'paso__deja' }, T('deja') + ' ', h('code', null, t(p.deja))), p.piezas.length ? h('p', { class: 'paso__piezas' }, p.piezas.map(x => [pieza(x), ' '])) : null)))),
    h('section', { class: 'palabras' }, h('h2', null, T('palabras')), h('p', null, T('palabrasTexto')),
      h('dl', { class: 'voces' }, M.palabras.map(([a, b, c]) => h('div', { class: 'voz' }, h('dt', null, t(a)), h('dd', null, t(b)), h('dd', { class: 'voz__ojo' }, t(c)))))),
    h('section', { class: 'empezar' }, h('div', null, h('h2', null, T('empezar')), h('p', null, T('empezarTexto'))),
      h('p', { class: 'empezar__enlaces' }, h('a', { class: 'fuerte', href: catalogo('arranque') }, T('nueva')), h('a', { href: catalogo('ya-existe') }, T('existe')), h('a', { href: catalogo('p/P-017') }, T('suelta'))))
  );
  elige(E.has(location.hash.slice(1)) ? location.hash.slice(1) : 'requisito');
  dibuja();
  if (window.ResizeObserver) new ResizeObserver(dibuja).observe(rejilla); else window.addEventListener('resize', dibuja);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(dibuja);
  window.addEventListener('hashchange', () => { const id = location.hash.slice(1); if (E.has(id)) elige(id); });
})();
