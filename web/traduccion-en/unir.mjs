// Construye catalogo-en.json: la traducción inglesa de un catálogo, en un fichero aparte que el catálogo web carga
// solo cuando se abre en inglés. El catálogo (catalogo.json) no se toca: está sellado y es la fuente.
//
//   node web/traduccion-en/unir.mjs <catalogo.json> <catalogo-en.json>
//
// De dónde sale cada cosa:
//   - capacidades (nombre y «qué es»): la traducción de la guía, web/traduccion-en/guia-en.js;
//   - títulos de pieza: el inglés del propio catálogo y, si no lo trae, la guía o piezas/<ID>.json;
//   - descripción, «a qué aplica», motivo de la excepción y texto de cada pieza: piezas/<ID>.json y piezas/<ID>.md;
//   - la orden de cada hook (con los nombres de fichero en inglés): piezas/<ID>.json;
//   - grupos, frases de la petición de arranque y registro de cambios: extras.json.
// huellas.json guarda la huella de cada pieza en castellano cuando se tradujo. Si la pieza cambia en el catálogo, su
// traducción deja de usarse (se ve en castellano) y el programa lo avisa, para que se vuelva a traducir.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { primerInvisible } from '../../build/nucleo.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '../..');

export function cargaGuia() {
  const ctx = { window: {} };
  const f = path.join(RAIZ, 'web/traduccion-en/guia-en.js');
  vm.runInNewContext(sinInvisibles(f, fs.readFileSync(f, 'utf8')), ctx);
  // También los valores ya interpretados: en un .js pueden venir escritos como '\u00AD'.
  sinInvisibles(f, JSON.stringify(ctx.window.MAPA_EN), { escapado: true });
  return ctx.window.MAPA_EN;
}
// La traducción llega al agente igual que el original, así que tampoco puede llevar caracteres invisibles (los mismos que rechaza el
// generador, build/nucleo.mjs). Si alguno aparece, no se construye nada: se dice el fichero, la línea y el código.
export function sinInvisibles(f, texto, { escapado = false } = {}) {
  const h = primerInvisible(texto);
  if (h) throw new Error(`[invisible] ${path.relative(RAIZ, f)}${escapado ? ' (escrito como escape)' : ':' + h.linea} ${h.codigo}: carácter invisible en una traducción; escribe su código o quítalo`);
  return texto;
}
const lee = f => fs.existsSync(f) ? sinInvisibles(f, fs.readFileSync(f, 'utf8')) : null;
// JSON.stringify no escapa los invisibles: al volver a escribir lo leído salen tal cual los que venían como \u202E.
export const leeJson = f => { const t = lee(f); if (t === null) return null; const v = JSON.parse(t); sinInvisibles(f, JSON.stringify(v), { escapado: true }); return v; };

/** La configuración de un hook en inglés (claves inglesas), con la orden ya traducida si la hay. La usan el ZIP y el catálogo inglés que lee el MCP. */
export function configuracionHookEn(contenidoEs, orden, ordenCodex) {
  const h = JSON.parse(contenidoEs);
  const ingles = { event: h.evento, matcher: h.matcher, command: orden !== undefined ? orden : h.orden, ...(h.siFalla === 'block' ? { onFailure: 'block' } : {}),
    ...(h.codex ? { codex: { event: h.codex.evento, matcher: h.codex.matcher, command: ordenCodex !== undefined ? ordenCodex : h.codex.orden, timeout: h.codex.timeout, ...(h.codex.onFailure ? { onFailure: h.codex.onFailure } : {}) } } : {}) };
  return JSON.stringify(ingles, null, 2) + '\n';
}

