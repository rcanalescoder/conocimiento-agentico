// Control de aprobación de la capa del equipo.
//
// Lo que alguien propone vive en admin/propuestas/PR-NNNN/, que el generador no lee: mientras nadie lo apruebe, no
// puede salir en la web, en las descargas ni en el MCP. Aprobar copia la propuesta a equipo/ y deja apuntado quién lo
// aprobó y la huella exacta de lo que aprobó; si después cambia un solo byte, el generador se niega a generar.
//
//   node admin/propuestas.mjs lista
//   node admin/propuestas.mjs consolida PR-0004 --por "Nombre o agente" [--junta PR-0005,PR-0006]
//   node admin/propuestas.mjs revisa  PR-0001
//   node admin/propuestas.mjs aprueba PR-0001 --por "Nombre" --revision <12 primeros caracteres> --version 0.2.0 [--fecha AAAA-MM-DD]
//   node admin/propuestas.mjs rechaza PR-0001 --por "Nombre" --motivo "…"
//   node admin/propuestas.mjs sella
//
// --raiz <carpeta> trabaja sobre otra copia del proyecto (para ensayar sin tocar este).
// Sin dependencias. No publica nada: generar y publicar siguen siendo pasos aparte.
import { VIGENTE } from '../build/modelo-vigente.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generar, KIT_FUENTES, leerCapa, leerEdiciones, huellaDe, huellaDeElemento, canonico } from '../build/nucleo.mjs';

