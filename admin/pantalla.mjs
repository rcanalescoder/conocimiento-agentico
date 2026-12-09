// La pantalla del administrador: un servidor local, de solo lectura, que enseña lo que hay en admin/propuestas/.
//
//   node admin/pantalla.mjs [--raiz <carpeta>] [--puerto 4321]
//
// Escucha solo en 127.0.0.1. No escribe nada y no aprueba nada: enseña la mejora y la orden exacta que una persona
// copia a la terminal (node admin/propuestas.mjs aprueba …). Las huellas y la revisión no se calculan aquí: se leen de
// «propuestas.mjs lista», para que haya una sola cuenta.
// Sin dependencias.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ_POR_DEFECTO = path.dirname(AQUI);
const args = process.argv.slice(2);
const opcion = (nombre) => { const i = args.indexOf('--' + nombre); return i >= 0 ? args[i + 1] : null; };
const RAIZ = path.resolve(opcion('raiz') || RAIZ_POR_DEFECTO);
const PUERTO = Number(opcion('puerto') || 4321);
const PROPUESTAS = path.join(RAIZ, 'admin', 'propuestas');
const ESTATICOS = path.join(AQUI, 'pantalla');
const ORDENES = path.join(AQUI, 'propuestas.mjs');
const MAX_TEXTO = 400_000;   // un fichero más grande no se enseña entero: esto es para leer, no para volcar

const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.json': 'application/json; charset=utf-8' };
const CABECERAS = {
  'Content-Security-Policy': "default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Cache-Control': 'no-store'
};

// ---------- lectura ----------
const leerJson = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
const leerTexto = (f) => {
  try {
    const st = fs.statSync(f);
    if (!st.isFile()) return null;
    const t = fs.readFileSync(f, 'utf8');
    return t.length > MAX_TEXTO ? t.slice(0, MAX_TEXTO) + '\n… (recortado: el fichero es más largo de lo que esta pantalla enseña)\n' : t;
  } catch { return null; }
};
const idsDePropuestas = () => (fs.existsSync(PROPUESTAS) ? fs.readdirSync(PROPUESTAS).filter((d) => /^PR-\d{4}$/.test(d)).sort() : []);

/** Cada pieza de la carpeta equipo/ de una propuesta, con su ficha y su texto. */
function piezasDe(dir) {
  const salida = [];
  const raiz = path.join(dir, 'equipo', 'artifacts');
  if (!fs.existsSync(raiz)) return salida;
  for (const tipo of fs.readdirSync(raiz).sort()) {
    const dt = path.join(raiz, tipo);
    if (!fs.statSync(dt).isDirectory()) continue;
    for (const id of fs.readdirSync(dt).sort()) {
      const ficha = leerJson(path.join(dt, id, 'ficha.json'));
      if (!ficha) continue;
      const archivo = typeof ficha.archivo === 'string' ? path.basename(ficha.archivo) : null;
      salida.push({ id: ficha.id || id, tipo: ficha.tipo || tipo, carpeta: tipo, titulo: ficha.titulo || null, version: ficha.version || null, adapta: ficha.adapta || null,
        capacidades: ficha.capacidades || [], huella: ficha.huella || null, ambito: ficha.ambito || null, decision: ficha.decision || null,
        versionAnterior: ficha.versionAnterior && ficha.versionAnterior.version || null, archivo, texto: archivo ? leerTexto(path.join(dt, id, archivo)) : null });
    }
  }
  const caps = path.join(dir, 'equipo', 'capabilities');
  if (fs.existsSync(caps)) for (const f of fs.readdirSync(caps).sort().filter((x) => x.endsWith('.json'))) {
    const c = leerJson(path.join(caps, f));
    if (c) salida.push({ id: c.id || f.replace(/\.json$/, ''), tipo: 'capacidad', carpeta: 'capabilities', titulo: c.titulo || c.nombre || null, version: null, adapta: null, capacidades: [], huella: null, archivo: null, texto: null });
  }
  return salida;
}

