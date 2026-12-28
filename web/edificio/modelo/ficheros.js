// La lista de la vista «Ficheros» del plano: todas las carpetas y todos los ficheros que puede tener un proyecto, cada uno
// con su explicación, cuándo aparece y si ya está en el ejemplo. Los datos salen de window.MODELO[idioma].inventario; aquí
// no se escribe ninguna ruta. plano.js crea la vista, le dice el momento y lo que se busca, y abre el contenido cuando se
// pide. La ficha lateral del fichero elegido es la misma en la lista y en el mapa (mapa-ficheros.js).
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const TRAZOS = {
    carpeta: 'M2 6a2 2 0 0 1 2-2h5l2.5 2.7H20a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z M2 10h20',
    fichero: 'M5 3a1 1 0 0 1 1-1h8l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z M13 2v6h6 M9 12h6 M9 16h5',
    raiz: 'M3 4h18v16H3z M7 9l3 3-3 3 M13 15h4',
    esta: 'M4 12l5 5L20 6', nuevo: 'M5 12h14 M12 5v14', falta: 'M7 12h10',
    enlace: 'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2 M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
    va: 'M4 12h16 M14 6l6 6-6 6', viene: 'M20 12H4 M10 6l-6 6 6 6', cerrar: 'M6 6l12 12 M6 18L18 6'
  };
  const CLASES = ['siempre', 'trabajo', 'herramienta', 'condicion', 'opcional'];
  const norm = x => String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  function h(tag, at, ...hijos) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(at || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
    }
    for (const x of hijos.flat(4)) if (x !== null && x !== undefined && x !== false) e.append(x);
    return e;
  }
  function icono(k, cls) {
    const g = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
    g.setAttribute('viewBox', '0 0 24 24'); g.setAttribute('aria-hidden', 'true'); g.setAttribute('class', 'fich__ic' + (cls ? ' ' + cls : ''));
    p.setAttribute('d', TRAZOS[k]); g.append(p);
    return g;
  }

  const marca = c => h('i', { class: 'fich__marca fich__marca--' + c, 'aria-hidden': 'true' });
  const esDir = e => e.ruta.endsWith('/');
  const rellena = (texto, v) => String(texto).replace(/\{(\w+)\}/g, (todo, n) => (v && n in v ? String(v[n]) : todo));
  /** Si una ruta ya está en el proyecto, si es nueva con el primer cambio o si aún falta. */
  const presenciaEn = (e, momento) => (e.inicio ? 'esta' : momento === 'cambio' && e.cambio ? 'nuevo' : 'falta');

  /** La ficha lateral de una ruta: qué guarda, cuándo aparece, quién la escribe, qué contiene y con qué enlaza. */
  function crearFicha({ datos, momento, elegir, abrir, cambiarMomento }) {
    const T = datos.textos, E = datos.entradas, porRuta = new Map(E.map(e => [e.ruta, e])), t = (k, v) => rellena(T[k], v);
    const presencia = e => presenciaEn(e, momento()), enlacesDe = r => datos.relaciones[momento()].filter(a => a.de === r || a.a === r);
    const ficha = h('aside', { class: 'fich__ficha', 'aria-label': t('ficha'), hidden: true });
    const cuando = e => (e.condicion ? t('si', { c: e.condicion }) : e.soloCodex ? T.porque.soloCodex : e.clase === 'herramienta' ? T.porque[e.herramienta] || t('clase-herramientaD') : e.clase === 'condicion' ? t('clase-condicionD') : T.porque[e.clase]);
    function pintar(ruta) {
      const e = ruta && porRuta.get(ruta);
      ficha.hidden = !e;
      if (!e) { ficha.replaceChildren(); return; }
      const p = presencia(e), dato = (k, ...v) => h('div', null, h('dt', null, t(k)), h('dd', null, ...v));
      const dentro = esDir(e) ? E.filter(x => x.ruta !== e.ruta && x.ruta.startsWith(e.ruta) && !x.ruta.slice(e.ruta.length).replace(/\/$/, '').includes('/')) : [];
      const ir = (r, sentido, resto) => h('li', null, h('button', { type: 'button', onclick: () => elegir(r, true) }, icono(sentido), h('span', null, h('code', null, r), resto ? h('small', null, resto) : null)));
      const enl = enlacesDe(e.ruta), porCampo = a => a.campo + (a.veces > 1 ? ' · ' + t('veces', { n: a.veces }) : '');
      const bloque = (titulo, filas) => (filas.length ? [h('h4', null, titulo + ' ', h('span', null, String(filas.length))), h('ul', { class: 'fich__lista' }, filas)] : null);
      const van = enl.filter(a => a.de === e.ruta), vienen = enl.filter(a => a.a === e.ruta && a.de !== e.ruta);
      ficha.replaceChildren(h('div', { class: 'fich__ficha-cab' }, icono(esDir(e) ? 'carpeta' : 'fichero'), h('h3', null, h('code', null, e.ruta)),
        h('button', { type: 'button', class: 'fich__cerrar', 'aria-label': t('cerrar'), onclick: () => elegir(null) }, icono('cerrar'))),
      h('div', { class: 'fich__ficha-cuerpo' }, h('p', { class: 'fich__sobre' }, e.sobre),
        h('dl', null, dato('cuando', marca(e.clase), cuando(e)), dato('enEjemplo', icono(p, 'fich__' + p), t(p)),
          e.nombre ? dato('tipo', e.nombre + (e.campos ? ' · ' + t('campos', { n: e.campos }) : '')) : null,
          e.escriben ? dato('escribe', e.escriben.map(q => T.quien[q] || q).join(', ')) : null),
        e.plano && p !== 'falta' ? h('button', { type: 'button', class: 'fich__abrir', onclick: () => abrir(e.ruta) }, t('abrir'))
          : momento() === 'inicio' && !e.inicio && e.cambio ? h('button', { type: 'button', class: 'fich__abrir', onclick: () => cambiarMomento('cambio') }, t('verCambio')) : null,
        bloque(t('contiene'), dentro.map(x => ir(x.ruta, esDir(x) ? 'carpeta' : 'fichero', x.breve))),
        bloque(t('enlazaCon'), van.map(a => ir(a.a, 'va', porCampo(a)))), bloque(t('leEnlazan'), vienen.map(a => ir(a.de, 'viene', porCampo(a)))),
        e.sinMuestra ? h('p', { class: 'fich__sin' }, t('sinMuestra')) : null,
        e.plano && p !== 'falta' && !enl.length ? h('p', { class: 'fich__sin' }, t('sinEnlaces')) : null));
      ficha.querySelector('.fich__ficha-cuerpo').scrollTop = 0;
    }
    return { el: ficha, pintar };
  }
  window.piezasFichero = { h, icono, norm, marca, rellena, presenciaEn, crearFicha, CLASES };

  /** Crea la vista. `abrir(ruta)` enseña el contenido en el diagrama; `cambiarMomento(m)` cambia el de toda la página. */
  window.crearInventario = function ({ datos, momento, abrir, cambiarMomento, alPintar }) {
    const T = datos.textos, E = datos.entradas, porRuta = new Map(E.map(e => [e.ruta, e]));
    const t = (k, v) => rellena(T[k], v);
    let lista = false;
    const est = { momento, clase: null, solo: false, busca: '', ruta: null };
    const texto = new Map(E.map(e => [e, norm([e.ruta, e.breve, e.sobre, e.nombre || ''].join(' '))]));

    const cifra = h('p', { class: 'fich__total', role: 'status' }), ahora = h('p', { class: 'fich__ahora' });
    const filtros = h('div', { class: 'fich__clases', role: 'group', 'aria-label': t('filtrosAria') });
    const solo = h('input', { type: 'checkbox', onchange: () => { est.solo = solo.checked; pintar(); } });
    const zonas = h('div', { class: 'fich__zonas' });
    const leyenda = h('p', { class: 'fich__leyenda' }, ['esta', 'nuevo', 'falta'].map(k => h('span', null, icono(k, 'fich__' + k), t(k))));
    const rollo = h('div', { class: 'fich__rollo' },
      h('div', { class: 'fich__cabeza' }, h('div', null, cifra, ahora), h('label', { class: 'fich__solo' }, solo, t('soloAhora'))), filtros, leyenda, zonas);
    const ficha = crearFicha({ datos, momento: () => est.momento, elegir, abrir, cambiarMomento });
    const el = h('section', { class: 'fich', 'aria-label': t('aria') }, rollo, ficha.el);

    const presencia = e => presenciaEn(e, est.momento);
    const enlacesDe = r => datos.relaciones[est.momento].filter(a => a.de === r || a.a === r);
    const pasa = e => (!est.clase || e.clase === est.clase) && (!est.solo || presencia(e) !== 'falta') && (!est.busca || texto.get(e).includes(est.busca));

    // en cada carpeta: su guía, sus ficheros y después sus subcarpetas, con todo lo que cuelga de ellas
    function enOrden(padre, lista) {
      const hijas = lista.filter(e => e.ruta !== padre && e.ruta.startsWith(padre) && !e.ruta.slice(padre.length).replace(/\/$/, '').includes('/'));
      const peso = e => (esDir(e) ? 2 : /(^|\/)README\.md$/.test(e.ruta) ? 0 : 1);
      return hijas.sort((a, b) => peso(a) - peso(b)).flatMap(e => [e, ...(esDir(e) ? enOrden(e.ruta, lista) : [])]);
    }
    function fila(e, base, unidos) {
      const p = presencia(e), nombre = e.ruta.replace(/\/$/, '').split('/').pop() + (esDir(e) ? '/' : '');
      const hondo = e.ruta.slice(base.length).replace(/\/$/, '').split('/').length - 1;
      return h('li', null, h('button', {
        type: 'button', 'data-ruta': e.ruta, 'data-hondo': String(Math.min(hondo, 3)), title: e.ruta, 'aria-pressed': String(est.ruta === e.ruta),
        class: 'fich__fila' + (esDir(e) ? ' fich__fila--dir' : '') + ' es-' + p + (unidos.has(e.ruta) ? ' fich__fila--unida' : ''), onclick: () => elegir(est.ruta === e.ruta ? null : e.ruta)
      }, marca(e.clase), h('span', { class: 'fich__txt' }, h('code', null, nombre), ' ', h('span', { class: 'fich__breve' }, e.breve)),
      unidos.has(e.ruta) ? h('span', { class: 'fich__unida', title: t('relacionado') }, icono('enlace')) : null,
      h('span', { class: 'fich__estado', title: t(p) }, icono(p, 'fich__' + p), h('span', { class: 'fich__oculto' }, t('clase-' + e.clase) + ' · ' + t(p)))));
    }
    function pintarZonas() {
      const vistas = E.filter(pasa), unidos = new Set(est.ruta ? enlacesDe(est.ruta).flatMap(a => [a.de, a.a]).filter(r => r !== est.ruta) : []);
      zonas.replaceChildren(...datos.zonas.map(z => {
        const de = vistas.filter(e => e.zona === z.id && e.ruta !== z.id), propia = porRuta.get(z.id);
        if (!de.length && !(propia && vistas.includes(propia))) return null;
        // un filtro puede quitar la carpeta y dejar su fichero: se conserva la carpeta para saber dónde está
        const lista = [...new Set([...de, ...E.filter(c => c.zona === z.id && c.ruta !== z.id && esDir(c) && de.some(e => e.ruta.startsWith(c.ruta)))])];
        const grupos = [[]];
        for (const e of enOrden(z.id, lista.sort((a, b) => (a.ruta < b.ruta ? -1 : 1)))) {
          if (esDir(e) && !e.ruta.slice(z.id.length).replace(/\/$/, '').includes('/')) grupos.push([]);
          grupos[grupos.length - 1].push(e);
        }
        const n = E.filter(e => e.zona === z.id && pasa(e)).length;
        const rotulo = [icono(z.id ? 'carpeta' : 'raiz'), h('code', null, z.id || t('raiz')), h('span', { class: 'fich__cuantas' }, n === 1 ? t('unaRuta') : t('nRutas', { n }))];
        return h('article', { class: 'fich__zona fich__zona--' + z.color + (E.filter(e => e.zona === z.id).length > 30 ? ' fich__zona--ancha' : ''), 'data-zona': z.id || '/' },
          h('h3', null, propia ? h('button', { type: 'button', 'data-ruta': z.id, 'aria-pressed': String(est.ruta === z.id), title: z.id, onclick: () => elegir(est.ruta === z.id ? null : z.id) }, rotulo) : h('span', null, rotulo)),
          h('p', null, z.sobre), h('div', { class: 'fich__grupos' }, grupos.filter(g => g.length).map(g => h('ul', null, g.map(e => fila(e, z.id, unidos))))));
      }).filter(Boolean));
      if (!zonas.children.length) zonas.append(h('p', { class: 'fich__nada' }, t('nada') + ' ', h('button', { type: 'button', onclick: () => { est.clase = null; est.solo = solo.checked = false; est.busca = ''; pintar(true); } }, t('quitar'))));
      return vistas.length;
    }
    function pintarFicha() { ficha.pintar(est.ruta); el.classList.toggle('fich--con-ficha', !!est.ruta); }
    function pintar(limpiaBusca) {
      const carpetas = E.filter(esDir).length, sinClase = E.filter(e => (!est.solo || presencia(e) !== 'falta') && (!est.busca || texto.get(e).includes(est.busca)));
      const chip = (c, n) => h('button', { type: 'button', 'data-clase': c || 'todas', 'aria-pressed': String(est.clase === c), onclick: () => { est.clase = est.clase === c ? null : c; pintar(); } },
        h('span', { class: 'fich__clase' }, c ? marca(c) : null, c ? t('clase-' + c) : t('todas'), ' ', h('b', null, String(n))), h('small', null, c ? t('clase-' + c + 'D') : t('todasD')));
      filtros.replaceChildren(chip(null, sinClase.length), ...CLASES.map(c => chip(c, sinClase.filter(e => e.clase === c).length)));
      const n = pintarZonas(), hay = E.filter(e => presencia(e) !== 'falta').length, ejemplo = E.filter(e => presencia(e) !== 'falta' && !e.sinMuestra).length;
      cifra.textContent = n === E.length ? t('total', { rutas: n, ficheros: n - carpetas, carpetas }) : t('parcial', { n, total: E.length });
      ahora.textContent = est.momento === 'inicio' ? t('ahoraInicio', { n: hay, ejemplo }) : t('ahoraCambio', { n: hay, ejemplo, nuevas: E.filter(e => presencia(e) === 'nuevo').length });
      leyenda.children[1].hidden = est.momento === 'inicio';
      pintarFicha();
      if (lista) alPintar({ limpiaBusca: !!limpiaBusca });
    }
    function elegir(ruta, enfocar) {
      const antes = document.activeElement, conFoco = antes && el.contains(antes) ? antes.getAttribute('data-ruta') || est.ruta : null;
      est.ruta = ruta && porRuta.has(ruta) ? ruta : null;
      // si un filtro esconde lo que se elige desde la ficha, se quita para poder verlo en su sitio
      if (est.ruta && !pasa(porRuta.get(est.ruta))) { est.clase = null; est.solo = solo.checked = false; est.busca = ''; pintar(true); } else { pintarZonas(); pintarFicha(); }
      const b = boton(est.ruta || conFoco);
      if (b && (enfocar || conFoco !== null)) { b.focus({ preventScroll: true }); if (enfocar) acercar(b); }
    }
    const boton = r => Array.from(zonas.querySelectorAll('[data-ruta]')).find(b => b.getAttribute('data-ruta') === r);
    function acercar(b) { const a = b.getBoundingClientRect(), c = rollo.getBoundingClientRect(); if (a.top < c.top || a.bottom > c.bottom) rollo.scrollTop += a.top - c.top - c.height / 3; }
    el.addEventListener('keydown', ev => { if (ev.key === 'Escape' && est.ruta) { ev.stopPropagation(); elegir(null); } });
    pintar(); lista = true;
    return {
      el, elegida: () => est.ruta,
      momento(m) { if (m !== est.momento) { est.momento = m; pintar(); } },
      buscar(q) { est.busca = norm(q.trim()); pintar(); rollo.scrollTop = 0; },
      elegir: r => elegir(r, true)
    };
  };
})();