const args = process.argv.slice(2);
const orden = args[0];
const opcion = (nombre) => { const i = args.indexOf('--' + nombre); return i >= 0 ? args[i + 1] : null; };
const RAIZ = path.resolve(opcion('raiz') || path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const PROPUESTAS = path.join(RAIZ, 'admin', 'propuestas');
const leer = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const escribir = (f, v) => fs.writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
// La fecha de hoy en la hora local: con toISOString(), una aprobación hecha pasada la medianoche salía con fecha de ayer.
const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
/** Quién puede aprobar lo de empresa: «aprobadoresEmpresa» si existe y, si no, «aprobadores» (misma regla que el candado del generador). */
const aprobadoresDeEmpresa = (base) => (Array.isArray(base.equipo.aprobadoresEmpresa) ? base.equipo.aprobadoresEmpresa : base.equipo.aprobadores);
/** ¿Toca la propuesta algo que solo aprueba la gente de empresa? Un ADR de ámbito empresa o una excepción a uno de empresa. */
const necesitaEmpresa = (p) => p.elementos.some((e) => e.que === 'pieza' && e.ficha.tipo === 'adr' && (e.ficha.ambito === 'empresa' || (e.ficha.decision && e.ficha.decision.excepcionDe != null)));
/** Una línea con el ámbito y el estado de la decisión de un ADR (para la hoja de revisión). */
function lineaDeAdr(f) {
  const d = f.decision || {};
  const partes = [`Ámbito: **${f.ambito}**`, `decisión **${d.estado}**`];
  if (d.sustituidaPor) partes.push(`sustituida por ${d.sustituidaPor}`);
  if (d.excepcionDe) partes.push(`excepción de ${d.excepcionDe}` + (d.excepcion ? ` (caduca ${d.excepcion.caduca}: ${d.excepcion.motivo && d.excepcion.motivo.es})` : ''));
  return partes.join(' · ') + '.';
}
const fallo = (texto) => { console.error(texto); process.exit(1); };
const posicional = () => { const v = args[1]; if (!v || v.startsWith('--')) fallo('Falta el identificador de la propuesta (PR-NNNN).'); return v; };

/**
 * Una mejora sin consolidar es lo que manda un programador desde su proyecto (la herramienta «propose» del MCP): la pieza
 * del catálogo de la que partió (base/), cómo la dejó él (derivado/) y por qué. Todavía no es una pieza del catálogo: falta
 * que el agente del administrador la consolide (admin/consolidar/SKILL.md) y la deje en equipo/ como propuesta normal.
 */
function leerMejora(dir, propuesta) {
  const errores = [];
  const b = propuesta.base, d = propuesta.derivado;
  if (!b || typeof b.id !== 'string' || typeof b.huella !== 'string' || typeof b.fichero !== 'string') errores.push('una mejora lleva «base» con id, versión, huella y fichero de la pieza de la que parte');
  if (!d || typeof d.fichero !== 'string' || typeof d.huella !== 'string') errores.push('una mejora lleva «derivado» con el fichero y su huella');
  const leeFichero = (sub, info) => {
    if (!info || typeof info.fichero !== 'string') return null;
    const f = path.join(dir, sub, path.basename(info.fichero));
    if (!fs.existsSync(f)) { errores.push(`falta ${sub}/${path.basename(info.fichero)}`); return null; }
    const datos = fs.readFileSync(f);
    if (huellaDe(datos) !== info.huella) errores.push(`${sub}/${path.basename(info.fichero)} no tiene la huella apuntada en propuesta.json (ha cambiado después de proponerla)`);
    return datos.toString('utf8');
  };
  return { base: leeFichero('base', b), derivado: leeFichero('derivado', d), errores };
}

function cargar(id) {
  const dir = path.join(PROPUESTAS, id);
  if (!/^PR-\d{4}$/.test(id) || !fs.existsSync(path.join(dir, 'propuesta.json'))) fallo(`No existe la propuesta ${id} en admin/propuestas/.`);
  const propuesta = leer(path.join(dir, 'propuesta.json'));
  const mejora = propuesta.tipo === 'mejora' ? leerMejora(dir, propuesta) : null;
  if (propuesta.estado === 'sin-consolidar' || propuesta.estado === 'consolidada-en') {
    // Todavía no hay piezas en equipo/: solo base y derivado. No tiene revisión porque no hay nada que aprobar.
    const errores = mejora ? [...mejora.errores] : ['solo una mejora (tipo «mejora») puede estar sin consolidar'];
    if (typeof propuesta.sesion !== 'string' || !propuesta.sesion.trim()) errores.push('«sesion» es obligatoria');
    return { id, dir, propuesta, mejora, elementos: [], huellas: {}, revision: '', errores };
  }
  // Lo propuesto tiene la misma forma que equipo/: artifacts/<tipo>/<id>/ y capabilities/<id>.json
  const capa = leerCapa(path.join(dir, 'equipo'), 'equipo');
  const errores = capa.errores.filter((e) => !/falta equipo\/base\.json/.test(e));
  const elementos = [
    ...capa.piezas.map((p) => ({ id: p.ficha.id, que: 'pieza', ficha: p.ficha, datos: p.datos, ruta: p.carpeta, archivo: p.ficha.archivo })),
    ...capa.capacidades.map((c) => ({ id: c.ficha.id, que: 'capacidad', ficha: c.ficha, datos: null, ruta: c.ruta }))
  ].sort((a, b) => (a.id < b.id ? -1 : 1));
  for (const e of elementos) {
    if (e.ficha.estado !== 'propuesta') errores.push(`${e.id}: en una propuesta el estado tiene que ser «propuesta», y es «${e.ficha.estado}»`);
    if (e.que === 'pieza' && e.ficha.procedencia && 'aprobadoPor' in e.ficha.procedencia) errores.push(`${e.id}: una propuesta no lleva «aprobadoPor»; lo pone la aprobación`);
    if (e.que === 'pieza' && (!e.ficha.procedencia || e.ficha.procedencia.fuente !== 'equipo')) errores.push(`${e.id}: la procedencia tiene que ser «equipo»`);
    // Lo que ya está en equipo/ sin «adaptaBase» solo da aviso; lo que se propone nuevo tiene que decirlo.
    if (e.que === 'pieza' && e.ficha.adapta && !e.ficha.adaptaBase) errores.push(`${e.id}: adapta ${e.ficha.adapta} y no dice sobre qué versión; pon en «adaptaBase» la versión y la huella de la base`);
  }
  if (typeof propuesta.sesion !== 'string' || !propuesta.sesion.trim()) errores.push('«sesion» es obligatoria: la ruta o referencia del registro de la sesión de trabajo de la que sale la pieza (no vale null ni vacía)');
  if (!elementos.length) errores.push('la propuesta no trae ninguna pieza ni capacidad en su carpeta equipo/');
  const huellas = Object.fromEntries(elementos.map((e) => [e.id, huellaDeElemento(e.ficha, e.datos)]));
  // La revisión es la huella de todo lo que acabaría publicado: los elementos y la nota del cambio (qué, iteración y
  // sesión, que salen en el campo «cambios» del catálogo). Es lo que el aprobador tiene que citar.
  const revision = huellaDe(canonico({ huellas, que: propuesta.que, iteracion: propuesta.iteracion, sesion: propuesta.sesion })).replace('sha256:', '');
  if (mejora) errores.push(...mejora.errores);
  return { id, dir, propuesta, mejora, elementos, huellas, revision, errores };
}

/** Monta en una carpeta temporal el proyecto tal como quedaría con la propuesta aprobada y lo pasa por el generador. */
function ensayar(p, { por, version, fecha, simulado = false }) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'propuesta-'));
  try {
    fs.symlinkSync(path.join(RAIZ, 'catalog'), path.join(tmp, 'catalog'));
    fs.cpSync(path.join(RAIZ, 'equipo'), path.join(tmp, 'equipo'), { recursive: true });
    // Los paquetes llevan el aviso legal: sin él, generar() para.
    for (const f of ['AVISO-LEGAL.md', 'LEGAL-NOTICE.md']) {
      if (fs.existsSync(path.join(RAIZ, f))) fs.copyFileSync(path.join(RAIZ, f), path.join(tmp, f));
    }
    if (fs.existsSync(path.join(RAIZ, 'admin', 'ediciones.json'))) {
      fs.mkdirSync(path.join(tmp, 'admin'));
      fs.copyFileSync(path.join(RAIZ, 'admin', 'ediciones.json'), path.join(tmp, 'admin', 'ediciones.json'));
    }
    // El índice lleva el kit (los zip de la web y las fuentes de sus versiones): sin ellos saldría otra huella del catálogo general.
    for (const f of ['web/edificio/modelo/descargas/modelo-materiales.zip', 'web/edificio/visor/descargas/visor-extractor.zip', 'web/edificio/valor/descargas/mapa-valor.zip',
      VIGENTE.modelo, 'visor/extractor/extraer.mjs', 'docs/propuestas/modelo-de-datos/modelo.json']) {
      if (!fs.existsSync(path.join(RAIZ, f))) continue;
      fs.mkdirSync(path.dirname(path.join(tmp, f)), { recursive: true });
      fs.copyFileSync(path.join(RAIZ, f), path.join(tmp, f));
    }
    incorporar(p, tmp, { por, version, fecha, ensayo: true, simulado });
    return generar(tmp);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

/** Copia la propuesta a <raiz>/equipo, marca las fichas como aprobadas y apunta el cambio con sus huellas. */
function incorporar(p, raiz, { por, version, fecha, ensayo, simulado = false }) {
  const eq = path.join(raiz, 'equipo');
  for (const e of p.elementos) {
    const ficha = structuredClone(e.ficha);
    ficha.estado = 'aprobado-por-el-equipo';
    if (e.que === 'pieza') {
      ficha.procedencia = { ...ficha.procedencia, aprobadoPor: por };
      ficha.desde = fecha;
      const destino = path.join(eq, e.ruta);
      if (fs.existsSync(destino) && !p.propuesta.sustituye) throw new Error(`${e.id} ya existe en equipo/: la propuesta tendría que declararlo como cambio`);
      fs.mkdirSync(destino, { recursive: true });
      fs.writeFileSync(path.join(destino, e.archivo), e.datos);
      escribir(path.join(destino, 'ficha.json'), ficha);
    } else {
      fs.mkdirSync(path.join(eq, 'capabilities'), { recursive: true });
      escribir(path.join(eq, e.ruta), ficha);
    }
  }
  // La huella no cuenta los campos que acaba de escribir la aprobación, así que lo incorporado tiene la de la propuesta.
  const huellas = p.huellas;
  const base = leer(path.join(eq, 'base.json'));
  if (ensayo && !base.equipo.aprobadores.includes(por)) base.equipo.aprobadores.push(por);
  // El ensayo de «revisa» usa un nombre inventado: también se le deja aprobar lo de empresa para ver el resto. Con un nombre real
  // (aprueba), la lista de empresa se respeta tal cual y el candado del generador decide.
  if (simulado && Array.isArray(base.equipo.aprobadoresEmpresa) && !base.equipo.aprobadoresEmpresa.includes(por)) base.equipo.aprobadoresEmpresa.push(por);
  base.equipo.version = version;
  base.equipo.fecha = fecha;
  escribir(path.join(eq, 'base.json'), base);
  const cambios = fs.existsSync(path.join(eq, 'cambios.json')) ? leer(path.join(eq, 'cambios.json')) : [];
  // Cada entrada dice en qué versión del catálogo entró: así un programador puede preguntar qué ha cambiado desde la suya
  // (herramienta «novedades» del MCP). Las entradas de antes de este campo la toman de la decisión de su propuesta.
  for (const c of cambios) {
    if (c.version || !c.propuesta) continue;
    const f = path.join(PROPUESTAS, c.propuesta, 'propuesta.json');
    const v = fs.existsSync(f) ? leer(f).decision?.version : null;
    if (v) c.version = v;
  }
  const deriva = [p.id, ...((p.propuesta.consolidacion && p.propuesta.consolidacion.junta) || [])]
    .map((pid) => { const f = path.join(PROPUESTAS, pid, 'propuesta.json'); return fs.existsSync(f) ? leer(f) : null; })
    .filter((x) => x && x.tipo === 'mejora' && x.base)
    .map((x) => ({ propuesta: x.id, base: x.base.id, proponente: x.proponente }));
  cambios.push({ fecha, version, iteracion: p.propuesta.iteracion, que: p.propuesta.que, elementos: p.elementos.map((e) => e.id), aprobadoPor: por,
    tipo: p.propuesta.sustituye ? 'cambio' : 'alta', propuesta: p.id, sesion: p.propuesta.sesion, huellas, ...(deriva.length ? { deriva } : {}) });
  escribir(path.join(eq, 'cambios.json'), cambios);
  if (!ensayo) escribirCambiosMd(eq, cambios, base);
  return huellas;
}

/** equipo/cambios.md se escribe entero a partir de los datos (base.json y cambios.json); no conserva texto de lo que hubiera antes. */
function escribirCambiosMd(eq, cambios, base) {
  const ruta = path.join(eq, 'cambios.md');
  const n = cambios.length;
  const entradas = cambios.map((c) => `### ${c.fecha} · ${c.iteracion}${c.propuesta ? ' · ' + c.propuesta : ''}\n\n` +
    `- **Qué:** ${c.que.es}\n- **Tipo:** ${c.tipo}\n- **Elementos:** ${c.elementos.map((e) => '`' + e + '`').join(', ')}\n` +
    `- **De dónde sale:** ${c.sesion || 'sin sesión apuntada'}\n- **Lo aprobó:** ${c.aprobadoPor}\n` +
    `- **Huella de lo aprobado:** ${Object.entries(c.huellas || {}).map(([k, v]) => `\`${k}\` ${v.slice(0, 19)}…`).join(', ')}\n`).join('\n');
  const cabeza = `# Cambios de la capa del equipo

Qué entró en \`equipo/\`, en qué iteración, de dónde salió y quién lo aprobó. La fuente estructurada es \`cambios.json\` (de ahí sale el campo \`cambios\` del catálogo del equipo); este fichero es su lectura para personas y lo escribe la orden \`aprueba\`.

Parte del catálogo del libro ${base.base.version}. Versión ${base.equipo.version}, con ${n} entrada${n === 1 ? '' : 's'}.

## Las tres reglas

1. **Lo que entra en \`equipo/\` es real.** Sale de una iteración real de trabajo, con su sesión guardada, y lo aprueba una persona. No se rellena con piezas de adorno.
2. **Cada entrada queda apuntada aquí:** qué entró, en qué iteración, de dónde salió y quién lo aprobó.
3. **Nada pasa de \`equipo/\` a \`catalog/\` por sí solo.** Si una pieza del equipo merece estar en el general, es una publicación aparte y expresa.

## Cómo entra algo

No se edita esta carpeta a mano. Lo propuesto vive en \`admin/propuestas/\`, que el generador no lee; cuando una persona de la lista de \`base.json\` lo aprueba con \`node admin/propuestas.mjs aprueba …\`, se copia aquí y queda apuntado con la huella exacta de lo que aprobó. Si después cambia un byte, el generador se niega a generar. El detalle está en \`admin/LEEME.md\`.

## Formato de una entrada (en \`cambios.json\`)

\`\`\`json
{ "fecha": "2027-01-10", "iteracion": "Etapa 2", "que": { "es": "…" }, "elementos": ["EQ-P-001"], "aprobadoPor": "…",
  "tipo": "alta", "propuesta": "PR-0001", "sesion": "ruta al registro de la sesión", "huellas": { "EQ-P-001": "sha256:…" } }
\`\`\`

## Entradas

`;
  fs.writeFileSync(ruta, cabeza + (entradas || '(ninguna todavía)\n'));
}

