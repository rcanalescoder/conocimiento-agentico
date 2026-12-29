// Núcleo del generador: lectura de las dos capas, validación (§7.2), composición (§7.4) y zip determinista.
// Sin dependencias de npm. Lo usan build/construir.mjs y las pruebas de build/pruebas/.
import { VIGENTE } from './modelo-vigente.mjs';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';

// ---------- Utilidades ----------
export const sha256Hex = (datos) => crypto.createHash('sha256').update(datos).digest('hex');
export const huellaDe = (datos) => 'sha256:' + sha256Hex(datos);

/** JSON canónico: claves ordenadas alfabéticamente en todos los niveles, sin espacios. */
export function canonico(v) {
  const ordenar = (x) => {
    if (Array.isArray(x)) return x.map(ordenar);
    if (x && typeof x === 'object') return Object.fromEntries(Object.keys(x).sort().map((k) => [k, ordenar(x[k])]));
    return x;
  };
  return JSON.stringify(ordenar(v));
}

/**
 * Huella de un elemento de la capa del equipo tal como se aprueba: su ficha y, si es una pieza, su contenido.
 * Quedan fuera los tres campos que escribe la propia aprobación (`estado`, `desde` y `procedencia.aprobadoPor`), para que
 * la huella de lo que se propuso y la de lo que se incorporó sean la misma. Cualquier otro cambio da otra huella.
 */
export function huellaDeElemento(ficha, datos) {
  const { estado, desde, ...resto } = ficha;
  if (resto.procedencia && typeof resto.procedencia === 'object') {
    const { aprobadoPor, ...procedencia } = resto.procedencia;
    resto.procedencia = procedencia;
  }
  return huellaDe(canonico(resto) + '\n' + (datos ? sha256Hex(datos) : ''));
}

const leerJson = (ruta) => JSON.parse(fs.readFileSync(ruta, 'utf8'));
const existe = (ruta) => fs.existsSync(ruta);

// ---------- Caracteres invisibles ----------
// Un agente lee el texto entero, también lo que la persona no ve: caracteres de formato (ancho cero, controles bidireccionales,
// U+FEFF, guion opcional), los de etiqueta (U+E0000 a U+E007F) y los separadores U+2028 y U+2029. Con ellos se pueden esconder
// instrucciones en una pieza sin que se note al revisarla, y la huella no lo evita porque se calcula sobre el mismo texto. Ninguna
// pieza los necesita: si hay que hablar de uno, se escribe su código (U+202E). El servidor MCP lleva una copia literal de este
// bloque (una prueba comprueba que son iguales); por eso va entre las dos marcas y sin dependencias.
// --- invisibles: inicio ---
const INVISIBLE = /[\p{Cf}\u2028\u2029\u{E0000}-\u{E007F}]/u;
const INVISIBLES = new RegExp(INVISIBLE.source, 'gu');
const codigoUnicode = (c) => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
/** El primer carácter invisible de un texto, con su línea (desde 1; CRLF cuenta como un salto) y su código, o null. No repite el texto. */
function primerInvisible(texto) {
  const s = String(texto);
  const m = INVISIBLE.exec(s);
  if (!m) return null;
  return { linea: s.slice(0, m.index).split(/\r\n|\r|\n/).length, codigo: codigoUnicode(m[0]) };
}
// --- invisibles: fin ---

