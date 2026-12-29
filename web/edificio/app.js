// Catálogo: edificio de capacidades. Lógica de la interfaz, rutas e idioma.
// Lee directamente el índice catalogo.json (formato catalogo-agentico/1). Lo carga cargar.js y llama a
// window.arrancaCatalogo(catalogo). La misma página sirve el catálogo del libro (id «general») y el del equipo.
(function () {
  'use strict';

  window.arrancaCatalogo = function (C) {
    const COL = { P: '#126b33', S: '#7a4fc0', H: '#a64b17', ADR: '#1f4f8a', R: '#126b33', V: '#18202c' };
    const VERJAS = window.PETICION_INICIAL || null;   // la petición inicial, con las verjas dentro
    if (VERJAS && VERJAS.colores) C.dimensiones.forEach(d => { if (VERJAS.colores[d.id]) d.color = VERJAS.colores[d.id]; });
    // Las verjas van dentro de la petición inicial: sus frases se suman a las de siempre y sus capacidades quedan pedidas.
    if (VERJAS) for (const [id, frase] of Object.entries(VERJAS.frases)) {
      const c = C.capacidades.find(x => x.id === id); if (!c || (c.arranque || []).length) continue;
      const n = C.arranque.frases.push(frase); if (C.arranque.frasesEn) C.arranque.frasesEn.push(VERJAS.frasesEn[id] || frase);
      c.arranque = [n]; c.deVerjas = true;      // rayo y texto en negro
    }
    // Las piezas propuestas (sin revisar) se dibujan con el mismo color, aclarado.
    const aclara = hex => {
      const n = parseInt(hex.slice(1), 16), c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => Math.round(v + (255 - v) * 0.6));
      return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
    };
    const COLORES = Object.assign({ Pp: aclara(COL.P), Sp: aclara(COL.S), Hp: aclara(COL.H), ADRp: aclara(COL.ADR) }, COL);
    const ES_EQUIPO = C.id === 'equipo';
    const PREF = ES_EQUIPO ? 'e_' : 'g_';
    // Destinos hacia la otra pieza: los define cargar.js (no dependen de los datos del catálogo).
    const casa = window.CASA_CATALOGO[ES_EQUIPO ? 'equipo' : 'general'];
    const CON_FICHA = new Set(window.GLOSARIO || []), enGlosario = c => CON_FICHA.has(c.id);   // términos explicados en el glosario
    const CIFRAS = VERJAS ? { ...C.cifras, enElArranque: C.capacidades.filter(c => (c.arranque || []).length).length } : C.cifras;

    // ---------- idioma ----------
    let L = window.idiomaInicial();
    const T = (k, v) => {
      let s = (window.I18N[L] && window.I18N[L][k]);
      if (s === undefined) s = window.I18N.es[k];
      if (v && typeof s === 'string') s = s.replace(/\{(\w+)\}/g, (_, n) => v[n] !== undefined ? v[n] : '');
      return s;
    };
    // Texto que cambia según el catálogo (libro o equipo): en i18n.js lleva el prefijo g_ o e_.
    const TC = (k, v) => T(PREF + k, v);
    const tx = o => o && typeof o === 'object' ? (o[L] || o.es) : o;
    // Texto de una pieza: en inglés, su traducción si la hay (catalogo-en.json); si no, el original en castellano.
    const cont = p => (L === 'en' && p.contenidoEn) || p.contenido;
    // Solo para leerla mejor: la petición se enseña con una frase por bloque. Cada bloque conserva su espacio final, así que
    // el texto de la caja sigue siendo el original, letra a letra, y el que se copia también.
    const enFrases = t => String(t || '').replace(/([.?!][»”"')]?\s+)(?=[A-ZÁÉÍÓÚÑ¿¡«“])/g, '$1\u0001').split('\u0001').filter(Boolean);
    const notaTraduccion = p => L === 'en' && p.contenido ? h('p', { class: 'nota-traduccion' }, T(p.contenidoEn ? 'translatedFrom' : 'notTranslated')) : null;
    const grupoTx = g => (L === 'en' && GRUPOS_EN.get(g)) || g;
    const num = n => n.toLocaleString(L === 'en' ? 'en-GB' : 'es-ES');
    const fechaLarga = iso => {
      const d = new Date(iso + 'T12:00:00');
      return isNaN(d) ? iso : d.toLocaleDateString(L === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
    };

    // ---------- datos ----------
    const CAPS = new Map(C.capacidades.map(c => [c.id, c]));
    const PZ = new Map(C.piezas.map(p => [p.id, p]));
    const piezaInicio = PZ.get('P-142');
    const ITER_EN = new Map((C.cambios || []).filter(x => x.iteracionEn).map(x => [x.iteracion, x.iteracionEn]));
    const GRUPOS_EN = new Map(C.piezas.filter(p => p.grupoEn).map(p => [p.grupo, p.grupoEn]));
    // Las frases de la petición de arranque: en inglés, su traducción si la hay.
    const FRASES = (L === 'en' && C.arranque.frasesEn) || C.arranque.frases;
    const DIM = new Map(C.dimensiones.map(d => [d.id, d]));
    const ALIAS_CAP = new Map(), ALIAS_PZ = new Map();
    for (const c of C.capacidades) for (const a of c.alias || []) ALIAS_CAP.set(a, c.id);
    for (const p of C.piezas) for (const a of p.alias || []) ALIAS_PZ.set(a, p.id);
    const BASE = C.plantaBaja;
    const proyecto = C.dimensiones.filter(d => d.grupo === 'proyecto');
    const oficio = C.dimensiones.filter(d => d.grupo === 'oficio');
    const LETRA = { peticion: 'P', skill: 'S', hook: 'H', adr: 'ADR' };
    const RUTA_TIPO = { P: 'p', S: 's', H: 'h', ADR: 'p' };
    const esArranque = p => /^(arranque|inicial)/.test(p.papel || '') || p.id === C.arranque.pieza;
    const piezasDe = ids => (ids || []).map(id => PZ.get(id)).filter(Boolean);
    const capsDe = ids => (ids || []).map(id => CAPS.get(id)).filter(Boolean);
    const conf = c => piezasDe(c.piezas);
    const prop = c => piezasDe(c.piezasPropuestas);
    const estadoCap = c => (c.piezas || []).length ? 'con' : (c.piezasPropuestas || []).length ? 'prop' : 'hueco';
    const enArranque = c => (c.arranque || []).length > 0;
    const listaTipo = t => C.piezas.filter(p => p.tipo === t && !esArranque(p));
    const esPropiaPieza = p => p.origen === 'equipo';
    const esPropiaCap = c => c.origen === 'equipo' || conf(c).concat(prop(c)).some(esPropiaPieza);
    const dimDePieza = p => {
      const id = (p.capacidades || [])[0] || (p.capacidadesPropuestas || [])[0];
      return id && CAPS.get(id) ? CAPS.get(id).dimension : null;
    };
    const textoPieza = p => p.id === 'P-143' ? T('existingTitle') : p.id === 'P-000' ? T('bookPrompt') : tx(p.titulo) || p.id;
    const propuesta = p => p.estado === 'propuesta';
    let soloPropio = false;
    // Las capacidades de una planta, en el orden en que se dibujan: con pieza, con propuesta y huecos.
    const ordenadas = d => {
      const rango = c => ({ con: 0, prop: 1, hueco: 2 })[estadoCap(c)];
      return capsDe(d.capacidades).slice().sort((a, b) => rango(a) - rango(b) || (rango(a) === 0 ? conf(b).length - conf(a).length : 0));
    };
    // Lo que cuentan las cifras de la portada: peticiones, skills y hooks, sin la petición de arranque.
    const TRES = ['P', 'S', 'H'];
    // Una edición sin ADR propios enseña en esa casilla las decisiones de hardMent, que se leen en su página: no son piezas
    // del catálogo, no se dibujan en el edificio y no heredan al proyecto de quien lee.
    const APARTE = !CIFRAS.adr && window.DECISIONES || null;
    const paginaDecisiones = () => '/conocimiento-agentico/arquitectura.html?lang=' + L;
    const CON_COLOR = APARTE ? TRES : [...TRES, 'ADR'];   // las cifras que dejan en color solo su tipo de pieza
    const sueltas = C.piezas.filter(p => !esArranque(p) && TRES.includes(LETRA[p.tipo]));
    // Lo que se dibuja: lo anterior y los ADR. Un ADR es una decisión registrada: no entra en las cifras de piezas
    // que se copian, pero cubre capacidades y ocupa su sitio en el edificio.
    const DIBUJADOS = ['ADR', 'P', 'S', 'H'];
    const dibujadas = C.piezas.filter(p => !esArranque(p) && DIBUJADOS.includes(LETRA[p.tipo]));
    const esADR = p => p.tipo === 'adr';
    const capsDePieza = p => [...(p.capacidades || []), ...(p.capacidadesPropuestas || [])].filter(id => CAPS.has(id));
    const capsDeTipo = t => new Set(dibujadas.filter(p => LETRA[p.tipo] === t).flatMap(capsDePieza));
    const capsArranque = () => new Set(C.capacidades.filter(enArranque).map(c => c.id));
    const valladas = () => VERJAS ? Object.keys(VERJAS.valla).filter(id => CAPS.has(id)) : [];
    // Sin pieza propia, pero la trae la petición de arranque: cuenta como hueco (las cifras no cambian), pero la ficha
    // no lo llama así, porque quien la lee ya tiene con qué cubrirla.
    const soloEnArranque = c => estadoCap(c) === 'hueco' && enArranque(c);
    // Para quien ya tiene una aplicación: el grupo de peticiones del libro para proyectos que ya existen, en el orden
    // del catálogo. El libro no dice en qué orden usarlas, y la página tampoco lo dice.
    const GRUPO_EXISTE = 'Peticiones para trabajar con proyectos que ya existen';
    const deExiste = C.piezas.filter(p => p.grupo === GRUPO_EXISTE && p.tipo === 'peticion' && !esArranque(p));
    // Definiciones literales del glosario del libro (págs. 501 y 494).
    const GLOSARIO = [['skill', 'glossarySkill', 501], ['hook', 'glossaryHook', 494]];
    const REDUCIDO = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const CON_RATON = window.matchMedia('(hover: hover)').matches;

    // Las seis cifras: cada una se dibuja junto a un ejemplar de lo que cuenta y es un botón que desmonta el edificio.
    const CLAVES = [
      { k: 'cap', t: 'statCap', n: CIFRAS.capacidades, color: null, lee: 'readCap', eco: 'ecoCap' },
      { k: 'dim', t: 'statDim', n: CIFRAS.dimensiones, color: null, lee: 'readDim', eco: 'ecoDim' },
      { k: 'P', t: 'statP', n: CIFRAS.peticiones, color: COL.P, lee: 'readP', eco: 'ecoP' },
      { k: 'S', t: 'statS', n: CIFRAS.skills, color: COL.S, lee: 'readS', eco: 'ecoS' },
      { k: 'H', t: 'statH', n: CIFRAS.hooks, color: COL.H, lee: 'readH', eco: 'ecoH' },
      APARTE ? { k: 'ADR', t: 'statADRaparte', n: APARTE.total, color: COL.ADR, lee: 'readADRaparte', eco: 'ecoADR0', aparte: true }
        : { k: 'ADR', t: 'statADR', n: CIFRAS.adr || 0, color: COL.ADR, lee: 'readADR', eco: CIFRAS.adr ? 'ecoADR' : 'ecoADR0' },
      { k: 'R', t: 'statR', n: CIFRAS.enElArranque, color: COL.R, lee: 'readR', eco: 'ecoR' }
    ];
    if (VERJAS) CLAVES.push({ k: 'V', t: 'statV', n: valladas().length, color: 'var(--cat-prueba)', lee: 'readV', eco: 'ecoV' });
    const CLAVE = new Map(CLAVES.map(c => [c.k, c]));
    const TIPO_TXT = { P: 'prompt', S: 'skill', H: 'hook', ADR: 'adrKind' };
    // El desglose de cada cifra, contado en los datos: [muestra, texto, cuántas]. Las filas a cero no salen.
    // Las filas sin muestra no son sumandos de la cifra, sino un dato más sobre ella: van aparte.
    function desgloseDe(k) {
      const de = t => sueltas.filter(p => LETRA[p.tipo] === t);
      const props = t => de(t).filter(propuesta).length;
      const piezas = (t, m, fem) => [[m, PREF + (fem ? 'dPubF' : 'dPubM'), de(t).length - props(t)], [m + 'p', fem ? 'dPropF' : 'dPropM', props(t)]];
      const dims = caps => new Set([...caps].map(id => CAPS.get(id).dimension)).size;
      const cuantas = e => C.capacidades.filter(c => estadoCap(c) === e).length;
      if (k === 'cap') return [['losa', 'dCon', cuantas('con')], ['losa-prop', 'dProp', cuantas('prop')], ['contorno', 'dHueco', cuantas('hueco')]];
      if (k === 'dim') return [['bandeja', 'dProy', proyecto.length], ['fondo', 'dOfi', oficio.length]];
      if (k === 'P') return [...piezas('P', 'p', true), [null, 'dMulti', de('P').filter(p => capsDePieza(p).length > 1).length]];
      if (k === 'S') return piezas('S', 's', false);
      if (k === 'ADR') {
        const a = dibujadas.filter(esADR), d = p => p.decision || {};
        return [[null, 'dAdrVig', a.filter(p => d(p).estado === 'vigente' && !d(p).excepcionDe).length], [null, 'dAdrExc', a.filter(p => d(p).estado === 'vigente' && d(p).excepcionDe).length], [null, 'dAdrSus', a.filter(p => d(p).estado === 'sustituida').length]];
      }
      if (k === 'V') { const v = Object.values(VERJAS.valla); return [['valla', 'dVLocal', v.filter(x => x === 'local').length], ['valla-abierta', 'dVRemota', v.filter(x => x === 'remota').length]]; }
      if (k === 'H') return [...piezas('H', 'h', false), [null, 'dCapsH', capsDeTipo('H').size], [null, 'dDimsH', dims(capsDeTipo('H'))]];
      const arr = C.capacidades.filter(enArranque);
      return [[null, 'dDimsR', dims(arr.map(c => c.id))], [null, 'dSolas', arr.filter(c => estadoCap(c) === 'hueco').length]];
    }

    // ---------- utilidades DOM ----------
    const $ = s => document.querySelector(s);
    function h(tag, at, ...hijos) {
      const el = document.createElement(tag);
      for (const [k, v] of Object.entries(at || {})) {
        if (v === null || v === undefined || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'color') el.style.setProperty('--c', v);
        else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? '' : v);
      }
      for (const c of hijos.flat(Infinity)) if (c !== null && c !== undefined && c !== false) el.append(c.nodeType ? c : String(c));
      return el;
    }
    const enlace = (ruta, ...hijos) => h('a', { href: '#/' + ruta }, ...hijos);
    // Los textos marcan la negrita con <strong>; se montan con nodos, sin escribir HTML como texto.
    const conNegritas = frase => String(frase).split(/<\/?strong>/).map((trozo, i) => i % 2 ? h('strong', {}, trozo) : trozo);

    function aviso(t) {
      const a = $('[data-aviso]'); a.textContent = t; a.hidden = false;
      clearTimeout(aviso.t); aviso.t = setTimeout(() => { a.hidden = true; }, 2600);
    }
    async function copia(texto, msg) {
      try { await navigator.clipboard.writeText(texto); aviso(msg || T('copied')); }
      catch (e) {
        const ta = h('textarea', { class: 'oculto' }); ta.value = texto; document.body.append(ta); ta.select();
        try { document.execCommand('copy'); aviso(msg || T('copied')); } catch (e2) { aviso(T('copyFail')); }
        ta.remove();
      }
    }
    const botonCopiar = (texto, msg) => h('button', { type: 'button', class: 'copiar', onclick: () => copia(texto, msg) }, T('copy'));

    // ---------- modelo de la escena ----------
    function bloquesDe(d) {
      return ordenadas(d).map(c => {
        const k = conf(c), q = prop(c);
        const segs = [];
        for (const t of DIBUJADOS) segs.push(...k.filter(p => LETRA[p.tipo] === t).map(() => t));
        for (const t of DIBUJADOS) segs.push(...q.filter(p => LETRA[p.tipo] === t).map(() => t + 'p'));
        return { id: c.id, nombre: tx(c.nombre), arranque: enArranque(c), segs };
      });
    }
    function modeloEscena() {
      const plantas = [];
      for (const d of oficio) plantas.push({ id: d.id, tipo: 'oficio', color: d.color, etiqueta: tx(d.nombre), bloques: bloquesDe(d) });
      plantas.push({ id: BASE.id, tipo: 'base', color: BASE.color, etiqueta: tx(BASE.nombre), bloques: [], modulos: BASE.piezas.map(tx) });
      for (const d of proyecto) plantas.push({ id: d.id, tipo: 'proyecto', color: d.color, etiqueta: tx(d.nombre), bloques: bloquesDe(d) });
      return { plantas };
    }

    // El despiece: las mismas plantas, capacidades y piezas, una unidad por cada cosa contada. Cada pieza se dibuja
    // una sola vez, sobre la primera capacidad que cubre («casa»); en las demás deja una marca («anclas»).
    function modeloDespiece() {
      const casaDe = new Map();
      const piezas = dibujadas.map(p => {
        const ids = capsDePieza(p);
        casaDe.set(p.id, ids[0]);
        return { id: p.id, tipo: LETRA[p.tipo], prop: propuesta(p), casa: ids[0], otras: ids.slice(1) };
      }).filter(p => p.casa);
      const bandejas = C.dimensiones.map(d => ({
        id: d.id, grupo: d.grupo, color: d.color, nombre: tx(d.nombre),
        losas: ordenadas(d).map(c => {
          const todas = conf(c).concat(prop(c)).filter(p => !esArranque(p) && DIBUJADOS.includes(LETRA[p.tipo]));
          const tipos = {}; todas.forEach(p => { tipos[LETRA[p.tipo]] = true; });
          return {
            id: c.id, estado: estadoCap(c), arranque: enArranque(c) && !c.deVerjas, tipos,
            npiezas: todas.filter(p => casaDe.get(p.id) === c.id).length,
            anclas: todas.filter(p => casaDe.get(p.id) !== c.id).map(p => ({ tipo: LETRA[p.tipo], prop: propuesta(p) }))
          };
        })
      }));
      return { bandejas, piezas, arranque: { caps: C.capacidades.filter(c => enArranque(c) && !c.deVerjas).map(c => c.id) },
        verjas: VERJAS ? { pide: C.capacidades.filter(c => c.deVerjas).map(c => c.id), valla: VERJAS.valla } : null };
    }

    const escena = window.Escena($('[data-lienzo]'), { colores: COLORES });
    const despiece = window.Despiece($('[data-despiece]'), { colores: COL, reducido: REDUCIDO });
    const cajaLienzo = $('[data-lienzo-caja]');
    let vista = 'edificio';              // edificio | planta | plano | despiece
    let ruta = { tipo: 'inicio' };
    let reintento = null;                // segundo intento de bajar hasta la ficha en móvil (se cancela al navegar)
    let busqueda = '';
    let fijada = null;                   // cifra pulsada: manda mientras se ve el despiece
    let pasajera = null;                 // cifra bajo el ratón o con el foco del teclado
    let resRuta = null;                  // capacidades que resalta la ruta o la búsqueda
    let contando = false, enVuelo = false, montando = false, cuentaViva = null, espera = null, sepPuesta = null;
    const botones = new Map();
    const enDespiece = () => vista === 'despiece';
    // con una cifra elegida manda ella: pasar el ratón por las demás no cambia el dibujo
    const activa = () => (enDespiece() && fijada) || pasajera;
    // En la portada (sin ficha abierta ni búsqueda) la ficha explica la cifra señalada y el edificio responde.
    const enPortada = () => ruta.tipo === 'inicio' && !busqueda.trim();

    // ---------- textos fijos ----------
    function ponEnlaces() {
      // La zona local trae las dos variantes (libro y equipo); se enseña la que toca.
      document.querySelectorAll('[data-solo]').forEach(e => { e.hidden = e.getAttribute('data-solo') !== (ES_EQUIPO ? 'equipo' : 'libro'); });
      // Los destinos ya están en el HTML; aquí se les pone el idioma actual (la misma función que usa cargar.js).
      window.ponEnlaces(ES_EQUIPO);
    }
    // La edición inglesa del libro, para la franja de compra en inglés (el catálogo sellado solo trae la castellana).
    const COMPRA_EN = {
      leanpub: 'https://leanpub.com/agentic-specification-driven-software-development',
      'amazon-papel': 'https://www.amazon.es/dp/B0HSTRL7N9',
      'amazon-kindle': 'https://www.amazon.es/dp/B0H3C7D5GD',
    };
    function pintaFranja() {
      $('[data-franja-texto]').textContent = T('bookStrip', { autor: C.procedencia.libro.autor });
      $('[data-compra]').replaceChildren(...(C.procedencia.compra || []).map(c =>
        h('li', {}, h('a', { href: (L === 'en' && COMPRA_EN[c.id]) || c.url, rel: 'noopener' }, tx(c.formato)))));
      $('[data-franja]').hidden = false;
    }
    function pintaEquipo() {
      $('[data-equipo]').hidden = !ES_EQUIPO;
      if (!ES_EQUIPO) return;
      $('[data-equipo-base]').textContent = (C.base ? T('baseLine', { v: C.base.version }) : '') + ' ' + T('ownCount', { n: num(CIFRAS.propias) });
      const igual = $('[data-equipo-igual]');
      igual.hidden = CIFRAS.propias !== 0;
      igual.textContent = T('sameAsBook');
    }
    function pintaFijos() {
      document.documentElement.lang = L;
      document.title = TC('pageTitle');
      document.querySelectorAll('[data-t]').forEach(el => { el.textContent = T(el.getAttribute('data-t')); });
      document.querySelectorAll('[data-tc]').forEach(el => { el.textContent = TC(el.getAttribute('data-tc')); });
      document.querySelectorAll('[data-t-label]').forEach(el => { el.setAttribute('aria-label', T(el.getAttribute('data-t-label'))); el.title = T(el.getAttribute('data-t-label')); });
      $('[data-buscar]').placeholder = T('searchPh');
      $('[data-lienzo]').setAttribute('aria-label', T('canvasLabel'));
      const av = $('[data-aviso-idioma]'); av.textContent = T('contentLang'); av.hidden = !T('contentLang');
      $('[data-pie]').textContent = TC('footer', { v: C.version, fecha: fechaLarga(C.fecha) });
      ponEnlaces(); pintaFranja(); pintaEquipo();
      $('[data-despiece]').setAttribute('aria-label', T('despieceLabel'));
      pintaCifras();
      pintaLeyenda();
      pintaCarril();
      escena.modelo(modeloEscena());
      despiece.textos({ arranque: T('startSheet'), });
      despiece.datos(modeloDespiece());
    }
    let ordenBandejas = [];              // en qué orden numera el despiece sus bandejas, cuando no caben los nombres
    function pintaLeyenda() {
      const fila = (m, t, ayuda) => h('li', { title: ayuda ? `${T('glossaryFrom')}: ${ayuda}` : null }, h('span', { class: 'mu mu--' + m }), t);
      const planta = (id, i) => { const d = C.dimensiones.find(x => x.id === id); return d ? h('li', { class: 'leyenda__dim' }, h('a', { href: '#/d/' + id, color: d.color }, h('b', {}, String(i + 1)), tx(d.nombre))) : null; };
      $('[data-leyenda]').replaceChildren(...((enDespiece() ? [
        ...ordenBandejas.map(planta),
        fila('losa', T('legendTile', { n: num(CIFRAS.conPieza) })), fila('losa-prop', T('legendTileProp', { n: num(CIFRAS.conPiezaPropuesta) })), fila('contorno', T('legendOutline', { n: num(CIFRAS.sinPieza) })),
        fila('p', T('legendSheet')), fila('s', T('legendBook')), fila('h', T('legendHook')), CIFRAS.adr ? fila('adr', T('legendPlate')) : null, fila('pp', T('legendLight')), fila('arranque', T('legendStart')),
        ...(VERJAS ? [fila('arranque2', T('legendAsked2')), fila('valla', T('legendFence')), fila('valla-abierta', T('legendFenceOpen'))] : [])
      ] : [
        fila('p', T('legendP')), fila('s', T('legendS'), T('glossarySkill')), fila('h', T('legendH'), T('glossaryHook')), CIFRAS.adr ? fila('adr', T('legendADRon')) : null,
        fila('con', T('legendWith', { n: num(CIFRAS.conPieza) })), fila('propuesta', T('legendProposed', { n: num(CIFRAS.conPiezaPropuesta) })),
        fila('hueco', T('legendGap', { n: num(CIFRAS.sinPieza) })), fila('arranque', T('legendStart'))
      ]).filter(Boolean)));
    }

    // ---------- las seis cifras ----------
    function pintaCifras() {
      botones.clear();
      $('[data-cifras]').replaceChildren(...CLAVES.map(c => {
        const b = h(c.aparte ? 'a' : 'button', {
          ...(c.aparte ? { href: paginaDecisiones() } : { type: 'button', 'aria-pressed': 'false', onclick: () => pulsa(c.k) }),
          class: 'cifra', color: c.color, 'data-clave': c.k, 'aria-label': `${num(c.n)} ${T(c.t)}`,
          onmouseenter: () => { if (CON_RATON) senala(c.k); }, onmouseleave: () => { if (CON_RATON) senala(null); },
          onfocus: e => { if (e.target.matches && e.target.matches(':focus-visible')) senala(c.k); }, onblur: () => { if (pasajera === c.k) senala(null); }
        },
          h('canvas', { class: 'cifra__dibujo', 'aria-hidden': 'true' }),
          h('span', { class: 'cifra__n', 'aria-hidden': 'true' }, num(c.n)),
          h('span', { class: 'cifra__t', 'aria-hidden': 'true' }, T(c.t)));
        botones.set(c.k, b);
        return h('li', {}, b);
      }));
      dibujaMuestras();
    }
    function dibujaMuestras() {
      botones.forEach((b, k) => window.Despiece.muestra(b.querySelector('.cifra__dibujo'), k, COL));
      document.querySelectorAll('.lectura__dibujo').forEach(c => window.Despiece.muestra(c, c.getAttribute('data-clave'), COL));
    }
    const numeroDe = k => botones.get(k) && botones.get(k).querySelector('.cifra__n');
    function ponFinales() { CLAVES.forEach(c => { const n = numeroDe(c.k); if (n) { n.textContent = num(c.n); n.style.minWidth = ''; } }); }
    function ponCeros() { CLAVES.filter(c => !c.aparte).forEach(c => { const n = numeroDe(c.k); if (n) { n.style.minWidth = n.offsetWidth + 'px'; n.textContent = '0'; } }); }
    function senala(k) { if (pasajera === k) return; pasajera = k; refresca(true); }
    // Si la escena no cabe entera en la ventana, la página se mueve lo justo para verla completa.
    function aLaVista() {
      // la cabecera global pegajosa (la pone la web) publica su altura en --hm-envoltura-alto
      const cab = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hm-envoltura-alto')) || 0;
      const r = $('.escena').getBoundingClientRect();
      if (r.bottom <= window.innerHeight && r.top >= cab) return;
      const cabe = r.height + cab + 16 <= window.innerHeight;
      window.scrollTo({ top: window.scrollY + (cabe ? r.bottom - window.innerHeight + 8 : r.top - cab - 8), behavior: REDUCIDO ? 'auto' : 'smooth' });
    }
    function pulsa(k) {
      aLaVista();
      if (!CON_RATON) pasajera = null;
      if (busqueda.trim()) { busqueda = ''; $('[data-buscar]').value = ''; }
      const yaEstaba = enDespiece();
      fijada = k;                                             // pulsarla otra vez no la apaga: para eso está «Ver todo»
      if (ruta.tipo !== 'inicio') location.hash = '#/';       // la ficha vuelve a la portada, que explica la cifra
      if (yaEstaba) aplica(); else ponVista('despiece');
    }

    // ---------- vistas ----------
    const EDIFICIO_QUIETO = { vista: 'edificio', foco: null, sel: null, resaltados: null, soloTipo: null, unidades: false };
    // El edificio enseña lo que pide la ruta (planta, capacidad, resaltados) y, en la portada, responde a la cifra señalada.
    function ponEdificio() {
      const sep = Number($('[data-separacion]').value) || 2.8;
      let quiere = sep;
      if (enDespiece() || montando) escena.estado(EDIFICIO_QUIETO);
      else {
        const k = enPortada() ? activa() : null;
        let res = resRuta, soloTipo = null;
        if (CON_COLOR.includes(k)) { soloTipo = k; res = capsDeTipo(k); }
        else if (k === 'R') res = capsArranque();
        else if (k === 'V') res = new Set(valladas());
        else if (k === 'dim') quiere = Math.max(sep, 3.6);
        escena.estado({ vista, foco: ruta.dim || null, sel: ruta.tipo === 'cap' ? ruta.id : null, resaltados: res && res.size ? res : null, soloTipo, unidades: k === 'cap' });
      }
      if (sepPuesta !== null && sepPuesta !== quiere) escena.separacion(quiere);
      sepPuesta = quiere;
    }
    // El despiece enseña lo mismo: la planta y la capacidad elegidas, lo que resalta la ruta o la cifra señalada.
    function ponDespiece() {
      if (!enDespiece()) return;
      const arranque = ruta.tipo === 'arranque';
      despiece.bandeja(ruta.dim && ruta.dim !== BASE.id ? ruta.dim : null);
      despiece.elegido(ruta.tipo === 'cap' ? ruta.id : null);
      despiece.resaltados(enVuelo || arranque ? null : resRuta);
      despiece.foco(enVuelo ? null : arranque ? 'R' : resRuta || APARTE && activa() === 'ADR' ? null : activa());
    }
    function ponVista(v) {
      if (v === vista) return;
      if ((v === 'planta' || v === 'plano') && (!ruta.dim || enDespiece())) return;
      const antes = vista; vista = v;
      if (v === 'despiece') {
        clearTimeout(espera);
        montando = false; contando = enVuelo = !REDUCIDO; cuentaViva = null;
        if (contando) ponCeros();
        cajaLienzo.setAttribute('data-vista-activa', 'despiece');
        aLaVista();
        despiece.desmonta({ desdeCero: true, contar: contando, yaHecho: !contando });
      } else if (antes === 'despiece') {
        fijada = null; contando = enVuelo = false; ponFinales();
        despiece.foco(null); despiece.resaltados(null); despiece.bandeja(null); despiece.elegido(null);
        if (REDUCIDO) cajaLienzo.setAttribute('data-vista-activa', 'edificio');
        else { montando = true; despiece.monta(); }
      }
      pintaLeyenda();
      aplica();
    }
    despiece.on('montado', () => {
      if (enDespiece()) return;
      montando = false; cajaLienzo.setAttribute('data-vista-activa', 'edificio'); ponEdificio();
    });
    despiece.on('desmontado', () => { enVuelo = contando = false; ponFinales(); refresca(); });
    despiece.on('nombres', v => { ordenBandejas = v.orden; $('[data-leyenda]').setAttribute('data-nombres', v.modo); pintaLeyenda(); });
    despiece.on('cuenta', c => {
      if (!enDespiece() || c.fin) return;
      cuentaViva = c;
      CLAVES.filter(x => !x.aparte).forEach(x => { const n = numeroDe(x.k); if (n) n.textContent = num(Math.min(c[x.k], x.n)); });
      if (enVuelo) $('[data-eco]').textContent = T('ecoCounting', cuentaViva);
    });
    // Lo que cambia al señalar o fijar una cifra, sin tocar la ruta: los botones, el eco, el dibujo y la ficha de la portada.
    function refresca(conPausa) {
      const k = activa(), d = enDespiece();
      botones.forEach((b, clave) => { if (!CLAVE.get(clave).aparte) b.setAttribute('aria-pressed', String(d && fijada === clave)); b.className = 'cifra' + (k === clave ? ' es-activa' : ''); });
      $('[data-eco]').textContent = d
        ? (enVuelo ? T('ecoCounting', cuentaViva || { cap: 0, dim: 0, P: 0, S: 0, H: 0, R: 0, V: 0 }) : k === 'ADR' && !CIFRAS.adr ? T('ecoADR0', { n: num(CLAVE.get(k).n) }) : '')
        : k && enPortada() ? T(CLAVE.get(k).eco, { n: num(CLAVE.get(k).n) }) : '';
      ponDespiece();
      pintaPortada();
      clearTimeout(espera);
      if (d) return;
      if (conPausa && !REDUCIDO) espera = setTimeout(ponEdificio, 110); else ponEdificio();
    }

    // ---------- carril ----------
    function filaCarril(d, tipo) {
      const caps = d.capacidades ? capsDe(d.capacidades) : [];
      const con = caps.filter(c => estadoCap(c) === 'con').length, pr = caps.filter(c => estadoCap(c) === 'prop').length;
      const activo = (ruta.dim || null) === d.id;
      return h('li', {},
        h('a', {
          href: '#/d/' + d.id, class: 'carril__fila' + (activo ? ' es-activa' : '') + ' carril__fila--' + tipo, color: d.color, 'aria-current': activo ? 'true' : null,
          onmouseenter: () => { if (enDespiece() && tipo !== 'base') despiece.bandeja(d.id); },
          onmouseleave: () => { if (enDespiece()) despiece.bandeja(ruta.dim && ruta.dim !== BASE.id ? ruta.dim : null); }
        },
          h('span', { class: 'carril__nombre' }, tx(d.nombre)),
          tx(d.pregunta) ? h('span', { class: 'carril__pregunta' }, tx(d.pregunta)) : null,
          tipo === 'base'
            ? h('span', { class: 'carril__datos' }, T('railBase'))
            : h('span', { class: 'carril__datos' }, num(caps.length), ' · ', num(con), ' ', T('withPiece'), pr ? [' · ', num(pr), ' ', T('withProposed')] : null),
          tipo === 'base' ? null : h('span', { class: 'barra' }, h('span', { class: 'barra__con', 'data-ancho': caps.length ? con / caps.length : 0 }))));
    }
    // La portada y el panel comparten el mismo texto. Solo se muestra una acción de copia.
    function botonInicio() {
      return h('button', { type: 'button', class: 'copiar-breve', onclick: () => copia(cont(piezaInicio), T('copiedAll')) }, T('shortCopy'));
    }
    function pintaPrimerPaso() {
      const hueco = $('[data-primer-copiar]');
      if (hueco) hueco.replaceChildren(...(piezaInicio && !ES_EQUIPO && ruta.tipo !== 'arranque' ? [botonInicio()] : []));
    }
    function pintaCarril() {
      const c = $('[data-carril]');
      const plantaActual = ruta.dim === BASE.id ? BASE : DIM.get(ruta.dim);
      c.replaceChildren(
        h('h2', { id: 'carril-titulo', class: 'carril__titulo' }, T('railTitle')),
        h('button', { type: 'button', class: 'carril__selector', 'aria-controls': 'plantas', 'aria-expanded': 'false',
          onclick: e => {
            const boton = e.currentTarget;
            boton.setAttribute('aria-expanded', String(boton.getAttribute('aria-expanded') !== 'true'));
          }
        }, T('viewFloor'), plantaActual ? ' · ' + tx(plantaActual.nombre) : null),
        h('div', { id: 'plantas', class: 'carril__plantas' },
          h('p', { class: 'carril__grupo' }, T('railProject')),
          h('ol', { class: 'carril__lista' }, proyecto.slice().reverse().map(d => filaCarril(d, 'proyecto'))),
          h('p', { class: 'carril__grupo' }, T('baseWord')),
          h('ol', { class: 'carril__lista' }, filaCarril(Object.assign({ capacidades: null }, BASE), 'base')),
          h('p', { class: 'carril__grupo' }, T('railCraft')),
          h('ol', { class: 'carril__lista' }, oficio.slice().reverse().map(d => filaCarril(d, 'oficio')))),
        h('a', { href: '#/piezas', class: 'carril__todo' + (ruta.tipo === 'piezas' ? ' es-activa' : '') }, TC('railAll')),
        ...(ES_EQUIPO ? [h('a', { href: '#/cambios', class: 'carril__todo' + (ruta.tipo === 'cambios' ? ' es-activa' : '') }, T('changesLink'))] : []));
      c.querySelectorAll('[data-ancho]').forEach(b => { b.style.width = (Number(b.getAttribute('data-ancho')) * 100).toFixed(1) + '%'; });
    }

    // ---------- piezas ----------
    function chipPieza(p) {
      const l = LETRA[p.tipo] || 'P';
      return enlace(RUTA_TIPO[l] + '/' + p.id,
        h('span', { class: 'chip chip--' + l.toLowerCase() + (propuesta(p) ? ' chip--propuesta' : ''), title: textoPieza(p) + (propuesta(p) ? ' · ' + T('states')[p.estado] : '') }, p.id));
    }
    function chipPorId(id) {
      const p = PZ.get(id);
      return p ? chipPieza(p) : id;
    }
    // «Del libro» o «del equipo», y el estado. En el catálogo del equipo, lo que viene del libro enlaza con su ficha en el del libro.
    function insignias(p) {
      return h('p', { class: 'insignias' },
        ES_EQUIPO && p.origen === 'libro' && !(p.procedencia && p.procedencia.fuente === 'catalogo')
          ? h('a', { href: window.conIdioma(casa.otro + '#/' + RUTA_TIPO[LETRA[p.tipo] || 'P'] + '/' + p.id, L), class: 'insignia insignia--libro', title: T('seeInBook') }, T('origins').libro)
          : h('span', { class: 'insignia insignia--' + p.origen }, (p.procedencia && p.procedencia.fuente === 'catalogo' ? T('origins').catalogo : T('origins')[p.origen]) || p.origen),
        h('span', { class: 'insignia insignia--' + (propuesta(p) ? 'propuesta' : p.estado === 'aprobado-por-el-equipo' ? 'aprobado' : 'publicado') }, T('states')[p.estado] || p.estado));
    }
    // La ficha de la pieza: qué se gana con ella y qué cambia en un proyecto. Solo existe para las piezas del catálogo general.
    const enlaceFicha = p => ES_EQUIPO ? null : h('p', {}, h('a', { class: 'al-glosario', href: window.conIdioma(casa.fichas, L) + '#' + p.id }, T('readSheet')));
    function relaciones(p) {
      const rs = [...(p.relaciones || []), ...(p.relacionesInversas || [])];
      if (!rs.length) return null;
      return h('p', { class: 'relaciones' }, h('span', {}, T('relTitle'), ': '),
        rs.map((r, i) => [i ? '; ' : '', (T('relTypes')[r.tipo] || r.tipo) + ' ', chipPorId(r.pieza)]));
    }
    function procedencia(p) {
      const pr = p.procedencia || {};
      const partes = [];
      if (pr.fuente === 'equipo') partes.push(T('fromTeam', { it: (L === 'en' && ITER_EN.get(pr.iteracion)) || pr.iteracion || '', by: pr.aprobadoPor || '' }));
      else if (pr.fuente === 'catalogo') partes.push(T('fromCatalogue'));
      else partes.push(pr.pagina ? T('fromBook', { p: pr.pagina }) : T('fromBookNoPage'));
      partes.push(`${T('version')} ${p.version}`);
      if (p.versionAnterior) partes.push(T('prevVersion', { v: p.versionAnterior.version }));
      if (p.adapta) partes.push(T('adapts', { id: p.adapta }));
      return [h('p', { class: 'procedencia' }, h('span', {}, T('provenance'), ': '), partes.join(' · ')), reconocimiento(p)];
    }
    // A quién se le debe la idea de una pieza: quién la sugirió o en qué pieza de otra persona se inspira.
    function reconocimiento(p) {
      const tipos = T('creditTypes');
      const rs = Array.isArray(p.reconocimiento) ? p.reconocimiento.filter(r => r && typeof r.quien === 'string' && r.quien && typeof r.tipo === 'string' && Object.hasOwn(tipos, r.tipo)) : [];
      if (!rs.length) return null;
      return h('p', { class: 'procedencia reconocimiento' }, h('span', {}, T('credit'), ': '),
        rs.map((r, i) => [i ? '; ' : '', tipos[r.tipo] + ' ',
          /^https:\/\//.test(r.enlace || '') ? h('a', { href: r.enlace, rel: 'noopener nofollow', target: '_blank' }, r.quien) : r.quien,
          tx(r.que) ? ' (' + tx(r.que) + ')' : '']));
    }
    function cubre(p) {
      const k = capsDe(p.capacidades), q = capsDe(p.capacidadesPropuestas);
      const lista = caps => caps.map((c, i) => [i ? ', ' : '', enlace('c/' + c.id, tx(c.nombre))]);
      return [
        k.length ? h('p', { class: 'cubre' }, h('span', {}, T('usedIn'), ': '), lista(k)) : null,
        q.length ? h('p', { class: 'cubre cubre--propuesta' }, h('span', {}, T('usedInProposed'), ': '), lista(q)) : null
      ];
    }
    const avisoIncompleto = () => h('p', { class: 'aviso-incompleto' }, T('hookIncomplete'));
    const definicion = ([k, t, pg]) => [h('dt', {}, T(k), ' ', h('small', {}, T('glossaryPage', { p: pg }))), h('dd', {}, h('q', {}, T(t)))];
    // Qué es una skill y qué es un hook, con las palabras del glosario del libro.
    const glosario = (solo) => h('div', { class: 'glosario' },
      h('p', { class: 'glosario__de' }, solo ? T('glossaryFrom') : [T('glossaryTitle'), h('small', {}, ' · ', T('glossaryFrom'))]),
      h('dl', {}, GLOSARIO.filter(g => !solo || g[0] === solo).map(definicion)));

    const cajaPeticion = p => h('div', { class: 'caja-peticion' }, enFrases(cont(p)).map(f => h('span', { class: 'frase' }, f)));
    // En una capacidad la pieza va lo primero. Si su texto es largo se ve el principio, y un botón enseña el resto.
    function recortable(caja, texto) {
      if (texto.split('\n').reduce((n, l) => n + Math.max(1, Math.ceil(l.length / 90)), 0) <= 16) return caja;
      const boton = h('button', { type: 'button', class: 'enlace-boton enlace-boton--resto', 'aria-expanded': 'false' }, T('showWhole'));
      caja.classList.add('caja-recortable'); caja.classList.add('a-medias');
      boton.addEventListener('click', () => {
        const entero = caja.classList.contains('a-medias');
        caja.classList.toggle('a-medias', !entero);
        boton.textContent = T(entero ? 'showStart' : 'showWhole'); boton.setAttribute('aria-expanded', String(entero));
      });
      return [caja, boton];
    }
    function tarjetaPeticion(p, abierta, enCapacidad) {
      const pg = p.procedencia && p.procedencia.pagina;
      return h('article', { class: 'pieza pieza--p' + (propuesta(p) ? ' pieza--propuesta' : '') },
        h('header', { class: 'pieza__cab' },
          h('span', { class: 'pieza__tipo' }, T('prompt')),
          h('a', { href: '#/p/' + p.id, class: 'pieza__id' }, p.id),
          h('span', { class: 'pieza__meta' }, `${T('version')} ${p.version}`, pg ? ` · ${T('page')} ${pg}` : ''),
          botonCopiar(cont(p), T('copiedFull', { id: p.id, v: p.version }))),
        insignias(p),
        h('h4', { class: 'pieza__titulo' }, textoPieza(p)),
        enCapacidad ? recortable(cajaPeticion(p), cont(p)) : cajaPeticion(p),
        notaTraduccion(p),
        abierta ? [
          p.grupo ? h('p', { class: 'pieza__grupo' }, T('group'), ': ', grupoTx(p.grupo)) : null,
          enlaceFicha(p), procedencia(p), relaciones(p),
          p.versionAnterior ? h('details', { class: 'historial' }, h('summary', {}, T('history')),
            h('p', {}, T('changedFrom', { v: p.versionAnterior.version })),
            h('p', { class: 'huella' }, T('fingerprint'), ' ', h('code', {}, String(p.huella).replace('sha256:', '').slice(0, 16) + '…'))) : null,
          cubre(p)] : null);
    }
    function tarjetaSkill(p, abierta, enCapacidad) {
      let visible = !!abierta || !!enCapacidad;
      const pre = h('pre', { class: 'caja-skill' }, cont(p));
      pre.hidden = !visible;
      const boton = h('button', { type: 'button', class: 'enlace-boton', 'aria-expanded': String(visible) }, visible ? T('hideSkill') : T('showSkill'));
      boton.addEventListener('click', () => { visible = !visible; pre.hidden = !visible; boton.textContent = visible ? T('hideSkill') : T('showSkill'); boton.setAttribute('aria-expanded', String(visible)); });
      return h('article', { class: 'pieza pieza--s' + (propuesta(p) ? ' pieza--propuesta' : '') },
        h('header', { class: 'pieza__cab' },
          h('span', { class: 'pieza__tipo' }, T('skill')),
          h('a', { href: '#/s/' + p.id, class: 'pieza__id' }, p.id),
          h('span', { class: 'pieza__meta' }, `${T('version')} ${p.version}`),
          botonCopiar(cont(p), T('copiedFull', { id: p.id, v: p.version }))),
        insignias(p),
        h('p', { class: 'pieza__desc' }, tx(p.descripcion)),
        enCapacidad ? recortable(pre, cont(p)) : [boton, pre], notaTraduccion(p),
        abierta ? [enlaceFicha(p), procedencia(p), relaciones(p), cubre(p), glosario('skill')] : null);
    }
    function configuracionHook(p) {
      const k = p.hook || {};
      return JSON.stringify({ hooks: { [k.evento]: [Object.assign(k.matcher ? { matcher: k.matcher } : {}, { hooks: [Object.assign({ type: 'command', command: k.orden }, k.siFalla === 'block' ? { onFailure: 'block' } : {})] })] } }, null, 2);
    }
    // La declaración de Codex (.codex/hooks.json): su evento, su matcher, su orden y su plazo.
    function configuracionHookCodex(p) {
      const c = (p.hook || {}).codex;
      if (!c) return null;
      return JSON.stringify({ hooks: { [c.evento]: [Object.assign(c.matcher ? { matcher: c.matcher } : {}, { hooks: [{ type: 'command', command: c.orden, timeout: c.timeout }] })] } }, null, 2);
    }
    // El programa que ejecuta el hook: plegado en las listas y abierto en su ficha, con su propio botón de copiar.
    function programaHook(p, abierta) {
      const g = p.programa;
      if (!g || typeof g.contenido !== 'string') return null;
      const nombre = String(g.fichero).split('/').pop();
      const pre = h('pre', { class: 'caja-hook' }, g.contenido);
      pre.hidden = !abierta;
      const boton = h('button', { type: 'button', class: 'enlace-boton', 'aria-expanded': String(!!abierta) }, abierta ? T('hideProgram') : T('showProgram'));
      boton.addEventListener('click', () => { pre.hidden = !pre.hidden; boton.textContent = pre.hidden ? T('showProgram') : T('hideProgram'); boton.setAttribute('aria-expanded', String(!pre.hidden)); });
      return [h('p', { class: 'pieza__desc' }, T('hookProgram', { f: nombre }), ' ', chipPorId('P-138')), h('div', { class: 'pieza__programa' }, boton, botonCopiar(g.contenido)), pre];
    }
    function tarjetaHook(p, abierta) {
      const k = p.hook || {};
      const pg = p.procedencia && p.procedencia.pagina;
      const config = configuracionHook(p);
      const configCodex = configuracionHookCodex(p);
      return h('article', { class: 'pieza pieza--h' + (propuesta(p) ? ' pieza--propuesta' : '') },
        h('header', { class: 'pieza__cab' },
          h('span', { class: 'pieza__tipo' }, T('hook')),
          h('a', { href: '#/h/' + p.id, class: 'pieza__id' }, p.id),
          h('span', { class: 'pieza__meta' }, k.evento + (k.matcher ? ` (${k.matcher})` : ''), pg ? ` · ${T('page')} ${pg}` : ''),
          botonCopiar(config)),
        insignias(p),
        h('h4', { class: 'pieza__titulo' }, textoPieza(p)),
        h('p', { class: 'pieza__desc' }, tx(p.descripcion)),
        p.incompleto ? avisoIncompleto() : null,
        p.programa ? h('p', { class: 'pieza__desc' }, T('hookConfig')) : null,
        h('pre', { class: 'caja-hook' }, config),
        configCodex ? [h('p', { class: 'pieza__desc' }, T('hookConfigCodex')), h('div', { class: 'pieza__programa' }, botonCopiar(configCodex)), h('pre', { class: 'caja-hook' }, configCodex)] : null,
        programaHook(p, abierta),
        abierta ? [enlaceFicha(p), procedencia(p), relaciones(p), cubre(p), glosario('hook')] : null);
    }
    // Un ADR es una decisión: no se copia, se cumple. Su ficha dice de quién es, en qué estado está y a qué obliga.
    // El texto del ADR viene en Markdown sencillo (títulos, párrafos, listas, `código` y **negrita**) y se monta con nodos.
    function textoRico(linea) {
      return String(linea).split(/(`[^`]+`|\*\*[^*]+\*\*)/).map(t =>
        t.startsWith('`') && t.endsWith('`') && t.length > 2 ? h('code', {}, t.slice(1, -1))
          : t.startsWith('**') && t.endsWith('**') && t.length > 4 ? h('strong', {}, t.slice(2, -2)) : t);
    }
    function markdown(texto) {
      const nodos = []; let lista = null, parrafo = [];
      const cierra = () => { if (parrafo.length) { nodos.push(h('p', {}, textoRico(parrafo.join(' ')))); parrafo = []; } lista = null; };
      for (const cruda of String(texto || '').split('\n')) {
        const l = cruda.trim();
        if (!l) { cierra(); continue; }
        if (/^# /.test(l)) { cierra(); continue; }                         // el título ya está en la cabecera de la ficha
        const t = l.match(/^#{2,6} (.+)$/);
        if (t) { cierra(); nodos.push(h('h5', { class: 'adr__apartado' + (/^(qué obliga|what it requires)/i.test(t[1]) ? ' adr__apartado--obliga' : '') }, textoRico(t[1]))); continue; }
        const v = l.match(/^(?:[-*]|\d+\.) (.+)$/);
        if (v) { if (parrafo.length) { nodos.push(h('p', {}, textoRico(parrafo.join(' ')))); parrafo = []; } if (!lista) { lista = h('ul', {}); nodos.push(lista); } lista.append(h('li', {}, textoRico(v[1]))); continue; }
        lista = null; parrafo.push(l);
      }
      cierra();
      return nodos;
    }
    function lineaDecision(p) {
      const d = p.decision || {}, empresa = p.ambito === 'empresa', sustituida = d.estado === 'sustituida';
      const ex = d.excepcion || {};
      return [
        h('p', { class: 'decision' + (empresa ? ' decision--empresa' : '') + (sustituida ? ' decision--sustituida' : '') },
          empresa ? h('span', { class: 'candado', 'aria-hidden': 'true' }) : null,
          h('span', {}, h('strong', {}, T('adrScopes')[p.ambito] || p.ambito), ' · ', T('adrStates')[d.estado] || d.estado, ' · ', T(empresa ? 'adrLock' : 'adrProject'))),
        sustituida && d.sustituidaPor ? h('p', { class: 'decision__nota' }, T('adrSuperseded'), ' ', chipPorId(d.sustituidaPor)) : null,
        d.excepcionDe ? h('p', { class: 'decision__nota' }, T('adrException'), ' ', chipPorId(d.excepcionDe),
          tx(ex.motivo) ? [' · ', T('adrReason'), ': ', tx(ex.motivo)] : null, ex.caduca ? [' · ', T('adrExpires', { f: fechaLarga(ex.caduca) })] : null) : null
      ];
    }
    function tarjetaADR(p, abierta) {
      let visible = !!abierta;
      const cuerpo = h('div', { class: 'caja-adr' }, markdown(cont(p)), notaTraduccion(p));
      cuerpo.hidden = !visible;
      const boton = h('button', { type: 'button', class: 'enlace-boton enlace-boton--adr', 'aria-expanded': String(visible) }, visible ? T('hideAdr') : T('showAdr'));
      boton.addEventListener('click', () => { visible = !visible; cuerpo.hidden = !visible; boton.textContent = visible ? T('hideAdr') : T('showAdr'); boton.setAttribute('aria-expanded', String(visible)); });
      return h('article', { class: 'pieza pieza--adr' + (propuesta(p) ? ' pieza--propuesta' : '') },
        h('header', { class: 'pieza__cab' },
          h('span', { class: 'pieza__tipo' }, T('adrKind')),
          h('a', { href: '#/p/' + p.id, class: 'pieza__id' }, p.id),
          h('span', { class: 'pieza__meta' }, `${T('version')} ${p.version}`, p.desde ? ` · ${fechaLarga(p.desde)}` : '')),
        insignias(p),
        h('h4', { class: 'pieza__titulo' }, textoPieza(p)),
        lineaDecision(p),
        h('p', { class: 'pieza__desc' }, tx(p.descripcion)),
        tx(p.aplicabilidad) ? h('p', { class: 'pieza__desc pieza__aplica' }, h('span', {}, T('adrApplies'), ': '), tx(p.aplicabilidad)) : null,
        abierta ? null : boton, cuerpo,
        abierta ? [procedencia(p), relaciones(p), cubre(p)] : null);
    }
    const tarjeta = (p, abierta, enCapacidad) => esADR(p) ? tarjetaADR(p, abierta) : p.tipo === 'skill' ? tarjetaSkill(p, abierta, enCapacidad) : p.tipo === 'hook' ? tarjetaHook(p, abierta) : tarjetaPeticion(p, abierta, enCapacidad);

    // ---------- fichas ----------
    function migas(...partes) {
      return h('nav', { class: 'migas', 'aria-label': T('railTitle') },
        h('a', { href: '#/' }, T(enDespiece() ? 'viewExploded' : 'viewBuilding')),
        partes.map(p => [h('span', { 'aria-hidden': 'true' }, ' › '), p.ruta ? h('a', { href: '#/' + p.ruta, color: p.color }, p.t) : h('span', { class: 'migas__aqui' }, p.t)]));
    }
    function cabDim(d) { return { ruta: 'd/' + d.id, t: tx(d.nombre), color: d.color }; }
    const notaSinPropio = () => soloPropio && CIFRAS.propias === 0 ? h('p', { class: 'nota nota--hueco' }, T('ownNone')) : null;
    const primeraFrase = p => String(tx(p.descripcion) || '').split(/(?<=\.)\s/)[0];

    function fichaInicio() {
      return [
        h('p', { class: 'ficha__kicker' }, T('selectHint')),
        ES_EQUIPO && piezaInicio ? h('p', {},
          enlace('arranque', T('railStart')), ' · ', enlacePaquete()) : null,
        h('h2', {}, T('introTitle')),
        notaSinPropio(),
        h('ol', { class: 'pasos' }, h('li', {}, T('intro1')), h('li', {}, T('intro2')), h('li', {}, T('intro3'))),
        h('h3', {}, T('introWhy')),
        h('p', {}, T('introWhyText')),
        h('div', { class: 'tipos' },
          [['legendP', CIFRAS.peticiones, 'p'], ['legendS', CIFRAS.skills, 's'], ['legendH', CIFRAS.hooks, 'h'], [CIFRAS.adr ? 'legendADRon' : 'legendADR', APARTE ? APARTE.total : CIFRAS.adr, 'adr']]
            .map(([k, n, r]) => h('a', { href: r === 'adr' && APARTE ? paginaDecisiones() : '#/piezas', class: 'tipo tipo--' + r }, h('b', {}, num(n)), h('span', {}, T(k)), r === 'p' ? h('small', {}, T('plusStart')) : null))),
        glosario(),
        h('div', { class: 'tipos tipos--estados' },
          [['con', CIFRAS.conPieza], ['prop', CIFRAS.conPiezaPropuesta], ['hueco', CIFRAS.sinPieza]]
            .map(([e, n]) => h('div', { class: 'tipo tipo--estado tipo--' + e }, h('b', {}, num(n)), h('span', {}, T('capStates')[e]))))
      ];
    }
    // Una línea en llano de cuándo usar cada petición del grupo; si el catálogo trae otra, no se inventa nada.
    const cuandoExiste = p => (T('existingWhen') || {})[p.id] || null;
    function textoArranque() {
      return [
        h('p', {}, T('startText', { n: CIFRAS.enElArranque, t: CIFRAS.capacidades })),
        deExiste.length ? h('p', { class: 'arranque-existe' }, enlace('p/P-143', T('existingTitle'))) : null
      ];
    }
    // Identificador, versión y botón de copiar de una petición cuyo texto se lee explicado por pasos.
    const cabeceraTexto = p => h('div', { class: 'pieza pieza--p' },
      h('header', { class: 'pieza__cab' }, h('span', { class: 'pieza__tipo' }, T('prompt')), h('span', { class: 'pieza__id' }, p.id),
        h('span', { class: 'pieza__meta' }, `${T('version')} ${p.version}`),
        botonCopiar(cont(p), T('copiedFull', { id: p.id, v: p.version }))));
    // La guía del método acompaña a la petición de inicio: se lee por pasos y se puede copiar entera.
    const cabeceraGuia = () => {
      const g = piezaInicio && piezaInicio.guia;
      return g ? h('div', { class: 'pieza pieza--p' },
        h('header', { class: 'pieza__cab' }, h('span', { class: 'pieza__tipo' }, tx(g.titulo)), h('span', { class: 'pieza__id' }, piezaInicio.id),
          h('span', { class: 'pieza__meta' }, `${T('version')} ${piezaInicio.version}`),
          botonCopiar(g[L].contenido, T('copiedGuide')))) : null;
    };
    // La petición del libro tiene su propia ficha, que lleva a la petición de inicio (P-142).
    function fichaEntrada(p) {
      return [
        migas({ t: `${p.id} · ${textoPieza(p)}` }),
        h('h2', {}, textoPieza(p)),
        piezaInicio ? h('p', { class: 'nota' }, p.id === 'P-000' ? [T('bookExtended'), ' '] : null, enlace('arranque', T('railStart'))) : null,
        tarjeta(p, true)
      ];
    }
    function fichaExiste() {
      const p = PZ.get('P-143');
      return [
        migas({ t: T('existingTitle') }),
        h('h2', {}, T('existingTitle')),
        h('p', {}, enlace('arranque', T('railStart'))),
        EXISTE ? [cabeceraTexto(p), peticionExiste()] : tarjeta(p, true),
        h('p', {}, T(EXISTE ? 'existingLooseText' : 'existingText', { g: GRUPO_EXISTE })),
        h('p', { class: 'nota' }, T('existingNote')),
        deExiste.map(p => [cuandoExiste(p) ? h('p', { class: 'existe__para' }, cuandoExiste(p)) : null, tarjeta(p)])
      ];
    }

    // En el despiece, la portada explica cómo se lee el dibujo.
    function fichaInicioDespiece() {
      return [
        h('p', { class: 'ficha__kicker' }, T('viewExploded')),
        h('h2', {}, T('introTitleD')),
        notaSinPropio(),
        h('p', {}, T('introTextD')),
        h('ol', { class: 'pasos' }, T('introStepsD').map(t => h('li', {}, t)))
      ];
    }
    // Con una cifra señalada o fijada, la portada la explica: su ejemplar, qué se dibuja por cada unidad y su desglose.
    function fichaCifra(k) {
      const c = CLAVE.get(k);
      return [
        h('p', { class: 'ficha__kicker' }, T('figureKicker')),
        h('div', { class: 'lectura__cifra', color: c.color },
          h('canvas', { class: 'lectura__dibujo', 'data-clave': k, 'aria-hidden': 'true' }),
          h('h2', {}, num(c.n), h('small', {}, T(c.t)))),
        h('p', { class: 'lectura' }, conNegritas(T(c.lee))),
        h('ul', { class: 'desglose' }, desgloseDe(k).filter(f => f[2]).map(([m, t, n]) =>
          h('li', { class: m ? null : 'desglose__dato' }, m ? h('span', { class: 'mu mu--' + m }) : null, T(t), h('b', {}, num(n))))),
        k === 'ADR' ? fichaADR() : null
      ];
    }
    // Texto con unas pocas marcas: <strong>, <em>, <code> y [texto](enlace).
    function marcasADR(t) {
      return String(t).split(/(<strong>.*?<\/strong>|<em>.*?<\/em>|<code>.*?<\/code>|\[[^\]]+\]\([^)]+\))/).filter(Boolean).map(x => {
        const m = /^<(strong|em|code)>(.*)<\/\1>$/.exec(x), v = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(x);
        return m ? h(m[1], {}, m[2]) : v ? h('a', { href: v[2] }, v[1]) : x;
      });
    }
    const bloqueADR = c => (Array.isArray(c) ? h('ul', {}, c.map(t => h("li", {}, marcasADR(t)))) : c.ol ? h('ol', {}, c.ol.map(t => h("li", {}, marcasADR(t)))) : h("p", {}, marcasADR(c)));
    // La cifra de los ADR explica qué es una decisión de arquitectura. Con cero, además, por qué esta edición no trae ninguna.
    function fichaADR() {
      return h('div', { class: 'adr-panel' },
        CIFRAS.adr ? null : [T('adrCero').map(bloqueADR), h('p', { class: 'adr-panel__ver' }, h('a', { href: '/conocimiento-agentico/equipo/#/piezas' }, T('adrVerEquipo')), h('a', { href: paginaDecisiones() }, T('adrVerArquitectura', { n: num(APARTE ? APARTE.total : 0) })))],
        T('adrSecs').map(sec => h('details', { class: 'adr-panel__sec' }, h('summary', {}, sec.t), sec.c.map(bloqueADR))));
    }
    const fichaPortada = () => activa() ? fichaCifra(activa()) : enDespiece() ? fichaInicioDespiece() : fichaInicio();
    let firmaPortada = null;
    function ponFicha(contenido) {
      const f = $('[data-ficha]');
      f.replaceChildren(...[contenido].flat(Infinity).filter(Boolean));
      f.scrollTop = 0;
      f.querySelectorAll('[data-ancho]').forEach(b => { b.style.width = (Number(b.getAttribute('data-ancho')) * 100).toFixed(1) + '%'; });
      f.querySelectorAll('.lectura__dibujo').forEach(c => window.Despiece.muestra(c, c.getAttribute('data-clave'), COL));
      return f;
    }
    // Repinta la ficha de la portada solo si ha cambiado lo que enseña (se llama a cada paso del ratón por las cifras).
    function pintaPortada() {
      if (!enPortada()) return;
      const firma = [L, activa(), enDespiece(), soloPropio].join('|');
      if (firma === firmaPortada) return;
      firmaPortada = firma;
      ponFicha(fichaPortada());
    }

    function filaCapacidad(c) {
      const k = conf(c), q = prop(c);
      return h('li', { class: 'cap cap--' + estadoCap(c) },
        h('a', { href: '#/c/' + c.id, class: 'cap__nombre' }, enArranque(c) ? h('span', { class: 'mu mu--arranque', title: T('legendStart') }) : null, tx(c.nombre)),
        soloEnArranque(c) ? h('span', { class: 'cap__arranque' }, T('capStartOnly')) : null,
        k.length || q.length ? h('span', { class: 'cap__piezas' }, k.map(chipPieza), q.map(chipPieza)) : null);
    }

    function fichaDimension(d) {
      const todas = capsDe(d.capacidades);
      const caps = soloPropio ? todas.filter(esPropiaCap) : todas;
      const de = (lista, e) => lista.filter(c => estadoCap(c) === e);
      const nR = todas.filter(enArranque).length;
      return [
        migas({ t: tx(d.nombre) }),
        h('div', { class: 'ficha__dim', color: d.color },
          h('p', { class: 'ficha__kicker' }, d.grupo === 'oficio' ? T('craftWord') : T('dimensionOf')),
          h('h2', {}, tx(d.nombre)),
          h('p', { class: 'pregunta' }, tx(d.pregunta)),
          h('p', {}, tx(d.lema))),
        h('dl', { class: 'mini-cifras' },
          h('div', {}, h('dt', {}, T('capacities')), h('dd', {}, num(todas.length))),
          h('div', {}, h('dt', {}, T('withPiece')), h('dd', {}, num(de(todas, 'con').length))),
          h('div', {}, h('dt', {}, T('withProposed')), h('dd', {}, num(de(todas, 'prop').length))),
          h('div', {}, h('dt', {}, T('gaps')), h('dd', {}, num(de(todas, 'hueco').length))),
          h('div', {}, h('dt', {}, T('inStart')), h('dd', {}, num(nR)))),
        notaSinPropio(),
        h('h3', {}, T('capacityList')),
        h('ul', { class: 'caps' }, de(caps, 'con').map(filaCapacidad)),
        de(caps, 'prop').length ? [h('h3', {}, T('proposedHead')), h('p', { class: 'nota' }, T('proposedNote')), h('ul', { class: 'caps caps--propuestas' }, de(caps, 'prop').map(filaCapacidad))] : null,
        de(caps, 'hueco').length ? h('details', { class: 'huecos', open: de(caps, 'con').length + de(caps, 'prop').length < 4 ? true : null },
          h('summary', {}, `${T('gaps')} (${num(de(caps, 'hueco').length)})`),
          h('ul', { class: 'caps caps--huecos' }, de(caps, 'hueco').map(filaCapacidad))) : null
      ];
    }

    function fichaBase() {
      return [
        migas({ t: tx(BASE.nombre) }),
        h('div', { class: 'ficha__dim', color: BASE.color },
          h('p', { class: 'ficha__kicker' }, T('baseWord')),
          h('h2', {}, tx(BASE.nombre)),
          h('p', { class: 'pregunta' }, tx(BASE.pregunta)),
          h('p', {}, tx(BASE.lema))),
        h('ul', { class: 'modulos' }, BASE.piezas.map(p => h('li', {}, tx(p)))),
        textoArranque(),
        h('a', { href: '#/arranque', class: 'boton-arranque' }, h('span', { class: 'mu mu--arranque' }), T('railStart'))
      ];
    }

    // ---------- el resumen de un término del glosario ----------
    // Se pide una vez por idioma, al abrir la primera capacidad que lo necesita. Si no llega, queda la frase corta del catálogo.
    const resumenes = {};
    function resumenDe(c) {
      if (!enGlosario(c)) return null;
      const l = L;
      if (resumenes[l] === undefined) {
        resumenes[l] = null;
        const pide = fetch(casa.glosario + `resumen-${l}.json`);
        if (pide && pide.then) pide.then(x => x.ok ? x.json() : null).then(x => { resumenes[l] = x; if (x && l === L && ruta.tipo === 'cap') aplica(false); }).catch(() => {});
      }
      return resumenes[l] && resumenes[l][c.id] || null;
    }
    // Las marcas de los textos del glosario (*cursiva*, `código` y [enlace](https://…)), montadas con nodos.
    const conMarcas = t => String(t).split(/(`[^`]+`|\[[^\]]+\]\((?:https:\/\/[^)\s]+|#arranque)\)|\*[^*\s][^*]*\*)/).map((x, i) => {
      if (!(i % 2)) return x;
      if (x[0] === '`') return h('code', {}, x.slice(1, -1));
      if (x[0] === '*') return h('em', {}, x.slice(1, -1));
      const [, texto, url] = x.match(/^\[([^\]]+)\]\((.+)\)$/);
      return h('a', { href: url === '#arranque' ? '#/arranque' : url }, texto);
    });
    const enlacePieza = p => esArranque(p) ? h('a', { href: '#/arranque' }, T('startTitle')) : enlace(LETRA[p.tipo].toLowerCase() + '/' + p.id, `${p.id} · ${textoPieza(p)}`);
    function resumenGlosario(c, s) {
      const leer = window.conIdioma(casa.glosario, L) + '#' + c.id, r = s.recomendacion, p = r && r.pieza && PZ.get(r.pieza);
      const rel = (s.relacionadas || []).map(id => CAPS.get(id)).filter(Boolean);
      return [
        h('section', { class: 'res-ejemplo' }, h('h3', {}, h('span', {}, T('resExample')), ' ', conMarcas(s.ejemplo.titulo || '')),
          s.ejemplo.parrafos.map(x => h('p', {}, conMarcas(x))), s.ejemplo.codigo ? h('pre', {}, s.ejemplo.codigo) : null),
        r ? h('section', { class: 'res-consejo' }, h('h3', {}, h('span', {}, T('resAdvice')), ' ', conMarcas(r.titulo)), h('p', {}, conMarcas(r.texto)),
          p ? h('p', { class: 'res-pieza' }, enlacePieza(p)) : null) : null,
        h('section', { class: 'res-mas' },
          s.mas.length ? [h('h3', {}, T('resMore')), h('ul', {}, s.mas.slice(0, 5).map(x => h('li', {}, h('a', { href: leer }, conMarcas(x)))))] : null,
          h('p', {}, h('a', { class: 'al-glosario', href: leer }, T('readGlossary')))),
        rel.length ? h('p', { class: 'res-rel' }, h('strong', {}, T('resRelated'), ': '), rel.map((x, i) => [i ? ', ' : '', enlace('c/' + x.id, tx(x.nombre))])) : null
      ];
    }

    function fichaCapacidad(c) {
      const d = DIM.get(c.dimension);
      const k = conf(c), q = prop(c), e = estadoCap(c), soloArr = soloEnArranque(c);
      const marcos = (lista, clave) => ((c.marcos && c.marcos[clave]) || []).map(x => lista.find(m => m.codigo === x)).filter(Boolean);
      const sw = marcos(C.marcos.swebok, 'swebok'), iso = marcos(C.marcos.iso25010, 'iso25010');
      const agentica = !!(c.marcos && c.marcos.agentico), s = resumenDe(c);
      const recomendada = s && s.recomendacion && s.recomendacion.pieza && PZ.get(s.recomendacion.pieza);
      const deArranque = enArranque(c) ? h('div', { class: 'en-arranque' },
        h('p', {}, h('span', { class: 'mu mu--arranque' }), h('strong', {}, T('coveredByStart'))),
        c.arranque.map(i => h('blockquote', { class: c.deVerjas ? 'es-verja' : null }, FRASES[i - 1])),
        h('a', { href: '#/arranque' }, T('startTitle'))) : null;
      return [
        migas(cabDim(d), { t: tx(c.nombre) }),
        h('p', { class: 'ficha__kicker', color: d.color }, (T('types')[c.tipo] || c.tipo), ' · ', tx(d.nombre)),
        h('h2', {}, tx(c.nombre)),
        h('p', { class: 'insignias' },
          soloArr ? h('span', { class: 'insignia insignia--cap-arranque' }, T('capStartOnly')) : h('span', { class: 'insignia insignia--cap-' + e }, T('capStates')[e]),
          c.origen === 'equipo' ? h('span', { class: 'insignia insignia--equipo' }, T('origins').equipo) : null),
        s ? h('p', { class: 'que' }, conMarcas(s.definicion)) : c.que ? h('p', { class: 'que' }, tx(c.que)) : null,
        !s && c.que && c.queEstado === 'sin-revisar' ? h('p', { class: 'nota' }, T('queUnreviewed')) : null,
        // La pieza va antes que la explicación: es lo que se viene a buscar. Si no hay, se dice aquí mismo.
        soloArr ? [deArranque, h('p', { class: 'nota nota--arranque' }, T('noPieceStart'))] : null,
        k.length ? [h('h3', {}, T('pieces')), k.map(p => tarjeta(p, false, true))]
          : q.length || soloArr ? null : h('p', { class: 'nota nota--hueco' }, ES_EQUIPO ? T('noPieceTeam') : T('noPiece'), recomendada ? [' ', T('noPieceAdvice'), ' ', enlacePieza(recomendada), '.'] : null),
        q.length ? [h('h3', { class: 'titulo-propuesta' }, T('proposedHead')), h('p', { class: 'nota' }, T('proposedNote')),
          q.map(p => h('div', { class: 'propuesta' }, h('p', { class: 'propuesta__etiqueta' }, T('proposedLink')), tarjeta(p, false, true)))] : null,
        s ? resumenGlosario(c, s) : enGlosario(c) ? h('p', {}, h('a', { class: 'al-glosario', href: window.conIdioma(casa.glosario, L) + '#' + c.id }, T('readGlossary'))) : null,
        soloArr ? null : deArranque,
        // «agentico» es una marca aparte de SWEBOK: casi todas las capacidades que la llevan tienen también su área
        // SWEBOK. «No tiene sitio en SWEBOK» solo se dice cuando de verdad no tiene ninguna.
        sw.length || iso.length || agentica ? [h('h3', {}, T('profession')),
          h('ul', { class: 'marcos' },
            sw.map(a => h('li', {}, h('span', { class: 'marco' }, 'SWEBOK'), tx(a))),
            iso.map(a => h('li', {}, h('span', { class: 'marco' }, 'ISO 25010'), tx(a)))),
          agentica ? h('p', { class: 'nota' }, T(sw.length ? 'agenticToo' : 'agentic')) : null] : null,
        (c.paginas || []).length ? h('p', { class: 'paginas' }, T('bookPages'), ': ', c.paginas.join(', ')) : null
      ];
    }

    function fichaPieza(p) {
      const d = DIM.get(dimDePieza(p));
      return [
        migas(...(d ? [cabDim(d)] : []), { t: `${p.id} · ${textoPieza(p)}` }),
        tarjeta(p, true)
      ];
    }

    // ---------- la petición completa para una aplicación que ya existe ----------
    // Reutiliza párrafos de la petición inicial (verde) y añade lo propio de esta situación (negro).
    const EXISTE = VERJAS && window.PETICION_EXISTENTE || null;
    // Lo que pedía el libro (0) y lo añadido (1), carácter a carácter, de la petición inicial en el idioma de la página.
    const marcadoInicial = () => {
      let t = '', m = [];
      (L === 'en' ? VERJAS.partesEn : VERJAS.partes).forEach((p, i) => {
        if (i) { t += ' '; m.push(0); }
        p.segs.forEach(([de, x]) => { t += x; for (let k = 0; k < x.length; k++) m.push(de); });
      });
      return { t, m };
    };
    // Un trozo que la petición de una aplicación que ya existe toma de la inicial hereda sus marcas: se busca en ella.
    function trozosInicial(frag, ini) {
      const sitio = f => { const i = ini.t.indexOf(f); return i < 0 ? null : ini.m.slice(i, i + f.length); };
      let marcas = sitio(frag);
      if (!marcas) {
        marcas = [];
        for (const f of frag.split(/(?<=\. )/)) {
          const r = f.trimEnd(), mk = sitio(r) || r.split('').map(() => 0);
          marcas.push(...mk, ...f.slice(r.length).split('').map(() => mk.at(-1) || 0));
        }
      }
      const trozos = [];
      marcas.forEach((de, k) => { if (trozos.length && trozos.at(-1)[0] === de) trozos.at(-1)[1] += frag[k]; else trozos.push([de, frag[k]]); });
      return trozos;
    }
    const partesExiste = () => EXISTE.map(p => {
      const en = L === 'en', base = p.comun === undefined ? null : (en ? VERJAS.partesEn : VERJAS.partes)[p.comun], ini = marcadoInicial();
      // un trozo suelto es texto propio de esta petición (negro, el libro no lo pedía); [texto] sale de la petición inicial
      const propios = lista => (lista || []).flatMap(x => Array.isArray(x) ? trozosInicial(x[0], ini) : [[1, x]]);
      return {
        titulo: (en ? p.tituloEn : p.titulo) || base.titulo, nota: (en ? p.notaEn : p.nota) || base.nota, propia: !base,
        segs: [...propios(en ? p.antesEn : p.antes), ...(base ? base.segs.map(x => [x[0], x[1]]) : []), ...propios(en ? p.en : p.es)],
        piezas: [...new Set([...(p.piezas || []), ...((base && base.piezas) || [])])].map(id => PZ.get(id)).filter(Boolean)
      };
    });
    // El texto de una fila, seguido y en dos colores, con un salto de línea tras cada frase (solo de presentación: no se copia).
    function pintaMarcado(segs) {
      const t = segs.map(s => s[1]).join(''), cortes = new Set([...t.matchAll(/[.?!]\s+(?=[A-ZÁÉÍÓÚÑ¿«(])/g)].map(m => m.index + m[0].length));
      const lineas = [[]]; let pos = 0;
      for (const [de, x] of segs) {
        let ini = 0;
        for (let i = 0; i < x.length; i++) if (cortes.has(pos + i + 1)) { lineas.at(-1).push([de, x.slice(ini, i + 1)]); lineas.push([]); ini = i + 1; }
        if (ini < x.length) lineas.at(-1).push([de, x.slice(ini)]);
        pos += x.length;
      }
      return lineas.filter(l => l.length).map(l => h('span', { class: 'linea' }, l.map(([de, x]) => h('span', { class: de ? 'es-verja' : 'es-base' }, x))));
    }
    // P-142 es la única petición de inicio. Su guía del método y P-143 se leen por pasos.
    const enlacePaquete = () => h('a', { href: '/conocimiento-agentico/descargas.html?lang=' + L + '#mapa' }, T('mapKit'));
    function peticionInicio() {
      const p = piezaInicio;
      if (!p) return null;
      const texto = cont(p);
      return h('section', { class: 'breve' },
        h('h3', { class: 'breve__titulo' }, T('shortTitle'), ' · ', p.id),
        ruta.aviso ? h('p', { class: 'nota' }, T('oldStart')) : null,
        h('p', {}, T('shortText')),
        h('p', { class: 'inicial__pie' }, botonInicio()),
        h('p', {}, T('review')),
        h('p', {}, h('a', { href: '/conocimiento-agentico/mapa-de-activos.html?lang=' + L + (L === 'es' ? '#en-un-proyecto' : '#in-a-project') }, T('projectMap')), ' · ', enlacePaquete()),
        h('div', { class: 'caja-peticion' }, texto));
    }
    function peticionExiste() {
      const partes = partesExiste();
      return [
        h('p', {}, T('existingFull')),
        h('p', { class: 'clave-colores' }, h('span', { class: 'es-base' }, T('inkBase')), h('span', { class: 'es-verja' }, T('inkFence')), h('span', { class: 'es-propia' }, T('inkOwn'))),
        h('article', { class: 'inicial' },
          L === 'en' ? h('p', { class: 'nota-traduccion' }, T('initialTranslated')) : null,
          partes.map(p => h('section', { class: 'inicial__fila' + (p.propia ? ' inicial__fila--propia' : '') },
            h('p', { class: 'inicial__texto' }, pintaMarcado(p.segs)),
            h('div', { class: 'inicial__nota' }, h('h3', {}, p.titulo), h('p', {}, p.nota),
              p.piezas.length ? h('p', { class: 'cubre' }, h('span', {}, T('existingPieces'), ': '), p.piezas.map((x, j) => [j ? ', ' : '', enlace(LETRA[x.tipo].toLowerCase() + '/' + x.id, textoPieza(x))])) : null)))),
        h('h2', { class: 'sueltas' }, T('existingLoose'))
      ];
    }

    // ---------- la petición inicial, con las verjas dentro ----------
    // El texto va en dos colores (verde, la base; negro, las verjas) y cada párrafo lleva al lado para qué sirve y qué cubre.
    function metodo() {
      const texto = p => p.segs.map(s => s[1]).join('');
      const partes = L === 'en' ? VERJAS.partesEn : VERJAS.partes;
      const lista = (ids, m) => h('ul', { class: 'lista-verjas' }, ids.map(id => h('li', {}, h('span', { class: 'mu mu--' + m }), enlace('c/' + id, tx(CAPS.get(id).nombre)))));
      const de = t => valladas().filter(id => VERJAS.valla[id] === t);
      const cubre = p => { const t = texto(p), es = C.arranque.frases; return C.capacidades.filter(c => (c.arranque || []).some(i => t.includes(es[i - 1]))); };
      return [
        h('p', {}, T('startExtended', { v: valladas().length })),
        h('p', { class: 'clave-colores' }, h('span', { class: 'es-base' }, T('inkBase')), h('span', { class: 'es-verja' }, T('inkFence'))),
        h('article', { class: 'inicial' },
          h('header', { class: 'inicial__cab' }, h('span', { class: 'pieza__tipo' }, T('prompt')), h('span', { class: 'pieza__meta' }, `${T('page')} ${C.arranque.pagina}`)),
          L === 'en' ? h('p', { class: 'nota-traduccion' }, T('initialTranslated')) : null,
          partes.map((p, n) => {
            const cs = cubre(VERJAS.partes[n]);      // se busca siempre por la frase castellana
            const pzs = piezasDe(p.piezas);
            return h('section', { class: 'inicial__fila' },
              h('p', { class: 'inicial__texto' }, pintaMarcado(p.segs)),
              h('div', { class: 'inicial__nota' }, h('h3', {}, p.titulo), h('p', {}, p.nota),
                cs.length ? h('p', { class: 'cubre' }, h('span', {}, T('startCovers'), ': '), cs.map((c, j) => [j ? ', ' : '', enlace('c/' + c.id, tx(c.nombre))])) : null,
                pzs.length ? h('p', { class: 'cubre' }, h('span', {}, T('existingPieces'), ': '), pzs.map((x, j) => [j ? ', ' : '', enlace(LETRA[x.tipo].toLowerCase() + '/' + x.id, textoPieza(x))])) : null));
          })),
        h('div', { class: 'inicial__vallas' },
          h('div', {}, h('h3', { class: 'titulo-verjas' }, T('fenceLocal', { n: de('local').length })), lista(de('local'), 'valla')),
          h('div', {}, h('h3', { class: 'titulo-verjas' }, T('fenceRemote', { n: de('remota').length })), lista(de('remota'), 'valla-abierta')))
      ];
    }
    function fichaInicial() {
      const aLaPagina = () => h('a', { class: 'ir-arranque', href: window.conIdioma(casa.arranque, L) }, T('startPage'));
      return [
        migas({ t: T('startTitle') }),
        h('h2', {}, T('startTitle')),
        peticionInicio(),
        h('h2', {}, T('longTitle')),
        h('p', { class: 'inicial__pie' }, aLaPagina()),
        h('p', { class: 'ir-arranque__pista' }, T('startPageHint')),
        textoArranque(),
        cabeceraGuia(),
        metodo()
      ];
    }
    function fichaArranque() {
      const frases = FRASES;
      const todo = frases.join(' ');
      return [
        migas({ t: T('startTitle') }),
        h('h2', {}, T('startTitle')),
        peticionInicio(),
        h('h2', {}, T('longTitle')),
        textoArranque(),
        h('article', { class: 'pieza pieza--p' },
          h('header', { class: 'pieza__cab' }, h('span', { class: 'pieza__tipo' }, 'P-000'), h('span', { class: 'pieza__meta' }, `${T('page')} ${C.arranque.pagina}`)),
          h('div', { class: 'caja-peticion' }, todo),
          L === 'en' ? h('p', { class: 'nota-traduccion' }, T(C.arranque.frasesEn ? 'translatedFrom' : 'notTranslated')) : null),
        h('ol', { class: 'frases' }, frases.map((f, i) => {
          const cs = C.capacidades.filter(c => (c.arranque || []).includes(i + 1));
          return h('li', {}, h('p', {}, f), cs.length ? h('p', { class: 'cubre' }, h('span', {}, T('startCovers'), ': '), cs.map((c, j) => [j ? ', ' : '', enlace('c/' + c.id, tx(c.nombre))])) : null);
        }))
      ];
    }

    function fichaPiezas() {
      const visibles = t => listaTipo(t).filter(p => !soloPropio || esPropiaPieza(p));
      const hooks = visibles('hook'), skills = visibles('skill').sort((a, b) => a.id < b.id ? -1 : 1), peticiones = visibles('peticion'), adrs = visibles('adr');
      const grupos = new Map();
      for (const p of peticiones) { const g = p.grupo || ''; if (!grupos.has(g)) grupos.set(g, []); grupos.get(g).push(p); }
      const etqPropuesta = p => propuesta(p) ? h('small', { class: 'etq-propuesta' }, ' ', T('states').propuesta) : null;
      return [
        migas({ t: TC('allTitle') }),
        h('h2', {}, TC('allTitle')),
        h('p', {}, T(adrs.length ? 'allTextAdr' : 'allText', { p: CIFRAS.peticiones, s: CIFRAS.skills, h: CIFRAS.hooks, a: CIFRAS.adr, d: num(APARTE ? APARTE.total : 0) })),
        notaSinPropio(),
        h('h3', { class: 'titulo-tipo titulo-tipo--h' }, `${T('hook')} · ${num(hooks.length)}`),
        h('ul', { class: 'indice' }, hooks.map(p => h('li', {}, chipPieza(p), ' ', textoPieza(p), h('small', {}, ' ', p.hook ? p.hook.evento : ''), etqPropuesta(p)))),
        h('h3', { class: 'titulo-tipo titulo-tipo--s' }, `${T('skill')} · ${num(skills.length)}`),
        h('ul', { class: 'indice' }, skills.map(p => h('li', {}, chipPieza(p), ' ', primeraFrase(p), etqPropuesta(p)))),
        h('h3', { class: 'titulo-tipo titulo-tipo--p' }, `${T('prompt')} · ${num(peticiones.length)}`),
        [...grupos].map(([g, ps]) => [g ? h('h4', { class: 'grupo' }, grupoTx(g)) : null, h('ul', { class: 'indice' }, ps.map(p => h('li', {}, chipPieza(p), ' ', textoPieza(p), etqPropuesta(p))))]),
        h('h3', { class: 'titulo-tipo titulo-tipo--adr' + (CIFRAS.adr ? ' titulo-tipo--adr-hay' : '') }, APARTE ? T('adr') : `${T('adr')} · ${num(adrs.length)}`),
        CIFRAS.adr
          ? [h('p', { class: 'nota' }, T('adrListNote')),
            h('ul', { class: 'indice' }, adrs.map(p => h('li', {}, chipPieza(p), ' ', textoPieza(p),
              h('small', {}, ' ', T('adrScopes')[p.ambito] || '', ' · ', T('adrStates')[(p.decision || {}).estado] || ''), etqPropuesta(p))))]
          : [h('p', { class: 'nota' }, T('legendADR')), fichaADR()]
      ];
    }

    function fichaCambios() {
      const cambios = C.cambios || [];
      return [
        migas({ t: T('changesTitle') }),
        h('h2', {}, T('changesTitle')),
        h('p', {}, T('changesText')),
        cambios.length
          ? h('ol', { class: 'cambios' }, cambios.map(x => h('li', {},
            h('p', { class: 'cambio__cab' }, h('b', {}, fechaLarga(x.fecha)), x.iteracion ? ` · ${T('changeStage')}: ${(L === 'en' && x.iteracionEn) || x.iteracion}` : ''),
            h('p', {}, tx(x.que)),
            (x.elementos || []).length ? h('p', { class: 'cubre' }, h('span', {}, T('changeItems'), ': '),
              x.elementos.map((id, i) => [i ? ', ' : '', PZ.has(id) ? chipPieza(PZ.get(id)) : CAPS.has(id) ? enlace('c/' + id, id) : id])) : null,
            x.aprobadoPor ? h('p', { class: 'nota' }, `${T('changeBy')}: ${x.aprobadoPor}`) : null)))
          : h('p', { class: 'nota nota--hueco' }, T('changesEmpty'))
      ];
    }

    // ---------- búsqueda: el mismo código que usa el servidor MCP ----------
    // En inglés se busca en los dos idiomas: cada texto { es, en } se presenta al buscador con las dos versiones juntas.
    const C_BUSCA = L === 'en' ? juntaIdiomas(C) : C;
    function juntaIdiomas(c) {
      const una = o => o && typeof o === 'object' && !Array.isArray(o) && 'es' in o && o.en ? { es: o.es + ' ' + o.en } : o;
      const copia = x => Object.fromEntries(Object.entries(x).map(([k, v]) => [k, una(v)]));
      return Object.assign({}, c, { dimensiones: c.dimensiones.map(copia), capacidades: c.capacidades.map(copia),
        piezas: c.piezas.map(p => Object.assign(copia(p), p.contenidoEn ? { contenido: p.contenido + '\n' + p.contenidoEn } : {})) });
    }
    function busca(q) {
      if (!String(q || '').trim()) return null;
      if (piezaInicio && /^p-15[01]$/i.test(q.trim())) return { caps: [], piezas: [piezaInicio.id], aviso: true };
      const r = globalThis.buscarEnCatalogo(C_BUSCA, q, { limite: 60 });
      return { caps: r.capacidades.map(x => x.id), piezas: r.piezas.map(x => x.id) };
    }
    function resaltadosDe(r) {
      if (!r) return null;
      const s = new Set(r.caps);
      for (const id of r.piezas) { const p = PZ.get(id); if (p) [...(p.capacidades || []), ...(p.capacidadesPropuestas || [])].forEach(c => s.add(c)); }
      return s;
    }
    function fichaBusqueda(q, r) {
      const total = r.caps.length + r.piezas.length;
      if (!total) return [h('h2', {}, q), h('p', {}, T('noResults', { q }))];
      const ps = piezasDe(r.piezas);
      return [
        h('p', { class: 'ficha__kicker' }, T('results', { n: num(total) })),
        h('h2', {}, '«' + q + '»'),
        r.aviso ? h('p', { class: 'nota' }, T('oldStart')) : null,
        // Una sola lista, en el orden de relevancia que devuelve la búsqueda compartida: el mismo que ve un agente por MCP.
        ps.length ? h('ul', { class: 'indice' }, ps.map(p => h('li', {}, chipPieza(p), ' ', p.tipo === 'skill' ? primeraFrase(p) : textoPieza(p)))) : null,
        r.caps.length ? h('ul', { class: 'caps' }, r.caps.map(id => filaCapacidad(CAPS.get(id)))) : null
      ];
    }

    // ---------- rutas ----------
    // Las direcciones nuevas usan los identificadores del índice (#/c/CAP-0001, #/s/S-aclarar); las antiguas
    // (#/c/historias-pequenas, #/s/aclarar) se resuelven por alias y se reescriben a la forma nueva.
    const resuelve = (mapa, alias, id) => mapa.has(id) ? id : alias.get(id) || null;
    const normaliza = destino => history.replaceState(null, '', '#/' + destino);
    function leeRuta() {
      const p = location.hash.replace(/^#\/?/, '').split('/');
      const t = p[0];
      let id = p.slice(1).join('/');
      try { id = decodeURIComponent(id); } catch (e) { /* se queda como está */ }
      if (t === 'd' && (DIM.has(id) || id === BASE.id)) return { tipo: 'dim', dim: id };
      if (t === 'c') {
        const real = resuelve(CAPS, ALIAS_CAP, id);
        if (real) { if (real !== id) normaliza('c/' + real); return { tipo: 'cap', id: real, dim: CAPS.get(real).dimension }; }
      }
      if (t === 'ya-existe' || /^p-15[01]$/i.test(t) || /^p-15[01]$/i.test(id)) {
        normaliza('arranque');
        return { tipo: 'arranque', aviso: true };
      }
      if (t === 'p' || t === 's' || t === 'h') {
        const real = resuelve(PZ, ALIAS_PZ, id);
        const pz = real && PZ.get(real);
        if (pz && pz.id === 'P-143') return { tipo: 'existe' };
        if (pz && esArranque(pz)) {
          // P-142 se lee y se copia arriba en la página de inicio; la del libro, en su propia ficha.
          if (pz === piezaInicio) { normaliza('arranque'); return { tipo: 'arranque' }; }
          if (real !== id || t !== 'p') normaliza('p/' + real);
          return { tipo: 'entrada', id: real };
        }
        const l = pz && LETRA[pz.tipo];
        if (l) {
          if (real !== id || RUTA_TIPO[l] !== t) normaliza(RUTA_TIPO[l] + '/' + real);
          return { tipo: l, id: real, dim: dimDePieza(pz) };
        }
      }
      if (t === 'arranque') return { tipo: 'arranque' };
      if (t === 'verjas') return { tipo: 'arranque' };
      if (t === 'piezas') return { tipo: 'piezas' };
      if (t === 'cambios' && ES_EQUIPO) return { tipo: 'cambios' };
      return { tipo: 'inicio' };
    }

    function aplica(desplaza) {
      ruta = leeRuta();
      pintaPrimerPaso();
      let contenido;
      const r = busca(busqueda);
      firmaPortada = null;
      if (r && ruta.tipo === 'inicio') contenido = fichaBusqueda(busqueda, r);
      else if (ruta.tipo === 'dim') contenido = ruta.dim === BASE.id ? fichaBase() : fichaDimension(DIM.get(ruta.dim));
      else if (ruta.tipo === 'cap') contenido = fichaCapacidad(CAPS.get(ruta.id));
      else if (DIBUJADOS.includes(ruta.tipo)) contenido = fichaPieza(PZ.get(ruta.id));
      else if (ruta.tipo === 'arranque') contenido = VERJAS ? fichaInicial() : fichaArranque();
      else if (ruta.tipo === 'entrada') contenido = fichaEntrada(PZ.get(ruta.id));
      else if (ruta.tipo === 'existe') contenido = fichaExiste();
      else if (ruta.tipo === 'piezas') contenido = fichaPiezas();
      else if (ruta.tipo === 'cambios') contenido = fichaCambios();
      else { contenido = fichaPortada(); firmaPortada = [L, activa(), enDespiece(), soloPropio].join('|'); }
      document.documentElement.setAttribute('data-ancha', (ruta.tipo === 'arranque' || ruta.tipo === 'existe') && VERJAS ? 'si' : 'no');
      const f = ponFicha(contenido);

      let res = resaltadosDe(r);
      if (!res && (ruta.tipo === 'arranque' || ruta.tipo === 'entrada')) res = new Set(C.capacidades.filter(enArranque).map(c => c.id));
      if (!res && DIBUJADOS.includes(ruta.tipo)) { const p = PZ.get(ruta.id); res = new Set([...(p.capacidades || []), ...(p.capacidadesPropuestas || [])]); }
      if (!res && ruta.tipo === 'existe') res = new Set(deExiste.flatMap(capsDePieza));
      if (!res && soloPropio) { res = new Set(C.capacidades.filter(esPropiaCap).map(c => c.id)); if (!res.size) res.add('-'); }
      resRuta = res && res.size ? res : null;
      if (!ruta.dim && (vista === 'planta' || vista === 'plano')) vista = 'edificio';
      marcaVista();
      guardaEstado();
      pintaCarril();
      refresca();
      // En pantalla estrecha la ficha va debajo del edificio y de la leyenda: al abrir una, la vista baja hasta ella.
      // Al cargar la página con una ficha en la dirección, sin animación; al navegar, suave si no se pide menos movimiento.
      // Si el desplazamiento suave no llega a arrancar (pestaña en segundo plano, animaciones detenidas), salta sin animar.
      clearTimeout(reintento);
      if (desplaza && ruta.tipo !== 'inicio' && window.matchMedia('(max-width: 860px)').matches) {
        const suave = !REDUCIDO && desplaza !== 'carga', y0 = window.scrollY;
        f.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' });
        if (suave) { const h0 = location.hash; reintento = setTimeout(() => { if (location.hash === h0 && window.scrollY === y0 && Math.abs(f.getBoundingClientRect().top) > 8) f.scrollIntoView({ block: 'start' }); }, 800); }
        else if (desplaza === 'carga') {
          // Lo que aparece por encima después de colocar la ficha la empuja hacia abajo: se recoloca hasta que la persona toca algo.
          let quieto = true;
          for (const e of ['wheel', 'touchstart', 'pointerdown', 'keydown']) window.addEventListener(e, () => { quieto = false; }, { once: true, passive: true });
          const ojo = new ResizeObserver(() => { if (quieto && f.isConnected) f.scrollIntoView({ block: 'start' }); else ojo.disconnect(); });
          ojo.observe(document.body);
          setTimeout(() => ojo.disconnect(), 3000);
        }
      }
    }

    // Estado que sobrevive a cambiar de idioma (la cabecera global recarga la página): q, propio y vista en la
    // dirección, solo si no son el valor por defecto. Se conservan lang y el #fragmento.
    function guardaEstado() {
      try {
        const u = new URL(location.href);
        const pon = (k, v) => { if (v) u.searchParams.set(k, v); else u.searchParams.delete(k); };
        pon('q', busqueda.trim() ? busqueda : '');
        pon('propio', soloPropio ? '1' : '');
        pon('vista', vista !== 'edificio' ? vista : '');
        const nueva = u.pathname + u.search + u.hash;
        if (nueva !== location.pathname + location.search + location.hash) history.replaceState(history.state, '', nueva);
      } catch (e) { /* sin historial: no se guarda */ }
    }

    function marcaVista() {
      const d = enDespiece();
      document.querySelectorAll('[data-vista]').forEach(b => {
        const v = b.getAttribute('data-vista');
        b.setAttribute('aria-pressed', String(v === vista));
        b.disabled = (v === 'planta' || v === 'plano') && (!ruta.dim || d);
      });
      $('[data-repite]').hidden = !d || REDUCIDO || !!fijada;    // con una cifra elegida, su sitio lo ocupa «Ver todo»
      $('[data-todo]').hidden = !d || !fijada;
      $('[data-separacion-caja]').hidden = d;
      $('[data-lienzo]').setAttribute('aria-hidden', String(d));
      $('[data-despiece]').setAttribute('aria-hidden', String(!d));
      $('[data-pista-lienzo]').textContent = T(d ? 'hintDragD' : 'hintDrag');
      $('[data-pista]').textContent = T(d ? 'hintFiguresD' : 'hintFigures');
    }

    // ---------- eventos ----------
    escena.on('select', z => {
      if (!z) { if (ruta.tipo !== 'inicio') location.hash = '#/'; return; }
      if (z.tipo === 'bloque') location.hash = '#/c/' + z.id;
      else if (z.tipo === 'planta') location.hash = '#/d/' + z.id;
    });
    const flot = $('[data-flotante]');
    escena.on('hover', v => {
      if (!v || enDespiece()) { if (!enDespiece()) flot.hidden = true; return; }
      const z = v.zona;
      let t;
      if (z.tipo === 'bloque') {
        const c = CAPS.get(z.id), n = conf(c).length, m = prop(c).length;
        t = tx(c.nombre) + (n ? ` · ${n} ${T('pieces').toLowerCase()}` : '') + (m ? ` · ${m} ${T('withProposed')}` : '');
      } else t = z.id === BASE.id ? tx(BASE.nombre) : tx(DIM.get(z.id).nombre);
      flot.textContent = t; flot.hidden = false;
      flot.style.left = Math.round(v.x + 14) + 'px'; flot.style.top = Math.round(v.y + 14) + 'px';
    });
    // En el despiece, la etiqueta lleva dos líneas (qué es y cómo está) y no se sale del lienzo.
    despiece.on('hover', v => {
      if (!enDespiece()) return;
      if (!v) { flot.hidden = true; return; }
      const z = v.zona;
      let l;
      if (z.tipo === 'losa') {
        const c = CAPS.get(z.id), n = conf(c).length + prop(c).length, e = estadoCap(c);
        l = [tx(c.nombre), soloEnArranque(c) ? T('tipStartOnly') : [e === 'hueco' ? T('tipGap') : e === 'prop' ? T('tipProp') : n === 1 ? T('tipPiece1') : T('tipPieces', { n }), enArranque(c) ? T('legendStart') : null].filter(Boolean).join(' · ')];
      } else if (z.tipo === 'pieza') {
        const p = PZ.get(z.id), n = capsDePieza(p).length;
        l = [`${p.id} · ${p.tipo === 'skill' ? primeraFrase(p) : textoPieza(p)}`, [T(TIPO_TXT[LETRA[p.tipo]]), propuesta(p) ? T('tipUnreviewed') : null, n === 1 ? T('tipCovers1') : T('tipCovers', { n })].filter(Boolean).join(' · ')];
      } else if (z.tipo === 'bandeja') {
        const cs = capsDe(DIM.get(z.id).capacidades);
        l = [tx(DIM.get(z.id).nombre), T('tipCap', { n: cs.length, con: cs.filter(c => estadoCap(c) === 'con').length })];
      } else l = [T('startSheet'), T('tipSheet', { frases: C.arranque.frases.length, n: CIFRAS.enElArranque })];
      flot.replaceChildren(l[0], h('small', {}, l[1]));
      flot.hidden = false;
      flot.style.left = Math.round(Math.max(4, Math.min(v.x + 14, cajaLienzo.clientWidth - flot.offsetWidth - 4))) + 'px';
      flot.style.top = Math.round(Math.min(v.y + 16, cajaLienzo.clientHeight - flot.offsetHeight - 4)) + 'px';
    });
    // Una losa abre la ficha de su capacidad; una bandeja, la de su planta; una pieza, la suya; la hoja grande, la petición de arranque.
    despiece.on('select', z => {
      if (!enDespiece()) return;
      if (!z) { if (ruta.tipo !== 'inicio') location.hash = '#/'; return; }
      if (z.tipo === 'losa') location.hash = ruta.tipo === 'cap' && ruta.id === z.id ? '#/d/' + z.bandeja : '#/c/' + z.id;
      else if (z.tipo === 'bandeja') location.hash = ruta.tipo === 'dim' && ruta.dim === z.id ? '#/' : '#/d/' + z.id;
      else if (z.tipo === 'pieza') { const p = PZ.get(z.id); location.hash = '#/' + RUTA_TIPO[LETRA[p.tipo]] + '/' + p.id; }
      else location.hash = '#/arranque';
    });
    const motor = () => enDespiece() ? despiece : escena;
    document.querySelectorAll('[data-vista]').forEach(b => b.addEventListener('click', () => ponVista(b.getAttribute('data-vista'))));
    document.querySelectorAll('[data-zoom]').forEach(b => b.addEventListener('click', () => motor().zoom(Number(b.getAttribute('data-zoom')))));
    $('[data-encuadrar]').addEventListener('click', () => motor().encuadra());
    $('[data-separacion]').addEventListener('input', e => { sepPuesta = Number(e.target.value); escena.separacion(sepPuesta); });
    // en una pantalla grande sobra ancho y falta alto: con las plantas más juntas, la torre se dibuja más grande
    if (window.matchMedia('(min-width: 1760px)').matches) { $('[data-separacion]').value = '2'; sepPuesta = 2; escena.separacion(2); }
    $('[data-todo]').addEventListener('click', () => { fijada = pasajera = null; aplica(); });
    $('[data-repite]').addEventListener('click', () => {
      if (!enDespiece() || REDUCIDO) return;
      fijada = pasajera = null; contando = enVuelo = true; cuentaViva = null; ponCeros();
      despiece.desmonta({ desdeCero: true, contar: true });
      refresca();
    });
    // «Explorar» (la barra local del catálogo del libro) vuelve a la portada sin recargar
    const inicio = $('[data-inicio]');
    if (inicio) inicio.addEventListener('click', e => { e.preventDefault(); busqueda = ''; $('[data-buscar]').value = ''; location.hash = '#/'; if (vista === 'edificio') aplica(); else { ruta = { tipo: 'inicio' }; ponVista('edificio'); } });
    $('[data-solo-propio]').addEventListener('change', e => { soloPropio = e.target.checked; aplica(); });
    const entrada = $('[data-buscar]');
    entrada.addEventListener('input', () => {
      busqueda = entrada.value;
      if (busqueda.trim() && location.hash.length > 2) { history.replaceState(null, '', '#/'); }
      aplica();
    });
    document.addEventListener('keydown', e => {
      if (e.key === '/' && document.activeElement !== entrada) { e.preventDefault(); entrada.focus(); }
      if (e.key === 'Escape') {
        if (e.defaultPrevented) return;      // la cabecera global ya la ha consumido (cierra su menú móvil)
        if (document.activeElement === entrada && entrada.value) { entrada.value = ''; busqueda = ''; aplica(); return; }
        if (ruta.tipo === 'cap') location.hash = '#/d/' + ruta.dim; else if (ruta.tipo !== 'inicio') location.hash = '#/';
        else if (fijada && enDespiece()) { fijada = null; refresca(); }
      }
    });
    window.addEventListener('hashchange', () => aplica(true));
    let redimension = null;
    window.addEventListener('resize', () => { clearTimeout(redimension); redimension = setTimeout(dibujaMuestras, 120); });

    // Estado guardado en la dirección (sobrevive al cambio de idioma, que recarga la página)
    const pidoUrl = new URLSearchParams(location.search);
    const vistaPedida = ['despiece', 'planta', 'plano'].includes(pidoUrl.get('vista')) ? pidoUrl.get('vista') : null;
    if (pidoUrl.get('q')) { busqueda = pidoUrl.get('q'); $('[data-buscar]').value = busqueda; }
    if (pidoUrl.get('propio') === '1') { soloPropio = true; $('[data-solo-propio]').checked = true; }

    pintaFijos();
    aplica('carga');
    if (vistaPedida) ponVista(vistaPedida);
    // Los dibujos con letra se repasan cuando llegan las fuentes.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { despiece.redibuja(); dibujaMuestras(); });
  };
})();