/**
 * El catálogo del equipo con el que se compara la propuesta. Cuando la única causa de que no genere es que la pieza que la propuesta
 * sustituye se hizo sobre una versión anterior de su base, se compara con la última edición sellada: esa propuesta es el arreglo.
 */
function equipoActual(p) {
  const actual = generar(RAIZ);
  if (!actual.errores.length) return { indice: actual.salidas.equipo.indice, general: actual.salidas.general.indice.huella };
  const suyas = p.propuesta.sustituye ? p.elementos.map((e) => `[adaptacion] pieza ${e.id}: se hizo sobre `) : [];
  const selladas = Object.keys(leer(path.join(RAIZ, 'admin', 'ediciones.json')).equipo || {}).sort((a, b) => (mayorQue(a, b) ? 1 : -1));
  const ultima = selladas.length ? path.join(RAIZ, 'ediciones', 'equipo', selladas.at(-1), 'catalogo.json') : null;
  if (!ultima || !fs.existsSync(ultima) || !actual.errores.every((e) => suyas.some((s) => e.startsWith(s)))) {
    fallo('El proyecto no genera tal como está; arréglalo antes de revisar propuestas:\n  ' + actual.errores.join('\n  '));
  }
  return { indice: leer(ultima), general: null, sellada: selladas.at(-1) };
}