/** Busca invisibles también en las cadenas de un JSON ya leído (claves y valores), para los que venían escritos como \u202E. */
function invisibleEnValor(valor, ruta = '') {
  if (typeof valor === 'string') { const h = primerInvisible(valor); return h ? { ...h, campo: ruta || '(raíz)' } : null; }
  if (Array.isArray(valor)) { for (let i = 0; i < valor.length; i++) { const h = invisibleEnValor(valor[i], `${ruta}[${i}]`); if (h) return h; } return null; }
  if (valor && typeof valor === 'object') {
    for (const [k, v] of Object.entries(valor)) {
      const donde = ruta ? `${ruta}.${k}` : k;
      const hk = primerInvisible(k); if (hk) return { ...hk, campo: `clave ${donde}` };
      const h = invisibleEnValor(v, donde); if (h) return h;
    }
  }
  return null;
}
/** La ruta de un campo para un mensaje, con los invisibles escritos como su código (una clave puede llevarlos). */
const rutaVisible = (r) => r.replace(INVISIBLES, (c) => `[${codigoUnicode(c)}]`);
/** El error [invisible] de un fichero de texto, o null. `datos` puede ser un Buffer. */
function errorInvisible(rel, datos) {
  const h = primerInvisible(Buffer.isBuffer(datos) ? datos.toString('utf8') : datos);
  return h ? `[invisible] ${rel}:${h.linea} ${h.codigo}: carácter invisible; escribe su código o quítalo` : null;
}
/** Lee un JSON y comprueba que no lleva invisibles, ni escritos tal cual ni escapados. Los problemas van a `errores`. */
function leerJsonSinInvisibles(ruta, rel, errores) {
  const texto = fs.readFileSync(ruta, 'utf8');
  const e = errorInvisible(rel, texto);
  if (e) errores.push(e);
  const valor = JSON.parse(texto);
  if (!e) {
    const h = invisibleEnValor(valor);
    if (h) errores.push(`[invisible] ${rel} (${rutaVisible(h.campo)}) ${h.codigo}: carácter invisible escrito como escape; escribe su código o quítalo`);
  }
  return valor;
}
export { primerInvisible };
const subcarpetas = (dir) => (existe(dir) ? fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort() : []);
const ficherosJson = (dir) => (existe(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort() : []);
const comparar = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
// La petición de inicio, el texto del libro y las dos explicaciones del método.
// El papel inicial-existente-breve solo aparece en ediciones anteriores.
// Cubren muchas capacidades a la vez y por eso no cuentan como pieza de ninguna ni en las cifras.
const PAPELES_DE_ARRANQUE = new Set(['arranque', 'inicial', 'inicial-existente', 'inicial-breve', 'inicial-existente-breve']);
export const deArranque = (p) => PAPELES_DE_ARRANQUE.has(p.papel);

// ---------- Validación mínima contra JSON Schema ----------
// Soporta: type (uno o varios), required, properties, items, enum, pattern, minLength, minItems, oneOf y $ref local a #/$defs/….
function tipoDe(v) {
  if (v === null) return 'null';
  if (Array.isArray(v)) return 'array';
  if (Number.isInteger(v)) return 'integer';
  return typeof v; // string, number, boolean, object
}

export function validarContraEsquema(valor, esquema, raiz = esquema, ruta = '') {
  const donde = ruta || '(raíz)';
  if (esquema.$ref) {
    const clave = esquema.$ref.replace('#/$defs/', '');
    const def = raiz.$defs && raiz.$defs[clave];
    if (!def) return [`${donde}: esquema con referencia desconocida ${esquema.$ref}`];
    return validarContraEsquema(valor, def, raiz, ruta);
  }
  if (esquema.oneOf) {
    return esquema.oneOf.some((s) => validarContraEsquema(valor, s, raiz, ruta).length === 0)
      ? [] : [`${donde}: el valor no cumple ninguna de las formas admitidas`];
  }
  const errores = [];
  if (esquema.enum && !esquema.enum.some((e) => JSON.stringify(e) === JSON.stringify(valor))) {
    errores.push(`${donde}: debe ser uno de ${JSON.stringify(esquema.enum)}`);
  }
  if (esquema.type) {
    const admitidos = [].concat(esquema.type);
    const t = tipoDe(valor);
    const vale = admitidos.includes(t) || (t === 'integer' && admitidos.includes('number'));
    if (!vale) { errores.push(`${donde}: debe ser ${admitidos.join(' o ')}, y es ${t}`); return errores; }
  }
  if (typeof valor === 'string') {
    if (esquema.minLength && valor.length < esquema.minLength) errores.push(`${donde}: no puede estar vacío`);
    if (esquema.pattern && !new RegExp(esquema.pattern).test(valor)) errores.push(`${donde}: «${valor}» no cumple el patrón ${esquema.pattern}`);
  }
  if (Array.isArray(valor)) {
    if (esquema.minItems && valor.length < esquema.minItems) errores.push(`${donde}: necesita al menos ${esquema.minItems} elemento(s)`);
    if (esquema.items) valor.forEach((x, i) => errores.push(...validarContraEsquema(x, esquema.items, raiz, `${ruta}[${i}]`)));
  }
  if (valor && typeof valor === 'object' && !Array.isArray(valor)) {
    for (const r of esquema.required || []) if (!(r in valor)) errores.push(`${donde}: falta el campo obligatorio «${r}»`);
    for (const [k, s] of Object.entries(esquema.properties || {})) {
      if (k in valor) errores.push(...validarContraEsquema(valor[k], s, raiz, ruta ? `${ruta}.${k}` : k));
    }
  }
  return errores;
}

export function cargarEsquemas(dir) {
  const esquemas = {};
  for (const f of ficherosJson(dir)) esquemas[f] = leerJson(path.join(dir, f));
  return esquemas;
}

// ---------- Lectura de una capa ----------
/**
 * Lee una capa (catalog/ o equipo/) sin validar su contenido. Los problemas de lectura van en `errores`.
 * Estructura que espera: capabilities/*.json, dimensions/*.json (solo el general), artifacts/<tipo>/<id>/ficha.json,
 * starter/<id>/ficha.json (solo el general), y catalogo.json (general) o base.json y cambios.json (equipo).
 */
export function leerCapa(dir, origen) {
  const capa = { origen, dir, meta: null, base: null, dimensiones: [], capacidades: [], piezas: [], cambios: [], errores: [] };
  const leer = (ruta) => {
    const rel = `${origen === 'libro' ? 'catalog' : 'equipo'}/${path.relative(dir, ruta)}`;
    try { return leerJsonSinInvisibles(ruta, rel, capa.errores); } catch (e) { capa.errores.push(`[lectura] ${path.relative(dir, ruta)}: ${e.message}`); return null; }
  };
  if (origen === 'libro') {
    if (existe(path.join(dir, 'catalogo.json'))) capa.meta = leer(path.join(dir, 'catalogo.json'));
    else capa.errores.push('[lectura] falta catalogo.json');
  } else {
    if (existe(path.join(dir, 'base.json'))) capa.base = leer(path.join(dir, 'base.json'));
    else capa.errores.push('[lectura] falta equipo/base.json');
    if (existe(path.join(dir, 'cambios.json'))) capa.cambios = leer(path.join(dir, 'cambios.json')) || [];
  }
  for (const f of ficherosJson(path.join(dir, 'dimensions'))) {
    const ficha = leer(path.join(dir, 'dimensions', f));
    if (ficha) capa.dimensiones.push({ ficha, ruta: `dimensions/${f}` });
  }
  for (const f of ficherosJson(path.join(dir, 'capabilities'))) {
    const ficha = leer(path.join(dir, 'capabilities', f));
    if (ficha) capa.capacidades.push({ ficha, ruta: `capabilities/${f}`, nombreFichero: f.replace(/\.json$/, '') });
  }
  const carpetasDePiezas = [];
  for (const tipo of subcarpetas(path.join(dir, 'artifacts'))) {
    for (const c of subcarpetas(path.join(dir, 'artifacts', tipo))) carpetasDePiezas.push(`artifacts/${tipo}/${c}`);
  }
  for (const c of subcarpetas(path.join(dir, 'starter'))) carpetasDePiezas.push(`starter/${c}`);
  if (origen === 'libro') capa.metodo = leerMetodo(dir, capa.errores);
  if (origen === 'libro') capa.kit = leerKit(path.dirname(dir));
  for (const rel of carpetasDePiezas) {
    const rutaFicha = path.join(dir, rel, 'ficha.json');
    if (!existe(rutaFicha)) { capa.errores.push(`[lectura] ${rel}: falta ficha.json`); continue; }
    const ficha = leer(rutaFicha);
    if (!ficha) continue;
    let datos = null;
    const archivo = typeof ficha.archivo === 'string' ? ficha.archivo : null;
    if (archivo) {
      const rutaContenido = path.join(dir, rel, archivo);
      if (existe(rutaContenido)) datos = fs.readFileSync(rutaContenido);
      else capa.errores.push(`[lectura] ${rel}: falta el fichero de contenido «${archivo}»`);
    }
    // El programa que ejecuta un hook va en su misma carpeta, junto a la configuración.
    let programa = null;
    const nombre = ficha.hook && ficha.hook.programa && ficha.hook.programa.fichero;
    if (typeof nombre === 'string' && PROGRAMA.test(nombre)) {
      const rutaPrograma = path.join(dir, rel, nombre);
      if (existe(rutaPrograma)) programa = fs.readFileSync(rutaPrograma);
      else capa.errores.push(`[lectura] ${rel}: falta el programa del hook «${nombre}»`);
    }
    // La guía que acompaña a la petición de inicio: un texto por idioma, en la misma carpeta.
    let guia = null;
    if (ficha.guia && typeof ficha.guia === 'object') {
      guia = {};
      for (const L of ['es', 'en']) {
        const f = ficha.guia[L] && ficha.guia[L].fichero;
        if (typeof f !== 'string' || !/^[a-z0-9-]+\.md$/.test(f) || !existe(path.join(dir, rel, f))) capa.errores.push(`[lectura] ${rel}: falta la guía en «${L}»`);
        else guia[L] = { fichero: f, datos: fs.readFileSync(path.join(dir, rel, f)) };
      }
    }
    const etiqueta = origen === 'libro' ? 'catalog' : 'equipo';
    for (const [nombreFichero, bytes] of [[archivo, datos], [nombre, programa], ...Object.values(guia || {}).map((g) => [g.fichero, g.datos])]) {
      const e = bytes && errorInvisible(`${etiqueta}/${rel}/${nombreFichero}`, bytes);
      if (e) capa.errores.push(e);
    }
    capa.piezas.push({ ficha, carpeta: rel, datos, programa, guia, ruta: `${rel}/ficha.json` });
  }
  return capa;
}

/**
 * El método: metodo/esquema.json (nombres, claves, estados e identificadores), metodo/plantillas/{es,en}/ (las plantillas literales)
 * y metodo/value-map/ (el mapa de valor: en {es,en}.json, qué gana una aplicación con cada cosa y cuándo se da por hecha; en
 * page.html, la página en blanco donde la persona ve cómo estaba su aplicación y cómo está).
 * Devuelve null si la carpeta no existe (un catálogo sin método sigue siendo válido).
 */
function leerMetodo(dir, errores) {
  const base = path.join(dir, 'metodo');
  if (!existe(base)) return null;
  const m = { esquema: null, esquemaDatos: null, plantillas: { es: {}, en: {} }, mapa: null, paginaMapa: null };
  const ruta = path.join(base, 'esquema.json');
  if (!existe(ruta)) { errores.push('[metodo] falta metodo/esquema.json'); return m; }
  m.esquemaDatos = fs.readFileSync(ruta);
  try { m.esquema = JSON.parse(m.esquemaDatos.toString('utf8')); } catch (e) { errores.push(`[metodo] metodo/esquema.json no es JSON: ${e.message}`); }
  for (const idioma of ['es', 'en']) {
    const carpeta = path.join(base, 'plantillas', idioma);
    if (!existe(carpeta)) continue;
    for (const n of fs.readdirSync(carpeta).sort()) m.plantillas[idioma][n] = fs.readFileSync(path.join(carpeta, n));
  }
  const carpetaMapa = path.join(base, 'value-map');
  if (existe(carpetaMapa)) {
    m.mapa = {};
    for (const idioma of ['es', 'en']) {
      const f = path.join(carpetaMapa, `${idioma}.json`);
      if (!existe(f)) { errores.push(`[metodo] falta metodo/value-map/${idioma}.json`); continue; }
      const datos = fs.readFileSync(f);
      try { m.mapa[idioma] = { datos, valor: JSON.parse(datos.toString('utf8')) }; } catch (e) { errores.push(`[metodo] metodo/value-map/${idioma}.json no es JSON: ${e.message}`); }
    }
    const pagina = path.join(carpetaMapa, 'page.html');
    if (existe(pagina)) m.paginaMapa = fs.readFileSync(pagina);
    else errores.push('[metodo] falta metodo/value-map/page.html');
  }
  // Las plantillas, el esquema y el mapa se entregan a los proyectos tal cual: tampoco pueden llevar invisibles.
  const ficheros = [['catalog/metodo/esquema.json', m.esquemaDatos],
    ...['es', 'en'].flatMap((idioma) => Object.entries(m.plantillas[idioma]).map(([n, b]) => [`catalog/metodo/plantillas/${idioma}/${n}`, b])),
    ...Object.entries(m.mapa || {}).map(([idioma, x]) => [`catalog/metodo/value-map/${idioma}.json`, x.datos]),
    ...(m.paginaMapa ? [['catalog/metodo/value-map/page.html', m.paginaMapa]] : [])];
  for (const [rel, b] of ficheros) { const e = errorInvisible(rel, b); if (e) errores.push(e); }
  if (m.esquema && !errorInvisible('', m.esquemaDatos)) {
    const h = invisibleEnValor(m.esquema);
    if (h) errores.push(`[invisible] catalog/metodo/esquema.json (${rutaVisible(h.campo)}) ${h.codigo}: carácter invisible escrito como escape; escribe su código o quítalo`);
  }
  return m;
}

// Solo un nombre de fichero sencillo: nunca una ruta.
const PROGRAMA = /^[a-z0-9][a-z0-9-]{0,60}\.mjs$/;

// ---------- Validación (§7.2) ----------
const ESQUEMA_DE_TIPO = { peticion: 'peticion.json', skill: 'skill.json', hook: 'hook.json', adr: 'adr.json' };

/**
 * Valida las capas. Devuelve { errores, avisos }. Con un solo error no se debe generar nada.
 * Los errores llevan un prefijo entre corchetes: [esquema] [duplicado] [sin-capacidad] [referencia] [relacion] [huella] [base] [aprobacion] [candado] [lectura] [invisible] [adaptacion].
 */
export function validar(general, equipo, esquemas) {
  const errores = [...general.errores, ...(equipo ? equipo.errores : [])];
  const avisos = [];
  const capas = equipo ? [general, equipo] : [general];

  const esquema = (nombre, valor, donde) => {
    const s = esquemas[nombre];
    if (!s) { errores.push(`[esquema] no existe el esquema ${nombre}`); return; }
    for (const e of validarContraEsquema(valor, s)) errores.push(`[esquema] ${donde}: ${e}`);
  };

  // 1. Esquema de cada ficha y de las identidades de capa
  if (general.meta) esquema('catalogo.json', general.meta, 'catalog/catalogo.json');
  if (equipo && equipo.base) esquema('base-equipo.json', equipo.base, 'equipo/base.json');
  if (equipo) equipo.cambios.forEach((c, i) => esquema('cambio.json', c, `equipo/cambios.json[${i}]`));
  for (const capa of capas) {
    const etiqueta = capa.origen === 'libro' ? 'catalog' : 'equipo';
    for (const d of capa.dimensiones) esquema('dimension.json', d.ficha, `${etiqueta}/${d.ruta}`);
    for (const c of capa.capacidades) esquema('capacidad.json', c.ficha, `${etiqueta}/${c.ruta}`);
    for (const p of capa.piezas) {
      const nombre = ESQUEMA_DE_TIPO[p.ficha.tipo];
      if (!nombre) errores.push(`[esquema] ${etiqueta}/${p.ruta}: tipo de pieza desconocido o ausente (${JSON.stringify(p.ficha.tipo)})`);
      else esquema(nombre, p.ficha, `${etiqueta}/${p.ruta}`);
    }
  }

  // 1b. El método: el esquema nombra las plantillas y existen las dos versiones, sin sobrantes
  if (general.metodo) validarMetodo(general.metodo, errores);
  if (general.metodo && general.metodo.mapa) validarMapa(general.metodo.mapa, new Set(general.piezas.map((p) => p.ficha.id)), errores);

  // 2. Identificadores únicos (en cada espacio: dimensiones, capacidades, piezas) y coherencia con el nombre de carpeta o fichero
  const dimensiones = new Map();
  const capacidades = new Map();
  const piezas = new Map();
  const fichaDePieza = new Map(); // la primera ficha con cada identificador; los duplicados ya son error
  const alias = { cap: new Map(), pieza: new Map() };
  const registrar = (mapa, id, donde, espacio) => {
    if (typeof id !== 'string') return;
    if (mapa.has(id)) errores.push(`[duplicado] ${espacio} ${id}: está en ${mapa.get(id)} y en ${donde}`);
    else mapa.set(id, donde);
  };
  const registrarAlias = (mapa, lista, id, donde, espacio, ids) => {
    for (const a of Array.isArray(lista) ? lista : []) {
      if (mapa.has(a) && mapa.get(a).id !== id) errores.push(`[duplicado] alias ${a} de ${espacio}: lo comparten ${mapa.get(a).id} y ${id}`);
      else if (ids.has(a) && a !== id) errores.push(`[duplicado] alias ${a} de ${id} coincide con el identificador de otro ${espacio}`);
      else mapa.set(a, { id, donde });
    }
  };
  for (const capa of capas) {
    const etiqueta = capa.origen === 'libro' ? 'catalog' : 'equipo';
    for (const d of capa.dimensiones) registrar(dimensiones, d.ficha.id, `${etiqueta}/${d.ruta}`, 'dimensión');
    for (const c of capa.capacidades) {
      registrar(capacidades, c.ficha.id, `${etiqueta}/${c.ruta}`, 'capacidad');
      if (c.ficha.id !== c.nombreFichero) errores.push(`[duplicado] ${etiqueta}/${c.ruta}: el identificador ${c.ficha.id} no coincide con el nombre del fichero`);
    }
    for (const p of capa.piezas) {
      registrar(piezas, p.ficha.id, `${etiqueta}/${p.ruta}`, 'pieza');
      if (typeof p.ficha.id === 'string' && !fichaDePieza.has(p.ficha.id)) fichaDePieza.set(p.ficha.id, p.ficha);
      if (path.basename(p.carpeta) !== p.ficha.id) errores.push(`[duplicado] ${etiqueta}/${p.ruta}: el identificador ${p.ficha.id} no coincide con el nombre de la carpeta`);
    }
  }
  for (const capa of capas) {
    for (const c of capa.capacidades) registrarAlias(alias.cap, c.ficha.alias, c.ficha.id, c.ruta, 'capacidad', capacidades);
    for (const p of capa.piezas) registrarAlias(alias.pieza, p.ficha.alias, p.ficha.id, p.ruta, 'pieza', piezas);
  }

  // 3. Referencias de las capacidades a su dimensión
  for (const capa of capas) for (const c of capa.capacidades) {
    if (typeof c.ficha.dimension === 'string' && !dimensiones.has(c.ficha.dimension)) {
      errores.push(`[referencia] capacidad ${c.ficha.id}: apunta a la dimensión inexistente «${c.ficha.dimension}»`);
    }
  }

  // 4. Cada pieza, enlazada con alguna capacidad, y solo con capacidades que existen
  for (const capa of capas) for (const p of capa.piezas) {
    const f = p.ficha;
    const confirmadas = Array.isArray(f.capacidades) ? f.capacidades : [];
    const propuestas = Array.isArray(f.capacidadesPropuestas) ? f.capacidadesPropuestas : [];
    if (confirmadas.length + propuestas.length === 0 && !deArranque(f)) errores.push(`[sin-capacidad] pieza ${f.id}: no está enlazada con ninguna capacidad`);
    for (const id of [...confirmadas, ...propuestas]) {
      if (!capacidades.has(id)) errores.push(`[sin-capacidad] pieza ${f.id}: apunta a la capacidad inexistente ${id}`);
    }
    // 5. Relaciones y adaptaciones hacia piezas que existen
    for (const r of Array.isArray(f.relaciones) ? f.relaciones : []) {
      if (r && !piezas.has(r.pieza)) errores.push(`[relacion] pieza ${f.id}: ${r.tipo} la pieza inexistente ${r.pieza}`);
      if (r && r.pieza === f.id) errores.push(`[relacion] pieza ${f.id}: se relaciona consigo misma`);
    }
    if (f.adapta && !piezas.has(f.adapta)) errores.push(`[relacion] pieza ${f.id}: adapta la pieza inexistente ${f.adapta}`);
    if (f.adapta && capa.origen !== 'equipo') errores.push(`[relacion] pieza ${f.id}: solo la capa del equipo puede adaptar piezas`);
    // 5b. Una adaptación dice sobre qué versión de su base se hizo, y si la base cambia, la adaptación se revisa:
    //     si no, una corrección de la base (por ejemplo, de seguridad) no llegaría nunca a quien usa la adaptación.
    if (f.adaptaBase && !f.adapta) errores.push(`[adaptacion] pieza ${f.id}: lleva «adaptaBase» y no adapta ninguna pieza`);
    if (f.adapta && capa.origen === 'equipo' && fichaDePieza.has(f.adapta)) {
      const base = fichaDePieza.get(f.adapta);
      const ab = f.adaptaBase;
      const corta = (h) => (typeof h === 'string' ? h.slice(0, 19) + '…' : '(sin huella)');
      if (!ab) {
        avisos.push(`[adaptacion] pieza ${f.id}: adapta ${f.adapta} y no dice sobre qué versión («adaptaBase»); hasta que lo diga, la construcción no puede avisar si la base cambia`);
      } else if (ab.version !== base.version || ab.huella !== base.huella) {
        errores.push(`[adaptacion] pieza ${f.id}: se hizo sobre ${f.adapta} v${ab.version} (${corta(ab.huella)}) y la base es ahora la v${base.version} (${corta(base.huella)}). Revisa la adaptación sobre la base nueva y pon su versión y su huella en «adaptaBase»; es un cambio de la ficha, así que necesita otra aprobación`);
      }
    }
    // 6. La huella tiene que ser la del contenido, byte a byte
    if (p.datos && typeof f.huella === 'string' && f.huella !== huellaDe(p.datos)) {
      errores.push(`[huella] pieza ${f.id}: la huella de la ficha (${f.huella.slice(0, 19)}…) no coincide con la de su contenido (${huellaDe(p.datos).slice(0, 19)}…)`);
    }
    // La configuración de un hook dice lo mismo que su ficha, con la huella del programa: así, si cambia el programa, cambia la pieza.
    if (f.tipo === 'hook' && p.datos && f.hook) {
      let dentro = null;
      try { dentro = JSON.parse(p.datos.toString('utf8')); } catch { /* se avisa abajo */ }
      if (!dentro || canonico(dentro) !== canonico(f.hook)) errores.push(`[hook] pieza ${f.id}: la configuración no coincide con la de su ficha`);
      if (p.programa && f.hook.programa.huella !== huellaDe(p.programa)) errores.push(`[hook] pieza ${f.id}: la huella del programa no es la de ${f.hook.programa.fichero}`);
      // Todo hook dice qué pasa si su programa falla: «block» (la acción se bloquea) o «allow» (sigue). Sin eso, un hook que protege puede dejar de proteger sin que nadie lo vea.
      if (f.hook.programa && !['block', 'allow'].includes(f.hook.siFalla)) errores.push(`[hook] pieza ${f.id}: el hook no declara siFalla («block» o «allow»)`);
      // Un hook que bloquea si falla lo declara también en su bloque de Codex.
      if (f.hook.codex && f.hook.siFalla === 'block' && f.hook.codex.onFailure !== 'block') errores.push(`[hook] pieza ${f.id}: siFalla es «block» y su bloque de Codex no declara onFailure: block`);
      if (f.hook.codex && f.hook.siFalla !== 'block' && f.hook.codex.onFailure !== undefined) errores.push(`[hook] pieza ${f.id}: solo un hook con siFalla «block» lleva onFailure en su bloque de Codex`);
      // Codex recorta el plazo de SessionEnd a 3 segundos: la declaración no puede pedir más.
      if (f.hook.codex && f.hook.codex.evento === 'SessionEnd' && f.hook.codex.timeout > 3) errores.push(`[hook] pieza ${f.id}: el plazo de SessionEnd en Codex no puede pasar de 3 segundos`);
    }
    for (const [L, g] of Object.entries(p.guia || {})) {
      if (f.guia[L].huella !== huellaDe(g.datos)) errores.push(`[huella] pieza ${f.id}: la huella de su guía en «${L}» no coincide con la de ${g.fichero}`);
    }
    // Los pasos de una petición inicial nombran piezas que existen
    for (const paso of f.pasos || []) for (const id of paso.piezas || []) if (!piezas.has(id)) errores.push(`[pasos] pieza ${f.id}: el paso «${paso.titulo && paso.titulo.es}» nombra ${id}, que no existe`);
    // La petición de arranque es el texto de sus frases unidas por un espacio
    if (f.papel === 'arranque' && f.arranque && p.datos && p.datos.toString('utf8') !== f.arranque.frases.join(' ')) {
      errores.push(`[huella] pieza ${f.id}: el contenido no es la unión de sus frases`);
    }
  }

  // 7. La capa del equipo parte de la versión del general que tiene delante, y sus cambios apuntan a algo real
  if (equipo && equipo.base && general.meta && equipo.base.base && equipo.base.base.version !== general.meta.version) {
    errores.push(`[base] el equipo parte del general ${equipo.base.base.version} y el general es ${general.meta.version}: hay que conciliarlos antes de generar`);
  }
  const ultimoCambio = new Map(); // el último cambio que nombra cada elemento manda
  if (equipo) for (const c of equipo.cambios) for (const e of Array.isArray(c.elementos) ? c.elementos : []) ultimoCambio.set(e, c);
  if (equipo) for (const [e, c] of ultimoCambio) {
    const esta = piezas.has(e) || capacidades.has(e);
    if (c.tipo === 'retirada' && esta) errores.push(`[referencia] cambio del ${c.fecha}: dice que ${e} se retiró y sigue en equipo/`);
    if (c.tipo !== 'retirada' && !esta) errores.push(`[referencia] cambio del ${c.fecha}: apunta a un elemento inexistente ${e}`);
  }
  if (equipo) for (const capa of [equipo]) {
    for (const p of capa.piezas) if (p.ficha.procedencia && p.ficha.procedencia.fuente !== 'equipo') {
      errores.push(`[esquema] pieza ${p.ficha.id}: está en equipo/ pero su procedencia no es «equipo»`);
    }
  }

  // 8. Nada entra en la capa del equipo sin que lo apruebe una persona, y lo aprobado no cambia sin otra aprobación (§7.4).
  //    Las propuestas viven en admin/propuestas/, que el generador no lee.
  if (equipo) {
    const aprobadores = (equipo.base && equipo.base.equipo && Array.isArray(equipo.base.equipo.aprobadores)) ? equipo.base.equipo.aprobadores : [];
    for (const c of equipo.cambios) {
      if (!aprobadores.includes(c.aprobadoPor)) errores.push(`[aprobacion] cambio del ${c.fecha}: «${c.aprobadoPor}» no está entre quienes pueden aprobar (equipo/base.json, «aprobadores»)`);
    }
    const propios = [
      ...equipo.piezas.map((p) => ({ id: p.ficha.id, ficha: p.ficha, datos: p.datos, que: 'pieza' })),
      ...equipo.capacidades.map((c) => ({ id: c.ficha.id, ficha: c.ficha, datos: null, que: 'capacidad' }))
    ];
    for (const el of propios) {
      if (typeof el.id !== 'string') continue;
      if (el.ficha.estado !== 'aprobado-por-el-equipo') {
        errores.push(`[aprobacion] ${el.que} ${el.id}: está en equipo/ con estado «${el.ficha.estado}». Lo que no está aprobado vive en admin/propuestas/`);
      }
      const c = ultimoCambio.get(el.id);
      if (!c || c.tipo === 'retirada') { errores.push(`[aprobacion] ${el.que} ${el.id}: no tiene entrada en equipo/cambios.json; nadie lo ha aprobado`); continue; }
      const aprobada = c.huellas && c.huellas[el.id];
      const actual = huellaDeElemento(el.ficha, el.datos);
      if (!aprobada) errores.push(`[aprobacion] ${el.que} ${el.id}: el cambio del ${c.fecha} no dice qué huella se aprobó`);
      else if (aprobada !== actual) {
        errores.push(`[aprobacion] ${el.que} ${el.id}: ha cambiado desde que ${c.aprobadoPor} lo aprobó el ${c.fecha} (aprobado ${aprobada.slice(0, 19)}…, ahora ${actual.slice(0, 19)}…); un cambio necesita otra aprobación`);
      }
      if (el.que === 'pieza' && (!el.ficha.procedencia || el.ficha.procedencia.aprobadoPor !== c.aprobadoPor)) {
        errores.push(`[aprobacion] pieza ${el.id}: su ficha dice que la aprobó «${el.ficha.procedencia && el.ficha.procedencia.aprobadoPor}» y el cambio del ${c.fecha}, «${c.aprobadoPor}»`);
      }
    }
  }

  // 8b. El candado de los ADR: qué decisiones valen más que otras y quién puede tocarlas (admin/LEEME.md, «ADR: ámbito y candado»).
  validarCandado(capas, equipo, ultimoCambio, errores);

  // 9. La capa del equipo fija, además de la versión, la huella del general del que parte: misma versión con otro contenido no vale.
  if (equipo && equipo.base && equipo.base.base && general.meta && errores.length === 0) {
    const huellaGeneral = huellaIndice(componer(general, null, { id: 'general' }));
    const fijada = equipo.base.base.huella;
    if (fijada !== huellaGeneral) {
      errores.push(`[base] el equipo parte del general ${equipo.base.base.version} con huella ${String(fijada).slice(0, 19)}… y el general que hay delante tiene ${huellaGeneral}: hay que conciliarlos antes de generar`);
    }
  }

  // ---------- Avisos: no impiden generar ----------
  const todasCapacidades = capas.flatMap((c) => c.capacidades.map((x) => x.ficha));
  const todasPiezas = capas.flatMap((c) => c.piezas.map((x) => x.ficha));
  const conEnlace = new Set();
  for (const p of todasPiezas) if (!deArranque(p)) for (const id of [...(p.capacidades || []), ...(p.capacidadesPropuestas || [])]) conEnlace.add(id);
  const huecos = todasCapacidades.filter((c) => !conEnlace.has(c.id));
  if (huecos.length) avisos.push(`[hueco] ${huecos.length} capacidades sin ninguna pieza (huecos del catálogo)`);
  const pend = (n, texto) => { if (n) avisos.push(`[pendiente] ${n} ${texto}`); };
  pend(todasPiezas.filter((p) => !p.descripcion).length, 'piezas sin descripción');
  pend(todasPiezas.filter((p) => p.procedencia && p.procedencia.fuente === 'libro' && !p.procedencia.pagina).length, 'piezas del libro sin página');
  pend(todasPiezas.filter((p) => p.incompleto).length, 'piezas incompletas (solo configuración, sin su código)');
  pend(todasPiezas.filter((p) => p.estado === 'propuesta').length, 'piezas en estado «propuesta», sin revisar');
  pend(todasCapacidades.filter((c) => c.queEstado === 'sin-revisar').length, 'capacidades con el texto «qué resuelve» sin revisar');
  const sinEn = (obj) => (obj && typeof obj === 'object' && typeof obj.es === 'string' && !obj.en ? 1 : 0);
  const sinTraducir = {
    dimensiones: capas.flatMap((c) => c.dimensiones).reduce((n, d) => n + sinEn(d.ficha.nombre) + sinEn(d.ficha.pregunta) + sinEn(d.ficha.lema), 0),
    capacidades: todasCapacidades.reduce((n, c) => n + sinEn(c.nombre) + sinEn(c.que), 0),
    piezas: todasPiezas.reduce((n, p) => n + sinEn(p.titulo) + sinEn(p.descripcion) + sinEn(p.aplicabilidad), 0)
  };
  const totalSinTraducir = Object.values(sinTraducir).reduce((a, b) => a + b, 0);
  if (totalSinTraducir) avisos.push(`[sin-traducir] ${totalSinTraducir} textos sin versión en inglés (dimensiones ${sinTraducir.dimensiones}, capacidades ${sinTraducir.capacidades}, piezas ${sinTraducir.piezas})`);

  return { errores, avisos };
}

// ---------- El candado de los ADR ----------
function validarMetodo(m, errores) {
  const lista = m.esquema && m.esquema.templates && m.esquema.templates.list;
  if (!m.esquema) return;
  if (!lista || typeof lista !== 'object') { errores.push('[metodo] metodo/esquema.json: falta templates.list'); return; }
  const por = { es: new Set(Object.keys(lista)), en: new Set(Object.values(lista).map((v) => v.en)) };
  for (const idioma of ['es', 'en']) {
    for (const n of por[idioma]) if (!(n in m.plantillas[idioma])) errores.push(`[metodo] falta la plantilla ${idioma}/${n}`);
    for (const n of Object.keys(m.plantillas[idioma])) if (!por[idioma].has(n)) errores.push(`[metodo] la plantilla ${idioma}/${n} no está en el esquema`);
  }
}

/**
 * El mapa de valor. Los dos idiomas llevan los mismos valores, en el mismo orden, con las mismas plantas y piezas; cada valor dice
 * cuándo se da por hecho; y las piezas que cita existen en el catálogo del libro.
 */
function validarMapa(mapa, piezas, errores) {
  const falla = (t) => errores.push(`[mapa] ${t}`);
  const lista = (v) => (Array.isArray(v) ? v : []);
  const forma = {};
  for (const idioma of ['es', 'en']) {
    const m = mapa[idioma] && mapa[idioma].valor;
    if (!m) return;
    const donde = `metodo/value-map/${idioma}.json`;
    if (m.format !== 'value-map/1') falla(`${donde}: «format» tiene que ser value-map/1`);
    if (m.language !== idioma) falla(`${donde}: «language» tiene que ser ${idioma}`);
    const plantas = new Set(lista(m.floors).map((f) => f.id));
    const vistos = new Set();
    for (const v of [...lista(m.values), ...lista(m.rest)]) {
      if (vistos.has(v.id)) falla(`${donde}: ${v.id} está repetido`);
      vistos.add(v.id);
      if (typeof v.value !== 'string' || !v.value.trim()) falla(`${donde}: ${v.id} no dice qué se gana`);
      for (const p of lista(v.pieces)) if (!piezas.has(p)) falla(`${donde}: ${v.id} cita la pieza ${p}, que no existe`);
    }
    for (const v of lista(m.values)) {
      if (!plantas.has(v.floor)) falla(`${donde}: ${v.id} está en la planta «${v.floor}», que no existe`);
      for (const x of [v, ...lista(v.parts)]) if (typeof x.done !== 'string' || !x.done.trim()) falla(`${donde}: ${x.id} no dice cuándo se da por hecho`);
    }
    forma[idioma] = JSON.stringify([m.version, [...plantas], lista(m.values).map((v) => [v.id, v.floor, v.pieces, Boolean(v.question), lista(v.parts).map((x) => x.id)]), lista(m.rest).map((v) => [v.id, v.moment, v.pieces])]);
  }
  if (forma.es !== forma.en) falla('las versiones en castellano y en inglés no llevan los mismos valores, plantas y piezas en el mismo orden');
}

const FECHA_VALIDA = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v + 'T00:00:00Z')) && new Date(v + 'T00:00:00Z').toISOString().slice(0, 10) === v;

