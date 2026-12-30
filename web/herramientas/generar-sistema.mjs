import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { zipIngles } from '../traduccion-en/zip-en.mjs';
import { leerTodos, htmlBloques, enLinea, resumenDe, ANCLAS, TITULOS, obligacionesDe } from './arquitectura-adr.mjs';
const OUT = new URL('../sistema/', import.meta.url).pathname;
const TX = { es: {}, en: {} };
// Las cifras de las páginas salen del catálogo generado: el del libro (CG) y el del equipo (CE).
const [CG, CE] = ['general', 'equipo'].map(k => JSON.parse(fs.readFileSync(new URL(`../../dist/${k}/catalogo.json`, import.meta.url), 'utf8')));
// El total de piezas y su desglose salen de las mismas piezas: peticiones (con las de arranque), skills y hooks suman el total.
const TOTALES = { peticiones: CG.piezas.filter(p => p.tipo === 'peticion').length };
if (TOTALES.peticiones + CG.cifras.skills + CG.cifras.hooks + (CG.cifras.adr || 0) !== CG.piezas.length || CG.cifras.adr) throw new Error('El desglose de piezas del catálogo del libro no suma su total: revisa la frase de la portada.');
let page = '', n = 0;
const reg = (es, en, key) => { const k = key || `${page}.${++n}`; if (TX.es[k] !== undefined && TX.es[k] !== es && key) throw new Error('clave repetida distinta ' + k); TX.es[k] = es; TX.en[k] = en; return k; };
const el = (tag, es, en, attrs = '', key) => { const k = reg(es, en, key); return `<${tag}${attrs ? ' ' + attrs : ''} data-t="${k}">${es}</${tag}>`; };
const lab = (es, en) => { const k = reg(es, en); return `aria-label="${es}" title="${es}" data-t-label="${k}"`; };
// Plano del vídeo «Gobierno corporativo…»: 1600×900, en castellano y en inglés (recursos/video-<id>-es|en.webp). Va en la
// columna de lectura, con la misma figura que las capturas, y apoya al texto: no lo sustituye.
// Planos recortados al dibujo (sin el margen ni la leyenda del vídeo); el resto va a 1600 × 900.
const TAM_PLANO = { 'esquema-completo': [1352, 692], 'servidor-mcp': [1529, 774], 'que-trae-el-zip': [1499, 616] };
const fotograma = (id, alt, altEn, pie, pieEn) => `<figure class="captura captura--video"><img src="recursos/video-${id}-es.webp" data-src-en="recursos/video-${id}-en.webp" width="${(TAM_PLANO[id] || [1600])[0]}" height="${(TAM_PLANO[id] || [0, 900])[1]}" loading="lazy" decoding="async" alt="${alt}" ${lab(alt, altEn)}>${el('figcaption', pie, pieEn)}</figure>`;
// Dibujos de la sección «Los dos repositorios»: los pinta web/herramientas/repos/dibujar.mjs, en ancho (la columna de
// lectura) y en estrecho (móvil, 620 px o menos), cada uno en castellano y en inglés.
const MEDIDAS_REPOS = JSON.parse(fs.readFileSync(new URL('./repos/medidas.json', import.meta.url), 'utf8'));
const diagrama = (id, alt, altEn, pie, pieEn) => {
  const [aW, aH] = MEDIDAS_REPOS[`repos-${id}-ancho`], [eW, eH] = MEDIDAS_REPOS[`repos-${id}-estrecho`];
  return `<figure class="captura captura--diagrama"><picture><source media="(max-width: 620px)" srcset="recursos/repos-${id}-estrecho-es.webp" data-srcset-en="recursos/repos-${id}-estrecho-en.webp" width="${eW}" height="${eH}"><img src="recursos/repos-${id}-ancho-es.webp" data-src-en="recursos/repos-${id}-ancho-en.webp" width="${aW}" height="${aH}" loading="lazy" decoding="async" alt="${alt}" ${lab(alt, altEn)}></picture>${el('figcaption', pie, pieEn)}</figure>`;
};
// ---------- aviso legal ----------
// La fuente es AVISO-LEGAL.md (castellano, el que vale) y LEGAL-NOTICE.md (inglés), en la raíz del repositorio: los mismos ficheros
// que van en los repositorios y dentro de cada paquete. Aquí se pasan a HTML con lo poco de Markdown que usan.
function avisoHtml(md, lang) {
  const AVISO_WEB = 'https://hardment.com/conocimiento-agentico/aviso-legal.html';
  const enLinea = t => t
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, txt, url) => {
      // Las dos versiones del aviso se enlazan entre sí por su página, en el idioma de cada una.
      if (url === 'AVISO-LEGAL.md') url = AVISO_WEB + '?lang=es';
      else if (url === 'LEGAL-NOTICE.md') url = AVISO_WEB + '?lang=en';
      return `<a href="${url}"${/^https?:/.test(url) ? ' rel="noopener"' : ''}>${txt}</a>`;
    });
  // En la web el nombre del fichero no dice nada: la frase de la versión enlaza con el nombre del idioma.
  const FRASE = lang === 'en'
    ? ['the Spanish version, in [AVISO-LEGAL.md](AVISO-LEGAL.md), is the one that prevails', 'the [Spanish version](AVISO-LEGAL.md) is the one that prevails']
    : ['hay una traducción al inglés en [LEGAL-NOTICE.md](LEGAL-NOTICE.md)', 'hay una [traducción al inglés](LEGAL-NOTICE.md)'];
  if (!md.includes(FRASE[0])) throw new Error(`[aviso] no encuentro la frase de la versión del aviso (${lang}) para enlazarla por su idioma`);
  md = md.replace(FRASE[0], FRASE[1]);
  const lineas = md.replace(/\r/g, '').split('\n');
  const titulo = lineas.shift().replace(/^# /, '');
  let version = '';
  while (lineas.length && !lineas[0].startsWith('## ')) { const l = lineas.shift().trim(); if (l && !version) version = enLinea(l); }
  // Bloques: encabezados, párrafos y listas (con un nivel de anidado, de dos espacios).
  const partes = []; let i = 0;
  const lista = (nivel) => {
    const ordenada = /^\s*\d+\. /.test(lineas[i]);
    const items = [];
    while (i < lineas.length) {
      const m = lineas[i].match(/^(\s*)(?:- |\d+\. )(.*)$/);
      if (!m || m[1].length < nivel) break;
      if (m[1].length > nivel) { items[items.length - 1] += lista(m[1].length); continue; }
      items.push(enLinea(m[2])); i++;
    }
    return `<${ordenada ? 'ol' : 'ul'}>${items.map(x => `<li>${x}</li>`).join('')}</${ordenada ? 'ol' : 'ul'}>`;
  };
  while (i < lineas.length) {
    const l = lineas[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = l.match(/^(#{2,3}) (.*)$/))) {
      const nivel = m[1].length, texto = m[2];
      const num = texto.match(/^(\d+)\./);
      const id = num ? `apartado-${num[1]}` : (nivel === 2 && partes.length === 0 ? 'resumen' : (nivel === 2 ? 'texto-completo' : ''));
      partes.push({ tipo: 'h', html: `<h${nivel}${id ? ` id="${id}"` : ''}>${enLinea(texto)}</h${nivel}>` });
      i++; continue;
    }
    if (/^\s*(- |\d+\. )/.test(l)) { partes.push({ tipo: 'l', html: lista(0) }); continue; }
    const p = []; while (i < lineas.length && lineas[i].trim() && !/^(#|\s*- |\s*\d+\. )/.test(lineas[i])) p.push(lineas[i++].trim());
    partes.push({ tipo: 'p', html: `<p>${enLinea(p.join(' '))}</p>` });
  }
  // El resumen es lo que va entre el primer ## y el segundo ## (sin su título).
  const h2 = partes.map((x, k) => x.html.startsWith('<h2') ? k : -1).filter(k => k >= 0);
  const resumen = partes.slice(h2[0] + 1, h2[1]).map(x => x.html).join('\n');
  const cuerpo = partes.map(x => x.html).join('\n');
  return { titulo: enLinea(titulo), version, resumen, cuerpo, lang };
}
const AVISO_ES = avisoHtml(fs.readFileSync(new URL('../../AVISO-LEGAL.md', import.meta.url), 'utf8'), 'es');
const AVISO_EN = avisoHtml(fs.readFileSync(new URL('../../LEGAL-NOTICE.md', import.meta.url), 'utf8'), 'en');
// En descargas el resumen va solo: el texto completo no está «debajo», sino en la página del aviso.
const AVISO = {
  resumenEs: AVISO_ES.resumen.replace('Este resumen no sustituye al texto completo, que va debajo.', 'Este resumen no sustituye al texto completo, que está en el <a href="aviso-legal.html">aviso legal</a>.'),
  resumenEn: AVISO_EN.resumen.replace('This summary does not replace the full text, which follows below.', 'This summary does not replace the full text, which is in the <a href="aviso-legal.html">legal notice</a>.')
};
if (AVISO.resumenEs === AVISO_ES.resumen || AVISO.resumenEn === AVISO_EN.resumen) throw new Error('[aviso] no encuentro la frase «que va debajo» del resumen para cambiarla en descargas');

const cif = (n, name) => `<strong data-cifra="${name}">${n}</strong>`;
const EXT = 'rel="noopener"';
// Qué es y qué no es (petición de Roberto, 9 dic 2026): un estudio experimental, no un producto para producción. Va en la
// portada, en descargas junto a la casilla y al principio de la página del aviso, fuera del texto legal que se acepta.
const NOPROD_ES = `<strong>Esto es un estudio y una propuesta experimental, no un producto para producción.</strong> Puedes usarlo como base para construir tu propio sistema. Si buscas una propuesta comercial a partir de él, <a href="https://hardment.com/#contacto" ${EXT}>escríbenos</a>.`;
const NOPROD_EN = `<strong>This is an experimental study and proposal, not a product for production use.</strong> You can use it as a base to build your own system. If you are looking for a commercial proposal based on it, <a href="https://hardment.com/en/#contacto" ${EXT}>get in touch</a>.`;
const LIBROPAG_ES = `<a href="https://hardment.com/sdd.html" rel="noopener">Página del libro</a>`;
const LEAN = 'https://leanpub.com/desarrollo-agentico-de-software-basado-en-especificaciones';
// Edición inglesa del libro: la versión inglesa de las páginas enlaza esta.
const LEAN_EN = 'https://leanpub.com/agentic-specification-driven-software-development';
const AMZ_EN = 'https://www.amazon.es/dp/B0HSTRL7N9';
const KIN_EN = 'https://www.amazon.es/dp/B0H3C7D5GD';
const REPO = 'https://github.com/rcanalescoder/conocimiento-agentico';
const LIC_ES = `${REPO}/blob/main/LICENCIA.md`;
// Aviso legal (pedido por Roberto el 9 dic 2026; sustituye al «sin garantía» del 8 dic): el mismo texto corto en el pie de todas
// las páginas, la portada y descargas, con enlace a la página del aviso, que se genera desde AVISO-LEGAL.md y LEGAL-NOTICE.md.
const SG_ES = 'Material gratuito, educativo y experimental, sin garantía. Lo usas bajo tu responsabilidad y respondes de lo que tu agente haga con él: revisa cada pieza antes de usarla y haz copias de seguridad. Lee el <a href="aviso-legal.html">aviso legal</a>.';
const SG_EN = 'Free, educational and experimental material, with no warranty. You use it at your own risk and you are responsible for what your agent does with it: review every piece before using it and make backups. Read the <a href="aviso-legal.html">legal notice</a>.';
const SG_T = '<strong>Aviso legal.</strong> ', SG_TEN = '<strong>Legal notice.</strong> ';
const LIC_EN = `${REPO}/blob/main/LICENSE`;
const EJEMPLO = 'https://github.com/rcanalescoder/tickets-por-etapas';
const RESUMEN3 = `${EJEMPLO}/blob/main/etapa-3-empresa/RESUMEN.md`;
const AMZ = 'https://www.amazon.es/dp/B0HSTFV5LC';
const KIN = 'https://www.amazon.es/dp/B0HP67JBVX';
const MCP_URL = 'https://hardment.com/conocimiento-agentico/mcp/conocimiento-agentico-mcp.mjs';
const MCP_SHA = createHash('sha256').update(fs.readFileSync(new URL('../../mcp/conocimiento-agentico-mcp.mjs', import.meta.url))).digest('hex');
const CMD1 = `curl -fsSL -o ~/conocimiento-agentico-mcp.mjs ${MCP_URL}`;
// --acepto-aviso=1 (MCP 0.6.0): la aceptación expresa del aviso legal. Sin ella el servidor no da el catálogo.
const ACEPTO_ES = '<strong>Antes de copiar las órdenes, lee el <a href="aviso-legal.html">aviso legal</a>.</strong> La segunda orden termina con <code>--acepto-aviso=1</code>: al escribirla aceptas la versión 1 del aviso. El material es gratuito y sin garantía, lo usas bajo tu responsabilidad y respondes de lo que tu agente haga con él. Sin ella, el servidor arranca, pero a tu agente solo le da el aviso y cómo aceptarlo, no el catálogo. Para leer el resumen en la terminal: <code>node ~/conocimiento-agentico-mcp.mjs --aviso</code>.';
const ACEPTO_EN = '<strong>Before you copy the commands, read the <a href="aviso-legal.html">legal notice</a>.</strong> The second command ends with <code>--acepto-aviso=1</code>: by typing it you accept version 1 of the notice. The material is free and has no warranty, you use it at your own risk and you are responsible for what your agent does with it. Without it, the server starts, but it only gives your agent the notice and how to accept it, not the catalogue. To read the summary in the terminal: <code>node ~/conocimiento-agentico-mcp.mjs --aviso --idioma en</code>.';
const CMD2 = 'claude mcp add conocimiento-agentico -- node ~/conocimiento-agentico-mcp.mjs --acepto-aviso=1';
const CMDX = 'codex mcp add conocimiento-agentico -- node ~/conocimiento-agentico-mcp.mjs --acepto-aviso=1';
const JSONC = '{"mcpServers":{"conocimiento-agentico":{"command":"node","args":["/ruta/a/conocimiento-agentico-mcp.mjs","--acepto-aviso=1"]}}}';
const DIM = {
  'que-se-pide': ['Qué se pide', 'What is asked for', '#2f6fd6'],
  'como-se-organiza': ['Cómo se organiza', 'How it is organised', '#6a4fc9'],
  'como-se-comprueba': ['Cómo se comprueba', 'How it is checked', '#0f8a8a'],
  'como-se-protege': ['Cómo se protege', 'How it is protected', '#c2412d'],
  'seguridad': ['Seguridad', 'Security', '#b8326e'],
  'como-se-cambia': ['Cómo se cambia', 'How it changes', '#d4880f'],
  'integrar-y-entregar': ['Integrar y entregar', 'Integrate and deliver', '#2c8a4b'],
  'usarla-y-mantenerla': ['Usarla y mantenerla', 'Run and maintain it', '#3d7fa6'],
  'como-trabaja-el-agente': ['Cómo trabaja el agente', 'How the agent works', '#4f5fd1'],
  'coste-y-aprendizaje': ['Coste y aprendizaje', 'Cost and learning', '#9a5a2e'],
  'fundamentos-y-vocabulario': ['Fundamentos y vocabulario', 'Foundations and vocabulary', '#6b7280'],
  'herramientas-del-oficio': ['Herramientas del oficio', 'Tools of the trade', '#55708a'],
  'espectro-y-variantes-del-metodo': ['Espectro y variantes del método', 'Spectrum and variants of the method', '#7a6a92'],
  'conocimiento-entre-proyectos': ['Conocimiento entre proyectos', 'Knowledge across projects', '#5f7f6a'],
};
const planta = id => `<li class="dim-${id}"><a href="../catalogosdd/#/d/${id}" ${''}>${el('span', DIM[id][0], DIM[id][1], '', 'dim.' + id)}</a></li>`.replace(/<a href="([^"]*)" >/, '<a href="$1">');
const etq = (tipo, es, en) => el('span', es, en, `class="etiqueta etiqueta--${tipo}"`);
const OK = () => etq('ok', 'Disponible', 'Available');
const CAMINO = () => etq('camino', 'En camino', 'On the way');
const PARTE = () => etq('camino', 'En parte', 'Partly');

function bloqueCodigo(titulo, cod, tituloEn, clave) {
  return `<div class="bloque">
<div class="bloque__cab">${el('span', titulo, tituloEn, '', clave)}${el('button', 'Copiar', 'Copy', 'class="copiar" type="button" data-copiar', 'common.copy')}</div>
<pre data-copiable tabindex="0"><code>${cod}</code></pre>
</div>`;
}
// Los tipos indican para qué sirve la pieza. Su procedencia y su autoridad se explican aparte.
function tiposDeActivo() {
  return `<dl class="tipos-activo">
<div class="tipo-p"><dt>${el('span','Petición · prompt','Prompt')}</dt><dd>${el('span','Lo que le pides al agente. Puedes leerlo, adaptarlo y copiarlo.','What you ask the agent to do. Read, adapt and copy it.')}</dd></div>
<div class="tipo-s"><dt>Skill</dt><dd>${el('span','Un procedimiento que el agente puede seguir para realizar una tarea.','A procedure the agent can follow to complete a task.')}</dd></div>
<div class="tipo-h"><dt>Hook</dt><dd>${el('span','Una acción automática que se ejecuta en un momento concreto si la has configurado.','An action that runs automatically at a specific point once configured.')}</dd></div>
<div class="tipo-adr"><dt>${el('span','Decisión · ADR','Decision · ADR')}</dt><dd>${el('span','La ficha que explica qué se ha decidido, por qué y cómo comprobarlo.','A record of what was decided, why and how to verify it.')}</dd></div>
</dl>`;
}

function bloquePeticion(titulo, tituloEn, es, en) {
  return `<div class="bloque bloque--peticion">
<div class="bloque__cab">${el('span', titulo, tituloEn)}${el('button', 'Copiar', 'Copy', 'class="copiar" type="button" data-copiar', 'common.copy')}</div>
${el('div', es, en, 'class="caja-peticion" data-copiable' + (es === en ? ' data-original lang="es"' : ''))}
</div>`;
}

// La norma de ejemplo se lee de la pieza vigente: así no se queda atrás cuando sube de versión.
const leerP105 = r => fs.readFileSync(new URL('../../' + r, import.meta.url), 'utf8').trim();
const enHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const P105 = { es: enHtml(leerP105('catalog/artifacts/prompts/P-105/peticion.md')), en: enHtml(leerP105('web/traduccion-en/piezas/P-105.md')), version: JSON.parse(leerP105('catalog/artifacts/prompts/P-105/ficha.json')).version };

const INSTR_ES = 'Antes de dar por terminada una funcionalidad, consulta el catálogo de conocimiento agéntico con el MCP conocimiento-agentico y dime qué le falta a lo que acabas de construir. Usa las piezas que encuentres tal como vienen, sin reescribirlas. Si para algo no hay pieza, dímelo: es un hueco del catálogo y no quiero que lo rellenes inventando. Explícamelo en lenguaje llano, sin dar por hecho que conozco los términos técnicos: de cada cosa, dime qué problema me evita, y termina diciéndome por cuál empezarías. No instales ni actives ninguna skill, hook o dependencia sin pedirme permiso antes.';
const INSTR_EN = 'Before you consider a feature finished, consult the agentic knowledge catalogue through the conocimiento-agentico MCP and tell me what is missing from what you have just built. Use the pieces you find exactly as they come, without rewriting them. If there is no piece for something, tell me: it is a gap in the catalogue and I do not want you to fill it by making things up. Explain it in plain language, without assuming I know the technical terms: for each item, tell me what problem it saves me from, and finish by telling me which one you would start with. Do not install or activate any skill, hook or dependency without asking me first.';

// Respuesta real del agente en la sesión del 6 de diciembre de 2026 (etapa 1b del ejercicio de la primera etapa),
// pasada de Markdown a HTML sin cambiar el texto. Las rutas de nuestro ordenador se sustituyen por el nombre del fichero.
const HUECO_CITA = '<strong>P-052 · Seguridad por defecto · v2.0</strong> ofrece controles generales. <strong>No he encontrado una pieza específica que resuelva esta importación</strong>; no la doy por cubierta con esa pieza general. [&hellip;] El catálogo marca <strong>Control de versiones (CAP-0118)</strong> y <strong>Migración de datos (CAP-0120)</strong> como <strong>HUECO</strong>.';
const RESPUESTA = `<p><strong>Le falta demostrar que guarda y recupera tus tickets de forma fiable antes de darla por terminada.</strong> La base está: permite añadir, editar, borrar, adjuntar fotos y consultar totales mensuales.</p>
<p>He revisado el código y las 14 dimensiones del catálogo mediante el MCP <code>conocimiento-agentico</code> &mdash;catálogo del equipo v0.1.0&mdash;. <code>npm run check</code> pasa, pero solo comprueba sintaxis; no he probado la aplicación en el navegador. Distingo abajo los problemas visibles en el código de lo que queda por verificar.</p>
<p>Las piezas citadas conservan su identificador, título y versión originales. Las propongo para el siguiente trabajo; no las he modificado ni instalado.</p>
<div class="tabla-marco"><table class="ejemplo-tabla">
<thead><tr><th scope="col">Dimensión</th><th scope="col">Qué falta y qué problema te evita</th><th scope="col">Pieza del catálogo</th></tr></thead>
<tbody>
<tr><th scope="row">Cómo se comprueba</th><td>Pruebas que demuestren que añadir, editar y borrar actualiza el total correcto, que los tickets siguen ahí al recargar y que una copia recupera también las fotos. Evita descubrir errores cuando ya has acumulado gastos reales.</td><td><strong>P-028 · Escenarios BDD · v2.0</strong> y <strong>P-029 · Casos límite · v2.0</strong>.</td></tr>
<tr><th scope="row">Seguridad</th><td>La importación lee el archivo completo sin limitar antes su tamaño. Comprueba el formato declarado de las fotos, pero no que sean imágenes que puedan abrirse. Un archivo enorme o incorrecto podría bloquear la página o dejar fotos inutilizables. [Código de importación: app.js, línea 19].</td><td><strong>P-052 · Seguridad por defecto · v2.0</strong> ofrece controles generales. <strong>No he encontrado una pieza específica que resuelva esta importación</strong>; no la doy por cubierta con esa pieza general.</td></tr>
<tr><th scope="row">Integrar y entregar</th><td>Falta una recuperación ensayada y una forma de volver a una versión anterior. Esta carpeta tampoco está en un repositorio Git, que conservaría el historial del código. Evita que una actualización te deje sin una versión utilizable o sin acceso a los datos anteriores.</td><td><strong>P-047 · Compatibilidad y vuelta atrás · v2.0</strong>. El catálogo marca <strong>Control de versiones (CAP-0118)</strong> y <strong>Migración de datos (CAP-0120)</strong> como <strong>HUECO</strong>.</td></tr>
<tr><th scope="row">Usarla y mantenerla</th><td>Se cargan todos los tickets y sus fotos en memoria, aunque consultes un solo mes. Falta medir cómo responde con muchos datos y revisar móvil, teclado y lectura asistida. Evita que vaya bien el primer día y se vuelva lenta o difícil de usar después. [Carga de datos: app.js, línea 8].</td><td><strong>P-077 · Rendimiento · v2.0</strong>. No he encontrado una pieza específica de accesibilidad en lo consultado.</td></tr>
<tr><th scope="row">Qué se pide</th><td>Faltan decisiones explícitas: el encargo menciona una foto, pero la aplicación la hace opcional; también hay que aclarar qué debe ocurrir con entradas repetidas al importar. Evita que el programa tome por ti decisiones que afectan a tus datos.</td><td><strong>P-001 · Especificación de lo que ya existe · v1.0</strong> permite documentar lo observado sin presentarlo como algo que tú ya aprobaste.</td></tr>
<tr><th scope="row">Cómo se protege</th><td>No hay pruebas de comportamiento que detecten si un cambio rompe algo ya aceptado. Evita que arreglar las fotos estropee los totales sin que nadie lo advierta.</td><td><strong>P-039 · Comprobación tras editar · v2.0</strong>.</td></tr>
<tr><th scope="row">Cómo se organiza</th><td>Falta dejar por escrito por qué todo se guarda en este navegador y qué límites tiene esa decisión. El README explica el funcionamiento, pero no recoge esa decisión como acuerdo. Evita que un cambio futuro introduzca sincronización o almacenamiento externo sin revisar sus consecuencias.</td><td><strong>P-031 · Decisiones de arquitectura · v2.0</strong>.</td></tr>
<tr><th scope="row">Cómo se cambia</th><td>Falta relacionar cada modificación con la regla que cambia y su motivo. Evita perder condiciones importantes al añadir funcionalidades.</td><td><strong>P-027 · Cambios como deltas · v2.0</strong>.</td></tr>
<tr><th scope="row">Cómo trabaja el agente</th><td>Hay transcripciones de sesiones, pero no he encontrado un relevo breve con el estado actual y las comprobaciones pendientes. Evita que la próxima sesión dé por probado lo que solo se construyó.</td><td><strong>P-019 · Continuidad entre sesiones · v2.0</strong>.</td></tr>
<tr><th scope="row">Coste y aprendizaje</th><td>Tus instrucciones ya exigen conservar aprendizajes. Falta convertir los defectos que se confirmen en cambios verificables, sin confundir sospechas con conclusiones. Evita repetir el mismo fallo.</td><td><strong>P-042 · Aprendizajes · v2.0</strong>.</td></tr>
</tbody>
</table></div>
<p>Hay <strong>dos casos concretos que revisaría pronto</strong>:</p>
<ul>
<li><strong>Importar dos entradas nuevas con el mismo identificador:</strong> el código escribe ambas y la última sustituye a la primera sin avisar. Falta decidir si se rechaza el archivo o cómo se informa del conflicto.</li>
<li><strong>Cerrar el formulario mientras se lee una foto y abrir otro ticket:</strong> la lectura pendiente puede actualizar la foto del formulario nuevo, porque comparten la misma variable. Es un riesgo deducido del código [app.js, línea 14], pendiente de reproducir en navegador.</li>
</ul>
<p>En las cuatro dimensiones restantes &mdash;<strong>fundamentos y vocabulario, herramientas del oficio, variantes del método y conocimiento entre proyectos</strong>&mdash; no veo una carencia adicional que deba bloquear esta pequeña aplicación. Tampoco convertiría todas las herramientas del catálogo en requisitos. Sí hay un hueco relevante: <strong>Probar el ciclo completo (CAP-0064)</strong> está marcado como <strong>HUECO</strong>, al igual que <strong>Playwright, Cypress y Selenium (CAP-0257)</strong>. Las piezas para describir escenarios no equivalen a una solución preparada para ejecutarlos.</p>
<p>No he cambiado archivos ni instalado o activado skills, hooks o dependencias. Los hallazgos siguen pendientes de comprobación; no los he consolidado como aprendizajes confirmados.</p>
<p><strong>Empezaría por P-029 · Casos límite · v2.0</strong>, cuyo contenido literal es:</p>
<blockquote class="cita">Antes de escribir pruebas, haz una tabla con los casos límite de la regla, su entrada y el resultado esperado. Marca los dudosos y espera confirmación.</blockquote>
<p>La aplicaría primero a guardar, exportar y recuperar tickets: es donde un fallo puede hacerte perder información y donde más conviene aclarar el resultado esperado antes de tocar el código.</p>`;

const LIBROPAG = () => el('span', LIBROPAG_ES, '<a href="https://hardment.com/en/sdd.html" rel="noopener">Book page</a>', '', 'pie.pagina');
// ---------- dibujos ----------
function svgFlujo() {
  const caja = (x, y, w, h, c, t1, t2, cls = '') => `<rect class="caja ${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><text x="${x + w / 2}" y="${y + h / 2 - (t2 ? 2 : -5)}" text-anchor="middle" ${cls.includes('cat') ? 'class="t-blanco"' : ''} data-t="${reg(t1[0], t1[1])}">${t1[0]}</text>` + (t2 ? `<text class="t-peq ${cls.includes('cat') ? 't-blanco' : ''}" x="${x + w / 2}" y="${y + h / 2 + 16}" text-anchor="middle" data-t="${reg(t2[0], t2[1])}">${t2[0]}</text>` : '');
  let s = '<defs><marker id="punta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="punta" d="M0 0 L10 5 L0 10 z"/></marker></defs>';
  s += caja(0, 20, 140, 56, '', ['Persona', 'Person'], ['en el navegador', 'in a browser']);
  s += caja(180, 20, 110, 56, '', ['Web', 'Web'], ['el edificio', 'the building']);
  s += caja(0, 144, 140, 56, '', ['Agente', 'Agent'], ['Claude Code, Codex', 'Claude Code, Codex']);
  s += caja(180, 144, 110, 56, '', ['MCP', 'MCP'], ['local, no lo cambia', 'local, never edits it']);
  s += caja(340, 66, 120, 100, '', ['Mismo', 'The same'], ['catálogo', 'catalogue'], 'caja--cat');
  // el texto de la caja del catálogo: dos líneas
  s += `<path class="flecha" marker-end="url(#punta)" d="M140 48 H180"/><path class="flecha" marker-end="url(#punta)" d="M140 172 H180"/>`;
  s += `<path class="flecha" marker-end="url(#punta)" d="M290 48 H315 V100 H340"/><path class="flecha" marker-end="url(#punta)" d="M290 172 H315 V132 H340"/>`;
  return `<svg class="dibujo dibujo--ancho" viewBox="0 0 460 222" role="img" ${lab('Esquema: una persona usa la web y un agente usa el MCP; los dos leen el mismo catálogo.', 'Diagram: a person uses the web and an agent uses the MCP; both read the same catalogue.')}>${s}</svg>`;
}



// ---------- ejemplos y vídeos: los datos están en ejemplos-y-videos.json ----------
// Cuántos valores tiene el mapa: se cuentan, no se escriben a mano.
const MAPA_VALOR = JSON.parse(fs.readFileSync(new URL('../../catalog/metodo/value-map/es.json', import.meta.url), 'utf8'));
const VALORES = MAPA_VALOR.values.length + MAPA_VALOR.rest.length;
const EYV = JSON.parse(fs.readFileSync(new URL('./ejemplos-y-videos.json', import.meta.url), 'utf8'));
const URL_PROY = 'https://hardment.com/proyectos/', URL_PROY_EN = 'https://hardment.com/en/proyectos/';
// Una tarjeta de vídeo con su propia miniatura: YouTube solo se carga si la persona lo autoriza en el diálogo compartido.
function tarjetaVideo(v) {
  const t = v.titulo;
  return `<li class="video-tarjeta" data-video data-video-es="${v.es}" data-video-en="${v.en}" data-video-titulo="${t[0]}" data-video-titulo-en="${t[1]}">
<div class="video__pantalla">
<img src="recursos/${v.imagen}-es.webp" data-src-en="recursos/${v.imagen}-en.webp" width="1280" height="720" decoding="async" loading="lazy" alt="${t[0]}" ${lab(t[0], t[1])}>
<button type="button" class="video__play" data-video-play hidden aria-label="${t[0]}" ${lab('Ver el vídeo: ' + t[0], 'Watch the video: ' + t[1])}><span class="video__boton"><span class="video__icono" aria-hidden="true">▶</span>${el('span', `${v.minutos[0]} min`, `${v.minutos[1]} min`, 'class="video__rotulo"')}</span></button>
</div>
${el('h3', t[0], t[1])}
<p class="video-tarjeta__pie"><a href="https://www.youtube.com/watch?v=${v.es}" rel="noopener" target="_blank" data-video-enlace>${el('span', 'Ver en YouTube', 'Watch on YouTube')}<span aria-hidden="true"> ↗</span></a>
<button type="button" class="video__quitar" data-video-quitar hidden>${el('span', 'Desactivar YouTube', 'Disable YouTube')}</button></p>
<span class="oculto" data-video-estado role="status" aria-live="polite"></span>
</li>`;
}
// Una tarjeta de ejercicio de la página de ejemplos.
function tarjetaEjemplo(id) {
  const x = EYV.ejemplos[id], es = URL_PROY + x.ruta + '.html', en = URL_PROY_EN + x.ruta + '.html';
  const img = (u, a) => `<a href="${u}" rel="noopener" tabindex="-1" aria-hidden="true"><img src="recursos/ejemplos/${x.imagen}.webp" width="${x.ancho}" height="${x.alto}" loading="lazy" decoding="async" alt=""></a>`;
  const rondasHtml = x.rondas.length ? `<p class="tarjeta__rondas">${el('span', 'Rondas:', 'Rounds:')} ${x.rondas.map(r => { const k = reg(`<a href="${URL_PROY}${x.ruta}.html#${r[0]}" rel="noopener">${r[1]}</a>`, `<a href="${URL_PROY_EN}${x.ruta}.html#${r[0]}" rel="noopener">${r[2]}</a>`); return `<span data-t="${k}"><a href="${URL_PROY}${x.ruta}.html#${r[0]}" rel="noopener">${r[1]}</a></span>`; }).join(' ')}</p>` : '';
  return `<li class="tarjeta tarjeta--ejercicio">
${x.etiqueta ? el('span', x.etiqueta[0], x.etiqueta[1], 'class="etiqueta etiqueta--ok"') : ''}
${el('div', img(es), `<a href="${en}" rel="noopener" tabindex="-1" aria-hidden="true"><img src="recursos/ejemplos/${x.imagen}.webp" width="${x.ancho}" height="${x.alto}" loading="lazy" decoding="async" alt=""></a>`, 'class="tarjeta__miniatura"')}
${el('h3', `<a href="${es}" rel="noopener">${x.titulo[0]}</a>`, `<a href="${en}" rel="noopener">${x.titulo[1]}</a>`)}
${el('p', x.frase[0], x.frase[1])}
<p class="tarjeta__ensena">${el('strong', 'Qué enseña: ', 'What it teaches: ')}${el('span', x.ensena[0], x.ensena[1])}</p>
${rondasHtml}
</li>`;
}

// ---------- vídeo ----------
// «Gobierno corporativo de activos…», en castellano y en inglés. Miniatura propia; YouTube (youtube-nocookie) solo se carga
// si la persona lo autoriza en el diálogo, y la página que lo lleva añade frame-src a su política de seguridad.
const VID = { es: 'FJ61B7e0WhI', en: 'njHIOsp-SIw' };
const CSP_VIDEO = '; frame-src https://www.youtube-nocookie.com';
reg('YouTube activado para este vídeo.', 'YouTube is enabled for this video.', 'video.activado');
reg('YouTube desactivado. No se volverá a cargar sin tu autorización.', 'YouTube is disabled. It will not load again without your permission.', 'video.desactivado');
// texto: lo que va a la izquierda del vídeo (kicker, título con id="video-t" y lo que haga falta)
function bloqueVideo(texto, v = { es: VID.es, en: VID.en, img: 'video-gobierno', min: 18, alt: ['Portada del vídeo «Gobierno corporativo de activos en la construcción agéntica de software verificable»', 'Title card of the video “Corporate Governance of Assets in the Agentic Construction of Verifiable Software”'] }) {
  return `<section class="seccion video" id="video" aria-labelledby="video-t" data-video data-video-es="${v.es}" data-video-en="${v.en}">
<div class="envoltorio video__rejilla">
<div class="video__texto">
${texto}
</div>
<figure class="video__marco">
<div class="video__pantalla">
<img src="recursos/${v.img}-es.webp" data-src-en="recursos/${v.img}-en.webp" width="1280" height="720" decoding="async" loading="lazy" alt="${v.alt[0]}" ${lab(v.alt[0], v.alt[1])}>
<button type="button" class="video__play" data-video-play aria-describedby="video-privacidad" hidden><span class="video__boton"><span class="video__icono" aria-hidden="true">▶</span>${el('span', `Ver el vídeo · ${v.min} min`, `Watch the video · ${v.min} min`, 'class="video__rotulo"')}</span></button>
</div>
<figcaption>
${el('span', 'Locución sintética a partir de la voz autorizada de Roberto Canales Mora.', 'Synthetic narration using Roberto Canales Mora\'s voice, with his permission.')}
${el('span', 'YouTube solo se carga si lo autorizas.', 'YouTube only loads if you allow it.', 'id="video-privacidad"')}
<a href="https://www.youtube.com/watch?v=${v.es}" rel="noopener" target="_blank" data-video-enlace>${el('span', 'Ver en YouTube', 'Watch on YouTube')}<span aria-hidden="true"> ↗</span></a>
<button type="button" class="video__quitar" data-video-quitar hidden>${el('span', 'Desactivar YouTube', 'Disable YouTube')}</button>
<span class="oculto" data-video-estado role="status" aria-live="polite"></span>
</figcaption>
</figure>
</div>
<dialog class="consentimiento" data-video-dialogo aria-labelledby="consentimiento-t" aria-describedby="consentimiento-d">
${el('p', 'Vídeo externo · opcional', 'External video · optional', 'class="kicker"')}
${el('h2', 'Tú decides si activar YouTube', 'You decide whether to enable YouTube', 'id="consentimiento-t"')}
${el('p', 'Al cargar este vídeo, YouTube (Google Ireland Limited) recibirá datos de conexión y uso. Puede utilizar cookies y tecnologías similares para reproducción, preferencias, seguridad y medición, y mostrar anuncios no personalizados en este reproductor.', 'When this video loads, YouTube (Google Ireland Limited) will receive connection and usage data. It may use cookies and similar technologies for playback, preferences, security and measurement, and show non-personalised ads in this player.', 'id="consentimiento-d"')}
${el('p', 'Tu autorización vale para este vídeo. Puedes retirarla con «Desactivar YouTube». Si rechazas, puedes seguir usando la página.', 'Your permission applies to this video. You can withdraw it with “Disable YouTube”. If you decline, you can keep using the page.')}
${el('p', '<a href="https://hardment.com/cookies.html#youtube" rel="noopener" target="_blank">Finalidades, duración y privacidad de YouTube</a>', '<a href="https://hardment.com/en/cookies.html#youtube" rel="noopener" target="_blank">YouTube purposes, retention and privacy</a>')}
<div class="consentimiento__acciones"><button type="button" class="boton" data-video-rechazar autofocus>${el('span', 'Seguir sin YouTube', 'Continue without YouTube')}</button><button type="button" class="boton boton--principal" data-video-aceptar>${el('span', 'Aceptar y cargar el vídeo', 'Accept and load the video')}</button></div>
</dialog>
</section>
`;
}

// ---------- común ----------
// La cabecera global, la barra de sección y el pie corporativo los pone la web (hardMent) al construir, en el lugar de los
// marcadores <!-- hardment:cabecera --> y <!-- hardment:pie -->. Ya no hay barra local: la de sección de la web lleva Inicio del
// sistema, Catálogo, Ejemplos, Documentación y Vídeos; la documentación enlaza además al agente, las descargas y el aviso legal.
const FICHERO = { index: 'index.html', agentes: 'agentes.html', descargas: 'descargas.html', documentacion: 'documentacion.html', videos: 'videos.html', caso: 'caso.html', aviso: 'aviso-legal.html', arquitectura: 'arquitectura.html', enobras: 'modelo-3-en-obras.html' };
reg('Copiado', 'Copied', 'common.copied');
reg('No se ha podido copiar. Selecciona el texto y cópialo a mano.', 'Could not copy. Select the text and copy it by hand.', 'common.copyFail');
reg('Saltar al contenido', 'Skip to content', 'common.skip');
function pie() {
  return `<footer class="pie">
<div class="envoltorio">
${el('p', 'El conocimiento de este sistema sale del libro <em>Desarrollo agéntico de software basado en especificaciones</em>, de Roberto Canales Mora.', 'The knowledge in this system comes from the book <em>Agentic Specification-Driven Software Development</em>, by Roberto Canales Mora.', '', 'pie.origen')}
<ul>
<li>${LIBROPAG()}</li>
<li>${el('span', `<a href="${LEAN}" ${EXT}>PDF en Leanpub</a>`, `<a href="${LEAN_EN}" ${EXT}>PDF on Leanpub</a>`, '', 'pie.leanpub')}</li>
<li>${el('span', `<a href="${AMZ}" ${EXT}>Tapa blanda en Amazon</a>`, `<a href="${AMZ_EN}" ${EXT}>Paperback on Amazon</a>`, '', 'pie.papel')}</li>
<li>${el('span', `<a href="${KIN}" ${EXT}>Kindle en Amazon</a>`, `<a href="${KIN_EN}" ${EXT}>Kindle on Amazon</a>`, '', 'pie.kindle')}</li>
</ul>
${el('p', SG_T + SG_ES, SG_TEN + SG_EN, 'id="aviso-legal"', 'pie.garantia')}
${el('p', `Todo el sistema está en <a href="${REPO}" ${EXT}>GitHub</a>, con <a href="${LIC_ES}" ${EXT}>licencia MIT</a>.`, `The whole system is on <a href="${REPO}" ${EXT}>GitHub</a>, under the <a href="${LIC_EN}" ${EXT}>MIT licence</a>.`, '', 'pie.repo')}
${el('p', 'Conocimiento agéntico de hardMent.', 'Agentic knowledge by hardMent.', 'class="pie__aviso"', 'pie.aviso')}
</div>
</footer>`;
}
// la página del libro cambia según el idioma: el enlace del pie se ajusta por texto
function documento(id, titulo, tituloEn, cuerpo, actual, cspExtra = '') {
  // La portada añade frame-src para el vídeo de YouTube (youtube-nocookie), que solo se carga si la persona lo autoriza.
  const csp = "default-src 'self'; base-uri 'none'; object-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'" + cspExtra;
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<title data-t="${id}.titulo">${titulo}</title>
<link rel="canonical" href="https://hardment.com/conocimiento-agentico/${FICHERO[id]}">
<link rel="icon" href="recursos/favicon-hardment.svg">
<link rel="stylesheet" href="recursos/fonts/fonts.css">
<link rel="stylesheet" href="sistema.css">
${id === 'index' ? '<link rel="stylesheet" href="portada.css">\n' : ''}</head>
<body>
<a class="salto" href="#contenido" data-t="common.skip">Saltar al contenido</a>
<!-- hardment:cabecera -->
<main id="contenido" data-pagina="${id}" tabindex="-1">
${cuerpo}
</main>
${pie()}
<p class="oculto" role="status" data-estado></p>
${id === 'index' ? '<script src="versiones-datos.js"></script>\n<script src="versiones.js"></script>\n' : ''}<script src="textos.js"></script>
<script src="sistema.js"></script>
<!-- hardment:pie -->
</body>
</html>
`;
}
function empieza(id, t, te) { page = id; n = 0; reg(t, te, id + '.titulo'); }
const pages = {};

// Tarjetas y entradas a los catálogos: las usan la portada y el caso.
const tarjeta = (cl, titulo, tEn, estado, texto, textoEn, href, cta, ctaEn) => `<li class="tarjeta tarjeta--${cl}">
${estado}
${el('h3', titulo, tEn)}
${el('p', texto, textoEn)}
<a class="tarjeta__enlace" href="${href}">${el('span', cta, ctaEn)}</a>
</li>`;
// Versión, fecha y huella de cada catálogo: salen de dist/ al generar y sistema.js las refresca con lo publicado.
const HU = Object.fromEntries(['general', 'equipo'].map(id => [id, JSON.parse(fs.readFileSync(new URL(`../../dist/${id}/huellas.json`, import.meta.url), 'utf8'))]));
const fechaLarga = f => { const [a, m, d] = f.split('-'); return `${+d} de ${['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'][m - 1]} de ${a}`; };
const hu = (id, campo) => `<span data-huella="${id}" data-campo="${campo}">${{ version: HU[id].version, fecha: fechaLarga(HU[id].fecha), 'json-sha-corta': HU[id]['catalogo.json'].sha256.slice(0, 12) }[campo]}</span>`;
// Las dos entradas al catálogo, lo primero de la portada.
const entrada = (id, cl, tipo, tipoEn, texto, textoEn, href, cta, ctaEn) => `<li class="cat cat--${cl}">
${el('h2', tipo, tipoEn, 'class="cat__tipo"')}
<p class="cat__ficha">${el('span', 'Versión', 'Version')} <strong>${hu(id, 'version')}</strong> · ${el('span', 'huella', 'checksum')} <code>${hu(id, 'json-sha-corta')}</code><br>${hu(id, 'fecha')}</p>
${el('p', texto, textoEn, 'class="cat__texto"')}
<a class="cat__abrir" href="${href}">${el('span', cta, ctaEn)}<span aria-hidden="true"> →</span></a>
</li>`;

// ================= PORTADA =================
{
  empieza('index', 'Activos agénticos de hardMent: el catálogo de lo que tu aplicación necesita además de funcionar', 'Agentic assets by hardMent: the catalogue of everything your application needs once it works');
  const c = (cl, n, name, es, en) => `<div class="cifra${cl ? ' cifra--' + cl : ''}">${el('dt', es, en)}<dd data-cifra="${name}">${n}</dd></div>`;
  const camino = (t, te, x, xe, etiqueta = CAMINO()) => `<li>${etiqueta}${el('h3', t, te)}${el('p', x, xe)}</li>`;
  const VIDEO_PORTADA = () => `${el('p', 'Vídeo · 18 min', 'Video · 18 min', 'class="kicker"')}
${el('h2', 'Cómo una empresa comparte y mejora lo que saben sus equipos', 'How a company shares and improves what its teams know', 'id="video-t"')}
${el('p', 'Cómo llegan al catálogo las mejoras de cada proyecto, quién las revisa y cómo sale una versión nueva que cualquier equipo puede comprobar. Peticiones, skills, hooks y decisiones de arquitectura, compartidos entre equipos y aprobados por una persona.', 'How improvements from each project reach the catalogue, who reviews them and how a new version comes out that any team can verify. Prompts, skills, hooks and architecture decisions, shared across teams and approved by a person.')}
<ol class="video__pasos">
<li>${el('strong', 'Catálogo', 'Catalogue')}${el('span', 'con versión y huella', 'with version and checksum')}</li>
<li>${el('strong', 'Servidor MCP', 'MCP server')}${el('span', 'que consultan los agentes', 'that agents consult')}</li>
<li>${el('strong', 'Propuestas', 'Proposals')}${el('span', 'que un agente consolida', 'that an agent consolidates')}</li>
<li>${el('strong', 'Aprobación', 'Approval')}${el('span', 'humana en cada edición', 'by a person for every edition')}</li>
</ol>`;
  // Rótulos de las plantas, en la página y con el nombre entero (el lienzo del edificio los recorta a 24 caracteres).
  const DIMS = JSON.parse(fs.readFileSync(new URL('../../dist/general/catalogo.json', import.meta.url), 'utf8')).dimensiones;
  const nombre = id => DIMS.find(d => d.id === id).nombre;
  const rotulo = id => `<li class="dim-${id}">${el('span', nombre(id).es, nombre(id).en)}</li>`;
  const ROTULOS = ['coste-y-aprendizaje', 'como-trabaja-el-agente', 'usarla-y-mantenerla', 'integrar-y-entregar', 'como-se-cambia', 'seguridad', 'como-se-protege', 'como-se-comprueba', 'como-se-organiza', 'que-se-pide'].map(rotulo).join('')
    + `<li class="dim-base plantas-real__baja">${el('span', 'Tu aplicación', 'Your application')}</li>`
    + ['conocimiento-entre-proyectos', 'espectro-y-variantes-del-metodo', 'herramientas-del-oficio', 'fundamentos-y-vocabulario'].map(rotulo).join('');
  // Piezas de la portada, registradas en este orden para que las claves index.N no cambien al recolocarlas en la página.
  // guarda() registra textos en el orden de la fuente y los devuelve en G, para colocarlos donde toque sin cambiar sus claves.
  const G = {}, guarda = o => (Object.assign(G, o), '');
  const P_KICKER = el('p', 'Activos agénticos de hardMent', 'Agentic assets by hardMent', 'class="kicker"');
  const P_H1 = el('h1', 'Catálogo de activos agénticos', 'Agentic assets catalogue', 'id="portada-t"');
  const P_ENTRADILLA = el('p', `El edificio reúne <span data-cifra="capacidades">${CG.cifras.capacidades}</span> capacidades en <span data-cifra="dimensiones">14</span> plantas. Si sabes qué necesitas, puedes buscar una tarea concreta. Para revisar tu aplicación, el <a href="mapa-de-activos.html">Mapa de valor</a> agrupa ${VALORES} valores en 11 temas. De ellos, 118 se pueden comprobar dentro del proyecto y se reparten en ocho plantas.`, `The building groups <span data-cifra="capacidades">${CG.cifras.capacidades}</span> capabilities across <span data-cifra="dimensiones">14</span> floors. If you know what you need, you can look up a specific task. To review your application, use the <a href="mapa-de-activos.html">value map</a>. It groups ${VALORES} values under 11 headings. Of these, 118 can be checked in a project and are grouped into eight floors.`, 'class="entradilla"');
  const P_NOPROD = el('p', NOPROD_ES, NOPROD_EN, 'class="portada__experimental"', 'comun.noProduccion');
  // La edición (versión, huella y fecha) va en tres líneas y, debajo, el modelo del proyecto; sistema.js y versiones.js las refrescan con lo publicado.
  const P_TIPO = el('h2', 'Edición general', 'General edition', 'class="cat__tipo"');
  const P_FICHA = `<p class="cat__ficha">${el('span', 'Versión', 'Version')} <strong>${hu('general', 'version')}</strong></p><p class="cat__huella">${el('span', 'huella', 'checksum')} <code>${hu('general', 'json-sha-corta')}</code></p><p class="cat__fecha">${hu('general', 'fecha')}</p>`;
  const P_TEXTO = el('p', 'Copia P-142 en tu agente. Si la carpeta está vacía, describe qué quieres construir. Si ya hay una aplicación o usaste antes la petición del libro, el agente seguirá desde lo que tengas. Cuando tu aplicación funcione, el agente te enseñará con ejemplos tuyos qué falta y qué puede pasar si lo dejas así. Tú decides si quieres completar todo, una parte o nada.', 'Paste P-142 into your agent. If the folder is empty, describe what you want to build. If it contains an application, or you used the prompt from the book before, the agent will carry on from what you have. Once your application works, the agent uses examples from it to show what is missing and what could go wrong. You decide whether to address all, some or none of it.', 'class="cat__texto"');
  const P_ABRIR = `<div class="portada__acciones"><a class="cat__abrir" href="../catalogosdd/arranque/">${el('span', 'Empezar o mejorar una aplicación', 'Start or improve an application')}<span aria-hidden="true"> →</span></a></div>`;
  const P_MAS = `<p class="portada__mas"><a href="../catalogosdd/">${el('span', 'Explorar el edificio', 'Explore the building', '', 'index.explorar')}</a> · <a href="agentes.html">${el('span', 'Conecta tu agente', 'Connect your agent')}</a> · <a href="../catalogosdd/guia/">${el('span', 'Guía explicada', 'Step-by-step guide')}</a> · <a href="descargas.html#comprobar">${el('span', 'Cómo comprobar la huella', 'How to verify the checksum')}</a></p>`;
  const P_GARANTIA = el('p', SG_T + SG_ES, SG_TEN + SG_EN, 'class="portada__garantia"');
  const body = `
<section class="portada" aria-labelledby="portada-t">
<div class="envoltorio portada__rejilla">
<div class="portada__texto">
${P_KICKER}
${P_H1}
${P_TEXTO}
${P_ABRIR}
${P_MAS}
<div class="portada__edicion">${P_TIPO}
<div class="portada__versiones">${P_FICHA}
<p class="versiones" data-versiones="modelo"></p></div>
</div>
${P_ENTRADILLA}
</div>
<figure class="plantas-real">
<a class="plantas-real__marco" href="../catalogosdd/"><picture><source media="(max-width: 620px)" srcset="recursos/portada-plantas-es.webp" data-srcset-en="recursos/portada-plantas-en.webp" width="1110" height="1268"><img src="recursos/portada-edificio-es.webp" data-src-en="recursos/portada-edificio-en.webp" width="758" height="1210" decoding="async" fetchpriority="high" alt="Captura del edificio 3D del catálogo: catorce plantas apiladas, diez encima de tu aplicación y cuatro de cimientos debajo, con sus bloques de colores" ${lab('Captura del edificio 3D del catálogo: catorce plantas apiladas, diez encima de tu aplicación y cuatro de cimientos debajo, con sus bloques de colores', 'Screenshot of the catalogue\'s 3D building: fourteen stacked floors, ten above your application and four foundation floors below, with their coloured blocks')}></picture>
<ol class="plantas-real__rotulos" aria-hidden="true">${ROTULOS}</ol></a>
${el('figcaption', 'Así se ve el edificio al abrirlo: encima de <strong>tu aplicación</strong>, diez plantas con lo que no ves; debajo, cuatro de cimientos del oficio. Cada bloque es una capacidad, y los verdes ya tienen petición.', 'This is how the building looks when you open it: above <strong>your application</strong>, ten floors of what you do not see; below, four with the foundations of the craft. Each block is a capability, and the green ones already have a prompt.')}
</figure>
<div class="portada__avisos">
${P_NOPROD}
${P_GARANTIA}
</div>
</div>
</section>

${insistirEnPortada()}

@@ENTRADAS@@

${bloqueVideo(VIDEO_PORTADA())}

<section class="seccion" id="problema" aria-labelledby="problema-t">
<div class="envoltorio">
${el('h2', 'Lo que no sabes que te falta', 'What you do not know you are missing', 'id="problema-t"')}
${el('p', 'Imagina que le pides a tu agente «guárdame los tickets de gastos». Te devuelve pantallas, datos y un repositorio, y funciona. Pero nadie ha preguntado quién puede ver los tickets de otra persona, qué pasa con los datos personales que llevan, cómo sabrás mañana que lo de ayer sigue funcionando o quién lo mantendrá dentro de seis meses.', 'Imagine you ask your agent: «store my expense receipts». It gives you screens, data and a repository, and it works. But nobody has asked who can see someone else\'s receipts, what happens with the personal data they carry, how you will know tomorrow that yesterday\'s work still runs, or who will maintain it in six months.', 'class="texto"')}
${el('p', `El agente puede revisar esas cuestiones contigo. Por ejemplo, si guardas copias de los tickets, conviene comprobar que puedes recuperar los datos y seguir registrando gastos.`, `The agent can review these questions with you. If you back up your receipts, for instance, it is worth checking that you can restore them and carry on recording expenses.`)}
</div>
</section>

<section class="seccion" id="palabras" aria-labelledby="palabras-t">
<div class="envoltorio">
${el('h2', 'Cinco palabras para entenderlo todo', 'Five words that explain the rest', 'id="palabras-t"')}
<div class="inicio-glosario"><dl class="glosario">
<dt>${el('span', 'El edificio', 'The building')}</dt><dd>${el('span', 'Es el dibujo del catálogo. La planta gris es tu aplicación tal como sale de un encargo: funciona, y nada más. Encima está lo que le falta; debajo, los cimientos del oficio.', 'It is the drawing of the catalogue. The grey floor is your application as it comes out of a single request: it works, and nothing more. Above it is what it is missing; below it, the foundations of the craft.')}</dd>
<dt>${el('span', 'Una planta', 'A floor')}</dt><dd>${el('span', 'Cada planta de colores es un tipo de preocupación, con su pregunta. Por ejemplo, Seguridad: «¿Qué lleva dentro tu aplicación y de qué te fías?». Hay 14. En el catálogo también se llaman dimensiones.', 'Each coloured floor is a kind of concern, with its question. For example, Security: “What is inside your application, and what do you trust?” There are 14. The catalogue also calls them dimensions.')}</dd>
<dt>${el('span', 'Una capacidad', 'A capability')}</dt><dd>${el('span', `Cada bloque de una planta. Es algo concreto que una aplicación de verdad necesita. Por ejemplo, en Seguridad: «Claves fuera del código». Hay <span data-cifra="capacidades">${CG.cifras.capacidades}</span>.`, `Each block on a floor. It is something specific a real application needs. For example, under Security: “Keys outside the code”. There are <span data-cifra="capacidades">${CG.cifras.capacidades}</span>.`)}</dd>
<dt>${el('span', 'Una pieza', 'A piece')}</dt><dd>${el('span', 'El texto ya escrito que resuelve una capacidad. Casi siempre es una <strong>petición</strong>: un párrafo que copias y pegas en tu agente. También puede ser una <strong>skill</strong> (instrucciones que el agente carga cuando la tarea lo pide) o un <strong>hook</strong> (una acción que se ejecuta sola cuando pasa algo).', 'The ready-written text that covers a capability. It is nearly always a <strong>prompt</strong>: a paragraph you copy and paste into your agent. It can also be a <strong>skill</strong> (instructions the agent loads when the task calls for them) or a <strong>hook</strong> (an action that runs by itself when something happens).')}</dd>
<dt>${el('span', 'Un hueco', 'A gap')}</dt><dd>${el('span', 'Una capacidad que todavía no tiene pieza. El catálogo sabe que hace falta y te lo dice, en vez de callárselo.', 'A capability that has no piece yet. The catalogue knows it is needed and tells you so, instead of keeping quiet.')}</dd>
</dl><div class="inicio-ejemplo">
${el('h3', 'Un ejemplo de principio a fin', 'One example, start to finish')}
${el('p', 'Tu aplicación guarda una clave de acceso en un fichero. Abres la planta <a href="../catalogosdd/#/d/seguridad">Seguridad</a>, tocas el bloque «Claves fuera del código» y encuentras esta petición del libro:', 'Your application keeps an access key in a file. You open the <a href="../catalogosdd/#/d/seguridad">Security</a> floor, tap the “Keys outside the code” block and find this prompt from the book:')}
${bloquePeticion('P-038 · Secretos · versión 2.0 · página 122 del libro', 'P-038 · Secrets · version 2.0 · page 122 of the book', 'No leas ficheros de credenciales ni repitas claves, tokens o enlaces con clave en tus respuestas ni en el repositorio. Comprueba también qué ficheros están preparados para el commit y pasa el escaneo de secretos antes de guardarlo.', 'Do not read credential files or repeat keys, tokens or links containing keys in your replies or in the repository. Also check which files are staged for the commit and run the secret scan before making it.')}
${el('p', 'La copias y la pegas en tu agente, en el proyecto que ya tienes. Con eso le pides dos cosas: que no lea ni repita tus claves, y que antes de guardar el trabajo revise que ninguna se ha colado. Un «escaneo de secretos» es eso: una revisión automática que busca claves en lo que se va a guardar. No hace falta que sepas con qué se hace; si quieres saberlo, pregúntaselo: «¿Con qué vas a pasar el escaneo de secretos? No instales nada sin preguntarme». Las demás peticiones funcionan igual: tú pegas el texto y el agente hace el trabajo.', 'You copy it and paste it into your agent, in the project you already have. With it you ask for two things: that it neither reads nor repeats your keys, and that before saving the work it checks that none has slipped in. A “secret scan” is just that: an automatic check that looks for keys in what is about to be saved. You do not need to know what it is done with; if you want to, ask: «What will you run the secret scan with? Do not install anything without asking me». The other prompts work the same way: you paste the text and the agent does the work.')}
${el('p', 'Las peticiones están en castellano, como el libro. Las descargas traen además un paquete en inglés (<code>catalogo-en.zip</code>), y el servidor MCP las da en inglés si añades <code>--idioma en</code> a la orden con la que lo conectas (<a href="agentes.html#instalar-t">cómo</a>). No hace falta que entiendas cada palabra: están escritas para el agente. Si quieres saber qué va a hacer antes de que lo haga, pregúntaselo: «Explícame qué harías con esta petición, sin hacer nada todavía».', 'The web catalogue shows every prompt, skill and ADR in English, translated from the Spanish original. The downloads include an English package (<code>catalogo-en.zip</code>), and the MCP server gives them in English if you add <code>--idioma en</code> to the command that connects it (<a href="agentes.html#instalar-t">how</a>). You do not need to understand every word: they are written for the agent. If you want to know what it will do before it does it, ask: «Explain what you would do with this prompt, without doing anything yet».', 'class="nota"')}
</div></div>
</div>
</section>

<section class="seccion" id="solucion" aria-labelledby="solucion-t">
<div class="envoltorio">
${el('h2', 'Un repositorio de conocimiento para tu equipo', 'A knowledge repository for your team', 'id="solucion-t"')}
<div class="inicio-explicacion"><div>${el('p', 'Un repositorio de conocimiento es un sitio único donde un equipo guarda lo que ya sabe hacer bien, para no descubrirlo otra vez en cada proyecto. Este guarda lo que hace falta para desarrollar con agentes. Cada <strong>capacidad</strong> es algo que una aplicación de verdad necesita además de funcionar; cada <strong>pieza</strong> (una petición que copias, una skill, un hook) la cubre. Y lo consultan igual las personas, en la web, y los agentes, por MCP.', 'A knowledge repository is a single place where a team keeps what it already knows how to do well, so it does not have to rediscover it in every project. This one keeps what you need to build with agents. Each <strong>capability</strong> is something a real application needs besides working; each <strong>piece</strong> (a prompt you copy, a skill, a hook) covers it. Both people and agents consult it: people through the website and agents through MCP.', 'class="texto"')}
${guarda({ esquema: fotograma('esquema-completo', 'Esquema completo del sistema, del vídeo: dos programadores con sus agentes, las tres formas de entrar al catálogo (consultar, descargar y usarlo por MCP), lo que guarda y cómo cambia, de la propuesta a la versión nueva.', 'Full diagram of the system, from the video: two developers with their agents, the three ways into the catalogue (browse, download and use it over MCP), what it holds and how it changes, from proposal to new version.', 'El sistema entero en un plano del vídeo. Arriba, por dónde se entra y qué guarda el catálogo; abajo, cómo cambia: una mejora local se propone, el administrador la revisa y sale una versión nueva.', 'The whole system in one frame from the video. At the top, the ways in and what the catalogue holds; at the bottom, how it changes: a local improvement is proposed, the administrator reviews it and a new version comes out.') })}
${el('p', `La edición general reúne ${CG.piezas.length} piezas. Hay ${TOTALES.peticiones} peticiones (incluidas la de inicio y las de consulta), ${CG.cifras.skills} skills y ${CG.cifras.hooks} hooks. Las 12 decisiones de arquitectura se consultan aparte. El edificio cuenta por separado las peticiones para tareas concretas.`, `The general edition contains ${CG.piezas.length} pieces. There are ${TOTALES.peticiones} prompts (including the starter prompt and reference material), ${CG.cifras.skills} skills and ${CG.cifras.hooks} hooks. The 12 architecture decisions are listed separately. The building counts prompts for individual tasks separately.`)}
</div>
${G.esquema}
</div>
<dl class="cifras">
${c('', CG.cifras.capacidades, 'capacidades', 'capacidades', 'capabilities')}
${c('', 14, 'dimensiones', 'dimensiones', 'dimensions')}
${c('p', CG.cifras.peticiones, 'peticiones', 'peticiones para tareas', 'task prompts')}
${c('s', CG.cifras.skills, 'skills', 'skills', 'skills')}
${c('h', CG.cifras.hooks, 'hooks', 'hooks', 'hooks')}
${c('hueco', CG.cifras.sinPieza, 'sinPieza', 'huecos: capacidades sin pieza', 'gaps: capabilities without a piece')}
</dl>
${el('p', `Un hueco indica que una capacidad aún no tiene pieza propia en el catálogo. Para saber si tu aplicación la cubre hay que probarla. En otras <strong data-cifra="conPiezaPropuesta">${CG.cifras.conPiezaPropuesta}</strong> capacidades, la relación con sus piezas sigue en revisión. El equipo de ejemplo añade dos peticiones, dos skills adaptadas y nueve decisiones (cuatro de empresa y cinco de proyecto).`, `A gap means that a capability has no dedicated piece in the catalogue yet. To find out whether your application covers it, you need to test it. For another <strong data-cifra="conPiezaPropuesta">${CG.cifras.conPiezaPropuesta}</strong> capabilities, the links to their pieces are still under review. The example team adds two prompts, two adapted skills and nine decisions (four company and five project decisions).`, 'class="nota"')}
</div>
</section>

${guarda({ entradas: `<section class="seccion" id="entradas" aria-labelledby="entradas-t">
<div class="envoltorio">
${el('h2', 'Por dónde entrar, y qué hay de verdad en cada sitio', 'Where to start, and what is really there', 'id="entradas-t"')}
<ul class="tarjetas">
${tarjeta('libro', 'Catálogo de activos agénticos', 'Agentic assets catalogue', OK(), 'El edificio con las 14 dimensiones. Recorre las plantas, busca por problema y copia la petición que necesitas. Es el punto de partida.', 'The building with its 14 dimensions. Walk the floors, search by problem and copy the prompt you need. This is the starting point.', '../catalogosdd/', 'Abrir el edificio', 'Open the building')}
${tarjeta('agente', 'Para tu agente', 'For your agent', OK(), 'Un servidor MCP (una forma estándar de darle herramientas a un agente): se ejecuta en tu máquina, no cambia el catálogo y cabe en un único fichero; el catálogo lo lee de esta web o de una copia tuya. Tu agente busca en el catálogo y te dice qué le falta a tu aplicación. Se instala en dos órdenes.', 'An MCP server (a standard way of giving tools to an agent): it runs on your machine, never changes the catalogue and fits in a single file; it reads the catalogue from this site or from a copy of yours. Your agent searches the catalogue and tells you what your app is missing. It installs in two commands.', 'agentes.html', 'Conectar mi agente', 'Connect my agent')}
${tarjeta('descargas', 'Descargas', 'Downloads', OK(), 'Descarga el paquete del Mapa de valor, el catálogo general o el del equipo de ejemplo. Comprueba la huella de cada fichero antes de usarlo.', 'Download the value map package, the general catalogue or the example team catalogue. Check the checksum of each file before using it.', 'descargas.html', 'Ir a las descargas', 'Go to downloads')}
${tarjeta('doc', 'Documentación', 'Documentation', OK(), 'Prueba una petición, conecta tu agente o aprende a gestionar el catálogo de tu equipo.', 'Try a prompt, connect your agent or learn to manage your team’s catalogue.', 'documentacion.html', 'Leer la documentación', 'Read the documentation')}
</ul>
<div class="secundarias">
<div class="secundaria">${etq('ok', 'En abierto', 'Free to watch')}<p>${el('a', 'Vídeos de activos agénticos', 'Agentic asset videos', 'href="videos.html"')} · ${el('span', 'Mira cómo se usa el catálogo y qué cambia al preparar un proyecto para el agente.', 'See how to use the catalogue and what changes when you prepare a project for your agent.')}</p></div>
<div class="secundaria">${etq('info', 'Resumen', 'Summary')}<p>${el('a', 'El caso', 'The case', 'href="caso.html"')}: ${el('span', 'la historia de una aplicación de tickets de gastos que crece, y qué parte del sistema hace falta en cada etapa.', 'the story of an expense-receipts app that grows, and which part of the system each stage needs.')}</p></div>
</div>
</div>
</section>` })}

<section class="seccion" id="empieza" aria-labelledby="empieza-t">
<div class="envoltorio">
${el('h2', 'Empieza por aquí', 'Start here', 'id="empieza-t"')}
${el('p', `Con P-142 puedes crear una aplicación, mejorar la que ya tienes o seguir donde lo dejaste. Debajo de la petición encontrarás <a href="../catalogosdd/arranque/#antes">cómo trabaja el método, paso a paso</a>.`, `Use P-142 to build an application, improve the one you have or carry on where you left off. Below the prompt you can see <a href="../catalogosdd/arranque/#antes">how the method works, step by step</a>.`)}
<div class="dos">
<div class="panel">
${el('h3', `Con la petición de inicio`, `With the starter prompt`)}
<ol>
<li>${el('span', `Pega la <a href="../catalogosdd/arranque/">Petición de inicio (P-142)</a> en tu agente. En una carpeta vacía, describe al final la aplicación que quieres. Mientras contestas a sus preguntas, el agente prepara el proyecto y después reparte el trabajo en tarjetas, en un tablón que puedes consultar.`, `Paste the <a href="../catalogosdd/arranque/">starter prompt (P-142)</a> into your agent. In an empty folder, describe the application you want at the end of the prompt. While you answer its questions, the agent gets the project ready and then divides the work into cards, on a board you can look at.`)}</li>
<li>${el('span', `Revisa los ejemplos y elige qué quieres mejorar. Si aceptas, <a href="../catalogosdd/#/s/S-mapa-valor">S-mapa-valor</a> guía al agente planta por planta. Con <a href="../catalogosdd/#/h/H-10">H-10</a> instalado, sigue mientras avance; si se atasca cinco veces seguidas, termina y te dice qué queda abierto.`, `Review the examples and choose what to improve. If you agree, <a href="../catalogosdd/#/s/S-mapa-valor">S-mapa-valor</a> guides the agent through each floor. With <a href="../catalogosdd/#/h/H-10">H-10</a> installed, it carries on while it makes progress; if it gets stuck five times in a row, it stops and tells you what is still open.`)}</li>
<li>${el('span', `En <code>docs/value-map.html</code> verás las pruebas, los descartes con su motivo y las preguntas que esperan tu respuesta. Mira <a href="mapa-de-activos.html?lang=es#en-un-proyecto">el antes y el ahora de un proyecto</a>.`, `Open <code>docs/value-map.html</code> to see the evidence, reasons for exclusions and questions awaiting your reply. Compare <a href="mapa-de-activos.html?lang=en#in-a-project">a project before and after the review</a>.`)}</li>
</ol>
<a class="boton boton--principal" href="../catalogosdd/">${el('span', 'Abrir el catálogo', 'Open the catalogue')}</a>
</div>
<div class="panel">
${el('h3', `Si quieres conectar al agente`, `Connecting your agent`)}
${el('p', `El servidor MCP permite consultar el catálogo. Para activar H-10 hay que instalarlo con tu permiso desde el <a href="descargas.html#mapa">paquete del mapa</a>.`, `The MCP server lets the agent search the catalogue. Activating H-10 requires your permission to install it from the <a href="descargas.html#mapa">value map package</a>.`, '', 'index.paquete')}
${el('p', 'Con Claude Code, son dos órdenes (necesitas Node 20 o posterior). Antes, lee el <a href="aviso-legal.html">aviso legal</a>: la segunda orden termina con <code>--acepto-aviso=1</code>, y al escribirla lo aceptas.', 'With Claude Code it takes two commands (you need Node 20 or later). First read the <a href="aviso-legal.html">legal notice</a>: the second command ends with <code>--acepto-aviso=1</code>, and by typing it you accept the notice.', 'class="aviso-aceptar"', 'inicio.agenteAviso')}
${bloqueCodigo('1. Descarga el servidor', CMD1, '1. Download the server')}
${bloqueCodigo('2. Añádelo a Claude Code', CMD2, '2. Add it to Claude Code')}
${el('p', 'La segunda se escribe dentro de la carpeta de tu proyecto. Si no has usado nunca la terminal, <a href="agentes.html#antes">empieza por aquí</a>.', 'Type the second one inside your project folder. If you have never used the terminal, <a href="agentes.html#antes">start here</a>.', 'class="nota"')}
<p>${el('a', 'Codex, otros clientes y la instrucción que se le pega al agente', 'Codex, other clients and the instruction to paste into your agent', 'href="agentes.html"')}</p>
</div>
</div>
</div>
</section>

<section class="seccion" id="repositorios" aria-labelledby="repositorios-t">
<div class="envoltorio">
${el('h2', 'Los dos repositorios públicos', 'The two public repositories', 'id="repositorios-t"')}${guarda({
  // Se registran en el orden de siempre, para que las claves index.N no cambien; abajo se colocan en la página.
  r122: el('p', 'Todo esto está en GitHub, en dos repositorios públicos con licencia MIT: el del sistema y el del ejemplo. Un repositorio es una carpeta de código con todo su historial de cambios, y para tener una copia en tu ordenador se <em>clona</em> con git. Para usar el catálogo no necesitas clonar ninguno de los dos: la web se consulta sin instalar nada y el servidor MCP es un solo fichero que se descarga aparte. Te sirven si quieres montar el catálogo de tu empresa, ver cómo está hecho por dentro o comprobar lo que hizo el agente en cada etapa del ejemplo.', 'All of this is on GitHub, in two public repositories under the MIT licence: the system one and the example one. A repository is a folder of code together with its full history of changes, and to get a copy on your computer you <em>clone</em> it with git. You do not need to clone either of them to use the catalogue: you can browse the website without installing anything, and the MCP server is a single file you download separately. They are useful if you want to set up your company\'s catalogue, see how it is built inside or check what the agent did at each stage of the example.', 'class="texto"'),
  mapa: diagrama('mapa', 'Esquema de los dos repositorios. El del sistema, conocimiento-agentico, con sus carpetas: admin/propuestas/ (el buzón), ediciones/, catalog/, equipo/, build/, dist/, mcp/ y web/. De mcp/ sale el servidor que consulta tu agente, de web/ sale la web, y tu agente puede dejar mejoras en el buzón con propose. Debajo, el del ejemplo, tickets-por-etapas, con las etapas 0 y 1, 2, 3 y 5 (la 4 está por hacer); al buzón llegan las mejoras que propone tu agente, y las que hay ahora salieron de las etapas del ejemplo.', 'Diagram of the two repositories. The system one, conocimiento-agentico, with its folders: admin/propuestas/ (the mailbox), ediciones/, catalog/, equipo/, build/, dist/, mcp/ and web/. From mcp/ comes the server your agent consults, from web/ comes the website, and your agent can leave improvements in the mailbox with propose. Below, the example one, tickets-por-etapas, with stages 0 and 1, 2, 3 and 5 (stage 4 is still to do); improvements your agent proposes arrive in the mailbox, and the ones there now came out of the example’s stages.', 'Qué hay en cada uno. El del sistema tiene una carpeta para cada parte, y de ahí salen la web y el servidor MCP. El del ejemplo guarda las etapas de la aplicación de tickets, y de ellas salieron las propuestas que hay en el buzón.', 'What each one holds. The system repository has a folder for each part, and the website and the MCP server come out of it. The example repository keeps the stages of the receipts app, and the proposals in the mailbox came out of them.'),
  sCarpetas: el('summary', 'Estructura del repositorio del sistema', 'System repository structure', '', 'index.detalle.carpetas'),
  sPasos: el('summary', 'Cinco pasos para montar el sistema', 'Five steps to set up the system', '', 'index.detalle.pasos'),
  sEjemplo: el('summary', 'Leer las etapas y repetir el ejemplo', 'Read the stages and rerun the example', '', 'index.detalle.ejemplo'),
  h3s: el('h3', `<a href="${REPO}" ${EXT}>conocimiento-agentico</a>: el sistema`, `<a href="${REPO}" ${EXT}>conocimiento-agentico</a>: the system`, 'id="repo-sistema"'),
  p126: el('p', '<strong>Qué es.</strong> El catálogo del libro y el del equipo de ejemplo, el generador que los comprueba y los publica, el servidor MCP, el buzón de propuestas con su control de aprobación, las versiones selladas y el código de estas páginas.', '<strong>What it is.</strong> The book catalogue and the example team\'s catalogue, the generator that checks and publishes them, the MCP server, the proposals mailbox with its approval control, the sealed editions and the code of these pages.'),
  p127: el('p', '<strong>Para quién es.</strong> Para quien quiere montar el catálogo de su equipo o de su empresa, o entender cómo funciona por dentro. Si solo quieres que tu agente consulte el catálogo, no te hace falta: basta con <a href="agentes.html">conectar el MCP</a>.', '<strong>Who it is for.</strong> For anyone who wants to set up a catalogue for their team or company, or understand how it works inside. If you only want your agent to consult the catalogue, you do not need it: <a href="agentes.html">connecting the MCP</a> is enough.'),
  p128: el('p', '<strong>Qué carpeta es qué.</strong>', '<strong>Which folder is which.</strong>'),
  dl: `<dl class="glosario carpetas">
${[
    ['catalog/', 'El catálogo del libro, pieza a pieza: las peticiones, las skills, los hooks y las capacidades que cubren. No cambia por lo que haga un equipo.', 'The book catalogue, piece by piece: the prompts, the skills, the hooks and the capabilities they cover. Nothing a team does changes it.'],
    ['equipo/', 'Lo propio de tu equipo: sus piezas y sus decisiones de arquitectura (ADR), ya aprobadas. En <code>base.json</code> está quién puede aprobar y de qué versión del libro partes.', 'Your team\'s own content: its pieces and its architecture decisions (ADRs), already approved. <code>base.json</code> says who may approve and which version of the book catalogue you start from.'],
    ['admin/', 'La administración. En <code>propuestas/</code> está el buzón: lo que espera aprobación, que no sale en la web, ni en las descargas, ni en el MCP hasta que una persona lo aprueba. Aquí están también las órdenes para revisar, aprobar y sellar, y la pantalla del administrador.', 'Administration. <code>propuestas/</code> is the mailbox: whatever is waiting for approval, which does not appear on the website, in the downloads or in the MCP until a person approves it. This is also where the commands to review, approve and seal live, together with the administrator\'s screen.'],
    ['build/', 'El generador. Lee <code>catalog/</code> y <code>equipo/</code>, comprueba que todo lo que se va a publicar está aprobado y escribe <code>dist/</code>. Si algo falla, no escribe nada.', 'The generator. It reads <code>catalog/</code> and <code>equipo/</code>, checks that everything about to be published has been approved and writes <code>dist/</code>. If anything is wrong, it writes nothing.'],
    ['dist/', 'Lo generado, listo para publicar: cada catálogo con su <code>catalogo.json</code>, su zip y sus huellas (una huella es un código por fichero que cambia si cambia un solo carácter). No se toca a mano.', 'The generated output, ready to publish: each catalogue with its <code>catalogo.json</code>, its zip and its checksums (a checksum is a code for each file that changes if a single character changes). It is never edited by hand.'],
    ['ediciones/', 'Una copia de cada versión sellada. No se modifica: si algo cambia, sale una versión nueva.', 'A copy of every sealed edition. It is never modified: if something changes, a new version comes out.'],
    ['mcp/', 'El servidor MCP, en un solo fichero, y en <code>instrucciones/</code> lo que hay que darle al agente de cada programador para que sepa cuándo proponer una mejora.', 'The MCP server, in a single file, and in <code>instrucciones/</code> what to give each developer\'s agent so it knows when to propose an improvement.'],
    ['web/', 'Estas páginas y el edificio 3D. <code>publicar.mjs</code> las monta en una carpeta para verlas en local.', 'These pages and the 3D building. <code>publicar.mjs</code> assembles them in a folder so you can view them locally.'],
    ['docs/', 'El formato del catálogo, explicado campo a campo.', 'The catalogue format, explained field by field.'],
  ].map(([c, es, en]) => `<dt><code>${c}</code></dt><dd>${el('span', es, en)}</dd>`).join('\n')}
</dl>`,
  p138: el('p', '<strong>Qué hacer con él.</strong> Cinco pasos, y los tres primeros funcionan hoy con el catálogo de ejemplo:', '<strong>What to do with it.</strong> Five steps, and the first three work today with the example catalogue:'),
  cam: diagrama('camino', 'Escalera de cinco pasos que acaba en el edificio del catálogo: 1, clónalo (git clone); 2, pruébalo con el ejemplo (node --test); 3, conecta tu agente (claude mcp add); 4, propón y aprueba (propose y propuestas.mjs); 5, hazlo tuyo (equipo/base.json). Arriba, el catálogo de tu empresa, con cada versión sellada y con su huella en ediciones/. Solo hace falta git y Node 20 o posterior.', 'A five-step staircase that ends at the catalogue building: 1, clone it (git clone); 2, try it with the example (node --test); 3, connect your agent (claude mcp add); 4, propose and approve (propose and propuestas.mjs); 5, make it yours (equipo/base.json). At the top, your company\'s catalogue, with every version sealed and checksummed in ediciones/. All you need is git and Node 20 or later.', 'Los tres primeros los puedes hacer hoy con el catálogo de ejemplo tal cual. El cuarto necesita que tu nombre esté entre quienes aprueban, y el quinto lo convierte en el catálogo de tu empresa.', 'You can do the first three today with the example catalogue as it is. The fourth needs your name among the approvers, and the fifth turns it into your company\'s catalogue.'),
  ol: `<ol class="pasos">
<li>${el('span', '<strong>Clónalo.</strong> Necesitas git y Node 20 o posterior (<code>node --version</code> te dice cuál tienes), y nada más: no hay que instalar dependencias, ni crear cuentas, ni montar una base de datos.', '<strong>Clone it.</strong> You need git and Node 20 or later (<code>node --version</code> tells you which one you have), and nothing else: no dependencies to install, no accounts, no database.')}
${bloqueCodigo('Terminal', `git clone ${REPO}.git\ncd conocimiento-agentico`, 'Terminal')}</li>
<li>${el('span', '<strong>Pruébalo con el catálogo de ejemplo.</strong> La primera orden pasa las pruebas, y deben pasar todas. La segunda vuelve a generar los catálogos en <code>dist/</code>; si encuentra un error, no escribe nada y te dice por qué.', '<strong>Try it with the example catalogue.</strong> The first command runs the tests, and they should all pass. The second rebuilds the catalogues in <code>dist/</code>; if it finds an error, it writes nothing and tells you why.')}
${bloqueCodigo('Terminal', 'node --test admin/pruebas/*.test.mjs build/pruebas/*.test.mjs mcp/pruebas/*.test.mjs\nnode build/construir.mjs', 'Terminal')}</li>
<li>${el('span', '<strong>Conecta tu agente a tu copia.</strong> Así lee el catálogo de tu disco y no el de la web. La primera orden comprueba que el servidor arranca. En la segunda, cambia <code>/ruta/a/conocimiento-agentico</code> por la carpeta donde lo has clonado, y <code>claude</code> por <code>codex</code> si usas Codex.', '<strong>Connect your agent to your copy.</strong> That way it reads the catalogue from your disk and not from the website. The first command checks that the server starts. In the second, replace <code>/ruta/a/conocimiento-agentico</code> with the folder you cloned it into, and <code>claude</code> with <code>codex</code> if you use Codex.')}
${bloqueCodigo('Terminal', 'node mcp/conocimiento-agentico-mcp.mjs --prueba --catalogo dist/equipo/catalogo.json\nclaude mcp add conocimiento-agentico -- \\\n  node /ruta/a/conocimiento-agentico/mcp/conocimiento-agentico-mcp.mjs --acepto-aviso=1 \\\n  --catalogo /ruta/a/conocimiento-agentico/dist/equipo/catalogo.json', 'Terminal')}</li>
<li>${el('span', '<strong>Propón una mejora y apruébala.</strong> Si conectas el MCP con <code>--buzon</code> apuntando a <code>admin/propuestas/</code>, tu agente puede mandar ahí, con <code>propose</code>, una pieza del catálogo que haya adaptado en tu proyecto y ya funcione. Primero, el agente del administrador separa lo que vale para todo el equipo de lo que es solo de ese proyecto. Después, una persona lo revisa, lo aprueba y sella una versión nueva. Para aprobar, tu nombre tiene que estar en <code>aprobadores</code>, en <code>equipo/base.json</code> (el paso 5). El <a href="documentacion.html#administro">recorrido 3</a> lo cuenta paso a paso con un caso real. La primera orden conecta el MCP con el buzón; las demás son las de quien aprueba:', '<strong>Propose an improvement and approve it.</strong> If you connect the MCP with <code>--buzon</code> pointing at <code>admin/propuestas/</code>, your agent can send there, with <code>propose</code>, a catalogue piece it has adapted in your project and got working. First, the administrator\'s agent separates what is useful to the whole team from what belongs to that project only. Then a person reviews it, approves it and seals a new version. To approve, your name must be in <code>aprobadores</code> in <code>equipo/base.json</code> (step 5). <a href="documentacion.html#administro">Route 3</a> walks through it step by step with a real run. The first command connects the MCP to the mailbox; the rest are the approver\'s commands:')}
${bloqueCodigo('Terminal', 'claude mcp add conocimiento-agentico -- \\\n  node /ruta/a/conocimiento-agentico/mcp/conocimiento-agentico-mcp.mjs --acepto-aviso=1 \\\n  --catalogo /ruta/a/conocimiento-agentico/dist/equipo/catalogo.json \\\n  --buzon /ruta/a/conocimiento-agentico/admin/propuestas\n\nnode admin/propuestas.mjs lista\nnode admin/propuestas.mjs revisa PR-NNNN\nnode admin/propuestas.mjs aprueba PR-NNNN --por "Tu nombre" \\\n  --revision &lt;doce caracteres&gt; --version &lt;versión nueva&gt;\nnode build/construir.mjs\nnode admin/propuestas.mjs sella', 'Terminal')}</li>
<li>${el('span', `<strong>Hazlo el catálogo de tu empresa.</strong> Partes del ejemplo y quitas lo suyo: sus piezas <code>EQ-…</code> de <code>equipo/artifacts/</code>, sus propuestas de <code>admin/propuestas/</code> y sus ediciones selladas. Después pones en <code>equipo/base.json</code> el nombre de tu catálogo y quién puede aprobar, generas, y tu primera aprobación es tu primera versión. La receta completa, fichero a fichero, está en el <a href="${REPO}/blob/main/LEEME.md#crear-el-cat%C3%A1logo-de-tu-equipo" ${EXT}>LEEME del repositorio</a>.`, `<strong>Make it your company's catalogue.</strong> You start from the example and remove its content: its <code>EQ-…</code> pieces from <code>equipo/artifacts/</code>, its proposals from <code>admin/propuestas/</code> and its sealed editions. Then you put your catalogue's name and who may approve in <code>equipo/base.json</code>, build, and your first approval becomes your first version. The full recipe, file by file, is in the <a href="${REPO}/blob/main/LEEME.md#crear-el-cat%C3%A1logo-de-tu-equipo" ${EXT}>repository's LEEME</a> (in Spanish).`)}
${bloqueCodigo('equipo/base.json, el bloque «equipo»', '"equipo": {\n  "nombre": { "es": "Catálogo de Mi Equipo" },\n  "version": "0.1.0",\n  "fecha": "2026-12-07",\n  "aprobadores": ["Ana Prueba"],\n  "aprobadoresEmpresa": ["Ana Prueba"]\n}', 'equipo/base.json, the “equipo” block')}
${el('p', 'Cuando salga una versión nueva del catálogo del libro, eres tú quien la fija en <code>equipo/base.json</code>. Recibir lo nuevo del libro sin perder lo tuyo aún no está hecho: está <a href="#en-camino">en camino</a>.', 'When a new version of the book catalogue comes out, you pin it yourself in <code>equipo/base.json</code>. Taking in what is new in the book without losing your own content is not done yet: it is <a href="#en-camino">on the way</a>.', 'class="nota"')}</li>
</ol>`,
  h3e: el('h3', `<a href="${EJEMPLO}" ${EXT}>tickets-por-etapas</a>: el ejemplo`, `<a href="${EJEMPLO}" ${EXT}>tickets-por-etapas</a>: the example`, 'id="repo-ejemplo"'),
  p153: el('p', '<strong>Qué es.</strong> Los registros de la aplicación de tickets de gastos que cuenta <a href="caso.html">el caso</a>, que un agente construye y rehace por etapas. Hay una carpeta para las etapas 0 y 1 (una persona), otra para la 2 (sus compañeros), otra para la 3 (la empresa y sus normas) y otra para la 5 (dos programadores, cada uno con su agente). La 4, quién aprueba el gasto, está por hacer. En cada una están las peticiones, lo que respondió el agente, cómo se midió y la aplicación tal como quedó en cada ronda.', '<strong>What it is.</strong> The records of the expense-receipts app described in <a href="caso.html">the case study</a>, which an agent builds and rebuilds stage by stage. There is one folder for stages 0 and 1 (one person), one for stage 2 (their colleagues), one for stage 3 (the company and its rules) and one for stage 5 (two developers, each with their own agent). Stage 4, who approves the expense, is still to do. Each one holds the requests, what the agent replied, how it was measured and the app as it was left after each round.'),
  p154: el('p', '<strong>Para quién es.</strong> Para quien quiere comprobar con sus propios ojos lo que contamos en estas páginas, o ver cómo trabaja un agente con el catálogo y sin él. Es material de ejemplo, no un producto.', '<strong>Who it is for.</strong> For anyone who wants to check for themselves what these pages say, or see how an agent works with the catalogue and without it. It is example material, not a product.'),
  ej: `${el('p', '<strong>Qué hacer con él.</strong> Lo más fácil es leer el resumen de la etapa que te interese:', '<strong>What to do with it.</strong> The easiest thing is to read the summary of the stage you are interested in:')}
<ul>
<li>${el('span', `<a href="${EJEMPLO}/blob/main/etapa-2-companeros/RESUMEN.md" ${EXT}>Etapa 2</a>: la aplicación pasa a tener cuentas, en seis rondas con y sin catálogo. Es el ejercicio mejor contado, con tablas y los errores de quien lo hizo.`, `<a href="${EJEMPLO}/blob/main/etapa-2-companeros/RESUMEN.md" ${EXT}>Stage 2</a>: the app gets user accounts, over six rounds with and without the catalogue. It is the best documented exercise, with tables and the mistakes made by the person who ran it.`)}</li>
<li>${el('span', `<a href="${RESUMEN3}" ${EXT}>Etapa 3</a>: rehacerla según la norma de la empresa sin perder funciones ni tickets, en tres rondas.`, `<a href="${RESUMEN3}" ${EXT}>Stage 3</a>: rebuilding it to the company standard without losing features or receipts, over three rounds.`)}</li>
<li>${el('span', `<a href="${EJEMPLO}/blob/main/etapa-5-equipo/RESUMEN.md" ${EXT}>Etapa 5</a>: una mejora de Elena sube al catálogo del equipo, y Jorge pide una excepción a una norma de la empresa. Los dos son programadores simulados, cada uno con su agente.`, `<a href="${EJEMPLO}/blob/main/etapa-5-equipo/RESUMEN.md" ${EXT}>Stage 5</a>: Elena's improvement makes its way into the team catalogue, and Jorge asks for an exception to a company rule. Both are simulated developers, each with their own agent.`)}</li>
</ul>
${el('p', 'También puedes repetir una comprobación. En las etapas 2 y 3, cada ronda guarda la aplicación tal como quedó en un fichero <code>fotos.bundle</code>, que se clona con git. Con git y Node 22.13 o posterior, esto saca la aplicación de la ronda D de la etapa 2 y le pasa las comprobaciones por HTTP, como un usuario:', 'You can also repeat a check. In stages 2 and 3, each round keeps the app as it was left in a <code>fotos.bundle</code> file, which you clone with git. With git and Node 22.13 or later, this checks out the round D app from stage 2 and runs the checks against it over HTTP, as a user would:')}
${bloqueCodigo('Terminal', `git clone ${EJEMPLO}.git\ncd tickets-por-etapas\ngit clone etapa-2-companeros/registro/ronda-d/fotos.bundle /tmp/ronda-d\nnode etapa-2-companeros/comprobaciones/acceso.mjs --ronda d \\\n  --app /tmp/ronda-d --salida /tmp/d.json`, 'Terminal')}
${el('p', `La última línea debe decir <code>Ronda D: 45 bien · 0 mal · 9 datos</code>. Para repetir una ronda entera con el agente hacen falta Codex y, en las rondas con catálogo, el servidor MCP del sistema. El <a href="${EJEMPLO}/blob/main/LEEME.md" ${EXT}>LEEME del ejemplo</a> explica qué necesitas en cada etapa.`, `The last line should read <code>Ronda D: 45 bien · 0 mal · 9 datos</code> (45 passed, 0 failed, 9 data). To repeat a whole round with the agent you need Codex and, for the rounds with the catalogue, the system's MCP server. The <a href="${EJEMPLO}/blob/main/LEEME.md" ${EXT}>example's LEEME</a> (in Spanish) explains what you need for each stage.`, 'class="nota"')}`,
})}
<div class="inicio-explicacion inicio-repos-resumen"><div>${G.r122}<div class="inicio-repo-resumen">${G.h3s}
${G.p126}
${G.p127}</div><div class="inicio-repo-resumen">${G.h3e}
${G.p153}
${G.p154}</div></div>
${G.mapa}</div>
<div class="inicio-repo-detalles">
<details class="inicio-repo-detalle">${G.sCarpetas}<div class="inicio-repo-detalle__contenido">
${G.p128}
${G.dl}
</div></details>
<details class="inicio-repo-detalle">${G.sPasos}<div class="inicio-repo-detalle__contenido">
${G.p138}
${G.cam}
${G.ol}
</div></details>
<details class="inicio-repo-detalle">${G.sEjemplo}<div class="inicio-repo-detalle__contenido">
${G.ej}
</div></details>
</div>
</div>
</section>

<section class="seccion" id="en-camino" aria-labelledby="camino-t">
<div class="envoltorio">
${el('h2', 'Lo que viene después', 'What comes next', 'id="camino-t"')}
${el('p', 'Casi nada de esto puedes usarlo todavía. Lo contamos para que sepas hacia dónde va, y no lo damos por disponible. Lo marcado «en parte» ya tiene una primera versión que puedes seguir en una copia del repositorio público, y decimos qué le falta.', 'Most of this is not usable yet. We list it so you know where it is heading, and we do not present it as available. What is marked «partly» already has a first version you can follow in a copy of the public repository, and we say what it still lacks.', 'class="texto"')}
<ul class="camino">
${camino('Piezas propias', 'Your own pieces', 'Que tu agente proponga una pieza y una persona la apruebe antes de que entre en el catálogo de tu equipo. Las mejoras de piezas que ya existen llegan así al buzón (<a href="documentacion.html#administro">recorrido 3</a>); una pieza nueva todavía se escribe a mano en el buzón.', 'Your agent proposes a piece and a person approves it before it enters your team\'s catalogue. Improvements to existing pieces already reach the mailbox this way (<a href="documentacion.html#administro">route 3</a>); a new piece still has to be written into the mailbox by hand.', PARTE())}
${camino('Decisiones por ámbitos (ADR)', 'Decisions by scope (ADR)', 'Decisiones de empresa, de proyecto y de equipo que se heredan sin que una anule a otra en silencio. En nuestro catálogo ya hay cuatro de empresa, con candado: un proyecto no puede sustituirlas, solo declarar una excepción con motivo y fecha de caducidad. Ya lo hemos visto con cuatro decisiones de proyecto, sustituidas por las de empresa, y con una excepción que caduca en junio de 2027. Puedes probarlo en una copia del repositorio público (<a href="documentacion.html#administro">recorrido 3</a>). Falta el nivel de equipo y que tu empresa tenga su propio repositorio.', 'Company, project and team decisions that are inherited without one silently overriding another. Our catalogue already holds four company ones, locked: a project cannot replace them, only declare an exception with a reason and an expiry date. We have already seen it with four project decisions, superseded by the company ones, and with an exception that expires in June 2027. You can try it in a copy of the public repository (<a href="documentacion.html#administro">route 3</a>). What is missing is the team level, and your company having its own repository.', PARTE())}
${camino('Conocimiento de fuera', 'Knowledge from outside', 'Buscar piezas fuera del libro, analizarlas sin ejecutarlas e incorporar solo lo que aporta, con su autoría y su licencia.', 'Find pieces outside the book, analyse them without running them and take in only what adds value, with authorship and licence.')}
${camino('Procedimiento editorial', 'Editorial procedure', 'Un camino claro para mejorar una skill, proponerla, integrarla y publicar una versión nueva. La primera versión ya se puede seguir: es el <a href="documentacion.html#administro">recorrido 3</a>. Falta que apruebe más de una persona y que una propuesta pueda llegar como pull request.', 'A clear route to improve a skill, propose it, merge it and publish a new version. The first version can already be followed: it is <a href="documentacion.html#administro">route 3</a>. What is missing is approval by more than one person, and proposals that can arrive as a pull request.', PARTE())}
${camino('Instancia propia', 'Your own instance', 'Que una empresa instale su propio repositorio y siga recibiendo el catálogo del libro sin perder lo suyo.', 'A company installs its own repository and keeps receiving the book catalogue without losing what is theirs.')}
${camino('Observatorio', 'Observatory', 'Ver qué piezas se usan, cuáles no y dónde se encuentran huecos con más frecuencia.', 'See which pieces are used, which are not, and where gaps turn up most often.')}
</ul>
</div>
</section>

<section class="seccion" id="origen" aria-labelledby="origen-t">
<div class="envoltorio">
${el('h2', 'De dónde sale el conocimiento', 'Where the knowledge comes from', 'id="origen-t"')}
${el('p', `La base del catálogo es el libro <em>Desarrollo agéntico de software basado en especificaciones</em>, de Roberto Canales Mora. Las fichas indican la procedencia de cada pieza y la página cuando está disponible. Algunas, como P-142, amplían la petición del libro o se han escrito para el catálogo. Si la idea procede de otra persona, se indica en «Reconocimiento». Es el caso de las skills <code>datos-sensibles</code> y <code>auditar-agente</code>.`, `The catalogue is based on <em>Agentic Specification-Driven Software Development</em> by Roberto Canales Mora. Each entry gives the source of the piece and a page number where available. Some pieces, including P-142, extend the prompt in the book or were written for the catalogue. The “Credit” section acknowledges ideas from others, as in the <code>sensitive-data</code> and <code>audit-agent</code> skills.`, 'class="texto"')}
<p>${LIBROPAG()} · ${el('span', `<a href="${LEAN}" ${EXT}>PDF en Leanpub</a>`, `<a href="${LEAN_EN}" ${EXT}>PDF on Leanpub</a>`, '', 'pie.leanpub')} · ${el('span', `<a href="${AMZ}" ${EXT}>Tapa blanda en Amazon</a>`, `<a href="${AMZ_EN}" ${EXT}>Paperback on Amazon</a>`, '', 'pie.papel')} · ${el('span', `<a href="${KIN}" ${EXT}>Kindle en Amazon</a>`, `<a href="${KIN_EN}" ${EXT}>Kindle on Amazon</a>`, '', 'pie.kindle')}</p>
</div>
</section>`;
  pages.index = documento('index', TX.es['index.titulo'], TX.en['index.titulo'], body.replace('@@ENTRADAS@@', G.entradas), null, CSP_VIDEO);
}

// ================= AGENTES =================
{
  empieza('agentes', 'Conecta tu agente al catálogo (MCP) | Activos agénticos', 'Connect your agent to the catalogue (MCP) | Agentic assets');
  const herr = (nom, es, en, preg, pregEn) => `<div class="herramienta"><h3>${nom}</h3>${el('p', es, en)}${el('p', preg, pregEn, 'class="pregunta"')}</div>`;
  const body = `
<section class="hero">
<div class="envoltorio hero__rejilla">
<div>
${el('p', 'Para tu agente', 'For your agent', 'class="kicker"')}
${el('h1', 'Que tu agente consulte el catálogo antes de dar algo por terminado', 'Let your agent consult the catalogue before it calls something finished')}
${el('p', `Con un servidor MCP, Claude Code o Codex pueden consultar el catálogo. La conexión por sí sola no activa el control del Mapa de valor. Para usarlo, <a href="#revision">instala H-10 en el proyecto</a>.`, `An MCP server lets Claude Code or Codex search the catalogue. Connecting the server does not activate the value map check. To use it, <a href="#revision">install H-10 in your project</a>.`, 'class="entradilla"')}
<ul class="indice">
<li>${el('a', 'Qué es un MCP', 'What an MCP is', 'href="#que-es"')}</li>
<li>${el('a', 'Antes de empezar', 'Before you start', 'href="#antes"')}</li>
<li>${el('a', 'Instalar', 'Install', 'href="#instalar"')}</li>
<li>${el('a', 'La instrucción', 'The instruction', 'href="#instruccion"')}</li>
<li>${el('a', 'Herramientas', 'Tools', 'href="#herramientas"')}</li>
<li>${el('a', 'Lo que no hace', 'What it does not do', 'href="#no-hace"')}</li>
<li>${el('a', 'Seguridad', 'Security', 'href="#seguridad"')}</li>
<li>${el('a', 'Sin conexión', 'Offline', 'href="#sin-conexion"')}</li>
<li>${el('a', 'Un ejemplo real', 'A real example', 'href="#ejemplo-real"')}</li>
<li>${el('a', 'Qué hacer con la respuesta', 'What to do with the answer', 'href="#despues"')}</li>
</ul>
</div>
<div>${svgFlujo()}</div>
</div>
</section>

<section class="seccion" id="que-es" aria-labelledby="que-es-t">
<div class="envoltorio">
${el('h2', 'Qué es un MCP, en dos frases', 'What an MCP is, in two sentences', 'id="que-es-t"')}
${el('p', 'MCP (Model Context Protocol) es una forma estándar de darle herramientas nuevas a un agente, que puede llamarlas igual que lee un fichero. Aquí, esas herramientas sirven para buscar en el catálogo, traer el contenido de una pieza, comprobar si hay una versión nueva cuando se lo pides y dejar una propuesta de mejora en el buzón de tu equipo, si se lo has indicado con <code>--buzon</code>.', 'MCP (Model Context Protocol) is a standard way of giving an agent new tools, which it can call much as it reads a file. Here, those tools search the catalogue, bring back the content of a piece, check whether there is a new version when you ask, and leave an improvement proposal in your team\'s mailbox, if you have given it one with <code>--buzon</code>.', 'class="texto"')}
${fotograma('servidor-mcp', 'Plano del vídeo: en tu máquina, el agente pregunta qué le falta a la aplicación; el servidor MCP, dibujado como una puerta de solo lectura, le da paso al catálogo publicado en hardment.com.', 'Frame from the video: on your machine, the agent asks what the application is missing; the MCP server, drawn as a read-only door, lets it through to the catalogue published on hardment.com.', 'El servidor MCP corre en tu máquina y consulta el catálogo publicado o la copia que hayas descargado. No toca el catálogo ni tu proyecto; solo si le indicas un buzón con <code>--buzon</code> deja allí propuestas de mejora.', 'The MCP server runs on your machine and queries the published catalogue or the copy you downloaded. It never changes the catalogue or your project; only if you give it a mailbox with <code>--buzon</code> does it leave improvement proposals there.')}
${el('p', 'El servidor se ejecuta en tu máquina, es un único fichero sin dependencias y necesita Node 20 o posterior. Node es el programa que ejecuta ese fichero: para saber si lo tienes, escribe <code>node --version</code> en la terminal; si no aparece un número, instálalo desde nodejs.org. Por defecto lee el catálogo del equipo publicado en hardment.com, así que necesita conexión a internet; también puede leer <a href="#sin-conexion">una copia descargada</a>.', 'The server runs on your machine, consists of a single file with no dependencies and requires Node 20 or later. Node is the program that runs that file: to see whether you have it, type <code>node --version</code> in the terminal; if no number appears, install it from nodejs.org. By default it reads the team catalogue published on hardment.com, so it needs an internet connection; it can also read <a href="#sin-conexion">a downloaded copy</a>.', 'class="texto"')}
</div>
</section>

<section class="seccion" id="revision" aria-labelledby="revision-t">
<div class="envoltorio">
${el('h2', `Cómo revisar la aplicación`, `How to review your application`, 'id="revision-t"', 'agentes.revision')}
${el('p', `Copia la <a href="../catalogosdd/arranque/">Petición de inicio (P-142)</a> o pídela al agente con <code>get</code> y el identificador <code>arranque</code>. El agente mira la carpeta, prepara el proyecto y reparte el trabajo en tarjetas hasta tener una versión que puedas usar. Si ya hay una aplicación, sigue desde lo que tengas. Después compara la aplicación con el mapa y te explica con ejemplos qué queda por atender.`, `Copy the <a href="../catalogosdd/arranque/">starter prompt (P-142)</a> or ask the agent to fetch it with <code>get</code> and the identifier <code>arranque</code>. The agent looks at the folder, gets the project ready and divides the work into cards until there is a version you can use. If there is already an application, it carries on from what you have. It then compares the application with the map and uses examples to explain what still needs attention.`, 'class="texto"', 'agentes.peticiones')}
${el('p', `Pide al agente el <a href="descargas.html#mapa">paquete del mapa</a> con la herramienta <code>kit</code> (<code>que: valor</code>). Revisa el contenido y autoriza la instalación si estás de acuerdo. En Codex, revisa y aprueba el control con <code>/hooks</code> en un proyecto de confianza. Puede hacer falta una sesión nueva para que se active.`, `Ask the agent for the <a href="descargas.html#mapa">value map package</a> using <code>kit</code> (<code>que: valor</code>). Review the contents and approve the installation if you agree. In Codex, review and approve the hook with <code>/hooks</code> in a trusted project. It may take a new session to become active.`, 'class="texto"', 'agentes.instalaMapa')}
${el('p', `Tú eliges si quieres completar todo, una parte o nada. Si aceptas, la skill <a href="../catalogosdd/#/s/S-mapa-valor">S-mapa-valor</a> guía al agente por las ocho plantas. El hook <a href="../catalogosdd/#/h/H-10">H-10</a> le pide seguir si quiere terminar y todavía queda algo que puede hacer. Antes de dar algo por hecho ejecuta las pruebas del proyecto; si fallan, no lo acepta. Si el agente no cierra nada nuevo en cinco intentos seguidos, H-10 le deja terminar y te avisa de lo que queda sin cerrar. Los demás valores quedan comprobados con su prueba, descartados con motivo o pendientes de tu respuesta. H-10 no puede saber si el agente ha revisado a fondo: por eso conviene que leas el resultado. En <code>docs/value-map.html</code> puedes comparar <a href="mapa-de-activos.html?lang=es#en-un-proyecto">el antes y el ahora de un proyecto</a>.`, `You choose whether to address all, some or none of the findings. If you agree, the <a href="../catalogosdd/#/s/S-mapa-valor">S-mapa-valor</a> skill guides the agent through eight floors. The <a href="../catalogosdd/#/h/H-10">H-10</a> hook asks the agent to carry on if it wants to finish while there is still something it can do. Before accepting anything as done, it runs the project’s tests; if they fail, it does not accept it. If the agent closes nothing new in five attempts in a row, H-10 lets it finish and tells you what is still open. Every other value has supporting evidence, a reason for excluding it or a question for you. H-10 cannot tell how thorough the agent’s review was, so read the result yourself. Open <code>docs/value-map.html</code> to compare the results. See <a href="mapa-de-activos.html?lang=en#in-a-project">a project before and after the review</a>.`, 'class="texto"', 'agentes.cierreMapa')}
</div>
</section>

<section class="seccion" id="antes" aria-labelledby="antes-t">
<div class="envoltorio">
${el('h2', 'Antes de empezar, si no has usado la terminal', 'Before you start, if you have never used the terminal', 'id="antes-t"')}
${el('p', 'Las órdenes de esta página se escriben en la terminal: una ventana en la que escribes una orden y pulsas Intro. En macOS es la aplicación Terminal; en Linux, la consola. En Windows usa Git Bash o WSL: no las hemos probado en PowerShell. Solo necesitas saber tres cosas.', 'The commands on this page are typed in the terminal: a window where you type a command and press Enter. On macOS it is the Terminal app; on Linux, the console. On Windows use Git Bash or WSL: we have not tested them in PowerShell. You only need to know three things.', 'class="texto"')}
<ol class="pasos texto">
<li>${el('span', '<strong>Qué es <code>~</code>.</strong> Es la forma corta de escribir tu carpeta de usuario; en macOS, <code>/Users/tu-nombre</code>. La primera orden deja ahí el fichero del servidor, y da igual en qué carpeta estés cuando la ejecutes.', '<strong>What <code>~</code> is.</strong> It is the short way of writing your user folder; on macOS, <code>/Users/your-name</code>. The first command puts the server file there, and it does not matter which folder you are in when you run it.')}</li>
<li>${el('span', '<strong>Cuál es la carpeta de tu proyecto.</strong> La que contiene tu aplicación: la misma desde la que abres el agente. La segunda orden hay que ejecutarla dentro de ella.', '<strong>Which one is your project folder.</strong> The one that holds your application: the same one you open the agent from. The second command has to be run inside it.')}</li>
<li>${el('span', '<strong>Cómo se entra en una carpeta.</strong> Con <code>cd</code>, un espacio y la ruta de la carpeta. Si no sabes la ruta, en macOS puedes escribir <code>cd</code> y un espacio, y arrastrar la carpeta desde el Finder hasta la ventana de la terminal.', '<strong>How to go into a folder.</strong> With <code>cd</code>, a space and the path of the folder. If you do not know the path, on macOS you can type <code>cd</code> and a space, then drag the folder from Finder into the terminal window.')}
${bloqueCodigo('Entrar en la carpeta del proyecto (cambia la ruta por la tuya)', 'cd ~/proyectos/mis-tickets', 'Go into the project folder (replace the path with yours)')}</li>
</ol>
</div>
</section>

<section class="seccion" id="instalar" aria-labelledby="instalar-t">
<div class="envoltorio">
${el('h2', 'Instálalo en dos órdenes', 'Install it in two commands', 'id="instalar-t"')}
${el('h3', 'Claude Code', 'Claude Code', '', 'agentes.cc')}
${el('p', ACEPTO_ES, ACEPTO_EN, 'class="aviso-aceptar"', 'agentes.acepto')}
${el('p', '<strong>Lo que instalas es responsabilidad tuya.</strong> El servidor es un programa que se ejecuta en tu ordenador con tus permisos. Antes de instalarlo, lee <a href="#seguridad">cómo protegerte</a>: comprobar el fichero, fijar versiones y darle los permisos mínimos.', '<strong>What you install is your responsibility.</strong> The server is a program that runs on your computer with your permissions. Before you install it, read <a href="#seguridad">how to protect yourself</a>: check the file, pin versions and give it the fewest permissions possible.', 'class="aviso-aceptar"', 'agentes.seguridadAviso')}
${bloqueCodigo('1. Descarga el servidor', CMD1, '1. Download the server')}
${bloqueCodigo('2. Añádelo a Claude Code', CMD2, '2. Add it to Claude Code')}
${el('p', 'Las piezas llegan en castellano. Si las quieres en inglés, añade <code>--idioma en</code> al final de la segunda orden: el servidor devuelve entonces la traducción inglesa del catálogo y busca en los dos idiomas.', 'The pieces come in Spanish. If you want them in English, add <code>--idioma en</code> at the end of the second command: the server then returns the English translation of the catalogue and searches in both languages.')}
${bloqueCodigo('2. En inglés', CMD2 + ' --idioma en', '2. In English')}
${el('p', 'Ejecuta la segunda orden dentro de la carpeta de tu proyecto (<a href="#antes">cómo se entra</a>): Claude Code añade el servidor solo a ese proyecto. Si lo quieres en todos, escribe <code>claude mcp add --scope user</code> en lugar de <code>claude mcp add</code>, y entonces da igual la carpeta. Para ver que ha quedado añadido, escribe <code>claude mcp list</code> en esa misma carpeta.', 'Run the second command inside your project folder (<a href="#antes">how to get there</a>): Claude Code adds the server to that project only. If you want it in every project, type <code>claude mcp add --scope user</code> instead of <code>claude mcp add</code>, and then the folder does not matter. To see that it has been added, type <code>claude mcp list</code> in that same folder.')}
${el('p', '<strong>En Windows.</strong> Estas órdenes están escritas para Git Bash o WSL. Si usas PowerShell, descarga el fichero con el botón de la <a href="descargas.html#mcp">página de descargas</a>, guárdalo en tu carpeta de usuario y, en la segunda orden, escribe su ruta completa en lugar de <code>~/conocimiento-agentico-mcp.mjs</code>; por ejemplo, <code>C:\\Users\\tu-nombre\\conocimiento-agentico-mcp.mjs</code>. No lo hemos probado en Windows: si no funciona, usa Git Bash, que se instala con Git para Windows.', '<strong>On Windows.</strong> These commands are written for Git Bash or WSL. If you use PowerShell, download the file with the button on the <a href="descargas.html#mcp">downloads page</a>, save it in your user folder and, in the second command, type its full path instead of <code>~/conocimiento-agentico-mcp.mjs</code>; for example, <code>C:\\Users\\your-name\\conocimiento-agentico-mcp.mjs</code>. We have not tested it on Windows: if it does not work, use Git Bash, which is installed with Git for Windows.', 'class="nota"')}
${el('h3', 'Comprueba que funciona', 'Check that it works', '', 'agentes.prueba')}
${el('p', 'Antes de abrir el agente puedes probar el servidor tú mismo. Esta orden enseña el resumen del aviso legal, lee el catálogo, enseña su versión y sus cifras, hace una búsqueda de ejemplo y termina con «Todo en orden»:', 'Before opening the agent you can try the server yourself. This command shows the summary of the legal notice, reads the catalogue, shows its version and figures, runs a sample search and ends with “Todo en orden” (all good):')}
${bloqueCodigo('Probar el servidor', 'node ~/conocimiento-agentico-mcp.mjs --prueba', 'Try the server')}
${el('h3', 'Codex', 'Codex', '', 'agentes.cx')}
${el('p', 'Descarga el fichero con la primera orden de arriba y añade el servidor con esta. Codex lo añade para todos tus proyectos, así que da igual en qué carpeta estés; para ver que ha quedado añadido, escribe <code>codex mcp list</code>.', 'Download the file with the first command above and add the server with this one. Codex adds it for all your projects, so it does not matter which folder you are in; to see that it has been added, type <code>codex mcp list</code>.')}
${bloqueCodigo('Añádelo a Codex', CMDX, 'Add it to Codex')}
${el('h3', 'Otros clientes', 'Other clients', '', 'agentes.otros')}
${el('p', 'Si tu cliente se configura con un fichero JSON, añade esto y cambia la ruta por la de tu fichero:', 'If your client is configured with a JSON file, add this and replace the path with the location of your file:')}
${bloqueCodigo('Configuración JSON', JSONC, 'JSON configuration')}
<p class="nota">${el('span', 'También puedes <a href="descargas.html#mcp">descargar el fichero desde la página de descargas</a>.', 'You can also <a href="descargas.html#mcp">download the file from the downloads page</a>.')}</p>
</div>
</section>

<section class="seccion" id="instruccion" aria-labelledby="instruccion-t">
<div class="envoltorio">
${el('h2', 'Dile a tu agente cómo usarlo', 'Tell your agent how to use it', 'id="instruccion-t"')}
${el('p', 'Tener el MCP no basta: el agente tiene que saber cuándo usarlo. Pega esta instrucción en el fichero de instrucciones de tu proyecto: un fichero de texto en la carpeta principal del proyecto que el agente lee al empezar cada sesión (<code>CLAUDE.md</code> en Claude Code, <code>AGENTS.md</code> en Codex). La carpeta principal es la misma en la que entraste con <code>cd</code>. Si el fichero no existe, créalo con un editor de texto y ese nombre exacto, o pídeselo al agente: «Añade este texto a CLAUDE.md y, si no existe, créalo». Así vale para siempre. Si solo quieres probar, pégala al empezar la conversación.', 'Having the MCP is not enough: the agent has to know when to use it. Paste this instruction into your project\'s instructions file: a text file in the project\'s main folder that the agent reads at the start of every session (<code>CLAUDE.md</code> in Claude Code, <code>AGENTS.md</code> in Codex). The main folder is the one you entered with <code>cd</code>. If the file does not exist, create it with a text editor and that exact name, or ask the agent: «Add this text to CLAUDE.md and create the file if it does not exist». That way it always applies. If you only want to try it, paste it at the start of the conversation.', 'class="texto"')}
${bloquePeticion('Instrucción para tu agente', 'Instruction for your agent', INSTR_ES, INSTR_EN)}
${el('p', 'Le pide cinco cosas: que consulte antes de terminar, que use las piezas tal como vienen, que avise cuando hay un hueco, que te lo explique sin jerga y que no instale nada sin tu permiso.', 'It asks for five things: to consult before finishing, to use pieces as they come, to tell you when there is a gap, to explain it without jargon and to install nothing without your permission.', 'class="nota"')}
</div>
</section>

<section class="seccion" id="normas" aria-labelledby="normas-t">
<div class="envoltorio">
${el('h2', 'Normas que quieres que se cumplan siempre', 'Rules you want followed every time', 'id="normas-t"')}
${el('p', 'La instrucción anterior hace que el agente consulte el catálogo antes de terminar. Para algunas piezas eso puede llegar tarde: las que dicen lo que no se debe hacer. La pieza <code>P-105</code>, por ejemplo, pide no cambiar el valor esperado de una prueba para que pase. Si el agente la encuentra cuando ya ha cambiado la prueba, el daño está hecho.', 'The instruction above makes the agent consult the catalogue before it finishes. For some pieces that can be too late: the ones that say what must not be done. Piece <code>P-105</code>, for example, asks the agent not to change the expected value of a test to make it pass. If the agent finds it after it has already changed the test, it has come too late to help.', 'class="texto"')}
${el('p', 'Si quieres que tu agente respete siempre una de esas normas, cópiala en el mismo fichero de instrucciones, tal como viene y con su identificador, y añade debajo una frase tuya que diga a qué ficheros de tu proyecto afecta y qué puede seguir haciendo sin preguntarte. Este es un ejemplo. En él, un caso «ratificado» es el que ha aprobado una persona, y la constitución es el fichero con los principios del proyecto, si tienes uno.', 'If you want your agent to always respect one of those rules, copy it into the same instructions file, exactly as it comes and with its identifier, and add below it a sentence of your own saying which files in your project it covers and what the agent may still do without asking you. Here is an example. In it, a «ratified» case is one a person has approved, and the constitution is the file with the project\'s principles, if you have one.', 'class="texto"')}
${bloquePeticion('Norma para tu fichero de instrucciones', 'Rule for your instructions file', `${P105.es} (P-105, versión ${P105.version}, del catálogo Conocimiento agéntico de hardMent) En este proyecto están protegidas también las pruebas que ya existen en tests/: no cambies ni quites ninguna sin enseñármelo antes.`, `${P105.en} (P-105, version ${P105.version}, from the Agentic knowledge by hardMent catalogue) In this project the tests that already exist in tests/ are protected too: do not change or remove any of them without showing me first.`)}
${el('p', 'La parte que añades tú, la última, es la que más importa. Si escribes solo «no toques tests/», el agente puede pararse también cuando le pidas añadir una prueba nueva. Di qué proteges y comprueba que queda claro lo que sigue permitido. Ten en cuenta además que, con esta norma, el agente da por buena la prueba y corrige el código para que la cumpla: si la equivocada es la prueba, díselo tú.', 'The part you add yourself, the last one, matters most. If you only write «do not touch tests/», the agent may also stop when you ask it to add a new test. Say what you are protecting and check that it is clear what is still allowed. Bear in mind too that, with this rule, the agent takes the test to be right and fixes the code to match it: if the test is the one that is wrong, tell it so.', 'class="texto"')}
${el('p', 'Funciona en Claude Code y en Codex, porque los dos leen ese fichero. En Claude Code puedes ponerla también en un fichero de la carpeta <code>.claude/rules/</code>, indicando las rutas a las que afecta; entonces el agente la recibe solo cuando toca esos ficheros.', 'It works in both Claude Code and Codex, because both read that file. In Claude Code you can also put it in a file inside the <code>.claude/rules/</code> folder, stating the paths it covers; the agent then receives it only when it touches those files.', 'class="texto"')}
${el('p', 'Hazlo con las normas que el agente no puede deducir mirando el proyecto, como qué pruebas están aprobadas. No hace falta copiar el catálogo entero. Una norma escrita es una indicación, no una garantía: lo que no puede ocurrir nunca necesita además un control automático, como una comprobación al unir los cambios al proyecto.', 'Do this with the rules the agent cannot work out by looking at the project, such as which tests have been approved. There is no need to copy the whole catalogue. A written rule is guidance, not a guarantee: anything that must never happen also needs an automatic check, such as one that runs when changes are merged into the project.', 'class="nota"')}
</div>
</section>

<section class="seccion" id="herramientas" aria-labelledby="herramientas-t">
<div class="envoltorio">
${el('h2', 'Qué herramientas ofrece', 'What tools it offers', 'id="herramientas-t"')}
<div class="herramientas">
${herr('search', 'Busca por problema, no por nombre. Admite filtros por tipo de pieza y por dimensión, y avisa cuando la capacidad que encuentra es un hueco.', 'Searches by problem, not by name. It accepts filters by piece type and dimension, and warns you when the capability it finds is a gap.', 'Pregunta de ejemplo: «¿Qué piezas hay para proteger los datos personales de los tickets?»', 'Example question: «Which pieces exist to protect the personal data in the receipts?»')}
${herr('get', 'Devuelve la ficha y el contenido de una pieza o de una capacidad a partir de su identificador.', 'Returns the record and content of a piece or a capability from its identifier.', 'Pregunta de ejemplo: «Enséñame la pieza P-052 entera.»', 'Example question: «Show me piece P-052 in full.»')}
${herr('download', 'Devuelve el contenido de una pieza junto con su huella, para que puedas comprobar que es el que publica el catálogo.', 'Returns the content of a piece together with its checksum, so you can verify it is what the catalogue publishes.', 'Pregunta de ejemplo: «Trae el contenido de P-052 con su huella.»', 'Example question: «Fetch the content of P-052 with its checksum.»')}
${herr('kit', 'Entrega el modelo del proyecto, el extractor del visor o el mapa de valor, las descargas del catálogo, con la misma huella que ofrece la web: la dirección del zip, su huella y la lista de ficheros, o el contenido de uno.', 'Delivers the project model, the viewer extractor or the value map, the catalogue downloads, with the same checksum the web offers: the zip address, its checksum and the list of files, or the content of one.', 'Pregunta de ejemplo: «Dame el modelo del proyecto con su huella.»', 'Example question: «Give me the project model with its checksum.»')}
${herr('novedades', 'Compara lo que tiene tu proyecto (el fichero <code>agent-knowledge.json</code>, con la versión del catálogo y la de cada pieza) con lo publicado: qué ha entrado desde tu versión, quién lo aprobó y de dónde sale, y qué piezas tuyas tienen versión nueva o una adaptación del equipo. También funciona sin agente, al empezar cada sesión: <code>node ~/conocimiento-agentico-mcp.mjs --acepto-aviso=1 --novedades</code> avisa si los catálogos no coinciden.', 'Compares what your project has (the <code>agent-knowledge.json</code> file, with the catalogue version and each piece\'s) against what is published: what has gone in since your version, who approved it and where it comes from, and which of your pieces have a new version or a team adaptation. It also works without the agent, at the start of every session: <code>node ~/conocimiento-agentico-mcp.mjs --acepto-aviso=1 --novedades</code> warns if the catalogues differ.', 'Pregunta de ejemplo: «¿Hay algo nuevo en el catálogo para este proyecto?»', 'Example question: «Is there anything new in the catalogue for this project?»')}
${herr('propose', 'Manda al equipo una pieza que has adaptado en tu proyecto, cuando ya ha funcionado en trabajo real: la original, tu versión, qué cambia, por qué y de qué sesión sale. Solo funciona si le das la carpeta del buzón de tu equipo (<code>--buzon</code>); allí queda <strong>sin consolidar</strong>. No cambia el catálogo ni publica nada: el administrador la ve al lado de la original, su agente la consolida y una persona decide si entra en una versión nueva.', 'Sends the team a piece you have adapted in your project, once you have successfully used it in practice: the original, your version, what changes, why and which session it comes from. It only works if you give it your team\'s mailbox folder (<code>--buzon</code>); there it stays <strong>unconsolidated</strong>. It neither changes the catalogue nor publishes anything: the administrator sees it next to the original, their agent consolidates it and a person decides whether it goes into a new version.', 'Pregunta de ejemplo: «La skill que adaptamos ya nos ha servido en este cambio: mándala al equipo. Soy Elena Prieto.»', 'Example question: «The skill we adapted has already worked for us in this change: send it to the team. I am Elena Prieto.»')}
</div>
</div>
</section>

<section class="seccion" id="no-hace" aria-labelledby="no-hace-t">
<div class="envoltorio">
${el('h2', 'Lo que no hace', 'What it does not do', 'id="no-hace-t"')}
<ul class="limites texto">
<li>${el('span', 'No instala nada. Una skill o un hook que encuentre quedan en el catálogo hasta que tú decidas incorporarlos.', 'It installs nothing. A skill or hook it finds stays in the catalogue until you decide to take it in.')}</li>
<li>${el('span', 'No garantiza nada. El servidor y el catálogo son material gratuito, sin garantía, con un <a href="aviso-legal.html">aviso legal</a> que aceptas al conectarlo con <code>--acepto-aviso=1</code>: los usas bajo tu responsabilidad y respondes de lo que tu agente haga con ellos. Antes de aplicar una pieza a un proyecto, pide a tu agente que la evalúe o revísala tú.', 'It guarantees nothing. The server and the catalogue are free material, with no warranty, under a <a href="aviso-legal.html">legal notice</a> that you accept when you connect it with <code>--acepto-aviso=1</code>: you use them at your own risk and you are responsible for what your agent does with them. Before applying a piece to a project, ask your agent to evaluate it or review it yourself.')}</li>
<li>${el('span', 'No ejecuta nada. Devuelve texto y huellas, no ejecuta órdenes.', 'It runs nothing. It returns text and checksums; it does not run commands.')}</li>
<li>${el('span', 'No cambia el catálogo ni tu proyecto. Lo único que escribe es la propuesta de <code>propose</code>, y solo dentro del buzón que le hayas dado; sin buzón, no escribe nada.', 'It changes neither the catalogue nor your project. The only thing it writes is the proposal from <code>propose</code>, and only inside the mailbox you gave it; with no mailbox, it writes nothing.')}</li>
</ul>
</div>
</section>

<section class="seccion" id="seguridad" aria-labelledby="seguridad-t">
<div class="envoltorio">
${el('h2', 'Seguridad: lo que instalas es responsabilidad tuya', 'Security: what you install is your responsibility', 'id="seguridad-t"')}
${el('p', 'Como cualquier programa, skill, hook u otro servidor MCP, este servidor tiene riesgos. No ejecuta órdenes ni manda tu código a ningún sitio, pero eso depende de su código, no de Node: un fichero cambiado por otra persona podría leer cualquier fichero tuyo. Y las skills y los hooks del catálogo, una vez instalados, pueden hacer que tu agente ejecute órdenes.', 'Like any program, skill, hook or other MCP server, this server carries risks. It runs no commands and sends your code nowhere, but that depends on its code, not on Node: a file changed by someone else could read any of your files. And the catalogue\'s skills and hooks, once installed, can make your agent run commands.', 'class="texto"')}
${el('p', 'Lo mínimo que te recomendamos:', 'The minimum we recommend:', 'class="texto"')}
<ul class="limites texto">
<li>${el('span', '<strong>Lee el código.</strong> Es un único fichero sin dependencias; pídele a tu agente que te explique qué lee, qué escribe y a qué se conecta.', '<strong>Read the code.</strong> It is a single file with no dependencies; ask your agent to explain what it reads, what it writes and what it connects to.')}</li>
<li>${el('span', '<strong>Comprueba la huella con dos fuentes.</strong> La de la <a href="descargas.html#mcp">página de descargas</a> y la del mismo fichero en GitHub tienen que coincidir con la de tu copia. Si alguien cambiara esta web, la de GitHub no cambiaría con ella.', '<strong>Check the checksum against two sources.</strong> The one on the <a href="descargas.html#mcp">downloads page</a> and the one of the same file on GitHub must both match your copy. If someone changed this website, the GitHub one would not change with it.')}</li>
<li>${el('span', '<strong>Fija las versiones.</strong> Guarda la copia del servidor que has revisado y conecta el servidor a una copia del catálogo que también hayas revisado (<a href="#sin-conexion">sin conexión</a>). Así nada cambia sin que lo decidas tú.', '<strong>Pin the versions.</strong> Keep the copy of the server you reviewed and point the server at a copy of the catalogue you have also reviewed (<a href="#sin-conexion">offline</a>). That way nothing changes unless you decide so.')}</li>
<li>${el('span', '<strong>Dale los permisos mínimos.</strong> Nunca como administrador ni con <code>sudo</code>. En una empresa, con un usuario sin privilegios o en un contenedor sin red y con el disco en solo lectura.', '<strong>Give it the fewest permissions possible.</strong> Never as an administrator or with <code>sudo</code>. In a company, as an unprivileged user or in a container with no network and a read-only disk.')}</li>
<li>${el('span', '<strong>Revisa lo que se manda con <code>propose</code>.</strong> Lo que guarda acaba en un repositorio que ven otras personas. Pide a tu agente que te enseñe el texto exacto antes de mandarlo; el servidor rechaza lo que parece una clave o una contraseña, pero no reconoce todos los secretos. Si no vas a proponer mejoras, no le des buzón.', '<strong>Review what is sent with <code>propose</code>.</strong> What it saves ends up in a repository other people can see. Ask your agent to show you the exact text before sending it; the server rejects anything that looks like a key or a password, but it does not recognise every secret. If you are not going to propose improvements, do not give it a mailbox.')}</li>
<li>${el('span', '<strong>Revisa cada pieza antes de instalarla</strong>, sobre todo hooks y skills, y deja tus normas en los ficheros de tu proyecto: mandan sobre lo que diga el catálogo.', '<strong>Review every piece before installing it</strong>, especially hooks and skills, and keep your rules in your project\'s files: they come before anything the catalogue says.')}</li>
</ul>
${el('p', `Las órdenes para hacerlo (comprobar la huella, ejecutarlo en un contenedor con Docker) y la lista completa de riesgos están en <a href="${REPO}/blob/main/SEGURIDAD.md" ${EXT}>SEGURIDAD.md</a> (en inglés, <a href="${REPO}/blob/main/SECURITY.md" ${EXT}>SECURITY.md</a>). Si encuentras un problema de seguridad, escribe a contacto@hardment.com.`, `The commands to do it (checking the checksum, running it in a Docker container) and the full list of risks are in <a href="${REPO}/blob/main/SECURITY.md" ${EXT}>SECURITY.md</a> (in Spanish, <a href="${REPO}/blob/main/SEGURIDAD.md" ${EXT}>SEGURIDAD.md</a>). If you find a security problem, write to contacto@hardment.com.`, 'class="texto"')}
</div>
</section>
<section class="seccion" id="sin-conexion" aria-labelledby="sin-conexion-t">
<div class="envoltorio">
${el('h2', 'Cómo usarlo sin conexión', 'How to use it offline', 'id="sin-conexion-t"')}
${el('p', 'Descarga el catálogo desde la <a href="descargas.html">página de descargas</a> y dile al servidor que lea esa copia con <code>--catalogo</code>, que acepta una ruta o una dirección web:', 'Download the catalogue from the <a href="descargas.html">downloads page</a> and tell the server to read that copy with <code>--catalogo</code>, which accepts a path or a web address:', 'class="texto"')}
${bloqueCodigo('Claude Code con una copia local', 'claude mcp add conocimiento-agentico -- node ~/conocimiento-agentico-mcp.mjs --acepto-aviso=1 --catalogo ~/catalogo.json', 'Claude Code with a local copy')}
${el('p', 'Con una copia descargada, el agente responde lo mismo que con la web mientras el catálogo no cambie, y puedes fijar una versión concreta.', 'With a downloaded copy the agent gives the same answers as the web as long as the catalogue does not change, and you can pin a specific version.', 'class="nota"')}
</div>
</section>

<section class="seccion" id="ejemplo-real" aria-labelledby="ejemplo-real-t">
<div class="envoltorio">
${el('h2', 'Un ejemplo real', 'A real example', 'id="ejemplo-real-t"')}
${el('p', 'Le pedimos a un agente, en un solo encargo, una aplicación para guardar tickets de gastos: fecha, comercio, importe, foto y el total de cada mes. La hizo y funciona. Después conectamos este MCP, pegamos la instrucción de arriba y le hicimos una sola pregunta: «¿Qué le falta a esta aplicación?».', 'We asked an agent, in a single request, for an application to store expense receipts: date, merchant, amount, photo and the total for each month. It built it and it works. Then we connected this MCP, pasted the instruction above and asked one question: “What is this application missing?”')}
${el('p', 'Esto es lo que escribimos, tal cual: la instrucción de arriba y, debajo, la pregunta.', 'This is what we typed, as is: the instruction above and, below it, the question.')}
${bloquePeticion('Lo que escribes tú', 'What you type', INSTR_ES + '\n\n¿Qué le falta a esta aplicación?', INSTR_EN + '\n\nWhat is this application missing?')}
${el('p', 'El agente hizo 29 consultas de solo lectura: el resumen del catálogo, las 14 dimensiones una a una, 13 piezas y una búsqueda. Tardó unos minutos. Este es un resumen de lo que respondió, ordenado por dimensiones; la respuesta entera está más abajo. Tres de las peticiones que citó están ahora dentro de otra pieza, y la tabla enlaza la que las recoge.', 'The agent made 29 read-only queries: the catalogue summary, the 14 dimensions one by one, 13 pieces and one search. It took a few minutes. This is a summary of its answer, ordered by dimension; the full answer is further down. Three of the prompts it cited are now part of another piece, and the table links to the one that holds them.')}
${fotograma('consulta-por-mcp', 'Plano del vídeo: una consulta por MCP paso a paso, de la pregunta de la persona a la búsqueda del agente, la lectura del índice y la ficha que vuelve con su huella; el intento de publicar queda bloqueado.', 'Frame from the video: an MCP query step by step, from the person\'s question to the agent\'s search, the index lookup and the record that comes back with its checksum; the attempt to publish is blocked.', 'Una consulta de principio a fin: tú preguntas, el agente busca, el servidor lee el índice y devuelve la pieza con su huella. Si el agente intenta publicar algo, el servidor se lo niega.', 'One query from start to finish: you ask, the agent searches, the server reads the index and returns the piece with its checksum. If the agent tries to publish anything, the server refuses.')}
<div class="tabla-marco"><table class="ejemplo-tabla">
<thead><tr><th scope="col">${el('span', 'Dimensión', 'Dimension')}</th><th scope="col">${el('span', 'Qué falta y qué problema te evita', 'What is missing and what problem it saves you from')}</th><th scope="col">${el('span', 'Pieza del catálogo, o hueco', 'Catalogue piece, or gap')}</th></tr></thead>
<tbody>
<tr><th scope="row">${el('span', 'Cómo se comprueba', 'How it is checked')}</th><td>${el('span', 'Pruebas que demuestren que añadir, editar y borrar actualiza el total correcto, que los tickets siguen ahí al recargar y que una copia recupera también las fotos. Evita descubrir errores cuando ya has acumulado gastos reales.', 'Tests showing that adding, editing and deleting update the right total, that the receipts are still there after a reload and that a backup also restores the photos. These tests prevent you from discovering errors only after you have accumulated real expenses.')}</td><td>${el('span', '<a href="../catalogosdd/#/p/S-escenarios">S-escenarios</a> (entonces P-028, Escenarios BDD) · <a href="../catalogosdd/#/p/P-029">P-029</a> Casos límite', '<a href="../catalogosdd/#/p/S-escenarios">S-escenarios</a> (then P-028, BDD scenarios) · <a href="../catalogosdd/#/p/P-029">P-029</a> Edge cases')}</td></tr>
<tr><th scope="row">${el('span', 'Seguridad', 'Security')}</th><td>${el('span', 'La importación lee el archivo completo sin limitar antes su tamaño. Un archivo enorme o incorrecto podría bloquear la página o dejar fotos inutilizables.', 'The import reads the whole file without first limiting its size. An oversized or invalid file could freeze the page or leave photos unusable.')}</td><td class="ejemplo-hueco">${el('span', '<a href="../catalogosdd/#/p/P-052">P-052</a> Seguridad por defecto, que es general. Para esta importación en concreto: sin pieza', '<a href="../catalogosdd/#/p/P-052">P-052</a> Secure by default, which is general. For this import specifically: no piece')}</td></tr>
<tr><th scope="row">${el('span', 'Integrar y entregar', 'Integrate and deliver')}</th><td>${el('span', 'Falta una recuperación ensayada y una forma de volver a una versión anterior. Evita que una actualización te deje sin una versión utilizable o sin acceso a los datos anteriores.', 'A tested recovery procedure and a way to revert to an earlier version are missing. These would prevent an update from leaving you without a usable version or access to earlier data.')}</td><td class="ejemplo-hueco">${el('span', '<a href="../catalogosdd/#/p/S-versiones-coordinadas">S-versiones-coordinadas</a> (entonces P-047, Compatibilidad y vuelta atrás) · <a href="../catalogosdd/#/c/CAP-0118">CAP-0118</a> Control de versiones y <a href="../catalogosdd/#/c/CAP-0120">CAP-0120</a> Migración de datos: huecos', '<a href="../catalogosdd/#/p/S-versiones-coordinadas">S-versiones-coordinadas</a> (then P-047, Compatibility and rollback) · <a href="../catalogosdd/#/c/CAP-0118">CAP-0118</a> Version control and <a href="../catalogosdd/#/c/CAP-0120">CAP-0120</a> Data migration: gaps')}</td></tr>
<tr><th scope="row">${el('span', 'Qué se pide', 'What is asked for')}</th><td>${el('span', 'El encargo menciona una foto, pero la aplicación la hace opcional. Evita que el programa tome por ti decisiones que afectan a tus datos.', 'The request mentions a photo, but the application makes it optional. Clarifying this prevents the program from making decisions that affect your data on your behalf.')}</td><td>${el('span', '<a href="../catalogosdd/#/p/P-001">P-001</a> Especificación de lo que ya existe', '<a href="../catalogosdd/#/p/P-001">P-001</a> Specifying what already exists')}</td></tr>
<tr><th scope="row">${el('span', 'Cómo se protege', 'How it is protected')}</th><td>${el('span', 'No hay pruebas que detecten si un cambio rompe algo ya aceptado. Evita que arreglar las fotos estropee los totales sin que nadie lo advierta.', 'There are no tests to detect whether a change breaks something already accepted. Such tests would prevent fixes to photos from breaking the totals unnoticed.')}</td><td>${el('span', '<a href="../catalogosdd/#/p/H-03">H-03</a> (entonces P-039, Comprobación tras editar)', '<a href="../catalogosdd/#/p/H-03">H-03</a> (then P-039, Check after editing)')}</td></tr>
</tbody>
</table></div>
${el('h3', 'Cómo se ve un hueco', 'What a gap looks like')}
${el('p', 'Así lo dijo el agente cuando no encontró pieza para los ficheros que la aplicación importa, ni para el control de versiones:', 'This is how the agent put it when it found no piece for the files the application imports, nor for version control:')}
${el('blockquote', HUECO_CITA, HUECO_CITA, 'class="cita" data-original lang="es"')}
${el('p', 'Un hueco no te deja sin respuesta: te dice que ahí el catálogo no tiene nada escrito y que la decisión es tuya. Puedes pedirle al agente que proponga cómo resolverlo, sabiendo que esa parte ya no viene del libro.', 'A gap does not leave you without an answer: it tells you the catalogue has nothing written there and that the decision is yours. You can ask the agent to propose a way to solve it, knowing that part no longer comes from the book.')}
${el('h3', 'Cómo se ve una pieza', 'What a piece looks like')}
${el('p', 'El agente terminó diciendo por dónde empezaría, «Empezaría por P-029 · Casos límite · v2.0», y trajo la pieza tal como viene en el libro, sin reescribirla:', 'The agent ended by saying where it would start, “I would start with P-029 · Edge cases · v2.0”, and brought the piece exactly as it is in the book, without rewriting it:')}
${bloquePeticion('P-029 · Casos límite · versión 2.0', 'P-029 · Edge cases · version 2.0', 'Antes de escribir pruebas, haz una tabla con los casos límite de la regla, su entrada y el resultado esperado. Marca los dudosos y espera confirmación.', 'Antes de escribir pruebas, haz una tabla con los casos límite de la regla, su entrada y el resultado esperado. Marca los dudosos y espera confirmación.')}
${el('p', 'Fíjate en cuatro cosas. Donde el catálogo tiene una pieza, el agente la cita con su identificador y su versión. Donde no la tiene, dice que es un hueco y no se inventa nada. De cada cosa dice qué problema te evita, porque la instrucción se lo pide. Y no toca nada: «No he cambiado archivos ni instalado o activado skills, hooks o dependencias».', 'Notice four things. Where the catalogue has a piece, the agent cites it with its identifier and version. Where it has none, it says it is a gap and makes nothing up. For each item it says what problem it saves you from, because the instruction asks for that. And it touches nothing: “I have not changed files or installed or activated skills, hooks or dependencies”.')}
<details class="respuesta-entera">
<summary>${el('span', 'Ver la respuesta completa del agente', 'See the agent\'s full answer')}</summary>
${el('p', 'Es el texto que devolvió, sin retocar. Solo hemos cambiado las rutas de nuestro ordenador por el nombre del fichero.', 'This is the text it returned, untouched and in Spanish. We only replaced the paths on our computer with the file name.', 'class="nota"')}
${el('article', RESPUESTA, RESPUESTA, 'class="respuesta" data-original lang="es"')}
</details>
${el('p', 'Sesión del 6 de diciembre de 2026, hecha con Codex, con el servidor descargado de esta página y el catálogo del equipo publicado, versión 0.1.0. En esa versión CAP-0108 (casos de abuso) era un hueco, y así sale en la respuesta; desde la 0.2.0 lo cubre la primera pieza propia del equipo, EQ-P-001. La aplicación la construyó el propio agente en el encargo anterior. Es una sesión nuestra y desde fuera no puedes comprobarla. Lo que sí puedes hacer es repetirla con tu aplicación: la respuesta será otra, porque tu aplicación es otra, pero tendrá esta forma.', 'Session of 6 December 2026, run with Codex, using the server downloaded from this page and the published team catalogue, version 0.1.0. In that version CAP-0108 (abuse cases) was a gap, and that is how it shows in the answer; since 0.2.0 it is covered by the first piece of the team\'s own, EQ-P-001. The application was built by the agent itself in the previous request. It is our own session and you cannot verify it from outside. What you can do is repeat it with your application: the answer will be different, because your application is different, but it will have this shape. At the time the catalogue pieces were in Spanish, and the agent answered in Spanish.', 'class="nota"')}
</div>
</section>

<section class="seccion" id="despues" aria-labelledby="despues-t">
<div class="envoltorio">
${el('h2', 'Qué hacer con la respuesta', 'What to do with the answer', 'id="despues-t"')}
${el('p', `La consulta del ejemplo deja la aplicación intacta. Tú decides qué recomendaciones aceptar y en qué orden.`, `The example query leaves the application unchanged. You decide which recommendations to accept and in what order.`, 'class="texto"')}
<ol class="pasos texto">
<li>${el('span', `<strong>Elige el alcance.</strong> Puedes pedir todas las mejoras, empezar por una o dejarlo aquí. Pide una estimación del trabajo antes de decidir.`, `<strong>Choose the scope.</strong> You can ask for all the improvements, start with one or stop here. Ask how much work is involved before deciding.`)}</li>
<li>${el('span', '<strong>Si tiene pieza, pídele que la aplique.</strong> Los códigos son solo nombres cortos: P-029 es una petición del catálogo y CAP-0108, una capacidad. Puedes abrirlos en el <a href="../catalogosdd/">catálogo</a> escribiéndolos en el buscador, pero no hace falta.', '<strong>If it has a piece, ask the agent to apply it.</strong> The codes are just short names: P-029 is a prompt in the catalogue and CAP-0108 a capability. You can open them in the <a href="../catalogosdd/">catalogue</a> by typing them into the search box, but you do not have to.')}
${bloquePeticion('Para aplicar una pieza', 'To apply a piece', 'Aplica la pieza P-029 a esta aplicación. Antes de cambiar nada, enséñame lo que vas a hacer y espera a que te diga que sí.', 'Apply piece P-029 to this application. Before changing anything, show me what you are going to do and wait until I say yes.')}</li>
<li>${el('span', '<strong>Si es un hueco, pídele una propuesta.</strong> Ahí el catálogo no tiene nada escrito, así que lo que haga el agente es cosa suya y tuya. Que lo diga claro.', '<strong>If it is a gap, ask for a proposal.</strong> The catalogue has nothing written for that capability, so it is up to you and the agent to decide what to do. Ask the agent to make that clear.')}
${bloquePeticion('Para un hueco', 'For a gap', 'Para CAP-0109 el catálogo no tiene pieza. Propónme cómo resolverlo en esta aplicación, dime qué opciones hay y espera a que elija. Deja claro que es una propuesta tuya y no del catálogo.', 'The catalogue has no piece for CAP-0109. Propose how to solve it in this application, tell me what options there are and wait for me to choose. Make it clear that it is your proposal and not the catalogue\'s.')}</li>
<li>${el('span', '<strong>Guarda antes el estado del proyecto.</strong> Si usas Git, pídeselo al agente antes de aplicar nada: «Haz un commit antes de empezar». Si el resultado no te convence, pídele que vuelva a ese punto.', '<strong>Save the state of the project first.</strong> If you use Git, ask the agent before applying anything: «Make a commit before you start». If you do not like the result, ask it to go back to that point.')}</li>
<li>${el('span', '<strong>Si no entiendes algo, pregúntalo.</strong> No hay palabra de la respuesta que el agente no pueda explicarte con un ejemplo de tu propia aplicación. Las que más salen están en el <a href="documentacion.html#glosario">glosario</a>.', '<strong>If you do not understand something, ask.</strong> There is no word in the answer that the agent cannot explain with an example from your own application. The most common ones are in the <a href="documentacion.html#glosario">glossary</a>.')}</li>
<li>${el('span', `<strong>Comprueba el resultado.</strong> Pide al agente que te enseñe qué prueba ha hecho y cómo repetirla.`, `<strong>Check the result.</strong> Ask the agent to show you what it tested and how to repeat the test.`)}</li>
</ol>
</div>
</section>

<section class="seccion">
<div class="envoltorio">
<div class="siguiente">
${el('h2', 'Siguiente paso', 'Next step')}
${el('p', `Para revisar una aplicación, copia <a href="../catalogosdd/arranque/">P-142</a>. Para una tarea concreta, busca la pieza en el <a href="../catalogosdd/">Catálogo de activos agénticos</a>.`, `To review an application, copy <a href="../catalogosdd/arranque/">P-142</a>. For a specific task, look up the piece in the <a href="../catalogosdd/">agentic assets catalogue</a>.`)}
</div>
</div>
</section>`;
  pages.agentes = documento('agentes', TX.es['agentes.titulo'], TX.en['agentes.titulo'], body, 'agentes');
}

// ================= DESCARGAS =================
{
  empieza('descargas', 'Descargas del Mapa de valor, los catálogos y el MCP | Activos agénticos', 'Value map, catalogue and MCP downloads | Agentic assets');
  // Los valores salen de dist/ al generar, para que la página diga lo mismo aunque no se ejecute JavaScript.
  const HU = Object.fromEntries(['general', 'equipo'].map(id => [id, JSON.parse(fs.readFileSync(new URL(`../../dist/${id}/huellas.json`, import.meta.url), 'utf8'))]));
  const kb = n => (n / 1024).toFixed(1).replace('.', ',').replace(/,0$/, '') + ' KB';
  const mapa = CG.kit.valor;
  const paquete = fs.readFileSync(new URL('../edificio/' + mapa.ruta, import.meta.url));
  const shaMapa = createHash('sha256').update(paquete).digest('hex');
  if (mapa.huella !== 'sha256:' + shaMapa || mapa.bytes !== paquete.length) throw new Error('El paquete del mapa no coincide con la edición del catálogo.');
  const fechaLarga = f => { const [a, m, d] = f.split('-'); return `${+d} de ${['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'][m - 1]} de ${a}`; };
  const porDefecto = (id, campo) => ({ version: HU[id].version, fecha: fechaLarga(HU[id].fecha), 'json-bytes': kb(HU[id]['catalogo.json'].bytes), 'zip-bytes': kb(HU[id]['catalogo.zip'].bytes), 'json-sha': HU[id]['catalogo.json'].sha256, 'zip-sha': HU[id]['catalogo.zip'].sha256 })[campo];
  // El zip inglés no está en dist/: se construye aquí (es reproducible) para decir su tamaño y su huella.
  const ZIP_EN = Object.fromEntries(['general', 'equipo'].map(id => { const z = zipIngles(id); return [id, { bytes: z.length, sha256: createHash('sha256').update(z).digest('hex') }]; }));
  const filaEn = (id, campo) => campo === 'bytes' ? el('span', kb(ZIP_EN[id].bytes), kb(ZIP_EN[id].bytes).replace(',', '.')) : ZIP_EN[id].sha256;
  const fila = (id, campo) => `<span data-huella="${id}" data-campo="${campo}">${porDefecto(id, campo)}</span>`;
  // Las ediciones selladas (admin/ediciones.json): cada una se publica también en una dirección que no cambia.
  const SELLADAS = JSON.parse(fs.readFileSync(new URL('../../admin/ediciones.json', import.meta.url), 'utf8'));
  const numero = v => v.split('.').map(Number);
  const ediciones = id => {
    const vs = Object.keys(SELLADAS[id] || {}).sort((a, b) => { const x = numero(a), y = numero(b); return y[0] - x[0] || y[1] - x[1] || y[2] - x[2]; });
    const enlaces = vs.map(v => `<a href="descargas/${id}/ediciones/${v}/catalogo.json" download>${v}</a>${v === HU[id].version ? ' ' + el('span', '(la actual)', '(current)') : ''}`).join(' · ');
    const orden = `claude mcp add conocimiento-agentico -- node ~/conocimiento-agentico-mcp.mjs --acepto-aviso=1 --catalogo https://hardment.com/conocimiento-agentico/descargas/${id}/ediciones/${vs[0]}/catalogo.json`;
    return `<p class="nota">${el('span', 'Cada edición publicada se queda además en una dirección que no cambia, por si quieres fijar una versión o volver a una anterior:', 'Every published edition also stays at an address that does not change, in case you want to pin a version or go back to an earlier one:')} ${enlaces}. ${el('span', 'Para que tu agente lea esa edición y no la última, añade su dirección al final de la orden con la que <a href="agentes.html">conectas el servidor</a>:', 'For your agent to read that edition and not the latest, add its address at the end of the command you <a href="agentes.html">connect the server</a> with:')}</p>
${bloqueCodigo(`Claude Code con la edición ${vs[0]}`, orden, `Claude Code with edition ${vs[0]}`)}
<p class="nota">${el('span', 'El servidor la lee de esa dirección cada vez que arranca, así que necesita conexión; si quieres trabajar sin ella, descarga el fichero y pon su ruta en lugar de la dirección. Si ya tenías conectado el servidor, quítalo antes con <code>claude mcp remove conocimiento-agentico</code>, en la misma carpeta donde lo añadiste (y con <code>--scope user</code> si lo añadiste así), y vuelve a añadirlo. Para comprobar qué edición lee, ejecuta el servidor a mano con <code>--prueba</code> y esa misma dirección (<code>node ~/conocimiento-agentico-mcp.mjs --prueba --catalogo</code> y la dirección): la primera línea dice la versión. El servidor también la pone en la respuesta de cada búsqueda que haga tu agente, pero no cuando solo le pide una pieza.', 'The server reads it from that address every time it starts, so it needs a connection; to work without one, download the file and give its path instead of the address. If you had already connected the server, remove it first with <code>claude mcp remove conocimiento-agentico</code>, in the same folder where you added it (and with <code>--scope user</code> if you added it that way), and add it again. To check which edition it reads, run the server by hand with <code>--prueba</code> and that same address (<code>node ~/conocimiento-agentico-mcp.mjs --prueba --catalogo</code> and the address): the first line states the version. The server also states it in the answer to every search your agent makes, but not when it only asks for one piece.')}</p>`;
  };
  // Lo que falta por probar va unido a su edición: al publicar otra deja de salir y hay que escribir el suyo.
  const PRUEBAS = { '1.0.35': {
    es: ['Qué se ha probado de esta edición', 'En la 1.0.35 hay una sola petición de inicio, P-142, y un solo paquete con todo lo que cita. El paquete se ha probado preparando proyectos vacíos en español y en inglés y comprobando que las guías y el mapa de valor quedan en su sitio. El tablón se ha probado creando a mano tarjetas en curso, en espera, bloqueadas y terminadas, y pasando check-model en cada paso. No se han probado tres cosas: la petición completa con un agente, el hook que comprueba al terminar dentro de una sesión real y que GitHub rechace de verdad un cambio en rojo con la rama protegida.', 'Las piezas que todavía no se han probado con Codex en su versión actual son estas:', 'Hay además dos hooks con límites en Codex. H-07, que anota el punto de trabajo al cerrar la sesión, no siempre se lanza. H-06, que lo anota antes de resumir la conversación, solo se ha comprobado con sus pruebas automáticas. Si trabajas con Codex, pide el relevo antes de cerrar.'],
    en: ['What has been tested in this edition', 'Edition 1.0.35 has a single starter prompt, P-142, and a single package with everything it mentions. The package was tested by preparing empty projects in Spanish and in English and checking that the guides and the value map end up in place. The board was tested by creating cards by hand (in progress, waiting, blocked and finished) and running check-model at each step. Three things have not been tested: the whole prompt with an agent, the hook that checks on finishing inside a real session, and whether GitHub really rejects a failing change once the branch is protected.', 'These are the pieces that have not yet been tested with Codex in their current version:', 'Two hooks also have limits in Codex. H-07, which notes down where the work stands when the session closes, does not always run. H-06, which does so before the conversation is summarised, has only been checked with its automated tests. If you work with Codex, ask for the handover before you close.'],
    piezas: ['P-024', 'P-027', 'P-029', 'P-035', 'P-037', 'P-043', 'P-048', 'P-054', 'P-064', 'P-069', 'P-071', 'P-074', 'P-084', 'P-085', 'P-099', 'P-105', 'P-107', 'P-108', 'P-109', 'P-114', 'P-116', 'P-121', 'P-139', 'P-142', 'P-143', 'P-148', 'P-149', 'S-corregir-fallo', 'S-mantener-skills', 'S-mapa-valor'],
  } };
  const pruebas = () => {
    const p = PRUEBAS[HU.general.version];
    if (!p) return '';
    return `
<div class="panel" id="pruebas">
${el('h3', p.es[0], p.en[0])}
${el('p', p.es[1], p.en[1])}
<p>${el('span', p.es[2], p.en[2])} ${p.piezas.map(i => `<a href="../catalogosdd/#/p/${i}">${i}</a>`).join(', ')}.</p>
${el('p', p.es[3], p.en[3])}
</div>`;
  };
  const catalogo = (id, h, hEn, nota, notaEn) => `
<div class="panel">
${el('h3', h, hEn)}
${el('p', nota, notaEn)}
<p>${el('span', 'Versión', 'Version')}: ${fila(id, 'version')} · ${el('span', 'Fecha', 'Date')}: ${fila(id, 'fecha')}${id === 'general' && PRUEBAS[HU.general.version] ? ` · <a href="#pruebas">${el('span', PRUEBAS[HU.general.version].es[0], PRUEBAS[HU.general.version].en[0])}</a>` : ''}</p>
<div class="tabla-marco"><table>
<thead><tr><th scope="col">${el('span', 'Fichero', 'File')}</th><th scope="col">${el('span', 'Tamaño', 'Size')}</th><th scope="col">sha256</th></tr></thead>
<tbody>
<tr><td><a href="descargas/${id}/catalogo.json" download>catalogo.json</a></td><td>${fila(id, 'json-bytes')}</td><td class="hash">${fila(id, 'json-sha')}</td></tr>
<tr><td><a href="descargas/${id}/catalogo.zip" download>catalogo.zip</a></td><td>${fila(id, 'zip-bytes')}</td><td class="hash">${fila(id, 'zip-sha')}</td></tr>
<tr><td><a href="descargas/${id}/catalogo-en.zip" download>catalogo-en.zip</a> ${el('span', 'las piezas traducidas al inglés', 'the English package: the pieces translated into English. The Spanish original is <code>catalogo.zip</code>')}</td><td>${filaEn(id, 'bytes')}</td><td class="hash">${filaEn(id, 'sha')}</td></tr>
</tbody></table></div>
${ediciones(id)}
</div>`;
  const body = `
<section class="hero">
<div class="envoltorio">
${el('p', 'Descargas', 'Downloads', 'class="kicker"')}
${el('h1', `Descarga el Mapa de valor o el catálogo completo`, `Download the value map or the full catalogue`)}
${el('p', `Para revisar una aplicación basta con el <a href="#mapa">paquete del mapa</a>. Para consultar todas las piezas sin conexión, elige uno de los <a href="#catalogos">dos catálogos</a>. También puedes descargar el <a href="#mcp">servidor MCP</a>.`, `To review an application, start with the <a href="#mapa">value map package</a>. To browse all the pieces offline, choose one of the <a href="#catalogos">two catalogues</a>. You can also download the <a href="#mcp">MCP server</a>.`, 'class="entradilla"')}
</div>
</section>

<section class="seccion aceptar" id="aceptar" aria-labelledby="aceptar-t">
<div class="envoltorio">
${el('h2', 'Antes de descargar: el aviso legal', 'Before you download: the legal notice', 'id="aceptar-t"')}
${el('p', NOPROD_ES, NOPROD_EN, 'class="experimental"', 'comun.noProduccion')}
${el('div', AVISO.resumenEs, AVISO.resumenEn, 'class="aceptar__resumen"', 'descargas.avisoResumen')}
<p class="aceptar__casilla"><input type="checkbox" id="acepto-aviso" data-acepto-aviso aria-describedby="aceptar-estado"> ${el('label', 'He leído y acepto el <a href="aviso-legal.html">aviso legal</a>.', 'I have read and accept the <a href="aviso-legal.html">legal notice</a>.', 'for="acepto-aviso"', 'descargas.acepto')}</p>
${el('p', 'Las descargas de esta página se activan al marcar la casilla.', 'The downloads on this page are enabled when you tick the box.', 'class="nota aceptar__estado" id="aceptar-estado" data-aceptar-estado aria-live="polite"', 'descargas.aceptarPendiente')}
</div>
</section>

<section class="seccion" id="mapa" aria-labelledby="mapa-t">
<div class="envoltorio">
${el('h2', `Mapa de valor para tu proyecto`, `Value map for your project`, 'id="mapa-t"', 'descargas.mapa')}
${el('p', `El paquete incluye los 118 valores que se pueden comprobar en el proyecto, la skill <a href="../catalogosdd/#/s/S-mapa-valor">S-mapa-valor</a> para revisarlos por plantas, el control <a href="../catalogosdd/#/h/H-10">H-10</a> y la plantilla de <code>docs/value-map.html</code>. Mira <a href="mapa-de-activos.html?lang=es#en-un-proyecto">el antes y el ahora de un proyecto</a>.`, `The package includes the 118 values you can check in a project, the <a href="../catalogosdd/#/s/S-mapa-valor">S-mapa-valor</a> skill for reviewing each floor, the <a href="../catalogosdd/#/h/H-10">H-10</a> hook and the template for <code>docs/value-map.html</code>. See <a href="mapa-de-activos.html?lang=en#in-a-project">a project before and after the review</a>.`, 'class="texto"', 'descargas.contenidoMapa')}
<p><a class="boton" href="../catalogosdd/${mapa.ruta}" download data-descarga>mapa-valor.zip</a> · v${mapa.version} · ${el('span', kb(mapa.bytes), kb(mapa.bytes).replace(',', '.'), '', 'descargas.tamanoMapa')} · ES / EN</p>
<p>SHA-256 · <code class="hash">${shaMapa}</code></p>
${el('p', `Marca la <a href="#aceptar">casilla del aviso legal</a> para descargar. Ejecuta la orden correspondiente en la carpeta de descarga. Si el resultado difiere de la huella de arriba, no uses el fichero.`, `Tick the <a href="#aceptar">legal notice checkbox</a> to download. Run the appropriate command in your downloads folder. If the result differs from the checksum above, do not use the file.`, 'class="texto"', 'descargas.verificaMapa')}
<div class="dos">
${bloqueCodigo('macOS y Linux', 'shasum -a 256 mapa-valor.zip', 'macOS and Linux', 'descargas.mapaUnix')}
${bloqueCodigo('Windows (PowerShell)', 'Get-FileHash mapa-valor.zip -Algorithm SHA256', 'Windows (PowerShell)', 'descargas.mapaWindows')}
</div>
${el('p', `Descomprime el paquete fuera del proyecto y lee <code>LEEME.md</code>. Las carpetas <code>es/</code> y <code>en/</code> contienen el procedimiento, los valores y la configuración para Claude Code y Codex. Hace falta Node 18 o posterior. El agente debe pedirte permiso para <a href="agentes.html#revision">instalar el control</a>, aunque ya esté conectado por MCP.`, `Unzip the package outside your project and read <code>LEEME.md</code>. The <code>es/</code> and <code>en/</code> folders contain the procedure, values and settings for Claude Code and Codex. You need Node 18 or later. The agent must ask permission to <a href="agentes.html#revision">install the hook</a>, even if it is already connected via MCP.`, 'class="texto"', 'descargas.usoMapa')}
</div>
</section>

<section class="seccion" id="catalogos" aria-labelledby="catalogos-t">
<div class="envoltorio">
${el('h2', 'Descargar el catálogo y el material del caso', 'Download the catalogue and case materials', 'id="catalogos-t"')}
<div class="dos">
${catalogo('general', 'Catálogo de activos agénticos', 'Agentic assets catalogue', `La edición general contiene ${CG.piezas.length} piezas. Se empieza siempre con P-142, la petición de inicio. Su guía del método y la guía para aplicaciones que ya existen (P-143) sirven de consulta.`, `The general edition contains ${CG.piezas.length} pieces. You always begin with P-142, the starter prompt. Its guide to the method and the guide for applications that already exist (P-143) are there for reference.`)}
${catalogo('equipo', 'Material del equipo de ejemplo', 'Example team materials', 'El que consulta el agente y el que crece. Tiene todo lo del libro y lo que ha aprobado el equipo del ejemplo: dos peticiones, dos skills adaptadas y nueve decisiones (ADR), cuatro de empresa y cinco de proyecto. Son de una empresa de ejemplo: sirven para ver cómo funciona, no para copiarlas. Dentro del fichero, el apartado <code>cambios</code> dice qué entró, cuándo y quién lo aprobó, con la huella de lo aprobado: cubre la pieza y su ficha, por eso no coincide con la huella de la pieza sola.', 'The one your agent consults and the one that grows. It holds everything in the book catalogue plus what the example team has approved: two prompts, two adapted skills and nine decisions (ADRs), four of the company and five of the project. They belong to an example company: they show how it works, they are not for copying. Inside the file, the <code>cambios</code> section says what went in, when and who approved it, with the checksum of what was approved: it covers the piece and its record, so it does not match the checksum of the piece alone.')}
</div>
${pruebas()}
</div>
</section>

<section class="seccion" id="repositorio" aria-labelledby="repositorio-t">
<div class="envoltorio">
${el('h2', 'El sistema y el ejemplo, en GitHub', 'The system and the example, on GitHub', 'id="repositorio-t"')}
${el('p', `Si quieres el sistema entero, no solo los catálogos, está en <a href="${REPO}" ${EXT}>GitHub</a>, y a su lado está el repositorio del ejemplo, con los registros de cada etapa. Qué hay en cada uno, para quién es y qué hacer con él, paso a paso, lo tienes en <a href="index.html#repositorios">Los dos repositorios públicos</a>.`, `If you want the whole system, not just the catalogues, it is on <a href="${REPO}" ${EXT}>GitHub</a>, and next to it is the example repository, with the records of every stage. What each one holds, who it is for and what to do with it, step by step, is in <a href="index.html#repositorios">The two public repositories</a>.`)}
${el('p', `Tiene <a href="${LIC_ES}" ${EXT}>licencia MIT</a>: puedes usarlo, copiarlo, cambiarlo y distribuirlo, también en tu empresa, siempre que conserves el aviso de copyright y el de la licencia.`, `It is under the <a href="${LIC_EN}" ${EXT}>MIT licence</a>: you can use, copy, change and distribute it, also in your company, as long as you keep the copyright and licence notices.`)}
</div>
</section>

<section class="seccion" id="comprobar" aria-labelledby="comprobar-t">
<div class="envoltorio">
${el('h2', 'Cómo comprobar la huella', 'How to verify the checksum', 'id="comprobar-t"')}
${el('p', 'La huella (sha256) es un código que se calcula a partir del contenido del fichero: si cambia un solo carácter, cambia la huella. Calcúlala en tu máquina y compárala con la de esta página.', 'The checksum (sha256) is a code computed from the file\'s content: if a single character changes, the checksum changes. Compute it on your machine and compare it with the one on this page.', 'class="texto"')}
${bloqueCodigo('macOS y Linux', 'shasum -a 256 catalogo.zip', 'macOS and Linux')}
${bloqueCodigo('Windows (PowerShell)', 'Get-FileHash catalogo.zip -Algorithm SHA256', 'Windows (PowerShell)')}
</div>
</section>

<section class="seccion" id="dentro" aria-labelledby="dentro-t">
<div class="envoltorio">
${el('h2', `Qué hay en el zip del catálogo`, `Inside the catalogue zip`, 'id="dentro-t"')}
${fotograma('que-trae-el-zip', 'Plano del vídeo: el zip del catálogo abierto, con el LEEME, el índice catalogo.json, la petición de arranque y las carpetas de peticiones, skills y hooks; el del equipo trae además sus ADR.', 'Frame from the video: the catalogue zip opened, with the LEEME, the catalogo.json index, the starter prompt and the folders of prompts, skills and hooks; the team one also brings its ADRs.', 'Lo que trae el zip, en un plano del vídeo. Las versiones y las cifras son las del día de la grabación; las de hoy están arriba.', 'What the zip contains, in a frame from the video. The versions and figures are those of the day it was recorded; today\'s are above.')}
${el('p', `En la edición general, <code>starter/</code> contiene la petición de inicio con su guía del método (P-142), la guía para aplicaciones que ya existen (P-143) y el texto del libro (P-000). En <code>artifacts/</code> encontrarás ${CG.cifras.peticiones} peticiones para tareas, ${CG.cifras.skills} skills y ${CG.cifras.hooks} hooks. Para instalar el mapa con sus datos y la plantilla de la página, usa <a href="#mapa">mapa-valor.zip</a>.`, `In the general edition, <code>starter/</code> contains the starter prompt with its guide to the method (P-142), the guide for applications that already exist (P-143) and the text from the book (P-000). In <code>artifacts/</code> you will find ${CG.cifras.peticiones} task prompts, ${CG.cifras.skills} skills and ${CG.cifras.hooks} hooks. To install the map with its data and page template, use <a href="#mapa">mapa-valor.zip</a>.`, 'class="texto"', 'descargas.carpetas')}
<ul class="limites texto">
<li>${el('span', 'Las piezas en su formato nativo: cada petición como texto, cada skill como su <code>SKILL.md</code> entero y cada hook con su configuración y el programa que ejecuta. La ruta de cada una está en el campo <code>fichero</code> del índice.', 'The pieces in their native format: each prompt as text, each skill as its complete <code>SKILL.md</code> and each hook with its configuration and the program it runs. The path of each one is in the <code>fichero</code> field of the index.')}</li>
<li>${el('span', 'El <code>catalogo.json</code> del catálogo.', 'The catalogue\'s <code>catalogo.json</code>.')}</li>
<li>${el('span', 'Un <code>LEEME.md</code> con la procedencia: de qué libro sale el contenido y dónde se compra.', 'A <code>LEEME.md</code> with the provenance: which book the content comes from and where to buy it.')}</li>
<li>${el('span', 'Un <code>AGENTS.md</code> para tu agente: qué es cada carpeta, cómo comprobar la huella de cada pieza antes de usarla, cómo buscar, qué hacer con los ADR de empresa y cómo apuntar lo que instala para enterarse después de las versiones nuevas.', 'An <code>AGENTS.md</code> for your agent: what each folder is, how to check each piece\'s checksum before using it, how to search, what to do with company ADRs and how to record what it installs so it can learn about new versions later.')}</li>
</ul>
${el('p', SG_T + SG_ES, SG_TEN + SG_EN, 'class="texto"')}
${el('p', 'Si le das el zip a tu agente sin el servidor MCP, basta con esta petición. Cambia la carpeta por la tuya:', 'If you give the zip to your agent without the MCP server, this prompt is enough. Replace the folder path with your own:', 'class="texto"')}
${bloquePeticion('Para usar el catálogo descargado', 'To use the downloaded catalogue', 'He descomprimido el catálogo del equipo en ~/catalogo-equipo. Lee su AGENTS.md y síguelo: comprueba las huellas antes de usar nada, mira qué le falta a este proyecto y dímelo en lenguaje llano, terminando por lo que harías primero. No instales nada sin preguntarme.', 'I have unzipped the team catalogue into ~/catalogo-equipo. Read its AGENTS.md and follow it: check the checksums before using anything, look at what this project is missing and tell me in plain language, ending with what you would do first. Do not install anything without asking me.')}
</div>
</section>

<section class="seccion" id="mcp" aria-labelledby="mcp-t">
<div class="envoltorio">
${el('h2', 'El servidor MCP', 'The MCP server', 'id="mcp-t"')}
${el('p', 'Un único fichero, sin dependencias, que necesita Node 20 o posterior. No cambia el catálogo: lee, avisa de novedades y, si le das el buzón de tu equipo, deja allí propuestas de mejora. Para saber qué hace y cómo se conecta, mira la <a href="agentes.html">página de agentes</a>.', 'A single file with no dependencies, which needs Node 20 or later. It never changes the catalogue: it reads, reports what is new and, if you give it your team\'s mailbox, leaves improvement proposals there. To see what it does and how to connect it, see the <a href="agentes.html">agents page</a>.', 'class="texto"')}
<p><a class="boton" href="mcp/conocimiento-agentico-mcp.mjs" download>conocimiento-agentico-mcp.mjs</a></p>
<p class="huella-mcp">${el('span', 'Huella SHA-256 del fichero:', 'SHA-256 checksum of the file:')} <code data-huella-mcp>${MCP_SHA}</code></p>
${el('p', `Compárala también con la del mismo fichero en <a href="${REPO}/blob/main/mcp/conocimiento-agentico-mcp.mjs" ${EXT}>GitHub</a>, que se publica por otro camino. Instalarlo es responsabilidad tuya: antes, lee <a href="agentes.html#seguridad">cómo protegerte</a>.`, `Compare it as well with the checksum of the same file on <a href="${REPO}/blob/main/mcp/conocimiento-agentico-mcp.mjs" ${EXT}>GitHub</a>, which is published through a different channel. Installing it is your responsibility: first read <a href="agentes.html#seguridad">how to protect yourself</a>.`, 'class="nota"')}
${el('p', 'O por terminal:', 'Or from the terminal:')}
${bloqueCodigo('Descarga el servidor', CMD1, 'Download the server')}
<div class="siguiente">
${el('h2', 'Siguiente paso', 'Next step')}
${el('p', 'Con el catálogo descargado, <a href="agentes.html#sin-conexion">cuenta a tu agente cómo leerlo sin conexión</a>, o vuelve al <a href="../catalogosdd/">edificio</a> para ver qué contiene.', 'With the catalogue downloaded, <a href="agentes.html#sin-conexion">tell your agent how to read it offline</a>, or go back to the <a href="../catalogosdd/">building</a> to see what it holds.')}
</div>
</div>
</section>`;
  reg('Las descargas ya están activas. Descargar es aceptar el aviso legal.', 'The downloads are now enabled. Downloading means accepting the legal notice.', 'descargas.aceptarHecho');
  reg('Marca antes la casilla «He leído y acepto el aviso legal».', 'Tick the box “I have read and accept the legal notice” first.', 'descargas.aceptarFalta');
  pages.descargas = documento('descargas', TX.es['descargas.titulo'], TX.en['descargas.titulo'], body, 'descargas')
    // Cada enlace de descarga queda atado a la casilla del aviso (sistema.js los desactiva hasta que se marca).
    .replace(/<a (class="boton" )?href="((?:descargas|mcp)\/[^"]+)" download>/g, (_, cl, href) => `<a ${cl || ''}href="${href}" download data-descarga>`);
  if (!/data-descarga/.test(pages.descargas)) throw new Error('descargas.html: no hay enlaces de descarga atados al aviso');
}

// ================= DOCUMENTACION =================
{
  empieza('documentacion', 'Cómo usar los activos agénticos | Conocimiento agéntico', 'How to use agentic assets | Agentic knowledge');
  const g = (t, te, d, de) => `<dt>${el('span', t, te)}</dt><dd>${el('span', d, de)}</dd>`;
  // Captura con su texto alternativo y su pie en los dos idiomas. Las imágenes están en web/sistema/recursos/.
  const captura = (src, w, h, alt, altEn, pie, pieEn, cl = '') => `<figure class="captura${cl ? ' ' + cl : ''}"><a href="recursos/${src}" target="_blank" rel="noopener"><img src="recursos/${src}" width="${w}" height="${h}" decoding="async" alt="${alt}" ${lab(alt, altEn)}></a>${el('figcaption', pie, pieEn)}</figure>`;
  // Lo que pasó en la prueba del 7 de diciembre, aparte de las instrucciones.
  const caso = (es, en) => `<div class="caso-real">${el('p', 'En la prueba', 'In the trial', 'class="caso-real__t"', 'doc.caso')}${el('p', es, en)}</div>`;
  // Bloque de órdenes cuyo texto cambia con el idioma (por ejemplo, «Tu nombre»).
  const bloqueCodigoT = (titulo, tituloEn, es, en) => `<div class="bloque">
<div class="bloque__cab">${el('span', titulo, tituloEn)}${el('button', 'Copiar', 'Copy', 'class="copiar" type="button" data-copiar', 'common.copy')}</div>
<pre data-copiable tabindex="0">${el('code', es, en)}</pre>
</div>`;
  const body = `
<section class="hero">
<div class="envoltorio">
${el('p', 'Documentación', 'Documentation', 'class="kicker"')}
${el('h1', 'Cómo empezar con los activos agénticos', 'Getting started with agentic assets')}
${el('p', 'Un activo agéntico es una ayuda que puedes reutilizar al trabajar con un agente de IA. Para probar el catálogo basta con copiar una petición y ver qué cambia en la respuesta.', 'An agentic asset is something you can reuse when working with an AI agent. To try the catalogue, copy a prompt and see how it changes the response.', 'class="entradilla"')}
<ul class="indice">
<li>${el('a', 'Probar una petición', 'Try a prompt', 'href="#persona"')}</li>
<li>${el('a', 'Conectar mi agente', 'Connect my agent', 'href="#agente"')}</li>
<li>${el('a', 'Gestionar el catálogo del equipo', 'Manage the team catalogue', 'href="#administro"')}</li>
<li>${el('a', 'Consultar el glosario', 'Look up a term', 'href="#glosario"')}</li>
</ul>
</div>
</section>
<section class="seccion" id="persona" aria-labelledby="persona-t">
<div class="envoltorio">
${el('h2', 'Prueba una petición sin instalar nada', 'Try a prompt without installing anything', 'id="persona-t"')}
<div class="prueba-guiada">
<div>
${el('p', 'Imagina que has pedido «Quiero que los socios puedan reservar una pista de pádel». Dos personas eligen la misma pista a la misma hora. ¿Qué debería pasar?', 'Suppose you asked for a way for members to book a padel court. Two people pick the same court at the same time. What should happen?')}
${el('p', 'Copia este ejemplo en tu agente. Puedes cambiar la pista por una cita médica o una sala de reuniones.', 'Copy this example into your agent. You can swap the court for a medical appointment or a meeting room.')}
${bloquePeticion('Petición de ejemplo', 'Sample prompt', 'Quiero que los socios puedan reservar una pista de pádel. Antes de programar, dime qué hay que decidir si dos socios piden la misma pista a la misma hora. Propón una regla y una prueba que demuestre que se cumple. Espera mi confirmación.', 'I want members to be able to book a padel court. Before writing any code, tell me what we need to decide if two members request the same court at the same time. Propose a rule and a test to verify it. Wait for my confirmation.')}
</div>
<aside class="prueba-resultado">
${el('h3', 'Cómo saber si te ha servido', 'How to tell if it helped')}
<ol class="pasos">
<li>${el('span', '<strong>Decides la regla.</strong> Por ejemplo, quien confirme primero se queda con la pista.', '<strong>You decide the rule.</strong> For instance, the first person to confirm gets the court.')}</li>
<li>${el('span', '<strong>Compruebas el resultado.</strong> Al intentar las dos reservas a la vez, una persona recibe la confirmación y la otra ve que la pista está ocupada. En el calendario queda una sola reserva.', '<strong>Check the result.</strong> Try both bookings at once. One person gets a confirmation, the other sees the court is taken and only one booking appears on the calendar.')}</li>
<li>${el('span', '<strong>Pides la prueba.</strong> Cuando el agente programe la solución, pídele que ejecute ese caso y te enseñe el resultado.', '<strong>Ask for evidence.</strong> Once the agent builds the solution, ask it to run that test and show you the result.')}</li>
</ol>
${el('a','Seguir el ejemplo en el glosario →','Follow the example in the glossary →','href="../catalogosdd/glosario/#reservas"')}
</aside>
</div>
${el('h3','Qué puedes usar en tu proyecto','What you can use in your project')}
${tiposDeActivo()}
${el('p', `Para crear o mejorar una aplicación, copia la <a href="../catalogosdd/arranque/">Petición de inicio (P-142)</a>. En una carpeta vacía, describe qué quieres construir. Si la aplicación ya existe, el agente sigue desde lo que tengas. También puedes buscar una sola tarea en el <a href="../catalogosdd/">catálogo</a>.`, `To build or improve an application, copy the <a href="../catalogosdd/arranque/">starter prompt (P-142)</a>. In an empty folder, describe what you want to build. If the application already exists, the agent carries on from what you have. You can also look up a single task in the <a href="../catalogosdd/">catalogue</a>.`)}
</div>
</section>

<section class="seccion" id="agente" aria-labelledby="agente-t">
<div class="envoltorio">
${el('h2', 'Conecta tu agente al catálogo', 'Connect your agent to the catalogue', 'id="agente-t"')}
${el('p', 'Si vas a usar el catálogo a menudo, tu agente puede consultarlo desde el proyecto. El servidor MCP es el programa que le permite buscar y leer fichas. Tú decides cuáles aplicar y revisas los cambios.', 'If you use the catalogue regularly, your agent can consult it from your project. The MCP server is the program that lets the agent find and read records. You decide which ones to apply and review the changes.')}
<details class="manual"><summary>${el('span','Instalación y primera consulta','Set up and run your first query')}</summary>
<ol class="pasos">
<li>${el('span', '<strong>Comprueba que tienes Node 20 o posterior.</strong>', '<strong>Check that you have Node 20 or later.</strong>')}
${bloqueCodigo('Terminal', 'node --version', 'Terminal')}</li>
<li>${el('span', '<strong>Descarga el servidor y añádelo a tu agente.</strong> Son dos órdenes; las tienes en la <a href="agentes.html#instalar">página de agentes</a>, también para Codex y otros clientes. Si no has usado nunca la terminal, lee antes <a href="agentes.html#antes">estos tres puntos</a>.', '<strong>Download the server and add it to your agent.</strong> They are two commands; you will find them on the <a href="agentes.html#instalar">agents page</a>, also for Codex and other clients. If you have never used the terminal, read <a href="agentes.html#antes">these three points</a> first.')}</li>
<li>${el('span', '<strong>Pega la instrucción.</strong> En el fichero de instrucciones de tu proyecto o al empezar una sesión. La tienes <a href="agentes.html#instruccion">aquí</a>.', '<strong>Paste the instruction.</strong> Into your project\'s instructions file or at the start of a session. You will find it <a href="agentes.html#instruccion">here</a>.')}</li>
<li>${el('span', '<strong>Pregunta.</strong> Por ejemplo: «¿qué le falta a esta aplicación?». El agente buscará en el catálogo y te dirá qué piezas hay.', '<strong>Ask.</strong> For example: «What is this application missing?» The agent will search the catalogue and tell you which pieces exist.')}</li>
<li>${el('span', '<strong>Presta atención a los huecos.</strong> Si el agente dice que para algo no hay pieza, es información, no un fallo: ahí tendrás que decidir tú.', '<strong>Pay attention to gaps.</strong> If the agent says there is no piece for something, that is information, not a failure: that is where you will have to decide.')}</li>
</ol>
</details>
</div>
</section>

<section class="seccion" id="administro" aria-labelledby="administro-t">
<div class="envoltorio">
${el('h2', 'Gestiona las mejoras de tu equipo', 'Manage your team’s improvements', 'id="administro-t"')}
${el('p', 'Cuando alguien adapta una pieza y comprueba que funciona en su proyecto, puede proponerla al equipo. Si gestionas el catálogo, revisas la propuesta y decides si conviene compartirla. El agente puede preparar la nueva versión.', 'When someone adapts an asset and verifies that it works in a project, they can propose it to the team. As the catalogue manager you review it and decide whether to share it. The agent can prepare the new version.')}
<details class="manual"><summary>${el('span','Cómo recibir, revisar y publicar una mejora','How to receive, review and publish an improvement')}</summary>
${PARTE()}
${fotograma('lo-aprendido-vuelve', 'Plano del vídeo: un proyecto en el que el agente aprende algo, una persona que lo revisa y lo aprueba, y la organización, que lo incorpora a lo que usan todos.', 'Frame from the video: a project where the agent learns something, a person who reviews and approves it, and the organisation, which adds it to what everyone uses.', 'El ciclo en una imagen: lo que aprende un proyecto pasa por una persona que lo revisa y, si lo aprueba, llega a todos.', 'The cycle in one picture: what a project learns goes through a person who reviews it and, if they approve it, reaches everyone.')}
${el('p', `Todo lo que sigue funciona hoy en una copia del <a href="${REPO}" ${EXT}>repositorio público</a>, con el catálogo de ejemplo. Los ejemplos salen de una prueba completa que hicimos el 7 de diciembre de 2026: tres propuestas, de <code>PR-0004</code> a <code>PR-0006</code>, que acabaron en las versiones 0.5.0, 0.6.0 y 0.7.0 del catálogo del equipo. Los dos programadores del equipo, Elena y Jorge, son simulados; al final te contamos qué no demuestra esta prueba.`, `Everything below works today in a copy of the <a href="${REPO}" ${EXT}>public repository</a>, with the example catalogue. The examples come from a full trial we ran on 7 December 2026: three proposals, <code>PR-0004</code> to <code>PR-0006</code>, which ended up as versions 0.5.0, 0.6.0 and 0.7.0 of the team catalogue. The team's two developers, Elena and Jorge, are simulated; at the end we tell you what this trial does not prove.`, 'class="texto"')}
<ol class="pasos">
<li>${el('span', '<strong>Haz tu copia del catálogo.</strong> Clona el repositorio. Necesitas git y Node 20 o posterior, y nada más.', '<strong>Make your copy of the catalogue.</strong> Clone the repository. You need git and Node 20 or later, and nothing else.')}
${bloqueCodigo('Terminal', `git clone ${REPO}\ncd conocimiento-agentico`, 'Terminal')}
${el('p', 'El catálogo del equipo vive en <code>equipo/</code> y solo tiene lo aprobado. Lo que llega espera antes en <code>admin/propuestas/</code>, el buzón, y mientras está ahí no sale ni en la web, ni en las descargas, ni en el MCP. Para probar el recorrido, usa el catálogo de ejemplo tal cual. Para montar el de tu equipo, antes quita lo del ejemplo y pon tu nombre en la lista de quién puede aprobar, en <code>equipo/base.json</code>. Qué es cada carpeta del repositorio, y el camino entero de clonarlo a tener el catálogo de tu empresa, está en <a href="index.html#repo-sistema">Los dos repositorios públicos</a>.', 'The team catalogue lives in <code>equipo/</code> and holds only what has been approved. Whatever arrives waits first in <code>admin/propuestas/</code>, the mailbox, and while it is there it does not appear on the web, in the downloads or in the MCP. To try the route, use the example catalogue as it is. To set up your team\'s, first remove the example content and put your name on the list of who may approve, in <code>equipo/base.json</code>. What each folder of the repository is, and the whole path from cloning it to your company\'s catalogue, is in <a href="index.html#repo-sistema">The two public repositories</a>.')}</li>
${fotograma('capas', 'Plano del vídeo: las capas del catálogo apiladas, con el libro abajo sin cambios, encima la empresa, el equipo con sus piezas propias y su huella, y el proyecto arriba.', 'Frame from the video: the catalogue layers stacked, with the unchanged book at the bottom, then the company, the team with its own pieces and checksum, and the project on top.', 'Las capas: el libro no cambia; encima, lo de la empresa y lo del equipo, con su versión y su huella; arriba, cada proyecto.', 'The layers: the book does not change; on top of it, the company\'s and the team\'s pieces, with their version and checksum; at the top, each project.')}
<li>${el('span', '<strong>Abre el buzón a tu equipo.</strong> El buzón es una carpeta, y lo que dejen en ella los programadores tiene que acabar en tu copia: o es una carpeta que compartís todos, o cada uno la tiene en su copia del repositorio, sube la propuesta con un commit y tú la recibes al actualizar la tuya.', '<strong>Give your team access to the mailbox.</strong> The mailbox is a folder, and whatever developers leave in it has to end up in your copy: either it is a folder you all share, or each developer has it in their own copy of the repository, pushes the proposal as a commit and you get it when you update yours.')}
${el('p', 'Cada programador conecta el MCP (el fichero que se descarga en el <a href="#agente">apartado de conexión</a>) con la opción <code>--buzon</code>, que apunta a esa carpeta <code>admin/propuestas/</code>. Sin esa opción, el MCP no escribe nada. Para que su agente sepa cuándo proponer, copia en su proyecto las instrucciones de <code>mcp/instrucciones/</code>.', 'Each developer connects the MCP (the file downloaded in <a href="#agente">connection instructions</a>) with the <code>--buzon</code> option, pointing at that <code>admin/propuestas/</code> folder. Without that option, the MCP writes nothing. So that their agent knows when to propose, copy the instructions in <code>mcp/instrucciones/</code> into their project.')}
${bloqueCodigo('Terminal', 'claude mcp add conocimiento-agentico -- \\\n  node ~/conocimiento-agentico-mcp.mjs --acepto-aviso=1 \\\n  --buzon ~/conocimiento-agentico/admin/propuestas', 'Terminal')}
${el('p', 'Cuando un programador adapta una pieza y la adaptación le funciona en trabajo real, su agente le pregunta si la manda al equipo. Si dice que sí, el agente llama a <code>propose</code> y en el buzón aparece una carpeta, como <code>PR-0004</code>, con la pieza tal como estaba (la <em>base</em>), la del proyecto (el <em>derivado</em>), qué cambia, por qué y de qué sesión de trabajo sale. Llega <strong>sin consolidar</strong>.', 'When a developer adapts a piece and the adaptation works for them in real work, their agent asks whether to send it to the team. If the developer agrees, the agent calls <code>propose</code>. That creates a folder such as <code>PR-0004</code> in the mailbox, holding the original piece (the <em>base</em>), the adapted project version (the <em>derived</em> version), what changes, why, and the work session it comes from. It arrives <strong>unconsolidated</strong>.')}
${caso('El agente de Elena no lo ofreció solo: lo hizo cuando Elena preguntó qué hacía con la skill adaptada. Lo corregimos después: desde la versión 0.10.0 del catálogo del equipo, la skill que se usa para cerrar un cambio pregunta al final si se manda la pieza adaptada.', 'Elena\'s agent did not offer it on its own: it did so when Elena asked what to do with the adapted skill. We fixed that afterwards: since version 0.10.0 of the team catalogue, the skill used to close a change asks at the end whether to send the adapted piece.')}</li>
<li>${el('span', '<strong>Mira qué ha llegado.</strong> Arranca la pantalla del administrador y abre <code>http://127.0.0.1:4321/</code> en el navegador.', '<strong>See what has arrived.</strong> Start the administrator screen and open <code>http://127.0.0.1:4321/</code> in your browser.')}
${bloqueCodigo('Terminal', 'node admin/pantalla.mjs', 'Terminal')}
${el('p', 'Funciona solo en tu ordenador y solo lee: no aprueba ni cambia nada. A la izquierda está el buzón, separado en «sin consolidar», «para revisar» y «decididas». Al abrir una mejora ves qué cambia, por qué y de qué sesión sale y, debajo, la base y el derivado lado a lado, con lo añadido y lo quitado marcado. Al final te enseña la siguiente orden que hay que ejecutar, lista para copiar. Si prefieres la terminal, <code>node admin/propuestas.mjs lista</code> da una línea por propuesta.', 'It runs only on your computer and only reads: it approves and changes nothing. On the left is the mailbox, split into «sin consolidar» (unconsolidated), «para revisar» (to review) and «decididas» (decided). When you open an improvement you see what changes, why and which session it comes from and, below, the base and the derived version side by side, with what was added and removed marked. At the bottom it shows the next command to run, ready to copy. The screen is in Spanish. If you prefer the terminal, <code>node admin/propuestas.mjs lista</code> gives one line per proposal.')}</li>
<li>${el('span', '<strong>Pide a tu agente que consolide.</strong> Consolidar es convertir una o varias mejoras de la misma pieza en una sola versión que valga para todo el equipo. Abre tu agente (Claude Code, Codex…) en la carpeta del repositorio y pégale esta petición:', '<strong>Ask your agent to consolidate.</strong> Consolidating means turning one or more improvements to the same piece into a single version that works for the whole team. Open your agent (Claude Code, Codex…) in the repository folder and paste this prompt:')}
${bloquePeticion('Petición', 'Prompt', 'Revisa el buzón del catálogo del equipo y consolida las mejoras que haya, siguiendo admin/consolidar/SKILL.md.', 'Review the team catalogue mailbox and consolidate any improvements in it, following admin/consolidar/SKILL.md.')}
${el('p', 'El agente sigue la skill <code>admin/consolidar/SKILL.md</code>. Junta las mejoras que tocan la misma pieza y separa, cambio a cambio, lo que vale para todo el equipo de lo que es de un solo proyecto, como sus nombres, sus rutas o sus excepciones. Escribe la versión del equipo y una nota, <code>CONSOLIDACION.md</code>, con cada cambio y adónde va. Después pasa la propuesta a «para revisar» y te avisa. No aprueba nada.', 'The agent follows the skill <code>admin/consolidar/SKILL.md</code>. It groups the improvements that touch the same piece and separates, change by change, what is useful to the whole team from what belongs to a single project, such as its names, its paths or its exceptions. It writes the team version and a note, <code>CONSOLIDACION.md</code>, listing each change and where it goes. Then it moves the proposal to «para revisar» (to review) and tells you. It approves nothing.')}
${fotograma('consolidar-mejora', 'Plano del vídeo: el agente del administrador consolida la mejora PR-0004 de Elena; lo que es solo de su proyecto se queda allí y lo que vale para todos entra en la skill del equipo.', 'Frame from the video: the administrator\'s agent consolidates Elena\'s improvement PR-0004; what belongs only to her project stays there and what works for everyone goes into the team skill.', 'Consolidar, en el vídeo: lo que es solo del proyecto de Elena se queda allí, y lo que vale para todos pasa a la primera skill del equipo.', 'Consolidating, in the video: what belongs only to Elena\'s project stays there, and what works for everyone goes into the team\'s first skill.')}
${caso('La mejora de Elena hacía 16 cambios en la skill <code>S-incorporar-cambio</code>. Para la versión del equipo, <code>EQ-S-incorporar-cambio</code> 1.0, el agente añadió un paso inicial que comprueba que todo está preparado, distinguió las pruebas superadas, omitidas y bloqueadas, arregló fallos de la base y sumó ocho casos de prueba, hasta 11. Dejó en el proyecto lo que solo valía para Elena y descartó un cambio. También avisó de que no había medido nada: no ejecutó ninguno de esos 11 casos.', 'Elena\'s improvement made 16 changes to the skill <code>S-incorporar-cambio</code>. For the team version, <code>EQ-S-incorporar-cambio</code> 1.0, the agent added a first step that checks everything is ready, told passed, skipped and blocked tests apart, fixed faults in the base and added eight test cases, bringing the total to 11. What only applied to Elena stayed in the project, and one change was dropped. The agent also reported that it had measured nothing: it ran none of those 11 cases.')}
${captura('administro-consolidada.webp', 1068, 960, 'Tres columnas de la pantalla del administrador: la skill base, el derivado de Elena y la versión del equipo, con las líneas añadidas en verde y las quitadas en rojo.', 'Three columns of the administrator screen: the base skill, Elena\'s derived version and the team version, with added lines in green and removed lines in red.', 'La pantalla después de consolidar <code>PR-0004</code>: la base, el derivado de Elena y la versión del equipo, línea a línea. Pulsa para verla a tamaño real.', 'The screen after consolidating <code>PR-0004</code>: the base, Elena\'s derived version and the team version, line by line. The screen is in Spanish. Click to see it full size.')}</li>
<li>${el('span', '<strong>Revisa y decide.</strong> <code>revisa</code> no toca nada: prueba el catálogo tal como quedaría y escribe <code>REVISION.md</code> con lo que entraría, qué huecos cierra y las cifras de antes y después.', '<strong>Review and decide.</strong> <code>revisa</code> touches nothing: it builds the catalogue as it would end up and writes <code>REVISION.md</code> with what would go in, which gaps it closes and the figures before and after.')}
${bloqueCodigo('Terminal', 'node admin/propuestas.mjs revisa PR-0004', 'Terminal')}
${el('p', 'Te da también un código de revisión: doce caracteres que identifican exactamente lo que has leído. Para aprobar, citas ese código y das la versión nueva del catálogo. La orden solo acepta un nombre de la lista de <code>equipo/base.json</code>, aunque no comprueba que seas tú. Si la propuesta ha cambiado después de que la leyeras, el código ya no coincide y la orden se niega: toca volver a leer. En la prueba, la orden fue esta:', 'It also gives you a review code: twelve characters that identify exactly what you have read. To approve, you quote that code and give the new catalogue version. The command only accepts a name from the list in <code>equipo/base.json</code>, although it does not check that it is really you. If the proposal has changed since you read it, the review code no longer matches and the command refuses: you have to read it again. In the trial, the command was this:')}
${bloqueCodigo('Terminal', 'node admin/propuestas.mjs aprueba PR-0004 \\\n  --por "Roberto Canales Mora" \\\n  --revision 7ad7fe42b342 \\\n  --version 0.5.0', 'Terminal')}
${el('p', 'Si dices que no, usa <code>rechaza</code> con tu nombre y un motivo. La propuesta se queda en el buzón con ese motivo, para que quede escrito por qué no entró.', 'If you say no, use <code>rechaza</code> with your name and a reason. The proposal stays in the mailbox with that reason, so there is a record of why it did not go in.')}
${bloqueCodigoT('Terminal', 'Terminal', 'node admin/propuestas.mjs rechaza PR-0004 \\\n  --por "Tu nombre" \\\n  --motivo "Por qué no entra"', 'node admin/propuestas.mjs rechaza PR-0004 \\\n  --por "Your name" \\\n  --motivo "Why it does not go in"')}</li>
<li>${el('span', '<strong>Genera, sella y publica, una propuesta cada vez.</strong> Después de aprobar, genera el catálogo y séllalo.', '<strong>Generate, seal and publish, one proposal at a time.</strong> After approving, generate the catalogue and seal it.')}
${bloqueCodigo('Terminal', 'node build/construir.mjs\nnode admin/propuestas.mjs sella', 'Terminal')}
${el('p', 'El generador no escribe nada si encuentra algo sin aprobar, o algo que ha cambiado un solo byte desde que se aprobó. Sellar es guardar la edición en <code>ediciones/</code> para que no cambie nunca: quien trabaja con esa versión la puede seguir descargando igual. Publicar es dejar <code>dist/equipo/catalogo.json</code> donde lo lea el MCP de tu equipo: una dirección web o una carpeta compartida, que cada programador indica con <code>--catalogo</code>. Termina una propuesta antes de empezar la siguiente.', 'The generator writes nothing if it finds anything unapproved, or anything that has changed by a single byte since it was approved. Sealing stores the edition in <code>ediciones/</code> so that it never changes: anyone working with that version can still download it exactly as it was. Publishing means putting <code>dist/equipo/catalogo.json</code> where your team\'s MCP reads it: a web address or a shared folder, which each developer gives with <code>--catalogo</code>. Finish one proposal before starting the next.')}
${caso('La primera vez aprobamos las tres propuestas seguidas; las versiones intermedias se quedaron sin sellar y tuvimos que repetirlo de una en una: la 0.5.0 para la skill, la 0.6.0 para la excepción y la 0.7.0 para el cambio de título de <code>EQ-ADR-003</code>.', 'The first time, we approved the three proposals in a row; the versions in between were left unsealed and we had to redo it one by one: 0.5.0 for the skill, 0.6.0 for the exception and 0.7.0 for the new title of <code>EQ-ADR-003</code>.')}</li>
<li>${el('span', '<strong>Cuida las normas de empresa.</strong> Los ADR (decisiones de arquitectura) de ámbito empresa valen para todos los proyectos y llevan candado: un proyecto no puede sustituirlos. Si no puede cumplir uno, declara una excepción: un ADR de proyecto que dice de cuál se aparta, por qué y hasta cuándo.', '<strong>Keep company rules in force.</strong> Company-scope ADRs (architecture decisions) apply to every project and are locked: a project cannot replace them. If it cannot meet one, it declares an exception: a project ADR that says which one it departs from, why and until when.')}
${el('p', 'La aprueba alguien de <code>aprobadoresEmpresa</code>, en <code>equipo/base.json</code>, y el generador comprueba estas reglas en cada ejecución. Lo que no mira es la fecha de hoy: vigilar si una excepción ha caducado es cosa tuya.', 'It is approved by someone on <code>aprobadoresEmpresa</code>, in <code>equipo/base.json</code>, and the generator checks these rules every time it runs. What it does not look at is today\'s date: watching whether an exception has expired is up to you.')}
${caso('El agente de Jorge vio, sin que nadie se lo dijera, que el cambio chocaba con la obligación 3.4 de <code>EQ-ADR-003</code>. Escribió la excepción y no integró el código hasta que estuviera aprobada. El administrador la convirtió en propuesta y entró como <code>EQ-ADR-009</code>, con caducidad el 30 de junio de 2027.', 'Jorge\'s agent noticed, without being told, that the change clashed with obligation 3.4 of <code>EQ-ADR-003</code>. It wrote the exception and did not merge the code until it was approved. The administrator turned it into a proposal and it went in as <code>EQ-ADR-009</code>, expiring on 30 June 2027.')}</li>
${fotograma('excepcion-candado', 'Plano del vídeo: el ADR de empresa, con candado, y al lado la excepción de Jorge, EQ-ADR-009, con su motivo, su fecha de caducidad y quién la aprobó.', 'Frame from the video: the company ADR, locked, and next to it Jorge\'s exception, EQ-ADR-009, with its reason, its expiry date and who approved it.', 'La norma de empresa lleva candado. El proyecto no la cambia: declara una excepción con motivo y fecha de caducidad, y alguien de la empresa la aprueba.', 'The company standard is locked. The project does not change it: it declares an exception with a reason and an expiry date, and someone in the company approves it.')}
<li>${el('span', '<strong>Comprueba que tu equipo se entera.</strong> Los programadores no tienen que vigilar la web: al abrir una sesión, su agente ve qué ha cambiado.', '<strong>Make sure developers hear about it.</strong> They do not have to keep an eye on the web: when a session opens, their agent sees what has changed.')}
${el('p', 'En Claude Code lo hace el hook de inicio (<code>mcp/instrucciones/hook-novedades.json</code>, que se añade a <code>.claude/settings.json</code> del proyecto): ejecuta <code>--novedades</code> y compara las piezas que usa el proyecto, apuntadas en <code>agent-knowledge.json</code>, con el catálogo indicado en <code>catalog</code>. Si hay algo nuevo, el agente lo ve antes de empezar: qué entró en cada versión, quién lo propuso, quién lo aprobó y qué piezas suyas tienen versión nueva. No actualiza nada sin permiso. El hook no trae la aceptación del <a href="aviso-legal.html">aviso legal</a>: funciona después de que añadas tú <code>--acepto-aviso=1</code> a su orden, si lo aceptas; hasta entonces, solo recuerda que falta aceptarlo. Codex no tiene ese hook: el agente tiene que llamar a <code>novedades</code> él mismo.', 'In Claude Code the start hook does it (<code>mcp/instrucciones/hook-novedades.json</code>, merged into the project\'s <code>.claude/settings.json</code>): it runs <code>--novedades</code> and compares the pieces the project uses, listed in <code>agent-knowledge.json</code>, with the catalogue specified in <code>catalog</code>. If there is anything new, the agent sees it before starting: what went into each version, who proposed it, who approved it and which of its pieces have a new version. It updates nothing without permission. The hook does not come with the <a href="aviso-legal.html">legal notice</a> accepted: it works once you add <code>--acepto-aviso=1</code> to its command yourself, if you accept it; until then, it only reminds you that it is still to be accepted. Codex has no such hook: the agent has to call <code>novedades</code> itself.')}
${caso('En mitad de una sesión, el agente de Jorge no miró las novedades; en una sesión nueva, sí. Avisó a Jorge, pidió permiso y pasó el proyecto a la 0.7.0 después de comprobar 12 huellas.', 'In the middle of a session, Jorge\'s agent did not check for news; in a new session, it did. It told Jorge, asked for permission and moved the project to 0.7.0 after checking 12 checksums.')}
${captura('administro-novedades.webp', 1358, 824, 'Salida de la orden de novedades en el proyecto de Jorge: tres versiones nuevas del catálogo del equipo, quién las aprobó y, pieza a pieza, qué versión tiene el proyecto.', 'Output of the novedades command in Jorge\'s project: three new versions of the team catalogue, who approved them and, piece by piece, which version the project has.', 'Lo que ve el agente de Jorge al empezar: las tres versiones nuevas y, pieza a pieza, qué tiene el proyecto y qué hay en el catálogo.', 'What Jorge\'s agent sees at the start: the three new versions and, piece by piece, what the project has and what the catalogue holds. The output is in Spanish.', 'captura--terminal')}</li>
</ol>
${el('h3', 'Lo que todavía no hace', 'What it does not do yet', 'class="limites-t"')}
<ul class="limites">
<li>${el('span', '<strong>Aprueba una sola persona.</strong> «Quién aprueba» es un nombre en una lista. No hay firma: quien puede escribir en el repositorio puede escribir ese nombre, y lo que de verdad identifica a la persona es quién hace el commit.', '<strong>A single person approves.</strong> «Who approves» is a name on a list. There is no signature: anyone who can write to the repository can write that name, and what really identifies the person is who makes the commit.')}</li>
<li>${el('span', '<strong>La consolidación no está medida.</strong> <code>EQ-S-incorporar-cambio</code> 1.0 se aprobó solo por criterio. No hemos comprobado que funcione mejor que la skill del libro.', '<strong>Consolidation is not measured.</strong> <code>EQ-S-incorporar-cambio</code> 1.0 was approved on judgement alone. We have not checked that it works better than the book\'s skill.')}</li>
<li>${el('span', '<strong>La prueba es un ejercicio.</strong> Elena y Jorge son personas simuladas: agentes con un papel. Los agentes de Elena, de Jorge y del administrador fueron el mismo modelo (Codex), sobre una aplicación pequeña. Las aprobaciones se hicieron a nombre de Roberto Canales Mora, el único de la lista.', '<strong>The trial is an exercise.</strong> Elena and Jorge are simulated people: agents playing a role. Elena\'s, Jorge\'s and the administrator\'s agents were the same model (Codex), working on a small application. The approvals were made in the name of Roberto Canales Mora, the only person on the list.')}</li>
<li>${el('span', '<strong>El buzón es una carpeta.</strong> Una propuesta todavía no puede llegar como rama o pull request.', '<strong>The mailbox is a folder.</strong> Proposals cannot arrive as a branch or pull request yet.')}</li>
<li>${el('span', '<strong>Retirar o cambiar piezas es limitado.</strong> No hay orden para retirar una pieza, y cambiar una ya aprobada es otra propuesta que la sustituye entera.', '<strong>Removing or changing pieces is limited.</strong> There is no command to remove a piece, and changing an approved one means another proposal that replaces it entirely.')}</li>
<li>${el('span', '<strong>Tu catálogo propio se monta a mano.</strong> Partes del ejemplo y quitas lo suyo, y cuando sale una versión nueva del catálogo del libro la fijas tú en <code>equipo/base.json</code>. Que una empresa tenga su repositorio y reciba lo nuevo del libro sin perder lo suyo está <a href="index.html#en-camino">en camino</a>.', '<strong>Your own catalogue is set up by hand.</strong> You start from the example and remove its content, and when a new version of the book catalogue comes out you pin it yourself in <code>equipo/base.json</code>. A company repository that receives updates to the book catalogue while keeping its own pieces is <a href="index.html#en-camino">on the way</a>.')}</li>
</ul>
${el('p', `Cada orden y cada error del generador están explicados en <a href="${REPO}/blob/main/admin/LEEME.md" ${EXT}>admin/LEEME.md</a>; el MCP, en <a href="${REPO}/blob/main/mcp/LEEME.md" ${EXT}>mcp/LEEME.md</a>.`, `Every command and every generator error is explained in <a href="${REPO}/blob/main/admin/LEEME.md" ${EXT}>admin/LEEME.md</a>; the MCP, in <a href="${REPO}/blob/main/mcp/LEEME.md" ${EXT}>mcp/LEEME.md</a>. Both are in Spanish.`, 'class="nota"')}
</details>
</div>
</section>

<section class="seccion" id="glosario" aria-labelledby="glosario-t">
<div class="envoltorio">
${el('h2', 'Glosario', 'Glossary', 'id="glosario-t"')}
${el('p', 'Busca una palabra en el <a href="../catalogosdd/glosario/">glosario por categorías y de la A a la Z</a> o consulta aquí los términos de esta página.', 'Look up a word in the <a href="../catalogosdd/glosario/">glossary by category or A–Z</a>, or browse the terms used on this page.')}
<details class="manual"><summary>${el('span','Términos de la documentación','Documentation terms')}</summary>
<dl class="glosario">
${g('Edificio', 'Building', 'El dibujo del catálogo. La planta gris es tu aplicación tal como sale de un encargo; cada planta de colores es una dimensión y cada bloque, una capacidad.', 'The drawing of the catalogue. The grey floor is your application as it comes out of one request; each coloured floor is a dimension and each block is a capability.')}
${g('Planta', 'Floor', 'Lo mismo que dimensión: un tipo de preocupación, con su pregunta. Por ejemplo, Seguridad.', 'The same as a dimension: a kind of concern, with its question. For example, Security.')}
${g('Pieza', 'Piece', 'El texto ya escrito que resuelve una capacidad: una petición, una skill o un hook. Cada pieza tiene identificador (P-038) y versión, y la mayoría, la página del libro donde se explican. Están escritas para tu agente: se la pegas y es él quien mira en tu proyecto qué hay y cómo aplicarla. No necesitas entender cada palabra para usarla; sí conviene para revisar lo que te devuelve, y para eso está este glosario.', 'The ready-written text that covers a capability: a prompt, a skill or a hook. Each piece has an identifier (P-038) and a version, and most carry the page of the book where they are explained. They are written for your agent: you paste one and the agent looks at what your project has and how to apply it. You need not understand every word to use it; it helps when you review what comes back, and that is what this glossary is for.')}
${g('Petición de inicio', 'Starter prompt', 'Con P-142 el agente mira la carpeta y te dice si está vacía, si hay un proyecto empezado o si ya hay una aplicación. Después reparte el trabajo en tarjetas, en un tablón. La guía del método y P-143 dan el detalle de cada paso.', 'With P-142, the agent looks at the folder and tells you whether it is empty, holds a project already under way or contains an application. It then divides the work into cards, on a board. The guide to the method and P-143 give the detail of each step.')}
${g('Capacidad', 'Capability', `Algo que necesitas para construir o mantener una aplicación, como impedir que dos personas reserven la misma pista a la misma hora. Cada bloque del edificio representa una de las ${CG.cifras.capacidades} capacidades del catálogo.`, `Something you need to build or maintain an application, such as preventing two people from booking the same court at the same time. Each block in the building represents one of the catalogue’s ${CG.cifras.capacidades} capabilities.`)}
${g('Dimensión', 'Dimension', 'Un grupo de capacidades que responden a la misma preocupación. En el edificio es una planta. Hay 14: diez sobre tu proyecto y cuatro de cimientos del oficio (Fundamentos y vocabulario, Herramientas del oficio, Espectro y variantes del método y Conocimiento entre proyectos), que no son de un proyecto concreto sino del oficio de desarrollar con agentes.', 'A group of capabilities that answer the same concern. In the building it is a floor. There are 14: ten about your project and four foundations of the craft (Foundations and vocabulary, Tools of the trade, Spectrum and variants of the method, and Knowledge across projects), which belong to no single project but to the craft of building with agents.')}
${g('Petición', 'Prompt', 'Un texto que copias y pegas a tu agente para que haga algo concreto. Aparece en una caja verde.', 'A text you copy and paste to your agent so it does something specific. It appears in a green box.')}
${g('Skill', 'Skill', 'Paquete de instrucciones, y a veces de scripts y recursos, que un agente carga cuando la tarea lo requiere. Es la definición del glosario del libro (pág. 501).', 'A package of instructions, and sometimes scripts and resources, that an agent loads when the task calls for it. This is the definition in the book\'s glossary (p. 501, our translation).')}
${g('Hook', 'Hook', 'Acción que el entorno del agente ejecuta automáticamente cuando ocurre un evento, por ejemplo antes de usar una herramienta o al terminar una tarea. Es la definición del glosario del libro (pág. 494).', 'An action the agent\'s environment runs automatically when an event happens, for example before using a tool or when a task finishes. This is the definition in the book\'s glossary (p. 494, our translation).')}
${g('ADR', 'ADR', 'Registro de una decisión de arquitectura: qué se decidió, por qué y qué se descartó. En el catálogo del equipo hay cuatro, de ámbito empresa: valen para todos los proyectos y tienen candado (un proyecto no puede sustituirlas; solo declarar una excepción con motivo y fecha de caducidad). Los de ámbito proyecto valen solo para el suyo. El catálogo del libro no trae ninguno.', 'A record of an architecture decision: what was decided, why, and what was discarded. The team catalogue holds four, with company scope: they apply to every project and are locked (a project cannot replace them; it can only declare an exception with a reason and an expiry date). Project-scope ones apply only to their own project. The book catalogue has none.')}
${g('Hueco', 'Gap', 'Una capacidad que el catálogo conoce pero para la que no tiene ninguna pieza. No es un error: dice dónde tendrás que decidir tú.', 'A capability the catalogue knows about but has no piece for. It is not a mistake: it tells you where you will have to decide.')}
${g('MCP', 'MCP', 'Model Context Protocol. Una forma estándar de darle herramientas a un agente. El nuestro es local y de solo lectura.', 'Model Context Protocol. A standard way of giving tools to an agent. Ours is local and read-only.')}
${g('Huella', 'Checksum', 'Un código calculado a partir del contenido de un fichero. Sirve para comprobar que lo que descargas es lo que se publicó.', 'A code computed from a file\'s content. It lets you check that what you downloaded is what was published.')}
${g('Catálogo del libro', 'Book catalogue', 'El catálogo general: lo que trae el libro, igual para todo el mundo.', 'The general catalogue: what the book offers, the same for everyone.')}
${g('Catálogo del equipo', 'Team catalogue', 'El catálogo de un equipo concreto. Parte del del libro y se enriquece con lo propio. Es el que consulta tu agente. Hoy tiene todo lo del libro, dos peticiones propias y ocho decisiones (ADR): cuatro de empresa y cuatro de proyecto.', 'A specific team\'s catalogue. It starts from the book\'s and is enriched with its own pieces. It is the one your agent consults. Today it holds everything in the book catalogue, two prompts of its own and eight decisions (ADRs): four of the company and four of the project.')}
${g('Repositorio de conocimiento', 'Knowledge repository', 'Un sitio único donde un equipo guarda lo que ya sabe hacer bien, para reutilizarlo. Este sistema es uno: catálogo, descargas y MCP.', 'A single place where a team keeps what it already knows how to do well, so it can reuse it. This system is one: catalogue, downloads and MCP.')}
${g('Terminal', 'Terminal', 'La ventana en la que escribes una orden y pulsas Intro. La página de agentes explica lo mínimo para usarla.', 'The window where you type a command and press Enter. The agents page explains the minimum you need to use it.')}
${g('Procedimiento editorial', 'Editorial procedure', 'Los pasos para que una mejora entre en el catálogo: alguien la propone, otra persona la revisa y se publica una versión nueva. Existe en una forma mínima, que puedes seguir en una copia del repositorio (es el recorrido 3 de la documentación): aprueba una sola persona, sin esa segunda revisión. El procedimiento completo está en camino.', 'The steps for an improvement to enter the catalogue: someone proposes it, another person reviews it and a new version is published. It exists in a minimal form, which you can follow in a copy of the repository (it is route 3 of the documentation): a single person approves, without that second review. The full procedure is on the way.')}
${g('Instancia propia', 'Your own instance', 'Una copia de este sistema instalada por una empresa para guardar su conocimiento, sin dejar de recibir el catálogo del libro. Todavía no existe.', 'A copy of this system installed by a company to keep its own knowledge while still receiving the book catalogue. It does not exist yet.')}
${g('Observatorio', 'Observatory', 'Una página que enseña qué piezas se usan, cuáles no y dónde aparecen más huecos. Todavía no existe.', 'A page that shows which pieces are used, which are not and where gaps turn up most. It does not exist yet.')}
${g('Relevo entre sesiones', 'Handover between sessions', 'La nota que el agente deja al terminar una sesión para que la siguiente sepa por dónde iba y qué queda pendiente.', 'The note the agent leaves at the end of a session so the next one knows where it was and what is pending.')}
${g('Identificadores', 'Identifiers', 'CAP-0101 es una capacidad; P-038, una petición; S-aclarar, una skill; H-01, un hook. Escribe cualquiera en el buscador del catálogo para abrirlo.', 'CAP-0101 is a capability; P-038, a prompt; S-aclarar, a skill; H-01, a hook. Type any of them into the catalogue search to open it.')}
${g('Versión de una pieza', 'Version of a piece', 'El número que lleva cada pieza (1.0, 2.0): se lo da el libro o, en una pieza propia, el equipo que la aprueba. Sirve para saber si la que tienes copiada es la última.', 'The number each piece carries (1.0, 2.0): given by the book or, for a team\'s own piece, by the team that approves it. It tells you whether the one you copied is the latest.')}
</dl>
${el('h3', 'Palabras que salen en las peticiones', 'Words that appear in the prompts')}
${el('p', 'Las peticiones están escritas para el agente y usan palabras del oficio. No necesitas saberlas para usarlas, pero estas son las que más salen:', 'The prompts are written for the agent and use words of the trade. You do not need to know them to use the prompts, but these are the ones that come up most:', 'class="texto"')}
<dl class="glosario">
${g('Repositorio de código', 'Code repository', 'La carpeta de tu proyecto junto con el historial de sus cambios, normalmente llevado con Git.', 'Your project folder together with the history of its changes, usually kept with Git.')}
${g('Commit', 'Commit', 'Cada vez que se guarda un grupo de cambios en ese historial.', 'Each time a group of changes is saved into that history.')}
${g('CI', 'CI', 'Integración continua: comprobaciones automáticas que se ejecutan cada vez que alguien sube cambios.', 'Continuous integration: automatic checks that run every time someone uploads changes.')}
${g('Regresión', 'Regression', 'Algo que funcionaba y deja de funcionar al cambiar otra cosa.', 'Something that used to work and stops working when something else changes.')}
${g('Caso límite', 'Edge case', 'Una situación en el borde de una regla: el importe cero, la fecha de hoy, el fichero vacío.', 'A situation at the edge of a rule: a zero amount, today\'s date, an empty file.')}
${g('BDD', 'BDD', 'Una manera de escribir ejemplos de cómo debe comportarse la aplicación, con la forma «Dado… Cuando… Entonces…».', 'A way of writing examples of how the application should behave, in the form «Given… When… Then…».')}
${g('Edición', 'Edition', 'Una versión del catálogo ya publicada, con su número (0.4.0) y su huella. Lo publicado con un número no vuelve a cambiar: si el contenido cambia, sale otra edición con otro número. Las anteriores siguen en su dirección.', 'A version of the catalogue that has been published, with its number (0.4.0) and its checksum. What was published under a number never changes again: if the content changes, another edition comes out under another number. Earlier ones stay at their address.')}
${g('Ficha', 'Record', 'Los datos de una pieza además de su texto: título, tipo, capacidades que cubre, versión y de dónde sale.', 'Information about a piece, in addition to its text: title, type, capabilities it covers, version and source.')}
${g('Caso de abuso', 'Abuse case', 'Lo que intentaría alguien que quiere usar mal la aplicación: ver los datos de otro, hacerse pasar por otra persona o dejar a los demás sin poder entrar. Se escribe para comprobar que no lo consigue.', 'What someone who wants to misuse the application would try: seeing someone else\'s data, posing as another person or locking everyone else out. It is written down to check that they do not succeed.')}
${g('Servidor y HTTP', 'Server and HTTP', 'El servidor es el programa que guarda los datos y contesta a la página; HTTP es la manera en que se hablan. Una prueba «por HTTP» le habla al servidor directamente, sin pasar por la pantalla, como haría quien quiere saltársela.', 'The server is the program that stores the data and answers the page; HTTP is how they talk. A test «over HTTP» talks to the server directly, bypassing the screen, as someone trying to get round it would.')}
${g('Sesión', 'Session', 'Lo que recuerda que ya has entrado con tu usuario y tu contraseña, para no pedírtelos en cada paso. Tiene un identificador que no debe poder leer nadie más.', 'What remembers that you have already signed in with your username and password, so you do not have to enter them at every step. It has an identifier that nobody else should be able to read.')}
${g('En claro', 'In plain text', 'Guardado tal cual, de modo que quien abra el fichero lo lee. Una contraseña nunca se guarda en claro.', 'Stored as it is, so whoever opens the file can read it. A password is never stored in plain text.')}
${g('Freno de intentos', 'Attempt limit', 'El límite que impide probar contraseñas sin parar: tras varios fallos, hay que esperar. Puede contar los fallos por cuenta o por la dirección desde la que llegan.', 'The limit that stops someone trying passwords endlessly: after several failures, you have to wait. It can count failed attempts by account or by the address they come from.')}
${g('Proxy', 'Proxy', 'Un intermediario por el que pasan las conexiones de mucha gente antes de llegar al servidor. Visto desde el servidor, todos parecen llegar de la misma dirección.', 'An intermediary that many people\'s connections pass through before reaching the server. Seen from the server, they all seem to come from the same address.')}
${g('Papel y dar de alta', 'Role and account creation', 'El papel es lo que una cuenta puede hacer: ver solo lo suyo o ver lo de todos. Dar de alta es crear una cuenta nueva y dar de baja, quitarla. El dueño de un dato es la cuenta que lo creó.', 'The role is what an account may do: see only its own data or see everyone\'s. Creating an account means adding a new one; deleting an account means removing it. The owner of a piece of data is the account that created it.')}
${g('Cuerpo y dirección de una llamada', 'Body and address of a call', 'Cada vez que la página le pide algo al servidor hace una llamada. La dirección dice qué pide (por ejemplo, el gasto número 12) y el cuerpo lleva los datos que envía. Quien quiere abusar cambia a mano cualquiera de los dos.', 'Each time the page asks the server for something it makes a call. The address says what it asks for (for example, expense number 12) and the body carries the data it sends. Someone trying to abuse it changes either by hand.')}
${g('Funciones internas', 'Internal functions', 'Los trozos de programa del servidor que no se ven desde fuera. Una prueba que los llama directamente no demuestra que la puerta de entrada esté protegida; por eso la pieza pide probar por HTTP.', 'The parts of the server program that cannot be seen from outside. A test that calls them directly does not prove the front door is protected; that is why the piece asks for tests over HTTP.')}
${g('Prueba', 'Test', 'Un programa pequeño que comprueba solo que algo se cumple, por ejemplo que una cuenta no puede leer los gastos de otra. Una prueba vale si falla cuando quitas la protección que vigila; si sigue pasando, no estaba comprobando nada.', 'A small program that checks on its own that something holds, for example that one account cannot read another\'s expenses. A test is worth having if it fails when you remove the protection it watches; if it still passes, it was checking nothing.')}
${g('Base de datos', 'Database', 'Donde el servidor guarda los datos de la aplicación: las cuentas, los gastos, las sesiones. Suele ser un fichero o un programa aparte.', 'Where the server keeps the application\'s data: accounts, expenses, sessions. It is usually a file or a separate program.')}
${g('Dirección de red', 'Network address', 'El número que identifica desde dónde se conecta alguien (la «IP»). No identifica a una persona: toda una oficina puede salir con la misma.', 'The number that identifies where someone connects from (the «IP»). It does not identify a person: a whole office may share one.')}
${g('Registro de consultas', 'Access log', 'La lista que apunta quién miró qué y cuándo. Sirve para poder responder después a «¿quién vio estos datos?».', 'The list that notes who looked at what and when. It lets you answer later «who saw this data?».')}
${g('Escaneo de secretos', 'Secret scan', 'Una revisión automática que busca claves y contraseñas en lo que se va a guardar.', 'An automatic check that looks for keys and passwords in what is about to be saved.')}
</dl>
</details>
</div>
</section>
<section class="seccion seccion--accesos" id="accesos-documentacion">
<div class="envoltorio">
<ul class="accesos">
<li><a href="agentes.html">${el('span', 'Conecta tu agente', 'Connect your agent')}</a></li>
<li><a href="descargas.html">${el('span', 'Descargas', 'Downloads')}</a></li>
<li><a href="arquitectura.html">${el('span', 'Arquitectura de hardMent', 'hardMent architecture')}</a></li>
<li><a href="modelo-3-en-obras.html">${el('span', 'Modelo 3.0 en obras', 'Model 3.0 under construction')}</a></li>
<li><a href="aviso-legal.html">${el('span', 'Aviso legal', 'Legal notice')}</a></li>
</ul>
</div>
</section>`;
  pages.documentacion = documento('documentacion', TX.es['documentacion.titulo'], TX.en['documentacion.titulo'], body, 'documentacion');
}

// ================= VIDEOS =================
{
  empieza('videos', 'Vídeos del proyecto | Conocimiento agéntico', 'Project videos | Agentic knowledge');
  const fila = (v, vEn, et, etEn, pasa, pasaEn, estrena, estrenaEn) => `<tr><td>${el('span', v, vEn)}</td><td>${el('span', et, etEn)}</td><td>${el('span', pasa, pasaEn)}</td><td>${el('span', estrena, estrenaEn)}</td></tr>`;
  const V = Object.fromEntries(EYV.videos.map(v => [v.id, v]));
  const g = V.gastos;
  // El primero es el vídeo corto, que se reproduce en la portada de hardMent. Cada idioma abre su portada, con su versión.
  const INSISTIR = 'https://hardment.com/', INSISTIR_EN = 'https://hardment.com/en/', alt = ['Portada del vídeo: tu agente te entrega una aplicación que funciona. Es solo la planta baja.', 'Title card of the video: your agent hands you an app that works. It’s only the ground floor.'];
  const body = `
<section class="seccion video" id="primero" aria-labelledby="primero-t">
<div class="envoltorio video__rejilla">
<div class="video__texto">
${el('p', 'Empieza por este vídeo · 2 min 14 s', 'Start with this video · 2 min 27 s', 'class="kicker"')}
${el('h1', 'Cuando insistes, la aplicación mejora', 'Keep asking and the app gets better', 'id="primero-t"')}
${el('p', 'Tu agente te entrega una aplicación que funciona, pero le faltan cosas que no sabes que tienes que pedir. El vídeo cuenta cómo encontrarlas con el mapa de valor y qué pasa cuando sigues pidiendo.', 'Your agent delivers an application that works, but it lacks things you do not know you should ask for. The video shows how to find them with the value map and what happens when you keep asking.')}
<p class="caso-destacado__acciones"><a class="boton boton--principal" href="${INSISTIR}" data-destino-en="${INSISTIR_EN}" rel="noopener">${el('span', 'Ver el vídeo', 'Watch the video')}</a> <a class="boton" href="caso.html#valor-medido">${el('span', 'Ver el ejemplo completo', 'See the full example')}</a></p>
</div>
<figure class="video__marco">
<div class="video__pantalla"><img src="recursos/video-insistir-es.webp" data-src-en="recursos/video-insistir-en.webp" width="1280" height="720" decoding="async" alt="${alt[0]}" ${lab(alt[0], alt[1])}><a class="video__play" href="${INSISTIR}" data-destino-en="${INSISTIR_EN}" rel="noopener" tabindex="-1" aria-hidden="true"><span class="video__boton"><span class="video__icono">▶</span>${el('span', 'Ver el vídeo · 2 min', 'Watch the video · 2 min', 'class="video__rotulo"')}</span></a></div>
<figcaption>${el('span', 'Locución sintética a partir de la voz autorizada de Roberto Canales Mora.', 'Synthetic narration using Roberto Canales Mora\'s voice, with his permission.')}</figcaption>
</figure>
</div>
</section>

${bloqueVideo(`${el('p', 'Los tickets de gastos', 'The expense receipts', 'class="kicker"')}
${el('h2', g.titulo[0], g.titulo[1], 'id="video-t"')}
${el('p', g.texto[0], g.texto[1])}
<p><a class="boton boton--principal" href="${URL_PROY}${g.enlace[0]}.html" rel="noopener">${el('span', g.enlace[1], g.enlace[2])}</a></p>`, { es: g.es, en: g.en, img: g.imagen, min: g.minutos[0], alt: [g.titulo[0], g.titulo[1]] })}

<section class="seccion" id="publicados" aria-labelledby="publicados-t">
<div class="envoltorio">
${el('h2', 'Más vídeos para entender el sistema', 'More videos to understand the system', 'id="publicados-t"')}
<ul class="videos-publicados">
${['gobierno', 'claude-code', 'preparado'].map(k => tarjetaVideo(V[k])).join('\n')}
</ul>
${el('p', 'Los vídeos del libro son otra serie, y esa sí está publicada. Cada uno tiene detrás un ejercicio real publicado, y el tercero es la aplicación de gastos pedida «a pelo» y pedida con método: el antecedente directo de esta historia.', 'The book\'s videos are a different series, and that one is published. Each has a real published exercise behind it, and the third compares asking for the expenses app with a bare prompt and asking for it with a method: the direct precursor to this story.', 'class="texto"')}
<p><a class="boton boton--principal" href="https://hardment.com/sdd-videos.html" data-destino-en="https://hardment.com/en/sdd-videos.html" ${EXT}>${el('span', 'Ver todos los vídeos del libro', 'Watch all the book videos')}</a></p>
</div>
</section>

<section class="seccion" id="capitulos" aria-labelledby="capitulos-t">
<div class="envoltorio">
${el('p', 'Serie prevista', 'Planned series', 'class="kicker"')}
${el('h2', 'Los tickets de gastos en seis capítulos', 'Expense receipts in six episodes', 'id="capitulos-t"')}
${el('p', 'Estamos preparando una serie que sigue la aplicación desde el primer encargo hasta que una empresa comparte su propio catálogo. Ya puedes consultar las etapas y los resultados publicados del ejercicio en <a href="caso.html">Ejemplos</a>.', 'We are preparing a series that follows the application from the first request to a company sharing its own catalogue. You can already read the stages and the published results of the exercise in <a href="caso.html">Examples</a>.')}
<details class="respuesta-entera serie-prevista">
<summary>${el('span', 'Consultar el programa de la serie', 'View the planned episodes')}</summary>
<div class="tabla-marco"><table class="video-tabla">
<thead><tr><th scope="col">${el('span', 'Vídeo', 'Video')}</th><th scope="col">${el('span', 'Etapa', 'Stage')}</th><th scope="col">${el('span', 'Qué le pasa a la aplicación', 'What happens to the app')}</th><th scope="col">${el('span', 'Qué parte del sistema estrena', 'What part of the system it introduces')}</th></tr></thead>
<tbody>
${fila('Vídeo 1', 'Video 1', 'Etapas 0 y 1: un encargo, y una persona que quiere hacerlo bien', 'Stages 0 and 1: one request, and a person who wants to do it properly', 'Se pide «guárdame los tickets de gastos» y funciona en una tarde, sin saber lo que falta. Después, una persona con un solo actor usa la petición de arranque.', 'Someone asks «store my expense receipts», and the app works in an afternoon, even though they do not know what is missing. Then, working on an application with a single actor, one person uses the starter prompt.', 'El problema, el catálogo del libro para la persona y el catálogo del equipo para su agente por MCP.', 'The problem, the book catalogue for the person and the team catalogue for their agent through MCP.')}
${fila('Vídeo 2', 'Video 2', 'Etapa 2: la usan más compañeros', 'Stage 2: more colleagues use it', 'Pasa a varios usuarios, con cuentas y permisos. Los tickets llevan datos personales.', 'It becomes a multi-user application, with accounts and permissions. The receipts contain personal data.', 'Buscar por problema, encontrar huecos y ampliar el catálogo: el agente propone una pieza y una persona la aprueba.', 'Searching by problem, finding gaps and extending the catalogue: the agent proposes a piece and a person approves it.')}
${fila('Vídeo 3', 'Video 3', 'Etapa 3: la empresa la adopta', 'Stage 3: the company adopts it', 'Arquitectura fija la norma: Java con Spring Boot, PostgreSQL, entrada con la cuenta corporativa y código por capas. Hay que rehacer la aplicación sin perder lo que hace ni los tickets guardados.', 'The architecture team sets the standard: Java with Spring Boot, PostgreSQL, sign-in with the corporate account and layered code. The application has to be rebuilt without losing what it does or the stored receipts.', 'Decisiones por ámbitos (ADR): lo corporativo se hereda y el proyecto no lo anula en silencio.', 'Decisions by scope (ADR): corporate rules are inherited and the project does not override them silently.')}
${fila('Vídeo 4', 'Video 4', 'Etapa 4: alguien aprueba', 'Stage 4: someone approves', 'Aparece un actor nuevo, quien autoriza el gasto, con su flujo de aprobación y su trazabilidad.', 'A new actor appears, the person who authorises the expense, with an approval flow and traceability.', 'Conocimiento de fuera: buscar, obtener sin ejecutar, analizar, comparar e incorporar solo lo que aporta.', 'Outside knowledge: search, fetch without running, analyse, compare and take in only what adds value.')}
${fila('Vídeo 5', 'Video 5', 'Etapa 5: dos personas desarrollando con agentes', 'Stage 5: two people developing with agents', 'Chocan y tienen que estandarizar: skills comunes, hooks, relevo entre sesiones y un revisor.', 'Their work clashes, so they have to standardise: shared skills, hooks, handover between sessions and a reviewer.', 'El procedimiento editorial completo: alguien mejora una skill, la propone, el administrador la integra y se publica una versión nueva.', 'The full editorial procedure: someone improves a skill and proposes it, the administrator merges it and a new version is published.')}
${fila('Vídeo 6', 'Video 6', 'Etapa 6: la empresa tiene su repositorio', 'Stage 6: the company has its own repository', 'Quiere separar su conocimiento propio del común del libro y ver qué se usa.', 'It wants to keep its own knowledge apart from the book\'s common knowledge and see what gets used.', 'Instancia propia, sincronizar con el catálogo general sin perder lo local, y observatorio.', 'Its own instance, syncing with the general catalogue without losing local work, and an observatory.')}
</tbody></table></div>
${el('p', 'Puedes seguir la historia sin vídeos en la página de <a href="caso.html">El caso</a>. Las palabras nuevas de la tabla (ADR, procedimiento editorial, instancia propia, observatorio) están en el <a href="documentacion.html#glosario">glosario</a>.', 'You can follow the story without videos on the page <a href="caso.html">The case</a>. The new terms in the table (ADR, editorial procedure, own instance, observatory) are in the <a href="documentacion.html#glosario">glossary</a>.', 'class="nota"')}
</details>
<div class="siguiente">
${el('h2', 'Siguiente paso', 'Next step')}
${el('p', 'No hace falta esperar a la serie: abre el <a href="../catalogosdd/">catálogo del libro</a> o <a href="agentes.html">conecta tu agente</a>.', 'You do not need to wait for the series: open the <a href="../catalogosdd/">book catalogue</a> or <a href="agentes.html">connect your agent</a>.')}
</div>
</div>
</section>`;
  pages.videos = documento('videos', TX.es['videos.titulo'], TX.en['videos.titulo'], body, 'videos', CSP_VIDEO);
}

// El ejemplo medido de la aplicación de gastos de casa: las cifras viven en ejemplo-valor.json.
// medidaDeValor() devuelve el resumen en tres pasos, que comparten la portada y la página Ejemplos.
function medidaDeValor() {
  const v = JSON.parse(fs.readFileSync(new URL('./ejemplo-valor.json', import.meta.url), 'utf8'));
  for (const a of ['claude', 'codex']) {
    v.agentes[a].forEach((n, i) => { if (v.plantas.reduce((s, p) => s + p[a][i], 0) !== n) throw new Error(`ejemplo-valor.json: las plantas de ${a} no suman ${n}`); });
    if (v.faltan.reduce((s, f) => s + f[a], 0) !== v.total - v.agentes[a][2]) throw new Error(`ejemplo-valor.json: lo que falta en ${a} no suma`);
  }
  if (v.plantas.reduce((s, p) => s + p.total, 0) !== v.total) throw new Error('ejemplo-valor.json: las plantas no suman el total');
  const barra = (a, n, total) => `<span class="medida medida--${a}"><span class="medida__quien">${a === 'claude' ? 'Claude' : 'Codex'}</span><svg class="medida__via" aria-hidden="true"><rect width="${(100 * n / total).toFixed(1)}%" height="100%"/></svg><b>${n}</b></span>`;
  const dos = (o, i, total) => barra('claude', o.claude[i], total) + barra('codex', o.codex[i], total);
  const paso = (i, t, te, d, de) => `<li>${el('h3', t, te)}${el('p', d, de)}<div class="medidas">${dos(v.agentes, i, v.total)}</div></li>`;
  const pasos = `<ol class="valor-pasos">
${paso(0, 'Sin el catálogo', 'Without the catalogue', 'Pides la aplicación y confías en que el agente acierte. Funciona, pero casi nada de lo que no pediste está resuelto.', 'You ask for the app and trust the agent to get it right. It works, but almost nothing you left unmentioned has been dealt with.')}
${paso(1, 'Con el catálogo', 'With the catalogue', 'El agente te enseña el mapa de valor, te pregunta si quieres completarlo y trabaja sobre lo que falta.', 'The agent shows you the value map, asks whether you want to complete it and works on what is missing.')}
${paso(2, 'Si además insiste un revisor', 'When a reviewer insists too', 'El revisor vuelve a mirar el resultado, señala lo que sigue pendiente y el agente continúa.', 'The reviewer looks at the result again, points out what is still outstanding and the agent carries on.')}
</ol>
${el('p', `Valores conseguidos, de ${v.total}. Un valor cuenta solo si dos revisiones independientes lo dan por conseguido.`, `Values achieved, out of ${v.total}. A value counts only if two independent reviews agree that it has been achieved.`, 'class="valor-nota"')}`;
  return { v, barra, dos, pasos };
}

// El resumen de la portada: lo que se consigue al insistir, con enlace al ejemplo completo.
function insistirEnPortada() {
  const { v, pasos } = medidaDeValor();
  return `<section class="seccion" id="insistir" aria-labelledby="insistir-t">
<div class="envoltorio">
${el('p', 'El valor que recibes', 'The value you get', 'class="kicker"')}
${el('h2', 'Cuando insistes, la aplicación mejora', 'Keep asking and the app gets better', 'id="insistir-t"')}
${el('p', `Pedimos a Claude y a Codex la misma aplicación de gastos de casa. Después comprobamos ${v.total} cosas que conviene que tenga además de funcionar, como avisar si dos personas corrigen a la vez el mismo gasto.`, `We asked Claude and Codex for the same household expenses app. Then we checked ${v.total} things it should have beyond working, such as warning you when two people correct the same expense at once.`, 'class="texto"')}
${pasos}
${el('p', `Es una sola prueba por agente, hecha con la edición ${v.edicion}. En el último paso los revisores tenían más información, así que no toda la subida se debe a insistir.`, `This is a single trial per agent, run with edition ${v.edicion}. In the last step the reviewers had more information, so not all of the increase comes from asking again.`, 'class="valor-nota"')}
<p class="caso-destacado__acciones"><a class="boton boton--principal" href="caso.html#valor-medido">${el('span', 'Ver el ejemplo completo', 'See the full example')}</a></p>
</div>
</section>`;
}

function ejemploDeValor() {
  const { v, barra, dos, pasos } = medidaDeValor();
  const MOMENTOS = [['Sin el catálogo', 'Without the catalogue'], ['Con el catálogo', 'With the catalogue'], ['Si insiste un revisor', 'When a reviewer insists']];
  return `<section class="seccion" id="valor-medido" aria-labelledby="valor-medido-t">
<div class="envoltorio">
${el('p', 'Un ejemplo medido', 'A measured example', 'class="kicker"')}
${el('h2', 'La aplicación de gastos de casa: cuanto más insistes, más valor consigues', 'The household expenses app: the more you ask, the more value you get', 'id="valor-medido-t"')}
<div class="valor-parrafos">
${el('p', `Quien pide una aplicación suele contar lo que quiere ver en pantalla. Casi nunca menciona las copias de seguridad, los permisos o lo que ocurre si dos personas corrigen el mismo dato, porque nadie le ha dicho que tenga que decidirlo. El <a href="mapa-de-activos.html">mapa de valor</a> reúne ${v.total} puntos de este tipo que se pueden comprobar dentro de un proyecto.`, `People asking for an app usually describe what they want to see on screen. They rarely mention backups, permissions or what happens when two people correct the same entry, because nobody has told them there is a decision to make. The <a href="mapa-de-activos.html">value map</a> gathers ${v.total} points of this kind that can be checked within a project.`, 'class="texto"')}
${el('p', 'Para ver cuánto cambia el resultado, Claude y Codex recibieron el mismo encargo: una aplicación para que una pareja apunte los gastos de casa, vea en qué se va el dinero y reciba un aviso al pasarse del presupuesto. Después cargamos el catálogo en la misma carpeta y pedimos que lo usaran.', 'To see how much the result changes, Claude and Codex were given the same request: an app for a couple to record household expenses, see where the money goes and be warned when they go over budget. We then loaded the catalogue into the same folder and asked the agents to use it.', 'class="texto"')}
</div>
${pasos}

${el('h3', 'Un cambio que notas al usarla', 'A change you notice when using it')}
<div class="valor-antes">
<div>${el('p', '<b>Antes.</b> Dos personas corrigen el mismo gasto a la vez. En la aplicación de Claude, el primer cambio se pierde sin que nadie se entere. La de Codex ni siquiera permite corregir un gasto.', '<b>Before.</b> Two people correct the same expense at once. In Claude’s app, the first change is lost and nobody finds out. Codex’s app does not even let you correct an expense.')}</div>
<div>${el('p', '<b>Al terminar.</b> Las dos aplicaciones conservan el primer cambio y avisan a la segunda persona, que puede revisar el dato antes de volver a guardarlo.', '<b>At the end.</b> Both apps keep the first change and warn the second person, who can check the entry before saving again.')}</div>
</div>

${el('h3', 'En qué plantas del mapa mejora', 'Which floors of the map improve', 'id="valor-plantas-t"')}
<div class="valor-plantas" role="region" tabindex="0" aria-labelledby="valor-plantas-t">
<table>
<thead><tr><th scope="col">${el('span', 'Planta', 'Floor')}</th><th scope="col">${el('span', 'Sin el catálogo', 'Without the catalogue')}</th><th scope="col">${el('span', 'Con el catálogo', 'With the catalogue')}</th><th scope="col">${el('span', 'Si insiste un revisor', 'When a reviewer insists')}</th></tr></thead>
<tbody>
${v.plantas.map(p => `<tr><th scope="row">${el('span', `${p.es} <small>(${p.total})</small>`, `${p.en} <small>(${p.total})</small>`)}</th>${[0, 1, 2].map(i => `<td>${el('span', MOMENTOS[i][0], MOMENTOS[i][1], 'class="valor-momento" aria-hidden="true"')}${dos(p, i, p.total)}</td>`).join('')}</tr>`).join('\n')}
</tbody>
</table>
</div>
${el('p', 'No todo sube siempre: en las decisiones, los dos agentes acabaron con menos valores que en el paso anterior. Por eso conviene volver a comprobar lo que ya estaba bien después de cada ronda.', 'The figures do not always rise: both agents ended with fewer values under decisions than at the previous step. That is why it is worth rechecking what was already right after each round.', 'class="texto"')}

${el('h3', 'Por qué no se consiguen todos', 'Why not every value is achieved')}
${el('p', `A Claude le faltaron ${v.total - v.agentes.claude[2]} valores y a Codex, ${v.total - v.agentes.codex[2]}. La causa más frecuente no es técnica. En la prueba, el papel de quien encarga la aplicación lo hacía un programa que solo sabía pedir que se completara todo, así que las decisiones que dependían de una persona quedaron abiertas. En tu proyecto puedes contestarlas.`, `Claude fell ${v.total - v.agentes.claude[2]} values short and Codex ${v.total - v.agentes.codex[2]}. The most common cause is not technical. In the trial, the person commissioning the app was played by a program that could only ask for everything to be completed, so the decisions that needed a person stayed open. In your project, you can answer them.`, 'class="texto"')}
<ul class="valor-faltan">
${v.faltan.map(f => `<li>${el('span', f.es, f.en)}<span class="medidas">${barra('claude', f.claude, 24)}${barra('codex', f.codex, 24)}</span></li>`).join('\n')}
</ul>

${el('h3', 'Lo que cuesta y hasta dónde llega la prueba', 'What it costs and how far the trial goes')}
<div class="valor-parrafos">
${el('p', 'La mejora lleva tiempo. Claude tardó 4 minutos y gastó 0,85 dólares en la versión sin el catálogo. Con el catálogo trabajó 31 minutos y gastó 3,64 dólares; la revisión siguiente llevó 79 minutos y 5,92 dólares. Codex tardó 2, 16 y 45 minutos, y no informa del coste.', 'The improvement takes time. Claude took 4 minutes and spent 0.85 dollars on the version without the catalogue. With the catalogue it worked for 31 minutes and spent 3.64 dollars; the next review took 79 minutes and 5.92 dollars. Codex took 2, 16 and 45 minutes, and does not report the cost.', 'class="texto"')}
${el('p', `Es una prueba de diciembre de 2026 con la edición ${v.edicion} del catálogo y una sola ejecución por agente. En la última comprobación, los revisores disponían de más información que en la anterior, así que no toda esa subida se debe a la revisión. Tómala como una señal de lo que puede pasar, no como una garantía para tu proyecto.`, `This is a trial from December 2026 with edition ${v.edicion} of the catalogue and a single run per agent. In the final check, the reviewers had more information than in the previous one, so the review does not account for all of that rise. Take it as a sign of what can happen, not as a guarantee for your project.`, 'class="texto"')}
${el('p', `La edición 1.0.32 se midió después con Claude Code, en tres aplicaciones más: una de gastos, una de préstamos y una de reservas. Sin el catálogo se entregaron entre 8 y 14 valores de 118, aunque se contestó a todas las preguntas del agente y se le insistió tres veces en que terminara. Con el catálogo, contestando a sus preguntas y con los hooks encendidos, fueron entre 37 y 46. Allí, cuando dos revisiones no coincidían, decidía una tercera, así que esas cifras no se pueden comparar una a una con las de esta página. La petición de inicio de esta edición no se ha medido.`, `Edition 1.0.32 was measured later with Claude Code, on three more applications: one for expenses, one for loans and one for bookings. Without the catalogue, between 8 and 14 of the 118 values were delivered, even though all the agent's questions were answered and it was told three times to finish. With the catalogue, with its questions answered and the hooks switched on, there were between 37 and 46. In that trial a third review decided whenever two disagreed, so those figures cannot be compared one by one with the ones on this page. The starter prompt in this edition has not been measured.`, 'class="texto"')}
</div>
<p class="caso-destacado__acciones">${el('span', '<a class="boton boton--principal" href="mapa-de-activos.html?lang=es#en-un-proyecto">Ver el mapa de esta aplicación</a>', '<a class="boton boton--principal" href="mapa-de-activos.html?lang=en#in-a-project">View this app’s map</a>')} ${el('a', 'Probarlo con la tuya', 'Try it with yours', 'class="boton" href="#probar"')}</p>
</div>
</section>`;
}

// ================= CASO =================
{
  empieza('caso', 'Ejemplos resueltos | Activos agénticos', 'Worked examples | Agentic assets');
  const etapa = (num, t, te, pasa, pasaEn, plantas, sistema, sistemaEn, estado, figura = '') => `<li class="etapa">
<div class="etapa__num" aria-hidden="true">${num}</div>
<div class="etapa__cuerpo">
${el('h3', `Etapa ${num}: ${t}`, `Stage ${num}: ${te}`)}
<p class="etapa__fila"><b>${el('span', 'Qué le pasa a la aplicación', 'What happens to the app')}</b>${el('span', pasa, pasaEn)}</p>
<div class="etapa__fila"><b>${el('span', 'Plantas que se encienden', 'Floors that light up')}</b>
<ul class="plantas">${plantas}</ul></div>
<div class="etapa__fila"><b>${el('span', 'Qué parte del sistema hace falta', 'What part of the system is needed')}</b>
<span class="etapa__sistema">${estado}<span>${el('span', sistema, sistemaEn)}</span></span></div>
${figura}
</div>
</li>`;
  const pl = (...ids) => ids.map(planta).join('');
  const baja = `<li class="dim-base"><a href="../catalogosdd/">${el('span', 'La planta baja: tu aplicación', 'The ground floor: your application')}</a></li>`;
  const body = `
<section class="hero">
<div class="envoltorio">
${el('p', 'Ejemplos', 'Examples', 'class="kicker"')}
${el('h1', 'Ejemplos resueltos', 'Worked examples')}
${el('p', '¿Por dónde empezar? Si es tu primera vez, mira cómo cambia una aplicación de gastos cuando le pides al agente que trabaje con método. Después puedes comparar herramientas o seguir un proyecto que crece hasta convertirse en una aplicación de empresa.', 'Where to start? If this is your first time, see how an expenses application changes when you ask the agent to work with a method. Then you can compare tools or follow a project that grows into a company application.', 'class="entradilla"')}
</div>
</section>

<section class="seccion" id="caso-destacado" aria-labelledby="caso-destacado-t">
<div class="envoltorio">
<div class="caso-destacado">
${el('div', `<img src="recursos/${EYV.destacado.imagen}-es.webp" width="${EYV.destacado.ancho}" height="${EYV.destacado.alto}" loading="lazy" decoding="async" alt="${EYV.destacado.alt[0]}">`, `<img src="recursos/${EYV.destacado.imagen}-en.webp" width="${EYV.destacado.ancho}" height="${EYV.destacado.alto}" loading="lazy" decoding="async" alt="${EYV.destacado.alt[1]}">`, 'class="caso-destacado__imagen"')}
<div class="caso-destacado__texto">
${el('p', 'El caso de los tickets de gastos', 'The expense-receipts case', 'class="kicker"')}
${el('h2', EYV.destacado.titulo[0], EYV.destacado.titulo[1], 'id="caso-destacado-t"')}
${el('p', 'El sistema se cuenta con un ejemplo que sigue creciendo: una aplicación para guardar tickets de gastos. Empieza haciéndola una persona en una tarde y acaba siendo una aplicación de empresa. La aplicación no es lo importante; es la excusa para ver cuándo hace falta cada parte del sistema.', 'The system is explained with an example that keeps growing: an app for storing expense receipts. It starts as something one person builds in an afternoon and ends up as a company application. The app is not the point; it is the excuse to see when each part of the system becomes necessary.')}
<p class="caso-destacado__acciones"><a class="boton boton--principal" href="#etapas">${el('span', 'Ver las siete etapas', 'Explore the seven stages')}</a> ${el('a', 'Ver el ejercicio y los resultados', 'View the exercise and results', `class="boton" href="${URL_PROY}${EYV.destacado.ruta}.html" rel="noopener"`)}</p>
</div>
</div>
</div>
</section>

${ejemploDeValor()}

${EYV.grupos.map(g => `<section class="seccion" id="ejemplos-${g.id}" aria-labelledby="ejemplos-${g.id}-t">
<div class="envoltorio">
${el('h2', g.titulo[0], g.titulo[1], `id="ejemplos-${g.id}-t"`)}
<ul class="tarjetas tarjetas--ejemplos">
${g.ejemplos.map(tarjetaEjemplo).join('\n')}
</ul>
</div>
</section>`).join('\n\n')}

<section class="seccion" id="etapas" aria-labelledby="etapas-t">
<div class="envoltorio">
${el('h2', 'Siete etapas', 'Seven stages', 'id="etapas-t"')}
${el('p', 'Cada etapa dice qué problema aparece, qué plantas del edificio se encienden (cada una enlaza a esa planta) y qué parte del sistema hace falta. La etapa 0 no necesita nada del sistema. En cada una, una marca dice si esa parte del sistema ya está disponible, lo está en parte o está en camino.', 'Each stage says what problem appears, which floors of the building light up (each links to that floor) and which part of the system is needed. Stage 0 needs nothing from the system. On each one, a label says whether that part of the system is available, partly available or on the way.', 'class="texto"')}
<ol class="etapas">
${etapa(0, 'un encargo', 'one request', 'Una persona pide «guárdame los tickets de gastos». En una tarde, funciona.', 'Someone asks «store my expense receipts». In one afternoon, it works.', baja, 'Ninguna todavía. Este es el problema que el sistema quiere hacer visible: la persona no sabe lo que le falta.', 'None yet. This is the problem the system wants to make visible: the person does not know what is missing.', etq('info', 'El problema', 'The problem'), fotograma('seta-tecnologica', 'Plano del vídeo: una seta tecnológica. Arriba, la aplicación que funciona; bajo tierra, raíces que nadie ve: piezas fuera del catálogo, sin directrices y con riesgos técnicos.', 'Frame from the video: a technological mushroom. Above ground, the application that works; underground, roots nobody sees: pieces outside the catalogue, no guidelines and technical risks.', 'Una seta tecnológica: lo que asoma funciona, y por debajo crece lo que nadie ha mirado.', 'A technological mushroom: what shows above ground works, and underneath grows what nobody has looked at.'))}
${etapa(1, 'una persona que quiere hacerlo bien', 'a person who wants to do it properly', 'En esta etapa del ejercicio, una sola persona usaba la aplicación. Empezó con la petición de arranque y consultó el catálogo para averiguar qué le faltaba. Hoy empezaría con la <a href="#probar">petición de inicio</a>, que hace las dos cosas.', 'At this stage of the exercise, one person used the application. They began with a starter prompt and consulted the catalogue to find out what was missing. Today they would begin with the <a href="#probar">start prompt</a>, which does both.', pl('que-se-pide', 'como-se-comprueba'), 'El catálogo del libro para la persona y el catálogo del equipo para su agente, por MCP. El del equipo nace igual al del libro.', 'The book catalogue for the person and the team catalogue for their agent, through MCP. The team catalogue starts out identical to the book catalogue.', OK())}
${etapa(2, 'la usan más compañeros', 'more colleagues use it', 'Pasa a ser multiusuario, con cuentas y permisos. Los tickets llevan datos personales, así que entra la protección de datos.', 'It becomes multi-user, with accounts and permissions. The receipts carry personal data, so data protection comes in.', pl('seguridad', 'como-se-protege'), 'Buscar por problema y encontrar huecos, que ya se puede hacer con el <a href="agentes.html">servidor MCP</a>; y ampliar el catálogo en su forma mínima, que hoy solo existe en el nuestro: el agente propone una pieza y una persona la aprueba. La primera pieza propia del equipo ya está en su catálogo: los casos de abuso del acceso con cuentas. La protección de datos sigue pendiente.', 'Searching by problem and finding gaps, which you can already do with the <a href="agentes.html">MCP server</a>; and extending the catalogue in its simplest form, which today exists only in ours: the agent proposes a piece and a person approves it. The first piece of the team\'s own is already in its catalogue: abuse cases of access with accounts. Data protection is still pending.', PARTE())}
${etapa(3, 'la empresa la adopta', 'the company adopts it', 'Arquitectura fija la norma: Java con Spring Boot, PostgreSQL, entrada con la cuenta corporativa y código por capas. La aplicación que se hizo sin especificar nada no la cumple, y hay que rehacerla sin perder lo que hace ni los tickets guardados.', 'The architecture team sets the standard: Java with Spring Boot, PostgreSQL, sign-in with the corporate account and layered code. The application that was built without specifying anything does not meet it, and it has to be rebuilt without losing what it does or the stored receipts.', pl('como-se-organiza', 'como-se-comprueba', 'seguridad', 'integrar-y-entregar'), `Decisiones por ámbitos (ADR): lo corporativo se hereda y el proyecto no lo anula en silencio. El ejercicio de rehacerla ya está hecho, en tres rondas. Pidiéndolo sin más, el agente conservó los 14 tickets, pero cambió 9 de los 60 comportamientos comprobados sin que nadie lo decidiera. Con método en el mensaje (escribir qué hace hoy, probarla desde fuera, rehacerla hasta que esas pruebas pasen y migrar) y una revisión de quien la usa, cambió 2. Después, el método entró en el catálogo como pieza. Con el mismo mensaje que la primera vez, el agente la encontró por su cuenta, la siguió y también cambió solo 2. Se hizo una ejecución por ronda: es una señal, no una prueba. <a href="${RESUMEN3}" ${EXT}>El resumen, sus límites y todo el registro</a> están publicados.`, `Decisions by scope (ADR): corporate rules are inherited and the project does not override them silently. The rebuilding exercise is done, in three rounds. When simply asked to rebuild it, the agent kept all 14 receipts but changed 9 of the 60 behaviours checked without anyone deciding to make those changes. With a method in the message (write down what it does today, test it from outside, rebuild until those tests pass, then migrate) and a review by someone who uses it, it changed 2. Then the method went into the catalogue as a piece. With the same message as the first time, the agent found it on its own, followed it and also changed only 2. There was one run per round: it is a signal, not proof. <a href="${RESUMEN3}" ${EXT}>The summary, its limits and the full log</a> are published.`, PARTE(), fotograma('setas-departamentos', 'Plano del vídeo: la planta de una empresa dividida en departamentos (comercial, administración, compras, finanzas, recursos humanos y logística), cada uno con su propia seta.', 'Frame from the video: a company floor plan divided into departments (sales, administration, purchasing, finance, human resources and logistics), each with its own mushroom.', 'Cuando la empresa adopta la aplicación, ya no hay una seta sino una por departamento, cada una a su manera. Por eso hacen falta normas comunes.', 'Once the company adopts the application, there is no longer one mushroom but one per department, each done its own way. That is why shared standards are needed.'))}
${etapa(4, 'alguien aprueba', 'someone approves', 'Aparece un actor nuevo, quien autoriza el gasto, con su flujo de aprobación y su trazabilidad.', 'A new actor appears, the person who authorises the expense, with an approval flow and traceability.', pl('que-se-pide', 'como-se-cambia'), 'Conocimiento de fuera: buscar, obtener sin ejecutar, analizar, comparar e incorporar solo lo que aporta.', 'Outside knowledge: search, fetch without running, analyse, compare and take in only what adds value.', CAMINO())}
${etapa(5, 'dos personas desarrollando con agentes', 'two people developing with agents', 'Chocan y tienen que estandarizar: skills comunes, hooks, relevo entre sesiones y un revisor.', 'Their work clashes, so they have to standardise: shared skills, hooks, handover between sessions and a reviewer.', pl('como-trabaja-el-agente', 'coste-y-aprendizaje'), 'El procedimiento editorial completo: alguien mejora una skill, la propone, el administrador la integra y se publica una versión nueva.', 'The full editorial procedure: someone improves a skill and proposes it, the administrator merges it and a new version is published.', PARTE())}
${etapa(6, 'la empresa tiene su repositorio', 'the company has its own repository', 'Quiere separar su conocimiento propio del común del libro y ver qué se usa.', 'It wants to keep its own knowledge apart from the book\'s common knowledge and see what gets used.', pl('conocimiento-entre-proyectos'), 'Instancia propia, sincronizar con el catálogo general sin perder lo local, y observatorio.', 'Its own instance, syncing with the general catalogue without losing local work, and an observatory.', CAMINO())}
</ol>
${el('p', 'El catálogo del equipo ya tiene su primera pieza propia, que salió de la etapa 2, y las cuatro decisiones de empresa de la etapa 3. La etapa 3 deja además la petición para rehacer una aplicación sin perder lo que hace y cuatro ADR de proyecto. En cada etapa irá ganando algo más, y se verá en <a href="equipo/">su página</a>.', 'The team catalogue already has the first piece of its own, which came out of stage 2, and the four company decisions of stage 3. Stage 3 also leaves the prompt for rebuilding an application without losing what it does and four project ADRs. At each stage it will gain something more, and you will see it on <a href="equipo/">its page</a>.', 'class="nota"')}
${el('p', 'Los registros de cada etapa (lo que se pidió, lo que respondió el agente, cómo se midió y la aplicación tal como quedó) están en un repositorio público. Qué hay en él y cómo repetir una comprobación, en <a href="index.html#repo-ejemplo">Los dos repositorios públicos</a>.', 'The records of every stage (what was asked, what the agent replied, how it was measured and the app as it was left) are in a public repository. What it holds and how to repeat a check are in <a href="index.html#repo-ejemplo">The two public repositories</a>.', 'class="nota"')}
<div class="siguiente">
${el('h2', `Cómo probarlo con tu aplicación`, `Try it with your own application`, 'id="probar"')}
${el('p', `Abre la carpeta en tu agente y pega la <a href="../catalogosdd/arranque/">Petición de inicio (P-142)</a>. Si está vacía, describe qué gastos quieres registrar. Si ya puedes guardar tickets, el agente sigue desde ahí y te propone mejoras. Puedes elegir todas, algunas o ninguna.`, `Open the folder in your agent and paste the <a href="../catalogosdd/arranque/">starter prompt (P-142)</a>. If it is empty, describe which expenses you want to record. If you can already save receipts, the agent carries on from there and suggests improvements. You can choose all, some or none of them.`)}
${el('p', `Por ejemplo, si eliges <a href="mapa-de-activos.html#V-095">comprobar las copias (V-095)</a>, pide que restaure los tickets en una carpeta aparte, compruebe los importes y registre otro gasto. Así sabrás si puedes seguir trabajando después de una restauración. En <code>docs/value-map.html</code> podrás consultar la prueba. Mira <a href="mapa-de-activos.html?lang=es#en-un-proyecto">el antes y el ahora de un proyecto</a> o explora el <a href="equipo/">catálogo del equipo de ejemplo</a>.`, `For example, if you choose to <a href="mapa-de-activos.html#V-095">check your backups (V-095)</a>, ask the agent to restore the receipts in a separate folder, check the amounts and record another expense. That tells you whether you can carry on working after a restore. Look up the evidence in <code>docs/value-map.html</code>. See <a href="mapa-de-activos.html?lang=en#in-a-project">a project before and after the review</a> or explore the <a href="equipo/">example team catalogue</a>.`, '', 'caso.copia')}
</div>
</div>
</section>
<section class="seccion" id="equipo-ejemplo" aria-labelledby="equipo-ejemplo-t">
<div class="envoltorio">
${el('h2', 'Cómo evoluciona el catálogo en el equipo de ejemplo', 'How the catalogue evolves in the example team', 'id="equipo-ejemplo-t"')}
<ul class="tarjetas">
${tarjeta('equipo', 'Evolución del catálogo en el equipo de ejemplo', 'How the catalogue evolves in the example team', OK(), 'Es el catálogo que crece: el de un equipo que hace suyo el del libro, y el que consulta tu agente. Tiene todo lo del libro y lo que ha aprobado el equipo del ejemplo: dos peticiones, dos skills adaptadas y nueve decisiones de arquitectura (ADR), una de ellas una excepción con fecha de caducidad. Nada entra sin que lo apruebe una persona.', 'This is the catalogue that grows: the one a team builds from the book\'s, and the one your agent consults. It holds everything in the book catalogue plus what the example team has approved: two prompts, two adapted skills and nine architecture decisions (ADRs), one of them an exception with an expiry date. Nothing goes in until a person approves it.', 'equipo/', 'Abrir el catálogo del ejemplo', 'Open the example catalogue')}
</ul>
<ul class="cats">
${entrada('equipo', 'equipo', 'Equipo de ejemplo · versión y huella', 'Example team · version and checksum', 'Todo el catálogo del libro, más lo que ha aprobado el equipo de ejemplo. Es el que consulta tu agente.', 'Everything in the book catalogue, plus what the example team has approved. It is the one your agent reads.', 'equipo/', 'Abrir el catálogo del ejemplo', 'Open the example catalogue')}
</ul>
</div>
</section>`;
  pages.caso = documento('caso', TX.es['caso.titulo'], TX.en['caso.titulo'], body, 'caso');
}

// ================= AVISO LEGAL =================
{
  empieza('aviso', 'Aviso legal del material gratuito | Conocimiento agéntico', 'Legal notice for the free material | Agentic knowledge');
  const body = `
<section class="hero">
<div class="envoltorio">
${el('p', 'Aviso legal', 'Legal notice', 'class="kicker"')}
${el('h1', AVISO_ES.titulo, AVISO_EN.titulo)}
${el('p', AVISO_ES.version, AVISO_EN.version, 'class="entradilla"')}
${el('p', NOPROD_ES, NOPROD_EN, 'class="experimental"', 'comun.noProduccion')}
</div>
</section>

<section class="seccion aviso-texto" aria-label="Texto del aviso" data-t-label="${reg('Texto del aviso', 'Text of the notice')}">
<div class="envoltorio texto-legal">
${el('div', AVISO_ES.cuerpo, AVISO_EN.cuerpo, '', 'aviso.cuerpo')}
${el('p', 'El mismo texto, en Markdown, está en los repositorios (<a href="https://github.com/rcanalescoder/conocimiento-agentico/blob/main/AVISO-LEGAL.md" rel="noopener">AVISO-LEGAL.md</a> y <a href="https://github.com/rcanalescoder/conocimiento-agentico/blob/main/LEGAL-NOTICE.md" rel="noopener">LEGAL-NOTICE.md</a>) y dentro de cada paquete de descarga.', 'The same text, in Markdown, is in the repositories (<a href="https://github.com/rcanalescoder/conocimiento-agentico/blob/main/LEGAL-NOTICE.md" rel="noopener">LEGAL-NOTICE.md</a> and the Spanish original, <a href="https://github.com/rcanalescoder/conocimiento-agentico/blob/main/AVISO-LEGAL.md" rel="noopener">AVISO-LEGAL.md</a>) and inside every download package.', 'class="nota"')}
</div>
</section>`;
  pages.aviso = documento('aviso', TX.es['aviso.titulo'], TX.en['aviso.titulo'], body, 'aviso');
}


// ================= ARQUITECTURA DE HARDMENT =================
// Los ADR de organización salen de docs/arquitectura/adr/ (castellano) y docs/arquitectura/adr/en/ (inglés): aquí no se escribe
// ninguno a mano. Los grupos, el nombre corto, el resumen llano y la posición en el mapa salen de web/herramientas/arquitectura/pagina.json
// (propuesta de Codex del 23/12/2026, docs/propuestas/pagina-arquitectura/). web/sistema/comprobar.mjs vuelve a leer los mismos ficheros
// y falla si la página no coincide.
{
  const { adrs, errores } = leerTodos();
  if (errores.length) throw new Error('[arquitectura] los ADR fuente no cumplen:\n  ' + errores.join('\n  '));
  // La casilla de ADR de la portada del catálogo cuenta estas decisiones y dice en qué estado están: sale de aquí.
  fs.writeFileSync(new URL('../edificio/decisiones-datos.js', import.meta.url), '// Generado por web/herramientas/generar-sistema.mjs desde docs/arquitectura/adr/. No se edita a mano.\nwindow.DECISIONES = '
    + JSON.stringify({ total: adrs.length, propuestas: adrs.filter(a => a.es.cab.status === 'proposed').length }) + ';\n');
  const PAG = JSON.parse(fs.readFileSync(new URL('./arquitectura/pagina.json', import.meta.url), 'utf8'));
  const porId = Object.fromEntries(adrs.map(a => [a.id, a]));
  {
    const agrupados = PAG.grupos.flatMap(g => g.adrs);
    const faltan = adrs.map(a => a.id).filter(id => !agrupados.includes(id) || !PAG.adrs[id]);
    const sobran = agrupados.filter(id => !porId[id]);
    if (faltan.length || sobran.length || new Set(agrupados).size !== agrupados.length) throw new Error(`[arquitectura] pagina.json no cubre los ADR fuente una sola vez (faltan: ${faltan.join(', ') || '—'}; sobran: ${sobran.join(', ') || '—'})`);
  }
  empieza('arquitectura', 'Arquitectura de hardMent | Conocimiento agéntico', 'hardMent architecture | Agentic knowledge');
  const OBLIG = { mandatory: ['obligatoria', 'mandatory'], recommended: ['recomendada', 'recommended'] };
  const n = adrs.length;
  const numeroEs = { 12: 'doce', 13: 'trece' }[n] || String(n);
  for (const a of ANCLAS) reg(TITULOS.es[a], TITULOS.en[a], `arquitectura.sec.${a}`);
  const clave = (a, parte) => `arquitectura.adr${a.numero}.${parte}`;
  const idDe = (cita) => cita.replace(/^[a-z/-]+:/, '');
  const enlaceAdr = (id) => `<a href="#adr-${id.slice(-3)}">${id}</a>`;
  // Relaciones declaradas en la cabecera: [desde, hasta, tipo], con la cita resuelta al identificador.
  const relaciones = adrs.flatMap(a => [...a.es.cab.refines.map(c => [a.id, idDe(c), 'refines']), ...a.es.cab['depends-on'].map(c => [a.id, idDe(c), 'depends-on'])]);
  const ratificadas = adrs.filter(a => a.es.cab.status === 'ratified');
  const sinExcepciones = adrs.every(a => !a.es.cab.authority.length);
  const estadoDe = (c) => c.status === 'ratified'
    ? ['Ratificada por ' + c['ratified-by'] + ' el ' + c['ratified-at'].split('-').reverse().join('/') + '.', 'Ratified by ' + c['ratified-by'] + ' on ' + c['ratified-at'] + '.']
    : ['Propuesta, pendiente de ratificar.', 'Proposed, awaiting ratification.'];

  // ---- Dibujo 2: el mapa de las decisiones (posiciones en pagina.json; las relaciones, de las cabeceras) ----
  const svgMapa = () => {
    const W = 186, H = 58, PASO_X = 206, PASO_Y = 92, X0 = 8, Y0 = 34;
    const conRelacion = new Set(relaciones.flatMap(([d, h]) => [d, h]));
    const sueltos = adrs.map(a => a.id).filter(id => !conRelacion.has(id));
    const pos = {};
    for (const [id, [col, fila]] of Object.entries(PAG.mapa)) pos[id] = [X0 + col * PASO_X, Y0 + fila * PASO_Y];
    const filaSueltos = Math.max(...Object.values(PAG.mapa).map(([, f]) => f)) + 1.35;
    sueltos.forEach((id, i) => { pos[id] = [X0 + i * PASO_X, Y0 + filaSueltos * PASO_Y]; });
    for (const id of conRelacion) if (!pos[id]) throw new Error(`[arquitectura] ${id} tiene relaciones y no tiene sitio en el mapa (pagina.json, «mapa»)`);
    const centro = (id) => [pos[id][0] + W / 2, pos[id][1] + H / 2];
    // punto del borde del rectángulo de `id` en la dirección del otro centro
    const borde = (id, [ox, oy]) => { const [cx, cy] = centro(id); const dx = ox - cx, dy = oy - cy; const k = 1 / Math.max(Math.abs(dx) / (W / 2), Math.abs(dy) / (H / 2)); return [cx + dx * k, cy + dy * k]; };
    const partir = (t) => { if (t.length <= 24) return [t]; const ps = t.split(' '); let mejor = 1, dif = 1e9; for (let i = 1; i < ps.length; i++) { const d = Math.abs(ps.slice(0, i).join(' ').length - ps.slice(i).join(' ').length); if (d < dif) { dif = d; mejor = i; } } return [ps.slice(0, mejor).join(' '), ps.slice(mejor).join(' ')]; };
    let s = '<defs><marker id="punta-m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="punta" d="M0 0 L10 5 L0 10 z"/></marker></defs>';
    for (const [d, h, tipo] of relaciones) {
      const [x1, y1] = borde(d, centro(h)), [x2, y2] = borde(h, centro(d));
      s += `<line class="rel rel--${tipo}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" marker-end="url(#punta-m)"/>`;
    }
    const ySueltos = Y0 + filaSueltos * PASO_Y - 14;
    s += `<text class="t-peq" x="${X0}" y="${ySueltos}" data-t="${reg('Sin relaciones declaradas con otras decisiones', 'No declared links to other decisions')}">Sin relaciones declaradas con otras decisiones</text>`;
    for (const a of adrs) {
      const [x, y] = pos[a.id], c = PAG.adrs[a.id].corto;
      const lineasEs = partir(c[0]), lineasEn = partir(c[1]);
      const cls = a.es.cab.obligation === 'mandatory' ? 'nodo' : 'nodo nodo--recomendada';
      s += `<a href="#adr-${a.numero}" class="${cls}" data-adr-nodo="${a.id}"><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="8"/>
<text x="${x + 12}" y="${y + 21}">${a.id}</text>`;
      // el nombre corto: una o dos líneas, cada idioma partido donde le toca (una línea que solo existe en un idioma queda vacía en el otro)
      for (let i = 0; i < Math.max(lineasEs.length, lineasEn.length); i++) s += `<text class="t-peq" x="${x + 12}" y="${y + 38 + i * 14}" data-t="${reg(lineasEs[i] || '', lineasEn[i] || '', `arquitectura.mapa.${a.numero}.${i}`)}">${lineasEs[i] || ''}</text>`;
      s += '</a>';
    }
    const ancho = X0 * 2 + 4 * PASO_X + W, alto = Y0 + filaSueltos * PASO_Y + H + 8;
    for (const r of PAG.rotulosMapa) s += `<text class="rotulo-grupo" x="${X0 + r.columna * PASO_X}" y="18" data-t="${reg(r.texto[0], r.texto[1])}">${r.texto[0]}</text>`;
    return `<svg class="dibujo dibujo--mapa" viewBox="0 0 ${ancho} ${alto.toFixed(0)}" role="group" ${lab(`Mapa de las ${n} decisiones: las flechas continuas van de una decisión a la que concreta y las discontinuas a la que presupone.`, `Map of the ${n} decisions: solid arrows go from a decision to the one it refines, dashed arrows to the one it relies on.`)}>${s}</svg>`;
  };

  // ---- Las fichas ----
  const relLinea = (a) => {
    const salen = relaciones.filter(([d]) => d === a.id), entran = relaciones.filter(([, h]) => h === a.id);
    const partes = [];
    const lista = (ids) => ids.map(enlaceAdr).join(', ');
    const tr = (tipo, es, en, ids) => ids.length ? `<li>${el('span', es, en, '', `arquitectura.rel.${tipo}`)} ${lista(ids)}</li>` : '';
    partes.push(tr('refines', 'Concreta', 'Refines', salen.filter(r => r[2] === 'refines').map(r => r[1])));
    partes.push(tr('depends-on', 'Presupone', 'Relies on', salen.filter(r => r[2] === 'depends-on').map(r => r[1])));
    const ref = entran.filter(r => r[2] === 'refines').map(r => r[0]), pre = entran.filter(r => r[2] === 'depends-on').map(r => r[0]);
    partes.push(ref.length > 1 ? tr('refinadas', 'La concretan', 'Refined by', ref) : tr('refinada', 'La concreta', 'Refined by', ref));
    partes.push(pre.length > 1 ? tr('presupuestas', 'La presuponen', 'Relied on by', pre) : tr('presupuesta', 'La presupone', 'Relied on by', pre));
    const t = partes.join('');
    return t ? `<ul class="adr-rel">${t}</ul>` : '';
  };
  reg('Contexto, opciones y cómo se comprueba', 'Context, options and how it is checked', 'arquitectura.verFicha');
  reg('obligatoria', 'mandatory', 'arquitectura.dato.etq.mandatory');
  reg('recomendada', 'recommended', 'arquitectura.dato.etq.recommended');
  reg('propuesta', 'proposed', 'arquitectura.dato.etq.propuesta');
  // Una norma con obligaciones las enseña a la vista: cuándo actúa cada barrera y, debajo, qué se exige y quién lo nota.
  // Las obligaciones salen de la tabla de «Cómo se comprueba» del propio ADR; los cuatro momentos, de pagina.json.
  const normaHtml = (a) => {
    const es = obligacionesDe(a.es.secciones.comprobacion), en = obligacionesDe(a.en.secciones.comprobacion), P = PAG.adrs[a.id];
    if (!es.length) return '';
    if (es.length !== en.length || es.some((o, i) => o.numero !== en[i].numero)) throw new Error(`[arquitectura] ${a.id}: la tabla de obligaciones no es la misma en castellano y en inglés`);
    const momentos = (P.momentos ?? []).map(m => `<li class="barrera barrera--${m.tipo}">${el('strong', m.cuando[0], m.cuando[1])}${el('span', m.que[0], m.que[1])}${el('em', m.fuerza[0], m.fuerza[1])}</li>`).join('\n');
    const filas = es.map((o, i) => [o, en[i]]).filter(([o]) => o.numero).map(([o, e]) => `<li data-obligacion-num="${o.numero}"><b>${o.numero}</b>${el('span', enLinea(o.obligacion), enLinea(e.obligacion))}${el('span', enLinea(o.quien), enLinea(e.quien), 'class="norma__quien"')}</li>`).join('\n');
    return `<div class="norma" data-norma="${a.id}">
${momentos ? `<ol class="barreras">\n${momentos}\n</ol>` : ''}
<div class="norma__cabeza">${el('span', 'Qué se exige', 'What is required')}${el('span', 'Quién lo nota', 'Who notices')}</div>
<ul class="norma__lista">
${filas}
</ul>
</div>`;
  };
  // El número de una decisión integrada en otra se conserva como ancla, para que un enlace antiguo lleve al sitio bueno.
  const integradasEn = (id) => Object.entries(PAG.integradas ?? {}).filter(([, h]) => h === id).map(([v]) => `<p class="adr-integrada" id="adr-${v.slice(-3)}">${el('span', `${v} forma parte ahora de ${id}.`, `${v} is now part of ${id}.`)}</p>`).join('\n');
  const fichaHtml = (a) => {
    const c = a.es.cab, k = p => clave(a, p), P = PAG.adrs[a.id];
    reg(`${a.id} · ${a.es.titulo}`, `${a.id} · ${a.en.titulo}`, k('titulo'));
    reg(enLinea(P.resumen[0]), enLinea(P.resumen[1]), k('resumen'));
    const est = estadoDe(c);
    const secs = ANCLAS.map(an => `<div class="adr-apartado" data-seccion="${an}">
<h5 data-t="arquitectura.sec.${an}">${TITULOS.es[an]}</h5>
${el('div', htmlBloques(a.es.secciones[an]), htmlBloques(a.en.secciones[an]), '', k(an))}
</div>`).join('\n');
    return `<article class="adr-ficha${c.obligation === 'mandatory' ? '' : ' adr-ficha--recomendada'}" id="adr-${a.numero}" data-adr="${a.id}">
<div class="adr-ficha__cabeza"><span class="adr-ficha__etiquetas"><span class="etiqueta ${c.obligation === 'mandatory' ? 'etiqueta--ok' : 'etiqueta--camino'}" data-t="arquitectura.dato.etq.${c.obligation}" data-obligacion="${c.obligation}">${OBLIG[c.obligation][0]}</span>${c.status === 'ratified' ? '' : ' <span class="etiqueta etiqueta--info" data-t="arquitectura.dato.etq.propuesta">propuesta</span>'}</span>
<h4 data-t="${k('titulo')}">${a.id} · ${a.es.titulo}</h4></div>
<p class="adr-ficha__resumen" data-t="${k('resumen')}">${enLinea(P.resumen[0])}</p>
${normaHtml(a)}
${integradasEn(a.id)}
${relLinea(a)}
<details class="adr-detalle">
<summary data-t="arquitectura.verFicha">Contexto, opciones y cómo se comprueba</summary>
${secs}
${el('p', est[0], est[1], 'class="adr-estado"', k('estado'))}
</details>
</article>`;
  };
  const grupoHtml = (g) => `<div class="adr-grupo" id="grupo-${g.id}">
${el('h3', g.titulo[0], g.titulo[1], '', `arquitectura.grupo.${g.id}`)}
${g.adrs.map(id => fichaHtml(porId[id])).join('\n')}
</div>`;

  const estadoGeneral = ratificadas.length === n
    ? [`Las ${numeroEs} están ratificadas por ${ratificadas[0].es.cab['ratified-by']}.`, `All ${n} are ratified by ${ratificadas[0].es.cab['ratified-by']}.`]
    : ratificadas.length === 0
      ? [`Las ${numeroEs} están escritas con los nombres del modelo 3.0 y pendientes de que su responsable las ratifique; cada ficha dice su estado.`, `All ${n} are written with the names of model 3.0 and are waiting for their owner to ratify them; each record shows its status.`]
      : [`${ratificadas.length} de las ${numeroEs} están ratificadas y el resto está pendiente; cada ficha dice su estado.`, `${ratificadas.length} of the ${n} are ratified and the rest are pending; each record shows its status.`];

  const body = `
<section class="hero">
<div class="envoltorio">
<div class="hero__rejilla">
<div>
${el('p', 'Arquitectura de hardMent', 'hardMent architecture', 'class="kicker"')}
${el('h1', 'Qué hereda tu proyecto y qué decides tú', 'What your project inherits and what you decide')}
${el('p', 'Imagina que tu equipo adapta una petición del catálogo. ¿La usa solo en este proyecto? ¿Puede compartirla? ¿Y qué ocurre si contradice una regla de la empresa?', 'Imagine your team adapts a prompt from the catalogue. Is it just for this project? Can you share it? What if it conflicts with a company rule?', 'class="entradilla"')}
${el('p', 'El <strong>libro</strong> aporta un catálogo de partida. La <strong>empresa</strong> añade sus reglas y el <strong>equipo</strong> incorpora las mejoras que ha aprobado. En el <strong>proyecto</strong> eliges qué usar y lo adaptas a tu caso. Si funciona, puedes proponer la mejora al equipo.', 'The <strong>book</strong> provides a starting catalogue. The <strong>company</strong> adds its rules and the <strong>team</strong> includes improvements it has approved. In the <strong>project</strong> you select and adapt what you need. If it works, you can propose the improvement to your team.')}
<ul class="indice">
<li>${el('a','Quién decide','Who decides','href="#niveles"')}</li>
<li>${el('a','Ejemplo de gastos','Expense example','href="#ejemplo"')}</li>
<li>${el('a',`Consultar los ${n} ADR`,`Browse all ${n} ADRs`,'href="#decisiones"')}</li>
</ul>
</div>
${fotograma('capas', 'Las capas del catálogo. Desde abajo, libro, empresa, equipo y proyecto.', 'Catalogue layers. From the bottom up, book, company, team and project.', 'Cada equipo puede añadir sus propias piezas sin modificar el catálogo del libro.', 'Teams can add their own assets without changing the book catalogue.')}
</div>
${tiposDeActivo()}
</div>
</section>
<section class="seccion" id="niveles" aria-labelledby="niveles-t">
<div class="envoltorio">
${el('h2','Quién puede aprobar una decisión','Who can approve a decision','id="niveles-t"')}
${el('p', 'Las capas indican de dónde viene una pieza. Para saber quién puede cambiar una regla, mira el alcance de la decisión de arquitectura (ADR). Un agente puede proponerla. Solo puede aprobarla una persona con autoridad en ese nivel.', 'The layers show where an asset comes from. To find out who can change a rule, look at the scope of its architecture decision record (ADR). An agent can propose it. A person with authority at that level must approve it.')}
<ol class="decision-niveles">
<li>
${el('h3','Organización','Organisation')}
${el('p','Fija las reglas para los proyectos a los que afectan. Las ratifica quien tiene autoridad en la empresa.','Sets rules for the projects they apply to. Someone with company authority ratifies them.')}
${el('p','<strong>En la empresa de Ana</strong> todos entran con su cuenta corporativa. El servicio de identidad indica qué permisos tienen.','<strong>At Ana’s company</strong> everyone signs in with a company account. The identity service provides permissions.')}
</li>
<li>
${el('h3','Perfil <small>Opcional</small>','Profile <small>Optional</small>')}
${el('p','Concreta la regla para un tipo de proyecto. Lo ratifica la persona autorizada para ese perfil.','Refines the rule for a type of project. The person responsible for that profile ratifies it.')}
${el('p','<strong>En una aplicación web</strong>, si Ana abre un ticket sin identificarse, la aplicación la lleva a la pantalla de acceso de la empresa.','<strong>In a web application</strong>, if Ana opens a receipt before signing in, the app takes her to the company sign-in page.')}
</li>
<li>
${el('h3','Proyecto','Project')}
${el('p','Aplica las reglas heredadas y decide lo propio. Ratifica quien tiene autoridad en el proyecto.','Applies the inherited rules and makes local decisions. Someone with project authority ratifies them.')}
${el('p','<strong>En la aplicación de gastos</strong>, después de identificarse, Ana vuelve al ticket solo si tiene permiso para verlo.','<strong>In the expenses app</strong>, Ana returns to the receipt after signing in only if she has permission to view it.')}
</li>
</ol>
${el('p','Si no hay perfil, el proyecto hereda directamente las decisiones de la organización. En este ejemplo, el perfil web es ilustrativo.','Without a profile, the project inherits the organisation’s decisions directly. The web profile here is illustrative.')}
${el('h3','¿Hay que cumplirla siempre?', 'Must you always follow it?')}
<dl class="obligacion">
<div><dt>${el('span', 'Obligatoria', 'Mandatory')}</dt><dd>${el('span', 'El proyecto tiene que cumplirla cuando le afecta. Solo puede apartarse si la decisión admite excepciones y quien tiene autoridad para concederlas aprueba una.', 'The project must follow it when it applies. It can only depart from it if the decision allows exceptions and someone with the authority to grant them approves one.')}</dd></div>
<div><dt>${el('span', 'Recomendada', 'Recommended')}</dt><dd>${el('span', 'El proyecto puede elegir otra solución sin pedir una excepción.', 'The project may choose another solution without asking for an exception.')}</dd></div>
</dl>
${el('p', 'La ficha también indica si la decisión está propuesta o ratificada. Una propuesta puede describir una futura obligación. Para que entre en vigor tiene que aprobarla la persona autorizada.', 'The record also tells you whether a decision is proposed or ratified. A proposal may describe a future obligation. It takes effect once the authorised person approves it.')}
</div>
</section>

<section class="seccion seccion--banda" id="ejemplo" aria-labelledby="ejemplo-t">
<div class="envoltorio">
${el('h2', '¿Puede Ana aprobar los gastos de Luis?', 'Can Ana approve Luis’s expenses?', 'id="ejemplo-t"')}
${el('p', 'Luis depende directamente de Ana. La aplicación necesita saberlo para dejarle aprobar sus tickets. El servicio de identidad aún no facilita ese dato. El equipo quiere guardar una lista propia de responsables.', 'Luis reports directly to Ana. The app needs that information to let her approve his receipts. The identity service does not yet supply it. The team wants to keep its own list of managers.')}
${el('p', 'La obligación 3.4 de <a href="equipo/#/p/EQ-ADR-003">EQ-ADR-003</a> exige que los permisos salgan de los roles que envía el servicio de identidad en el token de acceso. La lista local exige una excepción. Estas fichas con prefijo EQ pertenecen al equipo de ejemplo. Más abajo encontrarás las <a href="#decisiones">decisiones de hardMent</a>.', 'Obligation 3.4 of <a href="equipo/#/p/EQ-ADR-003">EQ-ADR-003</a> requires permissions to come from the roles in the access token issued by the identity service. A local list requires an exception. The EQ records belong to the example team. The <a href="#decisiones">hardMent decisions</a> appear below.')}
<div class="tabla-marco"><table class="ejemplo-tabla">
<thead><tr><th scope="col">${el('span', 'Relación', 'Link')}</th><th scope="col">${el('span', 'Qué significa en este ejemplo', 'What it means in this example')}</th></tr></thead>
<tbody>
<tr><th scope="row">${el('span', '<span class="marca marca--concreta"></span>Concreta', '<span class="marca marca--concreta"></span>Refines')}</th><td>${el('span', 'El proyecto decide cómo recuperar el ticket que Ana estaba mirando después de identificarse.', 'The project decides how to bring back the receipt Ana was looking at after she signs in.')}</td></tr>
<tr><th scope="row">${el('span', '<span class="marca marca--presupone"></span>Presupone', '<span class="marca marca--presupone"></span>Relies on')}</th><td>${el('span', 'Para saber qué gastos puede ver Ana, la aplicación cuenta con que la empresa le comunique sus permisos.', 'To know which expenses Ana may see, the application counts on the company telling it her permissions.')}</td></tr>
<tr><th scope="row">${el('span', '<span class="marca marca--aparta"></span>Se aparta', '<span class="marca marca--aparta"></span>Departs from')}</th><td>${el('span', 'El servicio de identidad todavía no sabe que Luis depende de Ana, y poder ver un gasto no basta para aprobarlo. La aplicación necesita guardar por su cuenta, de forma temporal, quién aprueba los gastos de quién, y eso choca con la obligación 3.4.', 'The identity service does not yet know that Luis reports to Ana, and being able to see an expense is not enough to approve it. The application needs to keep, for a while and on its own, who approves whose expenses, and that clashes with obligation 3.4.')}</td></tr>
</tbody></table></div>
<div class="ejemplo-excepcion">
<aside class="excepcion" aria-labelledby="excepcion-t">
${el('h3', 'Excepción temporal: aprobación de gastos', 'Temporary exception: approving expenses', 'id="excepcion-t"')}
<dl>
<div><dt>${el('span', 'Decisión afectada', 'Decision affected')}</dt><dd>${el('span', 'EQ-ADR-003, obligación 3.4 (los permisos salen de los roles del token).', 'EQ-ADR-003, obligation 3.4 (permissions come from the roles in the token).')}</dd></div>
<div><dt>${el('span', 'Motivo', 'Reason')}</dt><dd>${el('span', 'El servicio corporativo todavía no da la relación entre responsables y empleados.', 'The corporate service does not yet provide who reports to whom.')}</dd></div>
<div><dt>${el('span', 'Alcance', 'Scope')}</dt><dd>${el('span', 'Solo la aplicación de gastos, y solo para aprobar o rechazar los tickets de las personas asignadas directamente.', 'Only the expenses application, and only to approve or reject the receipts of the people directly assigned.')}</dd></div>
<div><dt>${el('span', 'Aprobada por', 'Approved by')}</dt><dd>${el('span', 'Roberto Canales Mora, con autoridad para aprobar excepciones a las decisiones de empresa.', 'Roberto Canales Mora, who has authority to approve exceptions to company decisions.')}</dd></div>
<div><dt>${el('span', 'Caduca', 'Expires')}</dt><dd>${el('span', 'El 30 de junio de 2027. Ampliarla sería otra excepción.', '30 June 2027. Extending it would take another exception.')}</dd></div>
</dl>
${el('p', 'Ana puede aprobar los gastos de Luis. Roberto es responsable de Ana, pero eso no le deja aprobar los de Luis. Cuando caduque la excepción, la aplicación dejará de conceder permisos por esa lista propia.', 'Ana can approve Luis’s expenses. Roberto is Ana’s manager, but that does not let him approve Luis’s. When the exception expires, the application will stop granting permissions from its own list.')}
<p><a href="equipo/#/p/EQ-ADR-009">${el('span', 'Ver la excepción completa (EQ-ADR-009)', 'See the full exception (EQ-ADR-009)')}</a></p>
</aside>
${fotograma('excepcion-candado', 'La regla de empresa junto a la ficha de excepción EQ-ADR-009 con el motivo, la caducidad y la aprobación.', 'The company rule and exception EQ-ADR-009 with reason, expiry and approval.', 'La excepción permite un cambio limitado y mantiene la regla para todos los demás casos.', 'The exception allows a limited change and keeps the rule in place for other cases.')}
</div>
${el('p', 'En el modelo 3.0 una excepción tiene su propia ficha. Dice qué decisión afecta, por qué hace falta apartarse, quién la aprobó y cuándo vence. Una excepción sin aprobar, o ya vencida, no permite nada.', 'In model 3.0 an exception has its own record. It says which decision it affects, why the departure is needed, who approved it and when it expires. An exception that has not been approved, or has expired, allows nothing.')}
</div>
</section>

<section class="seccion" id="mapa" aria-labelledby="mapa-t">
<div class="envoltorio">
${el('h2', `Cómo se relacionan las ${n} decisiones de hardMent`, `How hardMent’s ${n} decisions are linked`, 'id="mapa-t"')}
${el('p', `Las ${numeroEs} decisiones de esta página son de la organización: ${ratificadas.length === n ? 'valen' : 'se proponen'} para todos sus proyectos. Algunas fijan una regla general y otras la concretan o necesitan que se cumpla otra antes. Pulsa una para abrir su ficha.`, `The ${n} decisions on this page belong to the organisation: they ${ratificadas.length === n ? 'apply' : 'are proposed'} to all its projects. Some set a general rule and others refine it or need another one to hold first. Select one to open its record.`)}
<p class="leyenda">${el('span', '<span class="marca marca--concreta"></span>Concreta', '<span class="marca marca--concreta"></span>Refines')} ${el('span', '<span class="marca marca--presupone"></span>Presupone', '<span class="marca marca--presupone"></span>Relies on')} ${el('span', '<span class="marca marca--recomendada"></span>Recomendada', '<span class="marca marca--recomendada"></span>Recommended')}</p>
<div class="mapa-marco">${svgMapa()}</div>
<ul class="mapa-lista">
${relaciones.map(([d, h, t]) => `<li>${enlaceAdr(d)} ${el('span', t === 'refines' ? 'concreta' : 'presupone', t === 'refines' ? 'refines' : 'relies on', '', `arquitectura.mapa.verbo.${t}`)} ${enlaceAdr(h)}</li>`).join('\n')}
${adrs.filter(a => !relaciones.some(([d, h]) => d === a.id || h === a.id)).map(a => `<li>${enlaceAdr(a.id)} ${el('span', PAG.adrs[a.id].corto[0] + ': sin relaciones declaradas', PAG.adrs[a.id].corto[1] + ': no declared links', '', `arquitectura.mapa.suelto.${a.numero}`)}</li>`).join('\n')}
</ul>
</div>
</section>

<section class="seccion" id="decisiones" aria-labelledby="decisiones-t">
<div class="envoltorio">
${el('h2', `Las ${n} decisiones`, `The ${n} decisions`, 'id="decisiones-t"')}
${sinExcepciones ? el('p', `Ninguna de estas decisiones admite excepciones por ahora: no nombran a nadie con autoridad para concederlas. La norma de empresa del ejemplo sí las admite, y por eso el equipo pudo pedir la suya.`, `None of these decisions allows exceptions for now: they name no one with authority to grant them. The company rule in the example does allow them, which is why the team could ask for one.`, '', 'arquitectura.sinExcepciones') : ''}
${el('p', estadoGeneral[0] + ' Cada ficha se abre en el mismo orden: contexto, opciones consideradas, decisión, consecuencias y cómo se comprueba.', estadoGeneral[1] + ' Each record opens in the same order: context, options considered, decision, consequences and how it is checked.', '', 'arquitectura.estadoGeneral')}
${el('p', 'Son decisiones de hardMent, no piezas que se instalen. Para ver decisiones de un equipo, con normas de empresa y una excepción, abre los <a href="equipo/#/piezas">ADR del equipo de ejemplo</a>.', 'These are hardMent’s decisions, not pieces you install. To see a team’s decisions, with company rules and an exception, open the <a href="equipo/#/piezas">example team’s ADRs</a>.')}
${PAG.grupos.map(grupoHtml).join('\n')}
${el('p', NOPROD_ES, NOPROD_EN, 'class="experimental"', 'comun.noProduccion')}
</div>
</section>`;
  pages.arquitectura = documento('arquitectura', TX.es['arquitectura.titulo'], TX.en['arquitectura.titulo'], body, 'arquitectura');
}

// ---------- Modelo 3.0 en obras ----------
// Roberto, 23/12/2026: «en obras me vale». El modelo 3.0 se construye en la rama nombres-universales y no se publica como
// modelo vigente hasta que la revisión independiente lo dé por conforme (D-48). Esta página enseña cómo va mientras tanto.
// Sus datos salen de web/herramientas/en-obras/en-obras.json, que se copia de la rama tras cada vuelta (allí lo escribe
// piloto-fr-001/tools/en-obras.mjs a partir de la tabla de renombrado, los diccionarios y las revisiones). Aquí no se inventa nada.
{
  const O = JSON.parse(fs.readFileSync(new URL('./en-obras/en-obras.json', import.meta.url), 'utf8'));
  if (O.formato !== 'en-obras/1') throw new Error('[en obras] en-obras.json no tiene el formato en-obras/1');
  empieza('enobras', 'Modelo 3.0 en obras | Activos agénticos', 'Model 3.0 under construction | Agentic assets');
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const code = (s) => `<code>${esc(s)}</code>`;
  const GRUPO = {
    header: ['cabecera', 'header'], sections: ['apartado', 'section'], columns: ['columna', 'column'], keys: ['clave', 'key'],
    output: ['salida', 'output'], run: ['ejecución', 'run'], 'run-test': ['prueba ejecutada', 'test run'], piece: ['pieza', 'piece'], vocabulary: ['vocabulario', 'vocabulary'],
  };
  for (const [g, [es, en]] of Object.entries(GRUPO)) reg(es, en, `enobras.grupo.${g}`);
  const grupo = (g) => GRUPO[g] ? `<span data-t="enobras.grupo.${g}">${GRUPO[g][0]}</span>` : esc(g || '');
  const ult = O.revisiones[O.revisiones.length - 1];
  const filasRev = O.revisiones.map((r) => `<tr><td>${r.numero}</td><td>${r.fecha || ''}</td><td><strong>${r.puntos}/${r.sobre}</strong></td><td>${Math.round(100 * r.puntos / r.sobre)} %</td><td>${r.conforme ? el('span', 'conforme', 'compliant', 'class="etiqueta etiqueta--ok"', 'enobras.conforme') : el('span', 'no conforme', 'not compliant', 'class="etiqueta etiqueta--camino"', 'enobras.noConforme')}</td></tr>`).join('\n');
  const vueltas = O.vueltas.slice().sort((a, b) => b.vuelta - a.vuelta).map((v) => `
${el('h3', `Vuelta ${v.vuelta} · ${v.fecha}`, `Round ${v.vuelta} · ${v.fecha}`, '', `enobras.vuelta${v.vuelta}.titulo`)}
${el('p', v.estado.es, v.estado.en, '', `enobras.vuelta${v.vuelta}.estado`)}
<ul>
${v.que.es.map((t, i) => `<li>${el('span', enLinea(t), enLinea(v.que.en[i]), '', `enobras.vuelta${v.vuelta}.que${i}`)}</li>`).join('\n')}
</ul>`).join('\n');
  const vistos = new Set();
  const carpetas = O.carpetas.filter((c) => c.desde !== c.a && c.idioma !== 'en' && !vistos.has(c.desde) && vistos.add(c.desde));
  const fichaEnt = (e) => {
    const k = `enobras.ent.${e.id}`;
    reg(e.rotulo.es, e.rotulo.en, k);
    const def = e.definicion.es ? el('p', enLinea(e.definicion.es), enLinea(e.definicion.en || e.definicion.es), '', `${k}.def`) : '';
    const antes = e.desde && e.desde !== e.id ? el('span', ` · antes ${code(e.desde)}`, ` · formerly ${code(e.desde)}`, '', `${k}.antes`) : '';
    const filas = e.campos.map((c) => {
      const kc = `enobras.campo.${e.id}.${c.grupo}.${c.id}`;
      reg(esc(c.rotulo.es), esc(c.rotulo.en), kc);
      return `<tr><td data-t="${kc}">${esc(c.rotulo.es)}</td><td>${code(c.id)}</td><td>${grupo(c.grupo)}</td><td>${c.desde ? code(c.desde.split('.').pop()) : el('span', 'nuevo', 'new', '', 'enobras.nuevo')}</td></tr>`;
    }).join('\n');
    const tabla = e.campos.length ? `<div class="tabla-marco"><table>
<thead><tr>${el('th', 'Rótulo', 'Label', 'scope="col"', 'enobras.col.rotulo')}${el('th', 'Identificador 3.0', '3.0 identifier', 'scope="col"', 'enobras.col.id')}${el('th', 'Dónde va', 'Where it goes', 'scope="col"', 'enobras.col.grupo')}${el('th', 'Nombre en 2.10.1', 'Name in 2.10.1', 'scope="col"', 'enobras.col.antes')}</tr></thead>
<tbody>
${filas}
</tbody></table></div>` : el('p', 'No tiene campos propios: es una carpeta que agrupa otras fichas.', 'It has no fields of its own: it is a folder that groups other records.', '', 'enobras.sinCampos');
    return `<details class="respuesta-entera" id="ent-${e.id}">
<summary><span data-t="${k}">${esc(e.rotulo.es)}</span> · ${code(e.id)} · ${e.ruta ? code(e.ruta) : el('span', 'en la conversación, sin fichero', 'in the conversation, no file', '', 'enobras.sinFichero')}${antes}</summary>
${def}
${tabla}
</details>`;
  };
  const body = `
<section class="hero">
<div class="envoltorio">
${el('p', 'Modelo 3.0 · en obras', 'Model 3.0 · under construction', 'class="kicker"')}
${el('h1', 'El modelo de datos 3.0, en obras', 'Data model 3.0, under construction')}
${el('p', `El modelo de datos dice qué ficheros tiene un proyecto, qué campos lleva cada uno y cómo se relacionan. Desde el 23 de diciembre de 2026 la web reparte el <strong>3.0</strong>, que sustituye al ${O.oficial} aunque todavía está en obras. Esta página cuenta cómo va, qué cambia y qué falta. Se actualiza al terminar cada vuelta de trabajo.`, `The data model says which files a project has, which fields each one carries and how they relate. Since 23 December 2026 the site has provided <strong>3.0</strong>, which replaces ${O.oficial} even though it is still under construction. This page explains how it is going, what changes and what is missing. It is updated at the end of each round of work.`, 'class="entradilla"')}
${el('p', `<strong>Está en obras.</strong> Puede cambiar en cualquier vuelta y todavía no ha pasado la revisión independiente. Si arrancas un proyecto con él, vuelve a esta página antes de actualizarlo.`, `<strong>It is under construction.</strong> It may change in any round and it has not yet passed the independent review. If you start a project with it, come back to this page before updating it.`, 'class="experimental"')}
</div>
</section>

<section class="seccion" id="que-cambia" aria-labelledby="que-cambia-t">
<div class="envoltorio">
${el('h2', 'Qué cambia', 'What changes', 'id="que-cambia-t"')}
${el('p', `En el ${O.oficial} convivían nombres en castellano y en inglés. Las carpetas de los cambios ya se llaman <code>changes/</code>, pero las pruebas protegidas se guardaban en <code>tests/dientes/</code>, y dentro de su inventario las claves eran <code>requisito</code>, <code>caso</code> y <code>prueba</code>. Quien leía un proyecto tenía que saber qué palabra estaba en qué idioma, y un proyecto escrito en castellano no se leía igual que uno escrito en inglés.`, `In ${O.oficial}, Spanish and English names lived side by side. The change folders are already called <code>changes/</code>, but protected tests were stored in <code>tests/dientes/</code>, and inside their inventory the keys were <code>requisito</code>, <code>caso</code> and <code>prueba</code>. Anyone reading a project had to know which word was in which language, and a project written in Spanish did not read the same as one written in English.`)}
${el('p', 'En el 3.0 todos los identificadores (carpetas, ficheros, claves y valores fijos) van en inglés y con guiones: <code>tests/protected/</code>, <code>requirement</code>, <code>case</code>, <code>test</code>. Son los mismos en cualquier proyecto, esté escrito en el idioma que esté. Lo que lee una persona, el texto de las fichas y los rótulos de las pantallas, sigue en su idioma: el visor y las páginas traducen cada identificador con un diccionario, y quien quiera ver el nombre exacto tiene la vista técnica.', 'In 3.0 every identifier (folders, files, keys and fixed values) is in English and hyphenated: <code>tests/protected/</code>, <code>requirement</code>, <code>case</code>, <code>test</code>. They are the same in every project, whatever language it is written in. What a person reads, the text of the records and the labels on screen, stays in their language: the viewer and the pages translate each identifier with a dictionary, and anyone who wants to see the exact name has the technical view.')}
${el('p', `El modelo tiene ${O.totales.tipos} tipos de elemento. De ellos, ${O.totales.entidades} tienen fichero, carpeta o respuesta propios y suman ${O.totales.campos} campos; los otros ${O.contenidas.length} van dentro de esos: el caso, el término y el fichero de código. Un programa lo genera a partir del ${O.oficial} y de una tabla de renombrado. Ningún nombre se escribe a mano en lo generado, y el comprobador de los proyectos lee sus reglas del propio modelo.`, `The model has ${O.totales.tipos} types of element. Of these, ${O.totales.entidades} have their own file, folder or answer and add up to ${O.totales.campos} fields; the other ${O.contenidas.length} sit inside them: the case, the term and the code file. A program generates it from ${O.oficial} and a renaming table. No name is written by hand in what is generated, and the project checker reads its rules from the model itself.`)}
</div>
</section>

<section class="seccion" id="estado" aria-labelledby="estado-t">
<div class="envoltorio">
${el('h2', 'Cómo va la revisión', 'How the review is going', 'id="estado-t"')}
${el('p', `Al final de cada vuelta, un revisor independiente (Codex, de OpenAI) examina una muestra de 50 campos: cada uno tiene que estar declarado en el modelo, el comprobador tiene que aplicarlo y una prueba aislada tiene que demostrar que distingue lo válido de lo que no lo es. El 3.0 dejará de estar en obras cuando el revisor lo dé por conforme. La última revisión, la ${ult.numero}, da <strong>${ult.puntos} de ${ult.sobre}</strong>.`, `At the end of each round, an independent reviewer (Codex, from OpenAI) examines a sample of 50 fields: each must be declared in the model, the checker must apply it and an isolated test must show that it tells valid from invalid. 3.0 will stop being under construction when the reviewer finds it compliant. The latest review, number ${ult.numero}, scores <strong>${ult.puntos} out of ${ult.sobre}</strong>.`)}
<div class="tabla-marco"><table>
<thead><tr>${el('th', 'Revisión', 'Review', 'scope="col"')}${el('th', 'Fecha', 'Date', 'scope="col"')}${el('th', 'Campos conformes', 'Compliant fields', 'scope="col"')}${el('th', 'Porcentaje', 'Percentage', 'scope="col"')}${el('th', 'Veredicto', 'Verdict', 'scope="col"')}</tr></thead>
<tbody>
${filasRev}
</tbody></table></div>
</div>
</section>

<section class="seccion" id="vueltas" aria-labelledby="vueltas-t">
<div class="envoltorio">
${el('h2', 'La última vuelta', 'The latest round', 'id="vueltas-t"')}
${vueltas}
</div>
</section>

<section class="seccion" id="entidades" aria-labelledby="entidades-t">
<div class="envoltorio">
${el('h2', `Los ${O.totales.entidades} tipos de ficha`, `The ${O.totales.entidades} record types`, 'id="entidades-t"')}
${el('p', `Cada tipo de ficha lleva su rótulo, su identificador, el fichero donde vive y, si cambia, el nombre que tenía en el ${O.oficial}. Al abrir uno se ven sus campos: el rótulo que lee la persona, el identificador que se escribe en el fichero y su nombre anterior.`, `Each record type shows its label, its identifier, the file where it lives and, if it changes, the name it had in ${O.oficial}. Opening one shows its fields: the label a person reads, the identifier written in the file and its previous name.`)}
${el('p', `Si revisas la aplicación con el Mapa de valor, el agente registra las pruebas y tus decisiones en <code>docs/value-map.json</code>. H-10 actualiza la página <code>docs/value-map.html</code> a partir de ese registro. Estos ficheros acompañan a la revisión y quedan fuera del inventario de tipos de ficha del modelo. Mira <a href="mapa-de-activos.html?lang=es#en-un-proyecto">el antes y el ahora de un proyecto</a>.`, `When you review the application with the value map, the agent records evidence and your decisions in <code>docs/value-map.json</code>. H-10 uses that record to update <code>docs/value-map.html</code>. These review files sit outside the list of record types in the model. See <a href="mapa-de-activos.html?lang=en#in-a-project">a project before and after the review</a>.`, 'class="texto"', 'enobras.mapa')}
${O.entidades.map(fichaEnt).join('\n')}
${el('p', `Los otros ${O.contenidas.length} tipos no tienen fichero propio en el método:`, `The other ${O.contenidas.length} types have no method file of their own:`, '', 'enobras.contenidas')}
<ul>
${O.contenidas.map((c) => `<li><strong>${el('span', esc(c.rotulo.es), esc(c.rotulo.en), '', `enobras.cont.${c.id}`)}</strong> · ${code(c.id)}. ${el('span', enLinea(c.definicion.es), enLinea(c.definicion.en), '', `enobras.cont.${c.id}.def`)}</li>`).join('\n')}
</ul>
</div>
</section>

<section class="seccion" id="opcionales" aria-labelledby="opcionales-t">
<div class="envoltorio">
${el('h2', 'Documentos que se añaden cuando hacen falta', 'Documents added when they are needed', 'id="opcionales-t"')}
${el('p', `Algunas peticiones del catálogo dejan documentos que no todos los proyectos necesitan. El modelo reserva un sitio para cada uno, de modo que el agente sabe dónde guardarlo. Si no existe, el comprobador no lo reclama. Se añadieron después de la revisión ${ult.numero}, que por tanto no los examinó.`, `Some prompts in the catalogue leave documents that not every project needs. The model reserves a place for each one, so the agent knows where to store it. If it does not exist, the checker does not ask for it. They were added after review ${ult.numero}, which therefore did not examine them.`, '', 'enobras.opcionales')}
<div class="tabla-marco"><table>
<thead><tr>${el('th', 'Documento', 'Document', 'scope="col"', 'enobras.opc.col1')}${el('th', 'Dónde se guarda', 'Where it is stored', 'scope="col"', 'enobras.opc.col2')}${el('th', 'Para qué sirve', 'What it is for', 'scope="col"', 'enobras.opc.col3')}</tr></thead>
<tbody>
${O.documentos.map((x) => `<tr><td>${el('span', esc(x.rotulo.es), esc(x.rotulo.en), '', `enobras.opc.${x.id}`)}</td><td>${x.ordenes ? x.ordenes.map((n) => code(`./${n}`)).join(', ') : code(x.ruta)}</td><td>${el('span', enLinea(x.definicion.es), enLinea(x.definicion.en), '', `enobras.opc.${x.id}.def`)}</td></tr>`).join('\n')}
</tbody></table></div>
</div>
</section>

<section class="seccion" id="carpetas" aria-labelledby="carpetas-t">
<div class="envoltorio">
${el('h2', 'Carpetas y ficheros que cambian de nombre', 'Folders and files that are renamed', 'id="carpetas-t"')}
${el('p', `Un proyecto escrito con el ${O.oficial} se migra al 3.0 con un programa que solo cambia nombres de ficheros y de campos, y copia el texto libre tal cual. Estos son los nombres que cambian en un proyecto escrito en castellano.`, `A project written with ${O.oficial} is migrated to 3.0 by a program that only changes file and field names and copies free text as it is. These are the names that change in a project written in Spanish.`)}
<div class="tabla-marco"><table>
<thead><tr>${el('th', `En el ${O.oficial}`, `In ${O.oficial}`, 'scope="col"')}${el('th', 'En el 3.0', 'In 3.0', 'scope="col"')}</tr></thead>
<tbody>
${carpetas.map((c) => `<tr><td>${code(c.desde)}</td><td>${code(c.a)}</td></tr>`).join('\n')}
</tbody></table></div>
</div>
</section>`;
  pages.enobras = documento('enobras', TX.es['enobras.titulo'], TX.en['enobras.titulo'], body, 'documentacion');
}

for (const k of Object.keys(TX.en)) TX.en[k] = TX.en[k].replace(/«/g, '“').replace(/»/g, '”');
for (const [id, html] of Object.entries(pages)) fs.writeFileSync(OUT + FICHERO[id], html);
const ordenado = o => Object.fromEntries(Object.keys(o).sort().map(k => [k, o[k]]));
fs.writeFileSync(OUT + 'textos.js', '// Textos de las páginas del sistema. Generado: la clave es la de data-t en el HTML.\nwindow.TEXTOS = ' + JSON.stringify({ es: ordenado(TX.es), en: ordenado(TX.en) }, null, 1) + ';\n');
console.log('claves', Object.keys(TX.es).length);