function resumenDeRevision(p) {
  const actual = equipoActual(p);
  const antes = actual.indice;
  const base = leer(path.join(RAIZ, 'equipo', 'base.json'));
  const lineas = [];
  const di = (s = '') => lineas.push(s);
  di(`# Revisión de la propuesta ${p.id}`);
  di();
  di(`Estado: **${p.propuesta.estado}**. Propuesta el ${p.propuesta.fecha} por ${p.propuesta.proponente}.`);
  di();
  di(`**Qué propone.** ${p.propuesta.que.es}`);
  di();
  di(`**Por qué.** ${p.propuesta.motivo.es}`);
  di();
  di(`**De dónde sale.** ${p.propuesta.iteracion}. Sesión guardada: \`${p.propuesta.sesion}\`.`);
  for (const ev of p.propuesta.evidencia || []) di(`- ${ev}`);
  di();
  di('## Lo que entraría en el catálogo del equipo');
  di();
  for (const e of p.elementos) {
    di(`### ${e.id} · ${e.que}${e.que === 'pieza' ? ' · ' + e.ficha.tipo : ''} · ${(e.ficha.titulo || e.ficha.nombre).es}`);
    di();
    if (e.que === 'pieza') {
      di(`- Versión ${e.ficha.version}. Cubre: ${[...e.ficha.capacidades, ...e.ficha.capacidadesPropuestas].join(', ') || '(nada)'}.${e.ficha.adapta ? ' Adapta: ' + e.ficha.adapta + '.' : ''}`);
      di(`- Cuándo aplica: ${e.ficha.aplicabilidad.es}`);
      if (e.ficha.descripcion) di(`- ${e.ficha.descripcion.es}`);
      if (e.ficha.tipo === 'adr') di(`- ${lineaDeAdr(e.ficha)}`);
      di(`- Fichero: \`admin/propuestas/${p.id}/equipo/${e.ruta}/${e.archivo}\` (${e.datos.length} bytes)`);
      const cubre = [...e.ficha.capacidades, ...e.ficha.capacidadesPropuestas];
      const vecinas = antes.piezas.filter((q) => !/^(arranque|inicial)/.test(q.papel || '') && [...q.capacidades, ...q.capacidadesPropuestas].some((c) => cubre.includes(c)));
      di(vecinas.length ? `- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): ${vecinas.map((q) => `${q.id} «${q.titulo.es}» v${q.version} (${q.estado})`).join('; ')}.`
        : '- Ninguna pieza del catálogo está enlazada hoy a esas capacidades.' + (p.propuesta.comparacion ? ' Las más cercanas, si las hay, están en la comparación de más abajo.' : ' La propuesta no trae comparación con piezas parecidas: búscalas tú antes de aprobar.'));
    } else {
      di(`- Dimensión: ${e.ficha.dimension}. ${e.ficha.que ? e.ficha.que.es : ''}`);
    }
    di(`- Huella de aprobación: \`${p.huellas[e.id]}\``);
    di();
  }
  di('## Comprobación');
  di();
  if (p.errores.length) { di('**La propuesta no está bien formada:**'); for (const e of p.errores) di(`- ${e}`); di(); return { texto: lineas.join('\n'), bien: false }; }
  const versionEnsayo = siguienteVersion(base.equipo.version);
  const r = ensayar(p, { por: '(ensayo de revisión)', version: versionEnsayo, fecha: hoy(), simulado: true });
  if (r.errores.length) {
    di('**Con esta propuesta el catálogo no se generaría:**');
    for (const e of r.errores) di(`- ${e}`);
    di();
    return { texto: lineas.join('\n'), bien: false };
  }
  const despues = r.salidas.equipo.indice;
  const a = antes.cifras, d = despues.cifras;
  di('El generador acepta el catálogo con la propuesta incorporada (ensayo en una carpeta temporal; aquí no se ha tocado nada).');
  di();
  di('| | Hoy | Con la propuesta |');
  di('| --- | --- | --- |');
  for (const [k, n] of [['capacidades', 'Capacidades'], ['conPieza', 'Con pieza'], ['conPiezaPropuesta', 'Solo con pieza propuesta'], ['sinPieza', 'Huecos'], ['peticiones', 'Peticiones'], ['skills', 'Skills'], ['hooks', 'Hooks'], ['adr', 'ADR'], ['propias', 'Propias del equipo']]) {
    di(`| ${n} | ${a[k]} | ${d[k]}${a[k] !== d[k] ? ' ←' : ''} |`);
  }
  di();
  di('Cada capacidad está en uno de tres grupos, que suman el total: con pieza, solo con pieza propuesta (hay una pieza del libro enlazada a ella por nosotros y sin revisar) y hueco (ninguna pieza).');
  di();
  const capAntes = new Map(antes.capacidades.map((c) => [c.id, c]));
  const cierra = despues.capacidades.filter((c) => c.piezas.length && capAntes.has(c.id) && !capAntes.get(c.id).piezas.length);
  if (cierra.length) di(`Huecos que deja de haber: ${cierra.map((c) => `${c.id} «${c.nombre.es}»`).join('; ')}.`);
  if (actual.sellada) di(`La pieza que se sustituye se hizo sobre una versión anterior de su base y por eso el proyecto no genera todavía. La comparación es con la última edición sellada del equipo, la ${actual.sellada}.`);
  else di(`El catálogo del libro no cambia: ${r.salidas.general.indice.huella === actual.general ? 'misma huella' : '**¡HUELLA DISTINTA!**'} (${r.salidas.general.indice.huella.slice(0, 19)}…).`);
  di();
  di('## Antes de decidir: cómo mirar de dónde sale');
  di();
  di(`El generador no puede comprobar que la sesión existe ni que dice lo que la propuesta cuenta: eso lo mira quien aprueba. Está en \`${p.propuesta.sesion}\`, dentro de este repositorio. Lo mínimo es abrir ese registro y comprobar que cuenta lo que dice la propuesta. Si \`sesion\` empieza por «ensayo:», no hay registro que abrir y la propuesta no debería aprobarse en un catálogo real.`);
  if (p.propuesta.limites) { di(); di(`**Límites que declara la propuesta.** ${p.propuesta.limites.es}`); }
  if (p.propuesta.comparacion) { di(); di(`**Comparación con lo que ya hay.** ${p.propuesta.comparacion.es}`); }
  di();
  di('## Qué pasa si apruebas, y cómo se deshace');
  di();
  di('- Aprobar **no publica nada**. Copia la pieza a `equipo/` en este ordenador y apunta quién la aprobó y qué aprobó. La web, las descargas y el MCP siguen como estaban.');
  di('- Para que salga publicada hacen falta después tres pasos aparte: generar (`node build/construir.mjs`), sellar la edición (`node admin/propuestas.mjs sella`) y publicar la web.');
  di('- Antes de publicar se deshace con el control de versiones, si la carpeta está en git: `git checkout -- equipo admin/propuestas` deja todo como antes de aprobar. Sin git, haz una copia de `equipo/` y de `admin/propuestas/` antes de aprobar y devuélvelas a su sitio.');
  di('- Después de publicar no se borra una edición: se publica otra versión sin la pieza. Todavía no hay una orden que lo haga sola.');
  di('- «--por» es un nombre de la lista de `equipo/base.json`, no una firma: quién lo hizo de verdad lo dice el commit.');
  di();
  di('## Para decidir');
  di();
  di(`La **revisión** es un código corto que identifica exactamente lo que acabas de leer (la pieza, su ficha y la nota del cambio): \`${p.revision.slice(0, 12)}\`. Hay que citarla al aprobar. Si alguien cambia la propuesta después, el código cambia, la orden de abajo falla y hay que volver a ejecutar «revisa» y leerla.`);
  di();
  const quienes = necesitaEmpresa(p) ? aprobadoresDeEmpresa(base) : base.equipo.aprobadores;
  if (necesitaEmpresa(p)) {
    di(`**Esta propuesta lleva un ADR de ámbito empresa o una excepción a uno de empresa.** Solo pueden aprobarla: ${quienes.join(', ')}${Array.isArray(base.equipo.aprobadoresEmpresa) ? ' (lista «aprobadoresEmpresa» de equipo/base.json)' : ' (no hay «aprobadoresEmpresa»: vale la lista «aprobadores»)'}.`);
    di();
  }
  di(`${necesitaEmpresa(p) ? '' : `Pueden aprobar: ${base.equipo.aprobadores.join(', ')}. `}La versión actual del catálogo del equipo es la ${base.equipo.version}; la nueva la eliges tú al aprobar, y tiene que ser mayor (la orden de abajo propone ${versionEnsayo}).`);
  di();
  di('```bash');
  di(`node admin/propuestas.mjs aprueba ${p.id} --por "${quienes[0] || base.equipo.aprobadores[0]}" --revision ${p.revision.slice(0, 12)} --version ${versionEnsayo}`);
  di('```');
  di();
  di('```bash');
  di(`node admin/propuestas.mjs rechaza ${p.id} --por "${base.equipo.aprobadores[0]}" --motivo "…"`);
  di('```');
  di();
  return { texto: lineas.join('\n'), bien: true };
}