/**
 * Reglas que el esquema no puede expresar entre ADR. Todos los errores llevan el prefijo [candado].
 *  - «sustituidaPor» y «excepcionDe» apuntan a un ADR que existe en lo que se genera.
 *  - Un ADR de empresa solo lo sustituye otro de empresa; una excepción solo la declara un ADR de proyecto y solo de uno de empresa.
 *  - Un ADR vigente no declara «sustituidaPor»; uno sustituido lo declara; nadie se sustituye en círculo.
 *  - Lo de empresa y las excepciones los aprueba alguien de «aprobadoresEmpresa» (si falta, de «aprobadores»).
 * Se ocupa solo de los ADR que traen bien los campos del esquema (de lo demás ya se queja el esquema).
 */
function validarCandado(capas, equipo, ultimoCambio, errores) {
  const adr = new Map();
  for (const capa of capas) for (const p of capa.piezas) {
    if (p.ficha.tipo === 'adr' && typeof p.ficha.id === 'string') adr.set(p.ficha.id, { ficha: p.ficha, capa });
  }
  const sinCandado = (f) => !f.decision || typeof f.decision !== 'object' || !['empresa', 'proyecto'].includes(f.ambito);
  const nombre = (f) => `ADR ${f.id}`;

  for (const { ficha: f } of adr.values()) {
    if (sinCandado(f)) continue; // falta algún campo: lo cuenta el esquema
    const d = f.decision;
    const destino = (id) => adr.get(id);
    // Estado y sustitución
    if (d.estado === 'vigente' && d.sustituidaPor != null) {
      errores.push(`[candado] ${nombre(f)}: está «vigente» y declara «sustituidaPor» (${d.sustituidaPor}). Un ADR vigente no puede estar sustituido; si lo está, su estado es «sustituida»`);
    }
    if (d.estado === 'sustituida' && d.sustituidaPor == null) {
      errores.push(`[candado] ${nombre(f)}: está «sustituida» y no dice por cuál (falta «sustituidaPor»)`);
    }
    if (typeof d.sustituidaPor === 'string') {
      const o = destino(d.sustituidaPor);
      if (!o) errores.push(`[candado] ${nombre(f)}: «sustituidaPor» apunta a ${d.sustituidaPor}, que no existe como ADR en el catálogo`);
      else if (o.ficha.id === f.id) errores.push(`[candado] ${nombre(f)}: se sustituye a sí mismo`);
      else if (f.ambito === 'empresa' && o.ficha.ambito !== 'empresa') {
        errores.push(`[candado] ${nombre(f)}: es de ámbito empresa y solo puede quedar sustituido por otro ADR de empresa, y ${o.ficha.id} es de ámbito «${o.ficha.ambito}». Un proyecto que necesite apartarse propone un ADR de proyecto con «excepcionDe» (una excepción), y la aprueba quien aprueba lo de empresa`);
      }
    }
    // Excepciones
    if (d.excepcionDe != null) {
      if (f.ambito !== 'proyecto') errores.push(`[candado] ${nombre(f)}: declara «excepcionDe» y es de ámbito «${f.ambito}»; solo un ADR de proyecto puede ser excepción de uno de empresa`);
      const o = typeof d.excepcionDe === 'string' ? destino(d.excepcionDe) : null;
      if (!o) errores.push(`[candado] ${nombre(f)}: «excepcionDe» apunta a ${d.excepcionDe}, que no existe como ADR en el catálogo`);
      else if (o.ficha.ambito !== 'empresa') errores.push(`[candado] ${nombre(f)}: «excepcionDe» apunta a ${o.ficha.id}, de ámbito «${o.ficha.ambito}»; una excepción solo lo puede ser de un ADR de empresa`);
      if (!d.excepcion || typeof d.excepcion !== 'object') errores.push(`[candado] ${nombre(f)}: es excepción de ${d.excepcionDe} y le falta «excepcion» con su motivo y su fecha de caducidad`);
      else if (!FECHA_VALIDA(d.excepcion.caduca)) errores.push(`[candado] ${nombre(f)}: «excepcion.caduca» tiene que ser una fecha AAAA-MM-DD válida, y es ${JSON.stringify(d.excepcion.caduca)}`);
    } else if (d.excepcion != null) {
      errores.push(`[candado] ${nombre(f)}: lleva «excepcion» sin «excepcionDe»; no se sabe de qué ADR de empresa es excepción`);
    }
  }

  // Círculos de sustitución: A la sustituye B, B la sustituye A (o más largos). Cada círculo se cuenta una vez.
  const contados = new Set();
  for (const id of adr.keys()) {
    const camino = [];
    let actual = id;
    while (actual && adr.has(actual) && !camino.includes(actual)) {
      camino.push(actual);
      const d = adr.get(actual).ficha.decision;
      actual = d && typeof d.sustituidaPor === 'string' ? d.sustituidaPor : null;
    }
    const circulo = actual && camino.includes(actual) ? camino.slice(camino.indexOf(actual)) : null;
    if (!circulo || circulo.length < 2) continue; // la sustitución de uno mismo ya se ha dicho arriba
    const clave = [...circulo].sort().join('|');
    if (contados.has(clave)) continue;
    contados.add(clave);
    errores.push(`[candado] ADR ${circulo.join(' → ')} → ${circulo[0]}: se sustituyen en círculo`);
  }

  // Quién aprueba lo de empresa y las excepciones: la entrada de cambios.json que nombra al ADR tiene que ser de esa lista.
  if (equipo) {
    const eq = equipo.base && equipo.base.equipo;
    const lista = eq && Array.isArray(eq.aprobadoresEmpresa) ? eq.aprobadoresEmpresa : (eq && Array.isArray(eq.aprobadores) ? eq.aprobadores : []);
    const cual = eq && Array.isArray(eq.aprobadoresEmpresa) ? 'aprobadoresEmpresa' : 'aprobadores, porque no hay «aprobadoresEmpresa»';
    for (const p of equipo.piezas) {
      const f = p.ficha;
      if (f.tipo !== 'adr' || sinCandado(f)) continue;
      const delicado = f.ambito === 'empresa' ? 'es de ámbito empresa' : (f.decision.excepcionDe != null ? `es excepción de ${f.decision.excepcionDe}` : null);
      if (!delicado) continue;
      const c = ultimoCambio.get(f.id);
      if (!c || c.tipo === 'retirada') continue; // sin entrada ya lo dice [aprobacion]
      if (!lista.includes(c.aprobadoPor)) {
        errores.push(`[candado] ${nombre(f)}: ${delicado} y lo aprobó «${c.aprobadoPor}» (cambio del ${c.fecha}), que no está entre quienes pueden aprobarlo (equipo/base.json, ${cual})`);
      }
    }
  }
}