/** «lista» de propuestas.mjs, tal cual: de ahí sale la revisión de cada propuesta pendiente. */
function revisiones() {
  return new Promise((resolve) => {
    execFile(process.execPath, [ORDENES, 'lista', '--raiz', RAIZ], { timeout: 20_000, maxBuffer: 4_000_000 }, (error, stdout) => {
      const mapa = {};
      if (!error) for (const linea of String(stdout).split('\n')) {
        const m = /^(PR-\d{4}) · .*? revisión ([0-9a-f]{12}) ·/.exec(linea);
        if (m) mapa[m[1]] = m[2];
      }
      resolve(mapa);
    });
  });
}

const siguienteVersion = (v) => { const m = /^(\d+)\.(\d+)\.(\d+)$/.exec(v || ''); return m ? `${m[1]}.${Number(m[2]) + 1}.0` : null; };
const conRaiz = () => (RAIZ === RAIZ_POR_DEFECTO ? '' : ` --raiz ${comillas(RAIZ)}`);
const comillas = (t) => (/^[\w./:@%+=,-]+$/.test(t) ? t : `'${String(t).replace(/'/g, `'\\''`)}'`);

/** Lo que toca hacer a continuación con una propuesta: lo decide el estado, y se enseña la orden exacta. */
function ordenSiguiente(id, propuesta, hermanas, revisionActual, hayRevisionMd, textoRevision) {
  const estado = propuesta.estado;
  const R = conRaiz();
  if (estado === 'sin-consolidar') {
    const junta = hermanas.map((h) => h.id);
    const final = `node admin/propuestas.mjs consolida ${id} --por "Agente del administrador"${junta.length ? ` --junta ${junta.join(',')}` : ''}${R}`;
    const encargo = junta.length
      ? `Consolida la mejora ${id} siguiendo admin/consolidar/SKILL.md. Junta con ella ${junta.join(' y ')}, ${junta.length === 1 ? 'que parte' : 'que parten'} de la misma pieza (${propuesta.base && propuesta.base.id}).`
      : `Consolida la mejora ${id} siguiendo admin/consolidar/SKILL.md.`;
    return { clase: 'agente', fase: 'consolidar', titulo: 'Falta consolidarla', texto: 'Esta mejora todavía no es una pieza del catálogo. La consolida el agente del administrador: lee la base y los derivados, escribe la pieza del equipo y su nota (CONSOLIDACION.md), y termina con la orden «consolida».',
      pasos: [{ etiqueta: 'Encárgaselo a tu agente', tipo: 'agente', orden: encargo }, { etiqueta: 'Con lo que el agente ejecuta al terminar', tipo: 'terminal', orden: final }] };
  }
  if (estado === 'consolidada-en') return { clase: 'hecho', fase: 'juntada', titulo: `Se juntó en ${propuesta.consolidadaEn}`, texto: `Esta mejora no se decide por separado: va dentro de ${propuesta.consolidadaEn}.`, pasos: [] };
  if (estado === 'pendiente') {
    const ids = id;
    const revisa = `node admin/propuestas.mjs revisa ${ids}${R}`;
    const vigente = revisionActual && hayRevisionMd && textoRevision && textoRevision.includes(revisionActual);
    if (!vigente) return { clase: 'persona', fase: 'revisar', titulo: 'Falta revisarla', texto: 'Lista para que una persona la revise. «revisa» escribe REVISION.md con todo lo que acabaría publicado y la revisión que hay que citar al aprobar.',
      pasos: [{ etiqueta: 'Revísala', tipo: 'terminal', orden: revisa }] };
    const base = leerJson(path.join(RAIZ, 'equipo', 'base.json'));
    const aprobadores = (base && base.equipo && base.equipo.aprobadores) || [];
    const version = siguienteVersion(base && base.equipo && base.equipo.version) || 'X.Y.Z';
    const aprueba = `node admin/propuestas.mjs aprueba ${ids} --por "${aprobadores[0] || 'Nombre'}" --revision ${revisionActual} --version ${version}${R}`;
    const rechaza = `node admin/propuestas.mjs rechaza ${ids} --por "${aprobadores[0] || 'Nombre'}" --motivo "…"${R}`;
    return { clase: 'persona', fase: 'decidir', titulo: 'Lista para decidir', texto: 'Ya está revisada. Esta pantalla no aprueba nada: la orden la ejecuta una persona de la lista de aprobadores' + (aprobadores.length ? ` (${aprobadores.join(', ')})` : '') + '. La versión propuesta es la siguiente del catálogo del equipo; cámbiala si toca otra.',
      pasos: [{ etiqueta: 'Aprobar', tipo: 'terminal', orden: aprueba }, { etiqueta: 'o rechazar', tipo: 'terminal', orden: rechaza }, { etiqueta: 'Si el contenido cambia antes, vuelve a revisar', tipo: 'terminal', orden: revisa }] };
  }
  if (estado === 'aprobada') return { clase: 'hecho', fase: 'hecho', titulo: 'Aprobada', texto: 'Ya está en equipo/. Falta, si no se ha hecho, generar, publicar y sellar la edición.', pasos: [{ etiqueta: 'Generar', tipo: 'terminal', orden: 'node build/construir.mjs' }] };
  if (estado === 'rechazada') return { clase: 'hecho', fase: 'hecho', titulo: 'Rechazada', texto: 'Se queda en admin/propuestas/ con su motivo; no entra en equipo/.', pasos: [] };
  return { clase: 'hecho', fase: 'hecho', titulo: estado, texto: '', pasos: [] };
}

function resumen(id, propuesta) {
  const esMejora = propuesta.tipo === 'mejora';
  const b = propuesta.base || null;
  return { id, estado: propuesta.estado, tipo: esMejora ? 'mejora' : 'propuesta', fecha: propuesta.fecha || null, proponente: propuesta.proponente || null, proyecto: propuesta.proyecto || null,
    que: propuesta.que && propuesta.que.es || '', base: b ? { id: b.id, version: b.version, catalogo: b.catalogo || null, catalogoVersion: b.catalogoVersion || null } : null,
    consolidadaEn: propuesta.consolidadaEn || null, decision: propuesta.decision ? { tipo: propuesta.decision.tipo, por: propuesta.decision.por, fecha: propuesta.decision.fecha } : null };
}

function lista() {
  const todas = [];
  for (const id of idsDePropuestas()) {
    const p = leerJson(path.join(PROPUESTAS, id, 'propuesta.json'));
    if (p) todas.push(resumen(id, p));
  }
  for (const r of todas) {
    if (r.estado === 'sin-consolidar' && r.base) r.mismaBase = todas.filter((o) => o.estado === 'sin-consolidar' && o.base && o.base.id === r.base.id).map((o) => o.id);
  }
  return todas;
}

async function detalle(id) {
  const dir = path.join(PROPUESTAS, id);
  const propuesta = leerJson(path.join(dir, 'propuesta.json'));
  if (!propuesta) return null;
  const esMejora = propuesta.tipo === 'mejora';
  const salida = { ...resumen(id, propuesta), propuesta };
  const piezas = piezasDe(dir);
  salida.piezas = piezas;
  salida.consolidacion = leerTexto(path.join(dir, 'CONSOLIDACION.md'));
  const revisionMd = leerTexto(path.join(dir, 'REVISION.md'));
  salida.revision = revisionMd;
  let hermanas = [];
  if (esMejora && propuesta.base) {
    const b = propuesta.base, d = propuesta.derivado || {};
    salida.textos = { base: b.fichero ? leerTexto(path.join(dir, 'base', path.basename(b.fichero))) : null, derivado: d.fichero ? leerTexto(path.join(dir, 'derivado', path.basename(d.fichero))) : null };
    salida.consolidada = piezas.find((x) => x.adapta === b.id) || null;
    // Las otras mejoras de la misma pieza: las que se pueden juntar (si esta está sin consolidar) o las que ya se juntaron.
    const ids = propuesta.estado === 'sin-consolidar'
      ? idsDePropuestas().filter((o) => o !== id)
      : ((propuesta.consolidacion && propuesta.consolidacion.junta) || []);
    for (const o of ids) {
      const q = leerJson(path.join(PROPUESTAS, o, 'propuesta.json'));
      if (!q || q.tipo !== 'mejora' || !q.base || q.base.id !== b.id) continue;
      if (propuesta.estado === 'sin-consolidar' && q.estado !== 'sin-consolidar') continue;
      const f = q.derivado && q.derivado.fichero;
      hermanas.push({ id: o, proponente: q.proponente || null, proyecto: q.proyecto || null, fecha: q.fecha || null, que: q.que && q.que.es || '', motivo: q.motivo && q.motivo.es || '',
        huellaDerivado: q.derivado && q.derivado.huella || null, derivado: f ? leerTexto(path.join(PROPUESTAS, o, 'derivado', path.basename(f))) : null });
    }
  }
  salida.hermanas = hermanas;
  const revisiones_ = propuesta.estado === 'pendiente' ? await revisiones() : {};
  salida.revisionActual = revisiones_[id] || null;
  salida.siguiente = ordenSiguiente(id, propuesta, propuesta.estado === 'sin-consolidar' ? hermanas : [], salida.revisionActual, !!revisionMd, revisionMd);
  return salida;
}

// ---------- servidor ----------
function responde(res, codigo, cuerpo, tipo) {
  res.writeHead(codigo, { 'Content-Type': tipo, ...CABECERAS });
  res.end(cuerpo);
}
const json = (res, codigo, valor) => responde(res, codigo, JSON.stringify(valor), 'application/json; charset=utf-8');

/** Un fichero de pantalla/: se resuelve y se comprueba que sigue dentro de la carpeta (sirve contra ../ y contra %2e%2e). */
function estatico(res, ruta) {
  let rel;
  try { rel = decodeURIComponent(ruta); } catch { return json(res, 404, { error: 'No existe.' }); }
  if (rel.includes('\0')) return json(res, 404, { error: 'No existe.' });
  if (rel === '/' || rel === '') rel = '/index.html';
  const f = path.resolve(ESTATICOS, '.' + rel);
  if (f !== ESTATICOS && !f.startsWith(ESTATICOS + path.sep)) return json(res, 404, { error: 'No existe.' });
  let datos;
  try { if (!fs.statSync(f).isFile()) throw new Error(); datos = fs.readFileSync(f); } catch { return json(res, 404, { error: 'No existe.' }); }
  responde(res, 200, datos, TIPOS[path.extname(f)] || 'application/octet-stream');
}

export function crearServidor() {
  return http.createServer(async (req, res) => {
    try {
      // Contra el «DNS rebinding»: solo se atiende a quien llama a esta máquina por su nombre local.
      const host = String(req.headers.host || '').replace(/:\d+$/, '');
      if (!['127.0.0.1', 'localhost', '[::1]'].includes(host)) return json(res, 403, { error: 'Esta pantalla solo contesta en 127.0.0.1.' });
      if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Esta pantalla es de solo lectura.' });
      const url = new URL(req.url, 'http://127.0.0.1');
      const ruta = url.pathname;
      if (ruta === '/api/propuestas') return json(res, 200, { raiz: RAIZ, propuestas: lista() });
      const m = /^\/api\/propuestas\/([^/]*)$/.exec(ruta);
      if (m) {
        if (!/^PR-\d{4}$/.test(m[1])) return json(res, 404, { error: 'Identificador no válido: tiene que ser PR-NNNN.' });
        const d = await detalle(m[1]);
        return d ? json(res, 200, d) : json(res, 404, { error: `No existe la propuesta ${m[1]}.` });
      }
      if (ruta.startsWith('/api/')) return json(res, 404, { error: 'No existe.' });
      estatico(res, ruta);
    } catch (e) {
      json(res, 500, { error: 'Algo ha fallado al leer la carpeta de propuestas.' });
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const servidor = crearServidor();
  servidor.on('error', (e) => { console.error(e.code === 'EADDRINUSE' ? `El puerto ${PUERTO} está ocupado. Prueba con --puerto <otro>.` : e.message); process.exit(1); });
  servidor.listen(PUERTO, '127.0.0.1', () => {
    console.log(`Pantalla del administrador: http://127.0.0.1:${PUERTO}/`);
    console.log(`Propuestas leídas de ${PROPUESTAS} (solo lectura). Ctrl+C para parar.`);
  });
}
