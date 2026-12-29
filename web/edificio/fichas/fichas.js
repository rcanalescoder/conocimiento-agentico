/* Fichas de las piezas: qué aporta cada una, qué cambia en un proyecto, qué toca del modelo y del negocio y con qué choca.
   Los datos los monta web/fichas/generar.mjs. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const TEXTOS = {
    es: {
      laPeticion: 'La petición', laSkill: 'La skill', elHook: 'El hook', copiar: 'Copiar', copiado: 'Copiado', noCopia: 'No se ha podido copiar. Selecciona el texto y cópialo a mano.', cargaTexto: 'Cargando el texto…', falloTexto: 'No se ha podido cargar el texto. Ábrelo en el catálogo:',
      entero: 'Ver el texto completo', principio: 'Ver solo el principio', original: 'Sin traducir todavía: es el original en castellano.', traducido: '',
      paraClaude: 'En Claude Code, esto se añade a `.claude/settings.json`, sin borrar lo que ya tengas:', paraCodex: 'En Codex se declara en `.codex/hooks.json`, con el mismo programa. El proyecto tiene que ser de confianza y los hooks se aprueban con `/hooks`:', elPrograma: 'Y este es el programa que ejecuta. Guárdalo como `.claude/hooks/{f}` y léelo antes: se ejecuta en tu ordenador.',
      pagina: 'Fichas de las piezas del catálogo de activos agénticos · hardMent', salto: 'Saltar al contenido', titulo: 'Fichas', barra: 'Catálogo de activos agénticos',
      explorar: 'Explorar', arranque: 'Petición de inicio', modelo: 'Modelo del proyecto', visor: 'Visor', glosario: 'Glosario', guia: 'Guía explicada',
      consultar: 'Consultar las fichas', aporta: 'Por lo que aporta', documentos: 'Por documento', choques: 'Choques', buscar: 'Buscar una pieza', limpiar: 'Borrar búsqueda', cargando: 'Cargando las fichas…',
      total: '{n} piezas, una ficha por cada una', fallo: 'No se han podido cargar las fichas. Recarga la página o vuelve más tarde.',
      intro: 'Cada ficha cuenta qué ganas con una pieza y qué cambia en un proyecto, siempre con la misma aplicación de ejemplo.', elige: 'Elige qué quieres conseguir',
      todas: 'Todas', peticion: 'Petición', skill: 'Skill', hook: 'Hook', peticiones: 'Peticiones', skills: 'Skills', hooks: 'Hooks', tipoPieza: 'Tipo de pieza',
      piezas: '{n} piezas', pieza1: '1 pieza', nada: 'No hay piezas de este tipo aquí.',
      caso: 'La aplicación de ejemplo', hace: 'Qué hace', cifras: 'Las cifras que se repiten',
      introDoc: 'Elige un documento del modelo y verás qué piezas lo crean, lo cambian o lo leen.', crea: 'Crea', cambia: 'Cambia', lee: 'Lee', creaL: 'Piezas que lo crean', cambiaL: 'Piezas que lo cambian', leeL: 'Piezas que lo leen',
      noDoc: 'Ninguna pieza lo toca de forma directa.', enModelo: 'Ver el documento en el modelo',
      introCho: 'Hay piezas que piden cosas distintas en el mismo momento. Aquí ves cada caso y qué hacer con él.', nadaCho: 'Hemos leído las piezas del catálogo unas contra otras y no hay dos que pidan cosas distintas en el mismo momento. Cuando una necesita que otra vaya antes, lo dice su propio texto. Si encontramos un choque, aparecerá aquí con lo que hay que hacer.',
      contradice: 'Se contradicen', repite: 'Hacen lo mismo', orden: 'Importa el orden', carga: 'Juntas pesan demasiado',
      contradiceD: 'Dan instrucciones que no se pueden cumplir a la vez.', repiteD: 'Con una de las dos basta para el mismo trabajo.', ordenD: 'Funcionan juntas si se usan una detrás de otra.', cargaD: 'Las dos a la vez alargan el trabajo o llenan el contexto del agente.',
      primero: 'Primero', despuesDe: 'Después', queHacer: 'Qué hacer',
      volver: 'Volver a las fichas', valor: 'Qué ganas', cambiaP: 'Qué cambia en el proyecto', sin: 'Sin la pieza', con: 'Con la pieza', queda: 'Qué queda escrito', comprobar: 'Cómo lo compruebas',
      tocaModelo: 'Qué toca del modelo del proyecto', nadaModelo: 'No escribe ni lee documentos concretos del modelo.', enlaces: 'Los enlaces que escribe o comprueba', tocaNegocio: 'Qué toca del vocabulario del negocio',
      grafo: 'Términos de la aplicación de ejemplo. En color, los de esta ficha: {t}.', leyenda: 'La flecha va hacia el dato que se calcula.',
      conflicto: 'Con qué puede chocar', sinChoque: 'No hemos encontrado otra pieza del catálogo que choque con esta.',
      noUsar: 'Cuándo no usarla', ayuda: 'Valores que ayuda a conseguir', sinValores: 'El mapa de valor no le atribuye ninguno.', relacionadas: 'Piezas relacionadas',
      requiere: 'Necesita', amplia: 'Amplía', adapta: 'Adapta', requiereI: 'La necesita', ampliaI: 'La amplía', adaptaI: 'La adapta', abrir: 'Abrir la pieza', enMapa: 'Verla en el mapa de valor', masValores: 'Ver los {n}',
      anterior: 'Anterior', siguiente: 'Siguiente', resultados: 'Resultados para «{q}»', uno: '1 pieza', falta: 'Prueba con otra palabra o con el número de la pieza.', estado: '{n} resultados',
      docsN: '{n} documentos', doc1: '1 documento', valN: '{n} valores', val1: '1 valor', choN: '{n} choques', cho1: '1 choque', noExiste: 'No hay ninguna ficha con ese nombre.', caso2: 'El ejemplo es siempre el mismo: {a}'
    },
    en: {
      laPeticion: 'The prompt', laSkill: 'The skill', elHook: 'The hook', copiar: 'Copy', copiado: 'Copied', noCopia: 'Could not copy. Select the text and copy it by hand.', cargaTexto: 'Loading the text…', falloTexto: 'The text could not be loaded. Open it in the catalogue:',
      entero: 'Show the full text', principio: 'Show only the beginning', original: 'Not translated yet: this is the Spanish original.', traducido: 'Translated from the Spanish original.',
      paraClaude: 'In Claude Code, add this to `.claude/settings.json`, without deleting what you already have:', paraCodex: 'In Codex it is declared in `.codex/hooks.json`, with the same program. The project has to be trusted and the hooks are approved with `/hooks`:', elPrograma: 'And this is the program it runs. Save it as `.claude/hooks/{f}` and read it first: it runs on your computer.',
      pagina: 'Item sheets for the agentic assets catalogue · hardMent', salto: 'Skip to content', titulo: 'Item sheets', barra: 'Agentic assets catalogue',
      explorar: 'Explore', arranque: 'Starter prompt', modelo: 'Project model', visor: 'Viewer', glosario: 'Glossary', guia: 'Explanatory guide',
      consultar: 'Browse the sheets', aporta: 'By benefit', documentos: 'By document', choques: 'Clashes', buscar: 'Search for an item', limpiar: 'Clear search', cargando: 'Loading the sheets…',
      total: '{n} items, one sheet each', fallo: 'The sheets could not be loaded. Reload the page or come back later.',
      intro: 'Each sheet explains what you gain from an item and what changes in a project, always with the same example application.', elige: 'Choose what you want to achieve',
      todas: 'All', peticion: 'Prompt', skill: 'Skill', hook: 'Hook', peticiones: 'Prompts', skills: 'Skills', hooks: 'Hooks', tipoPieza: 'Type of item',
      piezas: '{n} items', pieza1: '1 item', nada: 'There are no items of this type here.',
      caso: 'The example application', hace: 'What it does', cifras: 'The figures that come up again',
      introDoc: 'Choose a document in the model to see which items create, change or read it.', crea: 'Creates', cambia: 'Changes', lee: 'Reads', creaL: 'Items that create it', cambiaL: 'Items that change it', leeL: 'Items that read it',
      noDoc: 'No item touches it directly.', enModelo: 'See the document in the model',
      introCho: 'Some items ask for different things at the same moment. Here is each case and what to do about it.', nadaCho: 'We have read the catalogue items against one another, and no two ask for different things at the same moment. When one needs another to go first, its own text says so. If we find a clash, it will appear here with what to do about it.',
      contradice: 'They contradict each other', repite: 'They do the same job', orden: 'The order matters', carga: 'Too much together',
      contradiceD: 'Their instructions cannot both be followed at once.', repiteD: 'One of the two is enough for the same job.', ordenD: 'They work together if used one after the other.', cargaD: 'Using both at once slows the work or fills the agent’s context.',
      primero: 'First', despuesDe: 'Then', queHacer: 'What to do',
      volver: 'Back to the sheets', valor: 'What you gain', cambiaP: 'What changes in the project', sin: 'Without the item', con: 'With the item', queda: 'What is left in writing', comprobar: 'How you check it',
      tocaModelo: 'What it touches in the project model', nadaModelo: 'It does not write or read specific documents in the model.', enlaces: 'The links it writes or checks', tocaNegocio: 'What it touches in the business vocabulary',
      grafo: 'Terms in the example application. In colour, those on this sheet: {t}.', leyenda: 'The arrow points to the figure being calculated.',
      conflicto: 'What it can clash with', sinChoque: 'We have not found another catalogue item that clashes with this one.',
      noUsar: 'When not to use it', ayuda: 'Values it helps you achieve', sinValores: 'The value map does not assign it any.', relacionadas: 'Related items',
      requiere: 'Needs', amplia: 'Extends', adapta: 'Adapts', requiereI: 'Needed by', ampliaI: 'Extended by', adaptaI: 'Adapted by', abrir: 'Open the item', enMapa: 'See it on the value map', masValores: 'See all {n}',
      anterior: 'Previous', siguiente: 'Next', resultados: 'Results for “{q}”', uno: '1 item', falta: 'Try another word or the item number.', estado: '{n} results',
      docsN: '{n} documents', doc1: '1 document', valN: '{n} values', val1: '1 value', choN: '{n} clashes', cho1: '1 clash', noExiste: 'There is no sheet with that name.', caso2: 'The example is always the same: {a}'
    }
  };
  const L = (function () {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'es' || q === 'en') return q;
    try { const g = localStorage.getItem('catalogosdd-idioma'); if (g === 'es' || g === 'en') return g; } catch (e) { /* sin almacenamiento */ }
    for (const l of navigator.languages || []) { const c = String(l).slice(0, 2).toLowerCase(); if (c === 'es' || c === 'en') return c; }
    return 'es';
  })();
  const T = (k, v) => TEXTOS[L][k].replace(/\{(\w+)\}/g, (_, n) => v[n]);
  document.documentElement.lang = L;
  document.title = T('pagina');
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = T(e.getAttribute('data-t')); });
  document.querySelectorAll('[data-t-label]').forEach(e => e.setAttribute('aria-label', T(e.getAttribute('data-t-label'))));
  document.querySelectorAll('[data-idioma]').forEach(a => a.setAttribute('href', a.getAttribute('href') + '?lang=' + L));
  $('[data-filtro]').placeholder = T('buscar');

  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // Las rutas y nombres de fichero se marcan solos: así se distinguen de la frase.
  const texto = t => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/(^|[\s(])((?:\.?[\w<>{}.-]+\/)+[\w<>{}.*-]*[\w}>*]|[\w-]+\.(?:md|json|ya?ml|mjs|js|html)|\.\/[\w-]+)(?![^<]*<\/code>)/g, '$1<code>$2</code>');
  const panel = $('[data-panel]'), campo = $('[data-filtro]'), limpiar = $('[data-limpiar]'), estado = $('[data-estado]');
  const CLASES = { peticion: 'P', skill: 'S', hook: 'H' };
  let D, F, tipo = 'todas', textos = null, bloques = [];
  const cuenta = (n, uno, varios) => n === 1 ? T(uno) : T(varios, { n });

  fetch(`datos-${L}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => {
    D = d; F = new Map(d.fichas.map(f => [f.id, f]));
    $('[data-total]').textContent = T('total', { n: d.fichas.length });
    window.addEventListener('hashchange', () => muestra(true));
    muestra(false);
  }).catch(() => { panel.innerHTML = `<p class="fc-aviso">${T('fallo')}</p>`; });

  const choquesDe = id => D.choques.filter(c => c.a === id || c.b === id);
  const toca = f => [...f.modelo.crea, ...f.modelo.cambia, ...f.modelo.lee];
  const etiqueta = f => `<span class="fc-tipo fc-tipo--${CLASES[f.tipo]}">${T(f.tipo)}</span><span class="fc-id">${f.id}</span>`;
  const enlace = id => F.has(id) ? `<a href="#${id}">${esc(F.get(id).titulo)}</a>` : esc(id);

  const fila = f => `<li class="fc-fila fc-borde--${CLASES[f.tipo]}"><a href="#${f.id}"><span class="fc-fila__cab">${etiqueta(f)}</span><strong>${esc(f.titulo)}</strong><span class="fc-fila__valor">${esc(f.t.valor)}</span></a></li>`;
  const filtra = l => tipo === 'todas' ? l : l.filter(f => f.tipo === tipo);
  const lista = l => l.length ? `<ul class="fc-lista">${l.map(fila).join('')}</ul>` : `<p class="fc-aviso">${T('nada')}</p>`;
  const botones = l => `<div class="fc-filtro" role="group" aria-label="${T('tipoPieza')}">${[['todas', 'todas'], ['peticion', 'peticiones'], ['skill', 'skills'], ['hook', 'hooks']].map(([k, t]) => `<button type="button" data-tipo="${k}" aria-pressed="${tipo === k}">${T(t)} <span>${k === 'todas' ? l.length : l.filter(f => f.tipo === k).length}</span></button>`).join('')}</div>`;

  function vistaAporta(n) {
    const t = D.temas[n] ? n : 0, l = D.fichas.filter(f => f.tema === t);
    return `<p class="fc-intro">${T('intro')}</p>
    <div class="fc-dos"><nav class="fc-temas" aria-label="${T('elige')}"><h2>${T('elige')}</h2><ol>${D.temas.map((x, i) => `<li><a href="#aporta/${i + 1}"${i === t ? ' aria-current="true"' : ''}><span>${esc(x)}</span><small>${D.fichas.filter(f => f.tema === i).length}</small></a></li>`).join('')}</ol></nav>
    <section><div class="gl-fila"><h2 tabindex="-1">${esc(D.temas[t])}</h2>${botones(l)}</div>${lista(filtra(l))}</section></div>
    ${ejemplo()}`;
  }
  const ejemplo = () => `<section class="fc-ejemplo"><h2>${T('caso')}</h2><p>${esc(D.ejemplo.app)} ${esc(D.ejemplo.personas)}</p><div class="fc-par"><div><h3>${T('hace')}</h3><ul>${D.ejemplo.hace.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div><h3>${T('cifras')}</h3><ul>${D.ejemplo.cifras.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div></section>`;

  function vistaDocumentos(id) {
    const t = D.tipos.find(x => x.id === id) || D.tipos.find(x => x.id === 'requirement'), usos = ['crea', 'cambia', 'lee'].map(k => [k, D.fichas.filter(f => f.modelo[k].includes(t.id))]);
    const familia = D.familias.find(f => f.id === t.familia);
    return `<p class="fc-intro">${T('introDoc')}</p><nav class="fc-plano" aria-label="${T('documentos')}">${D.familias.map(f => `<div class="fc-familia fam-${f.id}"><h3>${esc(f.nombre)}</h3><div>${D.tipos.filter(x => x.familia === f.id).map(x => {
      const n = D.fichas.filter(y => toca(y).includes(x.id)).length;
      return `<a class="fc-doc" href="#documentos/${x.id}"${x === t ? ' aria-current="true"' : ''}>${esc(x.nombre)}<small>${n}</small></a>`;
    }).join('')}</div></div>`).join('')}</nav>
    <section class="fc-detalle fam-${familia.id}"><div class="gl-fila"><h2 tabindex="-1">${esc(t.nombre)}</h2><a href="../modelo/?lang=${L}">${T('enModelo')}</a></div><p>${texto(t.resumen)}${t.ruta ? ` <code>${esc(t.ruta)}</code>` : ''}</p>
    ${usos.some(u => u[1].length) ? usos.filter(u => u[1].length).map(([k, l]) => `<h3>${T(k + 'L')} <span class="fc-cuenta">${l.length}</span></h3><ul class="fc-chips">${l.map(f => `<li><a class="fc-borde--${CLASES[f.tipo]}" href="#${f.id}"><small>${f.id}</small>${esc(f.titulo)}</a></li>`).join('')}</ul>`).join('') : `<p>${T('noDoc')}</p>`}</section>`;
  }

  const lado = (id, rotulo) => { const f = F.get(id); return `<a class="fc-lado fc-borde--${CLASES[f.tipo]}" href="#${id}">${rotulo ? `<em>${rotulo}</em>` : ''}<span class="fc-fila__cab">${etiqueta(f)}</span><strong>${esc(f.titulo)}</strong></a>`; };
  const SIGNO = { contradice: '<path d="M4 12h9M10 8l4 4-4 4M28 12h-9M22 8l-4 4 4 4"/>', repite: '<path d="M7 9h18M7 15h18"/>', orden: '<path d="M4 12h23M21 6l6 6-6 6"/>', carga: '<path d="M16 4v16M8 12h16"/>' };
  const signo = c => `<span class="fc-signo fc-signo--${c}"><svg viewBox="0 0 32 24" aria-hidden="true">${SIGNO[c]}</svg></span>`;
  const tarjeta = c => `<article class="fc-choque fc-choque--${c.tipo}"><div class="fc-choque__piezas">${lado(c.a, c.tipo === 'orden' ? T('primero') : '')}${signo(c.tipo)}${lado(c.b, c.tipo === 'orden' ? T('despuesDe') : '')}</div><p>${texto(c.que)}</p><p class="fc-regla"><strong>${T('queHacer')}.</strong> ${texto(c.regla)}</p></article>`;
  function vistaChoques() {
    if (!D.choques.length) return `<p class="fc-intro">${T('nadaCho')}</p>`;
    return `<p class="fc-intro">${T('introCho')}</p>${['contradice', 'orden', 'repite', 'carga'].map(k => [k, D.choques.filter(c => c.tipo === k)]).filter(x => x[1].length).map(([k, l]) => `<section class="fc-grupo"><div class="gl-fila"><h2>${T(k)}</h2><small>${l.length}</small></div><p>${T(k + 'D')}</p><div class="fc-choques">${l.map(tarjeta).join('')}</div></section>`).join('')}`;
  }

  // ---------- la ficha ----------
  const MARCA = { crea: '+', cambia: '~', lee: '·' };
  function dibujaModelo(f) {
    const uso = {}; for (const k of ['crea', 'cambia', 'lee']) f.modelo[k].forEach(t => { uso[t] = k; });
    if (!toca(f).length) return `<p class="fc-nada">${T('nadaModelo')}</p>`;
    return `<div class="fc-plano fc-plano--ficha">${D.familias.map(g => `<div class="fc-familia fam-${g.id}"><h4>${esc(g.nombre)}</h4><div>${D.tipos.filter(t => t.familia === g.id).map(t => uso[t.id]
      ? `<a class="fc-doc fc-doc--${uso[t.id]}" href="#documentos/${t.id}" title="${esc(t.resumen.replace(/`/g, ''))}"><b aria-hidden="true">${MARCA[uso[t.id]]}</b>${esc(t.nombre)}<small>${T(uso[t.id])}</small></a>`
      : `<span class="fc-doc fc-doc--no" aria-hidden="true">${esc(t.nombre)}</span>`).join('')}</div></div>`).join('')}</div>`;
  }
  const nombreTipo = id => (D.tipos.find(t => t.id === id) || { nombre: id }).nombre;
  const dibujaEnlaces = f => f.relaciones.length ? `<h4 class="fc-sub">${T('enlaces')}</h4><ul class="fc-enlaces">${f.relaciones.map(r => { const x = D.relaciones[r]; return `<li><span>${esc(nombreTipo(x.de))}</span><i>${esc(x.nombre)}</i><span>${esc(nombreTipo(x.a))}</span></li>`; }).join('')}</ul>` : '';

  const SITIOS = {
    ancho: { w: 910, h: 292, caja: [150, 40], p: { 'bank-statement': [80, 36], receipt: [80, 108], 'household-member': [80, 180], 'spending-date': [80, 252], expense: [285, 144], category: [470, 36], amount: [470, 144], refund: [470, 252], budget: [650, 36], share: [650, 118], 'monthly-total': [650, 230], 'budget-left': [830, 144] } },
    alto: { w: 360, h: 420, caja: [106, 46], p: { 'bank-statement': [60, 30], receipt: [180, 30], 'household-member': [300, 30], 'spending-date': [60, 120], expense: [180, 120], category: [300, 120], refund: [60, 210], amount: [180, 210], budget: [300, 210], 'monthly-total': [60, 300], share: [180, 300], 'budget-left': [300, 390] } }
  };
  function dibujaNegocio(f, forma) {
    const S = SITIOS[forma], [w, h] = S.caja, si = new Set(f.negocio), nombre = Object.fromEntries(D.ejemplo.terminos.map(t => [t.id, t.nombre]));
    const borde = (de, a) => { const [x, y] = S.p[de], [u, v] = S.p[a], dx = u - x, dy = v - y, k = Math.min(dx ? (w / 2 + 3) / Math.abs(dx) : 9, dy ? (h / 2 + 3) / Math.abs(dy) : 9); return [x + dx * k, y + dy * k]; };
    const lineas = D.ejemplo.relaciones.map(r => {
      const calcula = r.tipo === 'is-calculated-from', [de, a] = calcula ? [r.a, r.de] : [r.de, r.a], [x, y] = borde(de, a), [u, v] = borde(a, de), viva = si.has(de) && si.has(a);
      return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${u.toFixed(1)}" y2="${v.toFixed(1)}" class="${viva ? 'si' : ''}"${calcula ? ` marker-end="url(#fl-${forma}${viva ? '-si' : ''})"` : ''}/>`;
    }).join('');
    const partes = t => { if (forma === 'ancho' || t.length < 13) return [t]; const i = t.indexOf(' ', 4); return i < 0 ? [t] : [t.slice(0, i), t.slice(i + 1)]; };
    const cajas = Object.entries(S.p).map(([id, [x, y]]) => { const l = partes(nombre[id]); return `<g class="${si.has(id) ? 'si' : ''}"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="7"/><text x="${x}" y="${y + (l.length > 1 ? -3 : 5)}" text-anchor="middle">${l.map((p, i) => `<tspan x="${x}"${i ? ' dy="15"' : ''}>${esc(p)}</tspan>`).join('')}</text></g>`; }).join('');
    const punta = (id, c) => `<marker id="fl-${forma}${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto" class="${c}"><path d="M0 0 8 4 0 8z"/></marker>`;
    return `<svg class="fc-negocio fc-negocio--${forma}" viewBox="0 0 ${S.w} ${S.h}" role="img" aria-label="${esc(T('grafo', { t: f.negocio.map(t => nombre[t]).join(', ') }))}"><defs>${punta('', '')}${punta('-si', 'si')}</defs>${lineas}${cajas}</svg>`;
  }
  const definiciones = f => `<dl class="fc-terminos">${f.negocio.map(id => { const t = D.ejemplo.terminos.find(x => x.id === id); return `<div><dt>${esc(t.nombre)}</dt><dd>${esc(t.es)}</dd></div>`; }).join('')}</dl>`;
  function chocaCon(f) {
    const l = choquesDe(f.id);
    return l.length ? `<div class="fc-choques">${l.map(c => {
      const otra = c.a === f.id ? c.b : c.a, papel = c.tipo === 'orden' ? (c.a === f.id ? T('despuesDe') : T('primero')) : '';
      return `<article class="fc-choque fc-choque--${c.tipo}"><div class="fc-choque__uno">${signo(c.tipo)}<span>${T(c.tipo)}</span></div>${lado(otra, papel)}<p>${texto(c.que)}</p><p class="fc-regla"><strong>${T('queHacer')}.</strong> ${texto(c.regla)}</p></article>`;
    }).join('')}</div>` : `<p class="fc-nada">${T('sinChoque')}</p>`;
  }
  function vistaFicha(id) {
    const f = F.get(id), grupo = D.fichas.filter(x => x.tema === f.tema), i = grupo.indexOf(f), nCho = choquesDe(id).length, nDoc = toca(f).length;
    const rel = [...f.usa.map(r => [T(r.tipo), r.con]), ...f.usadaPor.map(r => [T(r.tipo + 'I'), r.con])], valores = f.valores.map(v => `<li><a href="/conocimiento-agentico/mapa-de-activos.html?lang=${L}#${v}">${esc(D.valores[v])}</a></li>`);
    return `<a class="gl-volver" href="#aporta/${f.tema + 1}">← ${T('volver')}</a>
    <article class="ficha fc-ficha fc-ficha--${CLASES[f.tipo]}">
      <header class="ficha__cab"><div class="cab__texto"><p class="migas"><a href="#aporta/${f.tema + 1}">${esc(D.temas[f.tema])}</a></p><h2 tabindex="-1">${esc(f.titulo)}</h2><p class="fc-meta">${etiqueta(f)}</p><p class="frase">${esc(f.t.valor)}</p></div>
        <ul class="fc-resumen"><li><a href="#${id}/modelo"><b>${nDoc}</b>${cuenta(nDoc, 'doc1', 'docsN').replace(/^\d+ /, '')}</a></li><li><a href="#${id}/valores"><b>${f.valores.length}</b>${cuenta(f.valores.length, 'val1', 'valN').replace(/^\d+ /, '')}</a></li><li><a href="#${id}/choques"><b>${nCho}</b>${cuenta(nCho, 'cho1', 'choN').replace(/^\d+ /, '')}</a></li></ul></header>
      <div class="cuerpo"><div class="principal">
        <h3>${T(ROTULO[f.tipo])}</h3><div data-pieza><p class="fc-aviso">${T('cargaTexto')}</p></div>
        <h3>${T('cambiaP')}</h3>
        <div class="fc-cambio"><section class="fc-antes"><h4>${T('sin')}</h4><p>${texto(f.t.antes)}</p></section><svg class="fc-flecha" viewBox="0 0 40 24" aria-hidden="true"><path d="M2 12h34M27 3l9 9-9 9"/></svg><section class="fc-despues"><h4>${T('con')}</h4><p>${texto(f.t.despues)}</p></section></div>
        <div class="fc-par"><section><h3>${T('queda')}</h3><p>${texto(f.t.queda)}</p></section><section><h3>${T('comprobar')}</h3><p>${texto(f.t.comprobar)}</p></section></div>
        <h3 id="modelo-de-la-ficha" data-ancla="modelo">${T('tocaModelo')}</h3><p>${texto(f.t.modelo)}</p>${dibujaModelo(f)}${dibujaEnlaces(f)}
        <h3>${T('tocaNegocio')}</h3><p>${texto(f.t.negocio)}</p>${dibujaNegocio(f, 'ancho')}${dibujaNegocio(f, 'alto')}<p class="fc-leyenda">${T('leyenda')}</p>${definiciones(f)}
        <h3 data-ancla="choques">${T('conflicto')}</h3>${chocaCon(f)}
      </div>
      <aside class="lateral"><div class="fc-no"><h3>${T('noUsar')}</h3><p>${texto(f.t.noUsar)}</p></div>
        <div data-ancla="valores"><h3>${T('ayuda')}</h3>${valores.length ? `<ul class="fc-valores">${valores.slice(0, 5).join('')}</ul>${valores.length > 5 ? `<details><summary>${T('masValores', { n: valores.length })}</summary><ul class="fc-valores">${valores.slice(5).join('')}</ul></details>` : ''}` : `<p>${T('sinValores')}</p>`}</div>
        ${rel.length ? `<div><h3>${T('relacionadas')}</h3><ul class="fc-rel">${rel.map(([r, x]) => `<li><small>${r}</small>${enlace(x)}</li>`).join('')}</ul></div>` : ''}
        <div class="fc-ir"><a href="../?lang=${L}#/p/${id}">${T('abrir')}</a><a href="/conocimiento-agentico/mapa-de-activos.html?lang=${L}#${id}">${T('enMapa')}</a></div>
      </aside></div>
    </article>
    <nav class="fc-paso">${i > 0 ? `<a href="#${grupo[i - 1].id}"><small>← ${T('anterior')}</small>${esc(grupo[i - 1].titulo)}</a>` : '<span></span>'}${i < grupo.length - 1 ? `<a href="#${grupo[i + 1].id}"><small>${T('siguiente')} →</small>${esc(grupo[i + 1].titulo)}</a>` : ''}</nav>
    <p class="fc-leyenda">${esc(T('caso2', { a: D.ejemplo.app }))}</p>`;
  }

  // ---------- el texto de la pieza ----------
  // Va lo primero de la ficha. Los textos están en su propio fichero, que se pide una sola vez, al abrir la primera ficha.
  const ROTULO = { peticion: 'laPeticion', skill: 'laSkill', hook: 'elHook' };
  const pideTextos = () => textos || (textos = fetch(`textos-${L}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { textos = null; throw e; }));
  const lineas = t => t.split('\n').reduce((n, l) => n + Math.max(1, Math.ceil(l.length / 90)), 0);
  function bloque(t, etiqueta, nota) {
    const n = bloques.push(t) - 1, largo = lineas(t) > 16;
    return `${nota ? `<p>${texto(nota)}</p>` : ''}<div class="fc-pieza"><div class="fc-pieza__cab"><span>${etiqueta}</span><button type="button" data-copia="${n}">${T('copiar')}</button></div><pre id="fc-texto-${n}" class="fc-pieza__texto${largo ? ' a-medias' : ''}" tabindex="0">${esc(t)}</pre>${largo ? `<button type="button" class="fc-pieza__resto" data-resto="${n}" aria-controls="fc-texto-${n}" aria-expanded="false">${T('entero')}</button>` : ''}</div>`;
  }
  function dibujaPieza(f, x) {
    bloques = [];
    if (f.tipo !== 'hook') return bloque(x.texto, `${f.id} · ${f.version}`) + (x.original || T('traducido') ? `<p class="fc-leyenda">${T(x.original ? 'original' : 'traducido')}</p>` : '');
    return bloque(x.config, '.claude/settings.json', T('paraClaude')) + (x.codex ? bloque(x.codex, '.codex/hooks.json', T('paraCodex')) : '') + (x.programa ? bloque(x.programa, esc(x.fichero), T('elPrograma', { f: x.fichero })) : '');
  }
  function ponPieza(id) {
    const hueco = panel.querySelector('[data-pieza]'); if (!hueco) return Promise.resolve();
    return pideTextos().then(t => { if (hueco.isConnected !== false) hueco.innerHTML = dibujaPieza(F.get(id), t[id]); })
      .catch(() => { hueco.innerHTML = `<p class="fc-aviso">${T('falloTexto')} <a href="../?lang=${L}#/p/${id}">${id}</a></p>`; });
  }
  function copia(n, b) {
    const listo = k => { b.textContent = T(k); estado.textContent = T(k); setTimeout(() => { b.textContent = T('copiar'); }, 2500); };
    const aMano = () => { const s = window.getSelection(), r = document.createRange(); r.selectNodeContents($('#fc-texto-' + n)); s.removeAllRanges(); s.addRange(r); listo('noCopia'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(bloques[n]).then(() => listo('copiado'), aMano); else aMano();
  }
  function despliega(n, b) {
    const caja = $('#fc-texto-' + n), abre = caja.classList.contains('a-medias');
    caja.classList.toggle('a-medias', !abre); b.textContent = T(abre ? 'principio' : 'entero'); b.setAttribute('aria-expanded', String(abre));
  }

  // ---------- buscar ----------
  const llano = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function busca(q) {
    const p = llano(q).split(/\s+/).filter(Boolean);
    return D.fichas.map(f => {
      const id = llano(f.id), t = llano(f.titulo), v = llano(f.t.valor), r = llano(Object.values(f.t).join(' '));
      if (!p.every(x => id.includes(x) || t.includes(x) || v.includes(x) || r.includes(x))) return null;
      return [f, p.reduce((n, x) => n + (id === x || id.replace(/^[psh]-0*/, '') === x ? 20 : id.includes(x) ? 8 : 0) + (t.includes(x) ? 6 : 0) + (v.includes(x) ? 3 : 0) + 1, 0)];
    }).filter(Boolean).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  }

  function muestra(mueve) {
    const ruta = decodeURIComponent(location.hash.slice(1)), [pedido, dos] = [ruta.split('/')[0], ruta.split('/').slice(1).join('/')];
    // Un enlace antiguo a una pieza que se integró en otra abre la ficha de la que la contiene.
    const uno = F.has(pedido) ? pedido : D.fichas.find(f => f.alias?.includes(pedido))?.id || pedido;
    let modo = 'aporta', html, ancla = '';
    if (uno === 'buscar' && dos) {
      const l = busca(dos); if (campo.value !== dos) campo.value = dos;
      estado.textContent = T('estado', { n: l.length }); modo = '';
      html = `<div class="gl-fila"><h2>${esc(T('resultados', { q: dos }))}</h2><small>${cuenta(l.length, 'pieza1', 'piezas')}</small></div>${l.length ? lista(l) : `<p class="fc-aviso">${T('falta')}</p>`}`;
    } else {
      campo.value = ''; estado.textContent = '';
      if (F.has(uno)) { html = vistaFicha(uno); ancla = dos; modo = ''; }
      else if (uno === 'documentos') { html = vistaDocumentos(dos); modo = uno; }
      else if (uno === 'choques') { html = vistaChoques(); modo = uno; }
      else html = (uno && uno !== 'aporta' ? `<p class="fc-aviso">${T('noExiste')}</p>` : '') + vistaAporta((parseInt(dos, 10) || 1) - 1);
    }
    limpiar.hidden = !campo.value;
    panel.innerHTML = html;
    const puesta = F.has(uno) ? ponPieza(uno) : null;
    document.title = (F.has(uno) ? F.get(uno).titulo + ' · ' : '') + T('pagina');
    document.querySelectorAll('[data-modo]').forEach(a => { if (a.dataset.modo === modo) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (!mueve && !ancla) return;
    if (uno === 'buscar') return;
    const e = (ancla && panel.querySelector(`[data-ancla="${ancla.replace(/\W/g, '')}"]`)) || (F.has(uno) ? panel : dos ? panel.querySelector('h2[tabindex]') : panel);
    const alto = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hm-envoltura-alto')) || 0;
    const va = () => window.scrollTo({ top: e.getBoundingClientRect().top + window.scrollY - alto - 16 });
    va(); if (puesta && ancla) puesta.then(() => { if (e.isConnected) va(); }); // El texto empuja lo de abajo al llegar.
    const foco = F.has(uno) ? panel.querySelector('h2') : null; if (foco) foco.focus({ preventScroll: true });
  }
  $('[data-form]').addEventListener('submit', e => e.preventDefault());
  campo.addEventListener('input', () => {
    if (!D) return; const q = campo.value.trim(), nueva = q ? '#buscar/' + encodeURIComponent(q) : '#aporta';
    history[location.hash.startsWith('#buscar/') || !q ? 'replaceState' : 'pushState'](null, '', nueva); const v = campo.value; muestra(false); campo.value = v; limpiar.hidden = !v;
  });
  limpiar.addEventListener('click', () => { history.replaceState(null, '', '#aporta'); muestra(false); campo.focus(); });
  panel.addEventListener('click', e => {
    const b = e.target.closest('[data-copia],[data-resto]'); if (!b) return;
    if (b.dataset.copia) copia(+b.dataset.copia, b); else despliega(+b.dataset.resto, b);
  });
  panel.addEventListener('click', e => { const b = e.target.closest('[data-tipo]'); if (!b) return; tipo = b.dataset.tipo; muestra(false); const n = panel.querySelector(`[data-tipo="${tipo}"]`); if (n) n.focus({ preventScroll: true }); });
})();