// ---------- Composición (§7.4) ----------
const ORDEN_TIPOS = { peticion: 0, skill: 1, hook: 2, adr: 3 };
const INVERSAS = { amplia: 'ampliada-por', sustituye: 'sustituida-por', adapta: 'adaptada-por', requiere: 'requerida-por' };
const inversaDe = (tipo) => INVERSAS[tipo] || `inversa-de-${tipo}`;

/**
 * Construye el índice (catalogo.json) de un catálogo.
 * - id 'general': solo la capa del libro.
 * - id 'equipo': el general más lo local, conservando el origen de cada elemento.
 * La validación ya debe haber pasado.
 */
export function componer(general, equipo, { id, generado }) {
  const efectivo = id === 'equipo';
  if (efectivo && !equipo) throw new Error('El catálogo del equipo necesita la capa del equipo');
  const capas = efectivo ? [general, equipo] : [general];

  // Capacidades y piezas, cada una con el origen de su capa
  const piezasF = capas.flatMap((capa) => capa.piezas.map((p) => ({ ...p, origen: capa.origen === 'libro' ? 'libro' : 'equipo' })));
  piezasF.sort((a, b) => (ORDEN_TIPOS[a.ficha.tipo] - ORDEN_TIPOS[b.ficha.tipo]) || comparar(a.ficha.id, b.ficha.id));
  const capsF = capas.flatMap((capa) => capa.capacidades.map((c) => ({ ...c, origen: capa.origen === 'libro' ? 'libro' : 'equipo' })));
  capsF.sort((a, b) => comparar(a.ficha.id, b.ficha.id));

  // Relaciones: las declaradas, más las adaptaciones; la inversa la saca el generador
  const relaciones = new Map(piezasF.map((p) => [p.ficha.id, []]));
  const inversas = new Map(piezasF.map((p) => [p.ficha.id, []]));
  const anotar = (desde, tipo, hacia) => {
    if (!relaciones.get(desde).some((r) => r.tipo === tipo && r.pieza === hacia)) relaciones.get(desde).push({ tipo, pieza: hacia });
    if (!inversas.get(hacia).some((r) => r.pieza === desde && r.tipo === inversaDe(tipo))) inversas.get(hacia).push({ tipo: inversaDe(tipo), pieza: desde });
  };
  for (const p of piezasF) {
    for (const r of p.ficha.relaciones || []) anotar(p.ficha.id, r.tipo, r.pieza);
    if (p.ficha.adapta) anotar(p.ficha.id, 'adapta', p.ficha.adapta);
  }
  const porRelacion = (a, b) => comparar(a.tipo, b.tipo) || comparar(a.pieza, b.pieza);

  const piezas = piezasF.map((p) => {
    const f = p.ficha;
    return {
      id: f.id,
      alias: f.alias || [],
      tipo: f.tipo,
      papel: f.papel ?? null,
      titulo: f.titulo,
      descripcion: f.descripcion ?? null,
      grupo: f.grupo ?? null,
      version: f.version,
      huella: f.huella,
      contenido: p.datos.toString('utf8'),
      fichero: `${p.carpeta}/${f.archivo}`,
      versionAnterior: f.versionAnterior ?? null,
      hook: f.hook ?? null,
      incompleto: f.incompleto ?? false,
      // Solo los hooks que traen su programa.
      ...(p.programa ? { programa: { fichero: `${p.carpeta}/${f.hook.programa.fichero}`, huella: f.hook.programa.huella, contenido: p.programa.toString('utf8') } } : {}),
      capacidades: f.capacidades,
      capacidadesPropuestas: f.capacidadesPropuestas,
      aplicabilidad: f.aplicabilidad,
      relaciones: relaciones.get(f.id).sort(porRelacion),
      relacionesInversas: inversas.get(f.id).sort(porRelacion),
      procedencia: f.procedencia,
      origen: p.origen,
      estado: f.estado,
      adapta: f.adapta ?? null,
      // Solo las adaptaciones que lo declaran: en las demás piezas el índice no cambia ni un byte.
      ...(f.adaptaBase ? { adaptaBase: { version: f.adaptaBase.version, huella: f.adaptaBase.huella } } : {}),
      desde: f.desde ?? null,
      // El reconocimiento solo va en las piezas que lo llevan: en las demás el índice no cambia ni un byte.
      ...(Array.isArray(f.reconocimiento) && f.reconocimiento.length ? { reconocimiento: f.reconocimiento } : {}),
      // Qué piezas corresponden a cada paso del método.
      ...(Array.isArray(f.pasos) && f.pasos.length ? { pasos: f.pasos } : {}),
      // La guía que acompaña a la petición de inicio, entera y en los dos idiomas.
      ...(p.guia ? { guia: { titulo: f.guia.titulo, ...Object.fromEntries(Object.entries(p.guia).map(([L, g]) => [L, { fichero: `${p.carpeta}/${g.fichero}`, huella: f.guia[L].huella, contenido: g.datos.toString('utf8') }])) } } : {}),
      // Solo los ADR llevan ámbito y decisión: en las demás piezas el índice no cambia ni un byte.
      ...(f.tipo === 'adr' ? { ambito: f.ambito, decision: f.decision } : {})
    };
  });

  // Capacidades: las piezas que las enlazan se calculan desde las piezas (la petición de arranque no cuenta como pieza de la capacidad)
  const enlaces = new Map(capsF.map((c) => [c.ficha.id, { piezas: [], propuestas: [] }]));
  for (const p of piezas) {
    if (deArranque(p)) continue;
    for (const c of p.capacidades) enlaces.get(c).piezas.push(p.id);
    for (const c of p.capacidadesPropuestas) if (!p.capacidades.includes(c)) enlaces.get(c).propuestas.push(p.id);
  }
  const capacidades = capsF.map((c) => {
    const f = c.ficha;
    return {
      id: f.id,
      alias: f.alias || [],
      dimension: f.dimension,
      nombre: f.nombre,
      tipo: f.tipo,
      que: f.que ?? null,
      queEstado: f.queEstado ?? null,
      paginas: f.paginas,
      arranque: f.arranque,
      piezas: enlaces.get(f.id).piezas,
      piezasPropuestas: enlaces.get(f.id).propuestas,
      marcos: f.marcos,
      origen: c.origen,
      estado: f.estado
    };
  });

  // Dimensiones, en su orden, con sus capacidades por orden y después por identificador
  const orden = new Map(capsF.map((c) => [c.ficha.id, c.ficha.orden ?? Infinity]));
  const dimensiones = [...general.dimensiones].sort((a, b) => a.ficha.orden - b.ficha.orden).map((d) => ({
    id: d.ficha.id, grupo: d.ficha.grupo, color: d.ficha.color, nombre: d.ficha.nombre, pregunta: d.ficha.pregunta, lema: d.ficha.lema,
    capacidades: capacidades.filter((c) => c.dimension === d.ficha.id)
      .sort((a, b) => (orden.get(a.id) - orden.get(b.id)) || comparar(a.id, b.id) || 0).map((c) => c.id)
  }));

  const conPieza = capacidades.filter((c) => c.piezas.length).length;
  const conPiezaPropuesta = capacidades.filter((c) => !c.piezas.length && c.piezasPropuestas.length).length;
  const reales = piezas.filter((p) => !deArranque(p));
  const cifras = {
    dimensiones: dimensiones.length,
    capacidades: capacidades.length,
    conPieza,
    conPiezaPropuesta,
    sinPieza: capacidades.length - conPieza - conPiezaPropuesta,
    peticiones: reales.filter((p) => p.tipo === 'peticion').length,
    skills: reales.filter((p) => p.tipo === 'skill').length,
    hooks: reales.filter((p) => p.tipo === 'hook').length,
    adr: reales.filter((p) => p.tipo === 'adr').length,
    enElArranque: capacidades.filter((c) => c.arranque.length).length,
    propias: piezas.filter((p) => p.origen === 'equipo').length + capacidades.filter((c) => c.origen === 'equipo').length
  };

  const arranquePieza = piezasF.find((p) => p.ficha.papel === 'arranque');
  const meta = general.meta;
  const indice = {
    formato: 'catalogo-agentico/1',
    id,
    nombre: efectivo ? equipo.base.equipo.nombre : meta.nombre,
    version: efectivo ? equipo.base.equipo.version : meta.version,
    fecha: efectivo ? equipo.base.equipo.fecha : meta.fecha,
    generado: generado || (efectivo ? equipo.base.equipo.fecha : meta.fecha),
    huella: null,
    base: null,
    procedencia: meta.procedencia,
    cifras,
    plantaBaja: meta.plantaBaja,
    marcos: meta.marcos,
    dimensiones,
    capacidades,
    piezas,
    arranque: arranquePieza ? { pieza: arranquePieza.ficha.id, pagina: arranquePieza.ficha.arranque.pagina, frases: arranquePieza.ficha.arranque.frases } : null
  };
  if (general.metodo && general.metodo.esquema) indice.metodo = indiceMetodo(general.metodo);
  if (general.kit) indice.kit = general.kit;
  if (efectivo) {
    indice.cambios = equipo.cambios;
    indice.base = { id: 'general', version: meta.version, huella: huellaIndice(componer(general, null, { id: 'general', generado })) };
  } else {
    delete indice.cambios;
  }
  indice.huella = huellaIndice(indice);
  // Orden de claves del contrato
  return ordenarRaiz(indice);
}