export function construye(catalogo, { avisa = () => {} } = {}) {
  const guia = cargaGuia();
  const extras = leeJson(path.join(AQUI, 'extras.json')) || {};
  const huellas = leeJson(path.join(AQUI, 'huellas.json')) || {};
  const salida = { formato: 'catalogo-agentico-en/1', catalogo: catalogo.id, version: catalogo.version, capacidades: {}, piezas: {}, grupos: {}, arranque: null, cambios: [] };

  for (const c of catalogo.capacidades) {
    const g = guia.capacidades[c.id];
    if (!g) { avisa(`capacidad sin traducción: ${c.id}`); continue; }
    const x = {};
    if (!(c.nombre && c.nombre.en)) x.nombre = g.nombre;
    if (c.que && !c.que.en && g.que) x.que = g.que;
    if (Object.keys(x).length) salida.capacidades[c.id] = x;
  }

  for (const p of catalogo.piezas) {
    const campos = leeJson(path.join(AQUI, 'piezas', p.id + '.json')) || {};
    const texto = lee(path.join(AQUI, 'piezas', p.id + '.md'));
    const x = {};
    if (p.titulo && !p.titulo.en) {
      // El título de una skill es su nombre, que en inglés es otro (nombres.json): manda el de piezas/<ID>.json
      const t = (p.tipo === 'skill' && campos.titulo) || (guia.piezas[p.id] && guia.piezas[p.id].titulo) || campos.titulo;
      if (t) x.titulo = t; else avisa(`pieza sin título en inglés: ${p.id}`);
    }
    if (p.descripcion && p.descripcion.es && !p.descripcion.en) {
      if (campos.descripcion) x.descripcion = campos.descripcion; else avisa(`pieza sin descripción en inglés: ${p.id}`);
    }
    if (p.aplicabilidad && p.aplicabilidad.es && !p.aplicabilidad.en) {
      if (campos.aplicabilidad) x.aplicabilidad = campos.aplicabilidad; else avisa(`pieza sin «a qué aplica» en inglés: ${p.id}`);
    }
    const motivo = p.decision && p.decision.excepcion && p.decision.excepcion.motivo;
    if (motivo && motivo.es && !motivo.en) {
      if (campos.motivoExcepcion) x.motivoExcepcion = campos.motivoExcepcion; else avisa(`ADR sin el motivo de su excepción en inglés: ${p.id}`);
    }
    if (p.contenido && p.tipo !== 'hook') {
      if (texto === null) avisa(`pieza sin texto en inglés: ${p.id}`);
      else if (huellas[p.id] && huellas[p.id] !== p.huella) avisa(`la pieza ${p.id} ha cambiado desde que se tradujo: se queda en castellano`);
      else x.contenido = texto;
    }
    // La orden de un hook, con los nombres de fichero en inglés (la pone aplicar-nombres.mjs)
    if (p.tipo === 'hook' && campos.orden) {
      if (huellas[p.id] && huellas[p.id] !== p.huella) avisa(`el hook ${p.id} ha cambiado desde que se tradujo: su orden se queda en castellano`);
      else {
        x.orden = campos.orden;
        if (campos.ordenCodex) x.ordenCodex = campos.ordenCodex;
        const programa = campos.programa && lee(path.join(AQUI, 'programas', campos.programa));
        if (programa) x.programa = { fichero: campos.programa, contenido: programa };
        else if (p.programa) avisa(`el hook ${p.id} no tiene su programa en inglés`);
      }
    }
    // El texto exacto del hook en inglés (claves inglesas), el mismo que lleva el ZIP y el que entrega el MCP: una sola fuente.
    if (p.tipo === 'hook' && p.contenido) x.configuracion = configuracionHookEn(p.contenido, x.orden, x.ordenCodex);
    if (Object.keys(x).length) salida.piezas[p.id] = x;
  }

  const grupos = new Set(catalogo.piezas.map(p => p.grupo).filter(Boolean));
  for (const g of grupos) {
    if (extras.grupos && extras.grupos[g]) salida.grupos[g] = extras.grupos[g];
    else avisa(`grupo sin traducción: ${g}`);
  }

  const frases = catalogo.arranque && catalogo.arranque.frases;
  const frasesEn = extras.arranque && extras.arranque.frases;
  if (frases && frasesEn && frasesEn.length === frases.length) salida.arranque = { frases: frasesEn };
  else if (frases) avisa(`frases de arranque: ${frases.length} en castellano y ${frasesEn ? frasesEn.length : 0} en inglés`);

  for (const c of catalogo.cambios || []) {
    const t = (extras.cambios || []).find(x => x.version === c.version && x.fecha === c.fecha);
    if (t) salida.cambios.push({ version: c.version, fecha: c.fecha, iteracion: t.iteracion, que: t.que });
    else avisa(`cambio sin traducción: ${c.version} ${c.fecha}`);
  }
  return salida;
}

// Apunta en huellas.json la huella actual de cada pieza traducida (se usa al terminar una traducción).
export function apuntaHuellas(catalogos) {
  const f = path.join(AQUI, 'huellas.json');
  const h = leeJson(f) || {};
  for (const cat of catalogos) for (const p of cat.piezas)
    if (['.md', ...(p.tipo === 'hook' ? ['.json'] : [])].some(x => fs.existsSync(path.join(AQUI, 'piezas', p.id + x)))) h[p.id] = p.huella;
  fs.writeFileSync(f, JSON.stringify(Object.fromEntries(Object.entries(h).sort()), null, 1) + '\n');
  return Object.keys(h).length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [, , entrada, destino, opcion] = process.argv;
  if (entrada === '--huellas') {
    const cats = process.argv.slice(3).map(f => JSON.parse(fs.readFileSync(f, 'utf8')));
    console.log('huellas apuntadas:', apuntaHuellas(cats));
  } else {
    if (!entrada || !destino) { console.error('uso: node web/traduccion-en/unir.mjs <catalogo.json> <catalogo-en.json>'); process.exit(2); }
    const avisos = [];
    const r = construye(JSON.parse(fs.readFileSync(entrada, 'utf8')), { avisa: m => avisos.push(m) });
    fs.writeFileSync(destino, JSON.stringify(r));
    avisos.forEach(m => console.warn('aviso:', m));
    console.log(`${destino}: ${Object.keys(r.capacidades).length} capacidades, ${Object.keys(r.piezas).length} piezas, ${avisos.length} avisos`);
    if (opcion === '--estricto' && avisos.length) process.exit(1);
  }
}