/** ¿La versión X.Y.Z `a` es mayor que `b`? Compara número a número. */
function mayorQue(a, b) {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number));
  for (let i = 0; i < 3; i++) if (x[i] !== (y[i] || 0)) return x[i] > (y[i] || 0);
  return false;
}

function siguienteVersion(v) {
  const m = /^(\d+)\.(\d+)\.(\d+)$/.exec(v);
  return m ? `${m[1]}.${Number(m[2]) + 1}.0` : v;
}

// ---------- órdenes ----------
if (orden === 'lista') {
  const ids = fs.existsSync(PROPUESTAS) ? fs.readdirSync(PROPUESTAS).filter((d) => /^PR-\d{4}$/.test(d)).sort() : [];
  if (!ids.length) console.log('No hay propuestas.');
  for (const id of ids) {
    const p = cargar(id);
    if (!p.revision) {
      const b = p.propuesta.base || {};
      const donde = p.propuesta.estado === 'consolidada-en' ? ` · juntada en ${p.propuesta.consolidadaEn}` : ' · falta consolidarla';
      console.log(`${id} · ${p.propuesta.estado} · ${p.propuesta.fecha} · mejora de ${b.id} v${b.version} · de ${p.propuesta.proponente}${donde} · ${p.propuesta.que.es}`);
      continue;
    }
    console.log(`${id} · ${p.propuesta.estado} · ${p.propuesta.fecha} · ${p.elementos.map((e) => e.id).join(', ')} · revisión ${p.revision.slice(0, 12)} · ${p.propuesta.que.es}`);
  }
} else if (orden === 'revisa') {
  const p = cargar(posicional());
  if (!p.revision) fallo(`La propuesta ${p.id} es una mejora sin consolidar (${p.propuesta.estado}): todavía no hay nada que revisar para aprobar. ` +
    'Primero la consolida el agente del administrador con admin/consolidar/SKILL.md, que deja la pieza en su carpeta equipo/ y ejecuta «consolida». La pantalla del administrador (node admin/pantalla.mjs) enseña ya la base y el derivado lado a lado.');
  const { texto, bien } = resumenDeRevision(p);
  fs.writeFileSync(path.join(p.dir, 'REVISION.md'), texto);
  console.log(texto);
  console.log(`(guardado en admin/propuestas/${p.id}/REVISION.md)`);
  process.exit(bien ? 0 : 1);
} else if (orden === 'aprueba') {
  const p = cargar(posicional());
  const por = opcion('por'), revision = opcion('revision'), version = opcion('version'), fecha = opcion('fecha') || hoy();
  if (!por || !revision || !version) fallo('Uso: aprueba PR-NNNN --por "Nombre" --revision <12 caracteres> --version X.Y.Z [--fecha AAAA-MM-DD]');
  if (p.propuesta.estado !== 'pendiente') fallo(`La propuesta ${p.id} está «${p.propuesta.estado}»: ya se decidió.`);
  if (p.errores.length) fallo('La propuesta no está bien formada:\n  ' + p.errores.join('\n  '));
  const base = leer(path.join(RAIZ, 'equipo', 'base.json'));
  if (!base.equipo.aprobadores.includes(por)) fallo(`«${por}» no está entre quienes pueden aprobar (${base.equipo.aprobadores.join(', ')}). La lista está en equipo/base.json.`);
  if (necesitaEmpresa(p) && !aprobadoresDeEmpresa(base).includes(por)) fallo(`La propuesta ${p.id} lleva un ADR de ámbito empresa o una excepción a uno de empresa, y «${por}» no está entre quienes pueden aprobarlo (${aprobadoresDeEmpresa(base).join(', ')}). La lista está en equipo/base.json («aprobadoresEmpresa»).`);
  if (revision.length < 12 || !p.revision.startsWith(revision)) fallo(`La revisión no coincide: la propuesta tal como está ahora es ${p.revision.slice(0, 12)}. Vuelve a ejecutar «revisa» y léela antes de aprobar.`);
  if (!/^\d+\.\d+\.\d+$/.test(version) || !mayorQue(version, base.equipo.version)) fallo(`Hace falta una versión nueva del catálogo del equipo, con forma X.Y.Z y mayor que la actual (la actual es ${base.equipo.version}).`);
  const ensayo = ensayar(p, { por, version, fecha });
  if (ensayo.errores.length) fallo('Con esta propuesta el catálogo no se generaría; no se ha tocado nada:\n  ' + ensayo.errores.join('\n  '));
  // Todo o nada: si algo falla a mitad, equipo/ vuelve a quedar exactamente como estaba.
  const copia = fs.mkdtempSync(path.join(os.tmpdir(), 'equipo-antes-'));
  fs.cpSync(path.join(RAIZ, 'equipo'), copia, { recursive: true });
  const deshacer = () => { fs.rmSync(path.join(RAIZ, 'equipo'), { recursive: true, force: true }); fs.cpSync(copia, path.join(RAIZ, 'equipo'), { recursive: true }); };
  let huellas, real;
  try {
    huellas = incorporar(p, RAIZ, { por, version, fecha, ensayo: false });
    real = generar(RAIZ);
    if (real.errores.length) throw new Error('el generador da errores:\n  ' + real.errores.join('\n  '));
  } catch (e) {
    deshacer();
    fs.rmSync(copia, { recursive: true, force: true });
    fallo(`No se ha podido incorporar ${p.id}; equipo/ queda como estaba. ${e.message}`);
  }
  fs.rmSync(copia, { recursive: true, force: true });
  p.propuesta.estado = 'aprobada';
  p.propuesta.decision = { tipo: 'aprobada', por, fecha, revision: 'sha256:' + p.revision, version, huellas };
  escribir(path.join(p.dir, 'propuesta.json'), p.propuesta);
  console.log(`${p.id} aprobada por ${por} (revisión ${p.revision.slice(0, 12)}). Incorporado a equipo/: ${p.elementos.map((e) => e.id).join(', ')}.`);
  console.log(`Catálogo del equipo ${version}, ${real.salidas.equipo.indice.cifras.propias} elementos propios. Falta generar (node build/construir.mjs), publicar y sellar la edición.`);
} else if (orden === 'rechaza') {
  const p = cargar(posicional());
  const por = opcion('por'), motivo = opcion('motivo');
  if (!por || !motivo) fallo('Uso: rechaza PR-NNNN --por "Nombre" --motivo "…"');
  if (p.propuesta.estado !== 'pendiente' && p.propuesta.estado !== 'sin-consolidar') fallo(`La propuesta ${p.id} está «${p.propuesta.estado}»: ya se decidió.`);
  p.propuesta.estado = 'rechazada';
  p.propuesta.decision = { tipo: 'rechazada', por, fecha: opcion('fecha') || hoy(), revision: 'sha256:' + p.revision, motivo };
  escribir(path.join(p.dir, 'propuesta.json'), p.propuesta);
  console.log(`${p.id} rechazada por ${por}: ${motivo}. Se queda en admin/propuestas/ con su motivo; no entra en equipo/.`);
} else if (orden === 'consolida') {
  // La deja lista para que una persona la revise y la apruebe. No aprueba nada: comprueba que el agente del administrador
  // ha dejado una pieza bien formada que adapta la base (o una versión nueva de la adaptación que ya había) y su nota.
  const p = cargar(posicional());
  const por = opcion('por');
  if (!por) fallo('Uso: consolida PR-NNNN --por "Nombre o agente" [--junta PR-0005,PR-0006]');
  if (p.propuesta.estado !== 'sin-consolidar') fallo(`La propuesta ${p.id} está «${p.propuesta.estado}»: solo se consolida una mejora sin consolidar.`);
  if (p.errores.length) fallo('La mejora no está bien formada:\n  ' + p.errores.join('\n  '));
  const junta = (opcion('junta') || '').split(',').map((x) => x.trim()).filter(Boolean);
  for (const j of junta) {
    const q = cargar(j);
    if (q.propuesta.estado !== 'sin-consolidar') fallo(`${j} está «${q.propuesta.estado}»: solo se juntan mejoras sin consolidar.`);
    if (!q.propuesta.base || q.propuesta.base.id !== p.propuesta.base.id) fallo(`${j} no parte de la misma pieza (${p.propuesta.base.id}).`);
  }
  if (!fs.existsSync(path.join(p.dir, 'CONSOLIDACION.md'))) fallo(`Falta admin/propuestas/${p.id}/CONSOLIDACION.md: qué se ha tomado de cada derivado, qué se ha dejado fuera y por qué, y qué versión se propone.`);
  // Se vuelve a leer como propuesta normal (con su carpeta equipo/).
  const original = structuredClone(p.propuesta);
  p.propuesta.estado = 'pendiente';
  escribir(path.join(p.dir, 'propuesta.json'), p.propuesta);
  const q = cargar(p.id);
  const deshacer = (texto) => { escribir(path.join(p.dir, 'propuesta.json'), original); fallo(texto); };
  if (q.errores.length) deshacer('La pieza consolidada no está bien formada (la mejora sigue sin consolidar):\n  ' + q.errores.join('\n  '));
  const base = p.propuesta.base.id;
  const actual = generar(RAIZ);
  const yaAdaptada = actual.errores.length ? [] : actual.salidas.equipo.indice.piezas.filter((x) => x.adapta === base).map((x) => x.id);
  const adapta = q.elementos.filter((e) => e.que === 'pieza' && (e.ficha.adapta === base || yaAdaptada.includes(e.id)));
  if (!adapta.length) deshacer(`Ninguna pieza de equipo/ adapta ${base} (campo «adapta») ni es una versión nueva de su adaptación (${yaAdaptada.join(', ') || 'no hay ninguna todavía'}).`);
  const r = ensayar(q, { por: '(ensayo de consolidación)', version: siguienteVersion(leer(path.join(RAIZ, 'equipo', 'base.json')).equipo.version), fecha: hoy(), simulado: true });
  if (r.errores.length) deshacer('Con la pieza consolidada el catálogo no se generaría (la mejora sigue sin consolidar):\n  ' + r.errores.join('\n  '));
  p.propuesta.consolidacion = { por, fecha: opcion('fecha') || hoy(), junta, nota: 'CONSOLIDACION.md' };
  escribir(path.join(p.dir, 'propuesta.json'), p.propuesta);
  for (const j of junta) {
    const f = path.join(PROPUESTAS, j, 'propuesta.json');
    const x = leer(f);
    x.estado = 'consolidada-en';
    x.consolidadaEn = p.id;
    escribir(f, x);
  }
  console.log(`${p.id} consolidada por ${por}: ${adapta.map((e) => `${e.id} v${e.ficha.version}`).join(', ')} (adapta ${base})${junta.length ? '; junta ' + junta.join(', ') : ''}.`);
  console.log(`Ya es una propuesta pendiente. Revisión ${q.revision.slice(0, 12)}. Lo siguiente lo hace una persona: node admin/propuestas.mjs revisa ${p.id}`);
} else if (orden === 'sella') {
  const r = generar(RAIZ);
  if (r.errores.length) fallo('No se puede sellar: el generador da errores.\n  ' + r.errores.join('\n  '));
  const ediciones = leerEdiciones(RAIZ);
  // Primera pasada: se mira todo y no se escribe nada. Si una edición no se puede sellar, no se sella ninguna.
  const FICHEROS = ['catalogo.json', 'catalogo.zip', 'huellas.json'];
  const plan = [];
  for (const [capa, { indice }] of Object.entries(r.salidas)) {
    ediciones[capa] = ediciones[capa] || {};
    if (ediciones[capa][indice.version]) { console.log(`${capa} ${indice.version}: ya estaba sellada (${indice.huella.slice(0, 19)}…).`); continue; }
    // Una edición sellada se archiva tal como se publica (ediciones/<capa>/<versión>/), para poder volver a ella:
    // quien fijó esa versión, o un vídeo que la enseña, la sigue teniendo aunque el catálogo avance.
    const enDist = path.join(RAIZ, 'dist', capa);
    const generado = fs.existsSync(path.join(enDist, 'catalogo.json')) ? JSON.parse(fs.readFileSync(path.join(enDist, 'catalogo.json'), 'utf8')) : null;
    if (!generado || generado.version !== indice.version || generado.huella !== indice.huella) fallo(`No se puede sellar ${capa} ${indice.version}: dist/${capa} no es esa edición. Ejecuta antes: node build/construir.mjs`);
    const archivo = path.join(RAIZ, 'ediciones', capa, indice.version);
    // Lo archivado no se pisa nunca: si la carpeta ya existe, tiene que ser idéntica a lo que se va a sellar.
    if (fs.existsSync(archivo)) {
      const distintos = FICHEROS.filter((n) => !fs.existsSync(path.join(archivo, n)) || !fs.readFileSync(path.join(archivo, n)).equals(fs.readFileSync(path.join(enDist, n))));
      if (distintos.length) {
        fallo(`No se puede sellar ${capa} ${indice.version}: ya hay una edición archivada en ediciones/${capa}/${indice.version}/ y su contenido no es el que se va a sellar (distinto o ausente: ${distintos.join(', ')}). Lo archivado no se pisa. No se ha escrito nada.\n` +
          `  - Si has cambiado el catálogo, sube la versión (la que das a «aprueba» con --version) y vuelve a generar.\n` +
          `  - Si estás empezando un catálogo nuevo a partir del ejemplo, borra a mano las carpetas de ejemplo ediciones/${capa}/* y vuelve a sellar.`);
      }
    }
    // Si la edición lleva el kit (el modelo y el extractor del visor), sus dos zip se archivan con ella, tal como los fija el índice:
    // el MCP los sirve de ahí cuando alguien fija esta edición y los zip vivos de la web ya son de una versión posterior.
    const kit = [];
    for (const [id, f] of Object.entries(KIT_FUENTES)) {
      const fijado = indice.kit && indice.kit[id];
      if (!fijado) continue;
      const origenZip = path.join(RAIZ, f.zip);
      if (!fs.existsSync(origenZip) || huellaDe(fs.readFileSync(origenZip)) !== fijado.huella) fallo(`No se puede sellar ${capa} ${indice.version}: ${f.zip} no es el que fija el índice (${fijado.huella.slice(0, 19)}…). Ejecuta antes: node build/construir.mjs`);
      kit.push({ nombre: path.basename(f.zip), origenZip });
    }
    if (fs.existsSync(archivo)) {
      const distintosKit = kit.filter((k) => !fs.existsSync(path.join(archivo, 'kit', k.nombre)) || !fs.readFileSync(path.join(archivo, 'kit', k.nombre)).equals(fs.readFileSync(k.origenZip)));
      if (distintosKit.length) fallo(`No se puede sellar ${capa} ${indice.version}: la edición archivada en ediciones/${capa}/${indice.version}/ no lleva el kit que se va a sellar (${distintosKit.map((k) => k.nombre).join(', ')}). Lo archivado no se pisa.`);
    }
    plan.push({ capa, indice, enDist, archivo, kit });
  }
  // Segunda pasada: ya está todo comprobado, ahora se escribe.
  for (const { capa, indice, enDist, archivo, kit } of plan) {
    fs.mkdirSync(archivo, { recursive: true });
    for (const n of FICHEROS) fs.copyFileSync(path.join(enDist, n), path.join(archivo, n));
    if (kit.length) fs.mkdirSync(path.join(archivo, 'kit'), { recursive: true });
    for (const k of kit) fs.copyFileSync(k.origenZip, path.join(archivo, 'kit', k.nombre));
    ediciones[capa][indice.version] = { huella: indice.huella, sellada: opcion('fecha') || hoy(), ...(opcion('nota') ? { nota: opcion('nota') } : {}) };
    console.log(`${capa} ${indice.version}: sellada con ${indice.huella.slice(0, 19)}… y archivada en ediciones/${capa}/${indice.version}/${kit.length ? ' con su kit (' + kit.map((k) => k.nombre).join(', ') + ')' : ''}`);
  }
  if (plan.length) { fs.mkdirSync(path.join(RAIZ, 'admin'), { recursive: true }); escribir(path.join(RAIZ, 'admin', 'ediciones.json'), ediciones); }
} else {
  fallo('Órdenes: lista · consolida PR-NNNN --por … [--junta …] · revisa PR-NNNN · aprueba PR-NNNN --por … --revision … --version … · rechaza PR-NNNN --por … --motivo … · sella');
}