/**
 * El kit de arranque: las descargas que acompañan a la petición inicial: el mapa de valor con su comprobación, el modelo del
 * proyecto y el extractor del visor.
 * El índice solo lleva de cada una dónde está (ruta bajo https://hardment.com/catalogosdd/), su tamaño y su huella sha256,
 * leídos de los zip que la web publica; así el MCP y la web entregan los mismos bytes, y la huella del catálogo, si alguien la
 * fija, cubre también estas descargas. Si el zip no existe en esa raíz (un catálogo de prueba), el kit no se incluye.
 */
export const KIT_FUENTES = {
  modelo: { ruta: 'modelo/descargas/modelo-materiales.zip', zip: 'web/edificio/modelo/descargas/modelo-materiales.zip', version: [VIGENTE.modelo, /"model-version":\s*"([^"]+)"/] },
  visor: { ruta: 'visor/descargas/visor-extractor.zip', zip: 'web/edificio/visor/descargas/visor-extractor.zip', version: [VIGENTE.modelo, /"model-version":\s*"([^"]+)"/] },
  valor: { ruta: 'valor/descargas/mapa-valor.zip', zip: 'web/edificio/valor/descargas/mapa-valor.zip', version: ['catalog/metodo/value-map/es.json', /"version":\s*"([^"]+)"/] }
};
function leerKit(raiz) {
  const kit = {};
  for (const [id, f] of Object.entries(KIT_FUENTES)) {
    const zip = path.join(raiz, f.zip);
    if (!existe(zip)) continue;
    const bytes = fs.readFileSync(zip);
    const v = existe(path.join(raiz, f.version[0])) ? f.version[1].exec(fs.readFileSync(path.join(raiz, f.version[0]), 'utf8')) : null;
    kit[id] = { version: v ? v[1] : null, ruta: f.ruta, bytes: bytes.length, huella: huellaDe(bytes) };
  }
  return Object.keys(kit).length ? kit : null;
}

/** El método dentro del índice: el esquema, el mapa de valor y, de cada plantilla, su ruta y su huella en los dos idiomas. */
function indiceMetodo(m) {
  const lista = m.esquema.templates.list;
  const texto = (b) => b.toString('utf8');
  const enMapa = (idioma) => ({ fichero: `metodo/value-map/${idioma}.json`, huella: huellaDe(m.mapa[idioma].datos), contenido: texto(m.mapa[idioma].datos) });
  return {
    version: m.esquema.version,
    esquema: { fichero: 'metodo/esquema.json', huella: huellaDe(m.esquemaDatos), contenido: texto(m.esquemaDatos) },
    plantillas: Object.entries(lista).map(([es, v]) => ({
      id: es.replace(/\.[a-z]+$/, ''),
      seCopiaA: v['copied-to'] || m.esquema.templates['project-folder'] + es,
      es: { fichero: `metodo/plantillas/es/${es}`, huella: huellaDe(m.plantillas.es[es]), contenido: texto(m.plantillas.es[es]) },
      en: { fichero: `metodo/plantillas/en/${v.en}`, huella: huellaDe(m.plantillas.en[v.en]), contenido: texto(m.plantillas.en[v.en]) }
    })),
    ...(m.mapa ? { mapa: { version: m.mapa.es.valor.version, es: enMapa('es'), en: enMapa('en'),
      pagina: { fichero: 'metodo/value-map/page.html', huella: huellaDe(m.paginaMapa), contenido: texto(m.paginaMapa) } } } : {})
  };
}

/** Los ficheros del método, listos para el zip. */
export function ficherosDelMetodo(metodo) {
  if (!metodo) return [];
  return [{ ruta: metodo.esquema.fichero, datos: Buffer.from(metodo.esquema.contenido, 'utf8') },
    ...metodo.plantillas.flatMap((p) => [p.es, p.en].map((x) => ({ ruta: x.fichero, datos: Buffer.from(x.contenido, 'utf8') }))),
    ...(metodo.mapa ? [metodo.mapa.es, metodo.mapa.en, metodo.mapa.pagina].map((x) => ({ ruta: x.fichero, datos: Buffer.from(x.contenido, 'utf8') })) : [])];
}

/** Huella de la raíz: sha256 del JSON canónico sin los campos «huella» y «generado». */
export function huellaIndice(indice) {
  const { huella, generado, ...resto } = indice;
  return huellaDe(canonico(resto));
}

const CLAVES_RAIZ = ['formato', 'id', 'nombre', 'version', 'fecha', 'generado', 'huella', 'base', 'procedencia', 'cifras', 'plantaBaja', 'marcos', 'metodo', 'kit', 'dimensiones', 'capacidades', 'piezas', 'arranque', 'cambios'];
const ordenarRaiz = (o) => Object.fromEntries(CLAVES_RAIZ.filter((k) => k in o).map((k) => [k, o[k]]));

// ---------- Zip determinista (deflate crudo + CRC32), sin dependencias ----------
const TABLA_CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
export function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = TABLA_CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/**
 * Escribe un zip. `entradas`: [{ ruta, datos: Buffer }]. Las ordena por ruta; usa una fecha fija
 * (la de la edición del catálogo, 'AAAA-MM-DD'), sin atributos de la máquina: mismas entradas, mismo zip.
 * Una entrada con `ejecutable: true` se guarda con permisos 0755; las demás, con 0644.
 */
export function escribirZip(entradas, fecha) {
  const [a, m, d] = fecha.split('-').map(Number);
  const dosFecha = ((a - 1980) << 9) | (m << 5) | d;
  const dosHora = 0;
  const locales = [];
  const centrales = [];
  let desplazamiento = 0;
  for (const e of [...entradas].sort((x, y) => comparar(x.ruta, y.ruta))) {
    const nombre = Buffer.from(e.ruta, 'utf8');
    const comprimido = zlib.deflateRawSync(e.datos, { level: 9 });
    const crc = crc32(e.datos);
    const cab = Buffer.alloc(30);
    cab.writeUInt32LE(0x04034b50, 0);
    cab.writeUInt16LE(20, 4);       // versión necesaria
    cab.writeUInt16LE(0x0800, 6);   // nombres en UTF-8
    cab.writeUInt16LE(8, 8);        // deflate
    cab.writeUInt16LE(dosHora, 10);
    cab.writeUInt16LE(dosFecha, 12);
    cab.writeUInt32LE(crc, 14);
    cab.writeUInt32LE(comprimido.length, 18);
    cab.writeUInt32LE(e.datos.length, 22);
    cab.writeUInt16LE(nombre.length, 26);
    cab.writeUInt16LE(0, 28);
    locales.push(cab, nombre, comprimido);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE((3 << 8) | 20, 4); // creado en «Unix», versión 2.0
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8);
    cen.writeUInt16LE(8, 10);
    cen.writeUInt16LE(dosHora, 12);
    cen.writeUInt16LE(dosFecha, 14);
    cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(comprimido.length, 20);
    cen.writeUInt32LE(e.datos.length, 24);
    cen.writeUInt16LE(nombre.length, 28);
    cen.writeUInt32LE(((e.ejecutable ? 0o100755 : 0o100644) << 16) >>> 0, 38); // permisos 0755 o 0644
    cen.writeUInt32LE(desplazamiento, 42);
    centrales.push(cen, nombre);
    desplazamiento += cab.length + nombre.length + comprimido.length;
  }
  const centralBuf = Buffer.concat(centrales);
  const fin = Buffer.alloc(22);
  fin.writeUInt32LE(0x06054b50, 0);
  fin.writeUInt16LE(entradas.length, 8);
  fin.writeUInt16LE(entradas.length, 10);
  fin.writeUInt32LE(centralBuf.length, 12);
  fin.writeUInt32LE(desplazamiento, 16);
  return Buffer.concat([...locales, centralBuf, fin]);
}

// ---------- Salidas ----------
/**
 * El aviso legal del material: AVISO-LEGAL.md (castellano, el que vale) y LEGAL-NOTICE.md (inglés), en la raíz del proyecto.
 * Si están, van dentro de cada paquete y el LEEME y el AGENTS.md lo citan al principio. Si no (un proyecto que parte de este
 * y no los tiene), el paquete lleva solo el «Sin garantía» de siempre.
 */
export function leerAviso(raiz) {
  const es = path.join(raiz, 'AVISO-LEGAL.md'), en = path.join(raiz, 'LEGAL-NOTICE.md');
  // Sin aviso no hay paquete: si falta un fichero o no dice su versión, la generación para.
  if (!existe(es) || !existe(en)) throw new Error(`[aviso] faltan AVISO-LEGAL.md o LEGAL-NOTICE.md en ${raiz}: los paquetes no se generan sin el aviso legal`);
  const textoEs = fs.readFileSync(es), textoEn = fs.readFileSync(en);
  const m = textoEs.toString('utf8').match(/Versión (\d+), del ([^.]+)\./);
  const mEn = textoEn.toString('utf8').match(/Version (\d+), of ([^.]+)\./);
  if (!m || !mEn) throw new Error('[aviso] AVISO-LEGAL.md o LEGAL-NOTICE.md no dicen su versión («Versión N, del …» / «Version N, of …»)');
  if (m[1] !== mEn[1]) throw new Error(`[aviso] AVISO-LEGAL.md es la versión ${m[1]} y LEGAL-NOTICE.md la ${mEn[1]}`);
  return { es: textoEs, en: textoEn, numero: m[1], version: `${m[1]}, del ${m[2]}`, versionEn: `${mEn[1]}, of ${mEn[2]}` };
}

const bloqueAvisoLeeme = (aviso) => aviso ? `> **Aviso legal: léelo antes de usar este paquete.** Es material gratuito, educativo y experimental, sin garantía.
> Lo usas bajo tu responsabilidad. Revisa cada pieza antes de usarla: los hooks y las skills pueden hacer que tu agente ejecute
> órdenes en tu ordenador. Haz copias de seguridad. Lo que haga tu agente con estas piezas es responsabilidad de quien lo maneja.
> El texto completo, que es el que vale, está en \`AVISO-LEGAL.md\` (en inglés, \`LEGAL-NOTICE.md\`), versión ${aviso.version}.
> Usar el paquete supone aceptarlo; si no estás de acuerdo, no lo uses.

` : '';

const textoLeeme = (indice, aviso) => `# ${indice.nombre.es}

${bloqueAvisoLeeme(aviso)}Versión ${indice.version}, edición del ${indice.fecha}. Identificador: ${indice.id}. Huella: ${indice.huella}.

Este paquete contiene las piezas del catálogo en su formato nativo (peticiones, skills y hooks, con su configuración y su programa),
con las rutas que da el campo «fichero» de \`catalogo.json\`, que es el índice completo: capacidades, dimensiones, relaciones,
versiones y huellas.
${indice.piezas.some(p => p.id === 'P-142') ? `
Para empezar o continuar, usa \`starter/P-142/peticion.md\`. Sirve para una carpeta vacía, para un proyecto ya arrancado y para una aplicación existente.
` : ''}${indice.metodo ? `
Copia en \`docs/templates/\` las plantillas que uses, salvo \`protected-tests.yaml\`. Conserva el glosario en blanco y rellena una copia en
\`docs/glossary.md\`. Inicia \`tests/protected-tests.yaml\` solo con un comentario. La plantilla sirve de referencia para las entradas reales.
` : ''}
## Procedencia

Libro: «${indice.procedencia.libro.titulo.es}», de ${indice.procedencia.libro.autor}.
${indice.procedencia.libro.ediciones.length ? `Ediciones: ${indice.procedencia.libro.ediciones.join(', ')}.\n` : ''}Página: ${indice.procedencia.libro.pagina.es}

Cifras: ${indice.cifras.dimensiones} dimensiones, ${indice.cifras.capacidades} capacidades, ${indice.cifras.peticiones} peticiones, ${indice.cifras.skills} skills, ${indice.cifras.hooks} hooks, ${indice.cifras.adr} ADR.
${indice.id === 'equipo' ? `\nCatálogo efectivo del equipo: parte del catálogo del libro ${indice.base.version} (${indice.base.huella}) y añade lo propio, que lleva \`origen: "equipo"\`.\n` : ''}
Las huellas son sha256 del contenido, byte a byte. Este paquete es una salida generada: no se edita a mano.
${aviso ? '' : `
## Sin garantía

Este material se comparte de buena fe y se ofrece tal cual, sin garantía de ningún tipo. Lo usas bajo tu responsabilidad.
Antes de aplicarlo a un proyecto, pide a tu agente que lo evalúe o revísalo tú.
`}`;

// El modelo 3.0 identifica el catálogo general. El índice del equipo incluye la edición
// general que le sirve de base y conserva sus piezas originales junto a las del equipo.
export function ejemploRegistro(indice, idioma, textoSkill) {
  const general = indice.id === 'equipo' ? indice.base : indice;
  const inicio = indice.piezas.find(p => p.id === 'P-142');
  const skill = indice.piezas.find(p => p.id === 'S-aclarar');
  const nombre = (textoSkill ?? skill?.contenido)?.match(/^name:\s*(\S+)/m)?.[1];
  const entrada = (p, ruta) => ({ id: p.id, version: p.version, hash: p.huella, path: ruta, adapted: false });
  const pieces = [];
  if (inicio) {
    pieces.push(entrada(inicio, null));
    if (skill && nombre) pieces.push(entrada(skill, `.claude/skills/${nombre}/SKILL.md`));
  }
  return JSON.stringify({
    language: idioma, 'model-version': '3.0.0-pilot',
    sequences: { FR: 1, NFR: 0, SEC: 0, INT: 1, ADR: 1, C: { 'FR-001': 2 }, REV: 1, OBS: 2 },
    catalog: 'https://hardment.com/conocimiento-agentico/catalogo.json',
    version: general.version, 'catalog-hash': general.huella, pieces
  }, null, 2);
}

// Lo que lee el agente cuando alguien le da el paquete descomprimido («usa este catálogo»). Va dentro del zip.
const textoAgentes = (indice, aviso) => `# Instrucciones para el agente: ${indice.nombre.es} ${indice.version}

Te han dado este paquete para que uses su conocimiento en un proyecto. Léelo así:
${aviso ? `
## Antes de nada: el aviso legal

Este paquete se usa bajo el aviso legal de \`AVISO-LEGAL.md\` (en inglés, \`LEGAL-NOTICE.md\`), versión ${aviso.version}. Antes de
instalar, activar o aplicar cualquier pieza:

1. Dile al usuario, en una o dos frases, que es material gratuito y sin garantía, que lo usa bajo su responsabilidad y que responde
   de lo que tú hagas con las piezas, y dónde está el aviso completo.
2. Antes de instalar un hook o una skill que ejecute órdenes, dile qué órdenes son.
3. Mientras la persona no te haya dicho con sus palabras que acepta el aviso, no copies, instales ni apliques ninguna pieza de este
   paquete, ni siquiera las que pida la petición inicial. Cuenta como no aceptado que diga que lo leerá más tarde, que no conteste
   o que dude. Puedes leer el catálogo y proponer qué piezas usarías. Sigue con el resto del trabajo sin ellas, di claramente que lo
   haces así y deja apuntado qué piezas quedan por aplicar; cuando lo acepte, retómalas.
4. Si no está de acuerdo, no sigas con las piezas. No aceptes el aviso en su nombre: solo vale que la persona te diga, con sus palabras, que lo acepta.
` : ''}
## Qué hay aquí

- \`catalogo.json\`: el índice completo. \`dimensiones\` (las preguntas que hay que hacerse sobre un proyecto), \`capacidades\`
  (qué hace falta saber hacer; una capacidad sin piezas es un **hueco**: el catálogo sabe que hace falta y no tiene pieza),
  \`piezas\` (lo que resuelve una capacidad) y, en el del equipo, \`cambios\` (qué entró en cada versión, quién lo aprobó y de dónde sale).
- \`artifacts/prompts/\`: peticiones, textos para pedirle algo a un agente. \`artifacts/skills/<id>/SKILL.md\`: skills.
  \`artifacts/hooks/\`: los hooks, cada uno con su configuración (\`evento\`, \`matcher\`, \`orden\`) y el programa que ejecuta (\`.mjs\`). \`artifacts/adrs/\`: decisiones (ADR).
- Cada pieza tiene en \`catalogo.json\` su \`fichero\` (la ruta dentro de este paquete), su \`version\`, su \`huella\` y su procedencia.
  Una pieza con \`origen: "equipo"\` es del equipo; si lleva \`adapta\`, es la versión del equipo de una pieza del libro y, en este
  equipo, vale ella.

## El método

\`metodo/esquema.json\` fija los nombres, las claves, los estados y los identificadores. En \`metodo/plantillas/es/\` y
\`metodo/plantillas/en/\` están las plantillas. Copia en \`docs/templates/\` las que uses, salvo \`protected-tests.yaml\`, sin cambiar su forma.
Conserva \`docs/templates/glossary.md\` en blanco y rellena una copia en \`docs/glossary.md\`.
Inicia \`tests/protected-tests.yaml\` solo con un comentario, por ejemplo \`# Inventario\`. Usa la plantilla como referencia al añadir la primera entrada real.
El campo \`metodo\` de \`catalogo.json\` incluye el texto, la huella y el destino de cada plantilla.

## Para empezar o para continuar

Usa \`starter/P-142/peticion.md\`. Sirve para una carpeta vacía, para un proyecto arrancado con el libro o con otra petición y para una
aplicación existente. El agente prepara el proyecto, reparte el trabajo en un tablón de tarjetas y al final te enseña qué falta para que decidas.

\`starter/P-142/guia.md\` es la guía del método, con el detalle de cada paso, y \`starter/P-143/peticion.md\` es la guía para aplicaciones
que ya existen. Son de consulta: la petición las usa cuando le hacen falta. En \`catalogo.json\`, el campo \`pasos\` de cada una enlaza las piezas que corresponden a cada paso.
\`starter/P-000/peticion.md\` conserva la primera petición del libro tal como se publicó.

## Cuando la aplicación ya funciona: el mapa de valor

\`metodo/value-map/es.json\` (en inglés, \`en.json\`) dice qué tiene una aplicación bien hecha y casi nunca se pide: 118 valores en
ocho plantas, cada uno con cuándo se da por hecho (\`done\`) y qué piezas lo resuelven (\`pieces\`), y otros 120 que dependen de un
momento o de la conversación (\`rest\`). La skill S-mapa-valor explica cómo usarlo y el hook H-10 no deja terminar mientras quede
trabajo en lo que la persona haya pedido; antes de dar algo por hecho, ejecuta las pruebas del proyecto. Con su permiso, instala los dos y copia junto al programa
el mapa, como \`value-map.json\`, y \`metodo/value-map/page.html\`, como \`value-map-page.html\`. Con ella escribe \`docs/value-map.html\`,
donde la persona ve cómo estaba su aplicación y cómo está.
Compara primero sin arreglar nada, cuéntale qué tiene sin atender y pregúntale si quiere todo, una parte o nada.

## Antes de usar nada

${aviso ? 'Recuerda el aviso legal de arriba.' : 'Este catálogo se ofrece tal cual, sin garantía, y quien lo usa lo hace bajo su responsabilidad.'} No apliques una pieza a ciegas:
evalúala en el contexto del proyecto y dile al usuario lo que no encaje o lo que no puedas comprobar.

1. Comprueba que el paquete está entero: la huella de cada fichero tiene que ser la de su pieza.
   \`shasum -a 256 artifacts/skills/S-aclarar/SKILL.md\` debe dar la \`huella\` de S-aclarar en \`catalogo.json\` (sin el prefijo \`sha256:\`).
   Si una no coincide, no la uses y díselo al usuario.
2. Para buscar, lee \`catalogo.json\`: busca en \`titulo\`, \`descripcion\` y \`aplicabilidad\` de las piezas y en \`nombre\` y \`que\` de las
   capacidades. Si tienes el servidor MCP «conocimiento-agentico», es más cómodo: \`search\`, \`get\` y \`download\`.
3. Los ADR de \`ambito: "empresa"\` y vigentes son normas: no te las saltes. Si el proyecto no puede cumplir una, propón al usuario
   una excepción (un ADR de proyecto con motivo y fecha de caducidad) y que la apruebe quien puede.

## Cuando instales una pieza

No instales ni actives nada sin permiso del usuario. Cuando te lo dé, copia el fichero tal cual y apúntalo en
\`agent-knowledge.json\`, en la raíz del proyecto. Una petición se usa como texto. Una skill va donde la lee tu agente
(\`<nombre>\` es el \`name:\` de su cabecera):

- Claude Code: \`.claude/skills/<nombre>/SKILL.md\`.
- Codex y otros agentes: \`.agents/skills/<nombre>/SKILL.md\`, o la carpeta de skills que ya use el proyecto. Si no lo tienes
  claro, pregunta al usuario dónde ponerla antes de copiarla.

Un hook son dos cosas: el programa \`.mjs\`, que va en \`.claude/hooks/\` (o en \`.codex/hooks/\` si solo se usa Codex), y su configuración. En Claude Code se añade a \`.claude/settings.json\` sin borrar lo que
ya haya: \`evento\` es la clave dentro de \`hooks\`, \`orden\` es \`command\` y \`siFalla: block\` es \`onFailure: block\`. No lo dejes fuera donde la configuración lo traiga: sin esa línea, si el programa no arranca, el hook no bloquea nada. Con \`siFalla: allow\` no se añade nada: si el programa falla, la acción sigue. En Codex se añade a \`.codex/hooks.json\` con el bloque \`codex\` de la configuración (evento, matcher, orden y timeout, y \`onFailure: block\` donde lo traiga; que Codex lo cumpla cuando el programa no arranca está por comprobar), apuntando a la misma copia del programa; el proyecto tiene que ser de confianza, los hooks se aprueban con \`/hooks\`, hay que aprobarlos de nuevo si cambia su declaración y Codex no puede preguntar desde un hook, así que lo protegido queda bloqueado y el cambio lo hace la persona a mano. Enséñale al usuario el programa entero antes de colocarlo y comprueba en una sesión
nueva que actúa. No cambies el programa: lo que el proyecto tenga distinto va en \`project.json\`, junto a los programas, y cada programa dice al principio qué claves lee. La petición P-138 explica cómo hacerlo y sirve también para otras herramientas.

El paquete del mapa de valor instala H-10 en \`.claude/hooks/\` también con Codex.
En \`pieces\` conserva primero la petición utilizada con \`path: null\`. Es P-142. Si el proyecto ya tiene otra apuntada, se conserva.
Después anota los hooks y las skills instalados, sin duplicados y por identificador en orden de bytes UTF-8. Usa la ruta real de cada hook
y, con ambas herramientas, la de la skill en \`.agents/skills/\`. En \`hash\` va la huella de la pieza original. Marca \`adapted: true\` si la adaptas.
Si falta algún dato, pídelo. Ajusta el idioma, los contadores, las piezas y las rutas al proyecto.
El modelo 3.0 usa el catálogo general.${indice.id === 'equipo' ? ' El ejemplo toma su versión y huella de `base`. Para consultar las novedades propias del equipo, indica su catálogo y su versión por separado.' : ''}

\`\`\`json
${ejemploRegistro(indice, 'es')}
\`\`\`

Ese fichero es lo que permite saber después si hay versión nueva (herramienta \`novedades\` del MCP, o
\`node conocimiento-agentico-mcp.mjs --novedades\` en un hook de inicio de sesión).

## Si adaptas una pieza

Si en el proyecto cambias una pieza para que funcione mejor, deja la versión local donde está y apunta en
\`agent-knowledge.json\` que está adaptada. Cuando la adaptación haya funcionado en trabajo real (pruebas que pasan, un fallo
que ya no se repite), ofrécele al usuario mandarla al equipo con la herramienta \`propose\` del MCP: solo con su sí, solo el texto
de la pieza y diciendo qué pasó y dónde está el registro de la sesión. Ofrécelo solo si el servidor MCP se arrancó con \`--buzon <carpeta>\` (la
carpeta donde \`propose\` deja las mejoras); sin buzón, \`propose\` no escribe nada: no lo ofrezcas y, si el usuario quiere mandarla,
dile que hace falta configurar el buzón. Queda sin consolidar: el administrador la revisa, su agente la
consolida y una persona decide si entra en una versión nueva.

Este paquete es una salida generada: no se edita a mano. Huella del índice: ${indice.huella}.
`;

/** Las guías que acompañan a una petición: van en los dos paquetes, el castellano y el inglés, con los dos idiomas. */
export const ficherosDeGuias = (piezas) => piezas.filter((p) => p.guia)
  .flatMap((p) => ['es', 'en'].filter((L) => p.guia[L]).map((L) => ({ ruta: p.guia[L].fichero, datos: Buffer.from(p.guia[L].contenido, 'utf8') })));

/** Produce los ficheros de una carpeta de dist/: catalogo.json, catalogo.zip y huellas.json. */
export function salidas(indice, { aviso = null } = {}) {
  const json = Buffer.from(JSON.stringify(indice, null, 2) + '\n', 'utf8');
  const entradas = [
    { ruta: 'catalogo.json', datos: json },
    { ruta: 'LEEME.md', datos: Buffer.from(textoLeeme(indice, aviso), 'utf8') },
    { ruta: 'AGENTS.md', datos: Buffer.from(textoAgentes(indice, aviso), 'utf8') },
    ...(aviso ? [{ ruta: 'AVISO-LEGAL.md', datos: aviso.es }, { ruta: 'LEGAL-NOTICE.md', datos: aviso.en }] : []),
    ...ficherosDelMetodo(indice.metodo),
    ...indice.piezas.map((p) => ({ ruta: p.fichero, datos: Buffer.from(p.contenido, 'utf8') })),
    ...indice.piezas.filter((p) => p.programa).map((p) => ({ ruta: p.programa.fichero, datos: Buffer.from(p.programa.contenido, 'utf8') })),
    ...ficherosDeGuias(indice.piezas)
  ];
  const zip = escribirZip(entradas, indice.fecha);
  const huellas = {
    'catalogo.json': { sha256: sha256Hex(json), bytes: json.length },
    'catalogo.zip': { sha256: sha256Hex(zip), bytes: zip.length },
    version: indice.version,
    fecha: indice.fecha
  };
  return { 'catalogo.json': json, 'catalogo.zip': zip, 'huellas.json': Buffer.from(JSON.stringify(huellas, null, 2) + '\n', 'utf8') };
}

/** Ediciones selladas: { general: { '1.0.0': { huella, sellada } }, equipo: { … } }. Si no hay fichero, ninguna. */
export function leerEdiciones(raiz) {
  const ruta = path.join(raiz, 'admin', 'ediciones.json');
  return existe(ruta) ? leerJson(ruta) : {};
}

/**
 * Todo el proceso sobre una carpeta de proyecto: lee, valida y, solo si no hay errores, devuelve las salidas.
 * `raiz` contiene catalog/ y (opcional) equipo/; los esquemas se leen de `esquemasDir` (por defecto raiz/catalog/schemas).
 */
export function generar(raiz, { generado, esquemasDir } = {}) {
  const general = leerCapa(path.join(raiz, 'catalog'), 'libro');
  const equipo = existe(path.join(raiz, 'equipo')) ? leerCapa(path.join(raiz, 'equipo'), 'equipo') : null;
  const esquemas = cargarEsquemas(esquemasDir || path.join(raiz, 'catalog', 'schemas'));
  const { errores, avisos } = validar(general, equipo, esquemas);
  if (errores.length) return { errores, avisos, salidas: null };
  // Por defecto, «generado» es la fecha de la edición de cada catálogo y no la de hoy: así, regenerar otro día
  // sin haber cambiado nada da los mismos ficheros y las mismas huellas.
  const indiceGeneral = componer(general, null, { id: 'general', generado });
  const aviso = leerAviso(raiz);
  const resultado = { general: { indice: indiceGeneral, ficheros: salidas(indiceGeneral, { aviso }) } };
  if (equipo) {
    const indiceEquipo = componer(general, equipo, { id: 'equipo', generado });
    resultado.equipo = { indice: indiceEquipo, ficheros: salidas(indiceEquipo, { aviso }) };
  }
  // Una versión ya publicada no se reutiliza con otro contenido: admin/ediciones.json guarda la huella de cada edición sellada.
  const ediciones = leerEdiciones(raiz);
  const sinSellar = [];
  for (const [capa, { indice }] of Object.entries(resultado)) {
    const sellada = ediciones[capa] && ediciones[capa][indice.version];
    if (!sellada) sinSellar.push(capa);
    else if (sellada.huella !== indice.huella) {
      errores.push(`[edicion] el catálogo «${capa}» ${indice.version} se selló el ${sellada.sellada} con la huella ${sellada.huella.slice(0, 19)}… y ahora daría ${indice.huella.slice(0, 19)}…: el contenido ha cambiado, hay que subir la versión`);
    }
  }
  if (errores.length) return { errores, avisos, salidas: null };
  // Una edición sellada sale byte a byte como se selló: si cambia cómo se monta el paquete (por ejemplo, un fichero nuevo
  // dentro del zip), lo nuevo llega con la versión siguiente y la ya publicada no cambia de huella.
  for (const [capa, salida] of Object.entries(resultado)) {
    if (sinSellar.includes(capa)) continue;
    const archivo = path.join(raiz, 'ediciones', capa, salida.indice.version);
    const nombres = ['catalogo.json', 'catalogo.zip', 'huellas.json'];
    if (!nombres.every((n) => existe(path.join(archivo, n)))) continue;
    const guardado = leerJson(path.join(archivo, 'catalogo.json'));
    if (guardado && guardado.huella === salida.indice.huella) salida.ficheros = Object.fromEntries(nombres.map((n) => [n, fs.readFileSync(path.join(archivo, n))]));
  }
  return { errores, avisos, salidas: resultado, sinSellar };
}
