// Monta el árbol publicable del sistema: los dos catálogos, las páginas, las descargas y el MCP.
//
//   node web/publicar.mjs                      → lo deja en ./sitio/ para verlo en local
//   node web/publicar.mjs <carpeta del sitio>/website/public
//
// En el destino solo toca dos carpetas, que borra y vuelve a crear: catalogosdd/ y conocimiento-agentico/.
// No genera nada: copia lo que hay en web/, dist/ y mcp/. Antes hay que ejecutar `node build/construir.mjs`.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { construye as traduceAlIngles } from './traduccion-en/unir.mjs';
import { zipIngles } from './traduccion-en/zip-en.mjs';
import { VIGENTE } from '../build/modelo-vigente.mjs';

const RAIZ = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DESTINO = path.resolve(process.argv[2] || path.join(RAIZ, 'sitio'));
const ORIGEN_WEB = 'https://hardment.com';
const EDIFICIO = path.join(RAIZ, 'web/edificio');
const SISTEMA = path.join(RAIZ, 'web/sistema');
const DIST = path.join(RAIZ, 'dist');
const MCP = path.join(RAIZ, 'mcp');
const NO_PUBLICAR = new Set(['herramientas', 'fuentes', 'comprobar.mjs', 'LEEME.md', '.DS_Store']);

const falta = [EDIFICIO, SISTEMA, path.join(DIST, 'general/catalogo.json'), path.join(DIST, 'equipo/catalogo.json'),
  path.join(MCP, 'conocimiento-agentico-mcp.mjs'), path.join(MCP, 'buscar.js')].filter(p => !fs.existsSync(p));
if (falta.length) { console.error('Falta:\n  ' + falta.join('\n  ')); process.exit(1); }
// Solo se publica una edición sellada: su versión y su huella tienen que estar en admin/ediciones.json. Así una versión
// ya publicada no vuelve a salir con otro contenido (el generador también lo impide) y no se publica nada a medias.
const ediciones = fs.existsSync(path.join(RAIZ, 'admin/ediciones.json')) ? JSON.parse(fs.readFileSync(path.join(RAIZ, 'admin/ediciones.json'), 'utf8')) : {};
for (const id of ['general', 'equipo']) {
  const indice = JSON.parse(fs.readFileSync(path.join(DIST, id, 'catalogo.json'), 'utf8'));
  const sellada = ediciones[id] && ediciones[id][indice.version];
  if (!sellada || sellada.huella !== indice.huella) {
    console.error(`El catálogo «${id}» ${indice.version} (${indice.huella.slice(0, 19)}…) no es una edición sellada. Ejecuta antes: node admin/propuestas.mjs sella`);
    process.exit(1);
  }
}
if (!fs.existsSync(DESTINO)) {
  if (process.argv[2]) { console.error('No existe el destino: ' + DESTINO); process.exit(1); }
  fs.mkdirSync(DESTINO, { recursive: true });
}

// La traducción inglesa va aparte, en catalogo-en.json: el catálogo sellado no cambia. La página la carga en inglés.
function ponIngles(id, carpeta) {
  const avisos = [];
  const t = traduceAlIngles(JSON.parse(fs.readFileSync(path.join(DIST, id, 'catalogo.json'), 'utf8')), { avisa: m => avisos.push(m) });
  fs.writeFileSync(path.join(carpeta, 'catalogo-en.json'), JSON.stringify(t));
  if (avisos.length) console.warn(`Inglés del catálogo «${id}»: ${avisos.length} avisos\n  ` + avisos.join('\n  '));
}

function copiar(desde, hasta) {
  fs.mkdirSync(hasta, { recursive: true });
  for (const e of fs.readdirSync(desde, { withFileTypes: true })) {
    if (NO_PUBLICAR.has(e.name)) continue;
    const a = path.join(desde, e.name), b = path.join(hasta, e.name);
    if (e.isDirectory()) copiar(a, b); else fs.copyFileSync(a, b);
  }
}
// Las versiones de la línea que lleva cada portada se leen aquí, de lo que se publica, y no se escriben en ningún HTML:
// el catálogo (su versión y su fecha) y el modelo del proyecto. versiones.js es el código; versiones-datos.js, los datos.
function escribirVersiones(carpeta) {
  const cat = JSON.parse(fs.readFileSync(path.join(DIST, 'general/catalogo.json'), 'utf8'));
  // La portada enseña la versión corta del modelo vigente (3.0.0-pilot → 3.0).
  const completo = JSON.parse(fs.readFileSync(path.join(RAIZ, VIGENTE.modelo), 'utf8'));
  const modelo = { version: String(completo['model-version'] || '').split('.').slice(0, 2).join('.') };
  if (!cat.version || !cat.fecha || !modelo.version) { console.error('Faltan la versión o la fecha del catálogo, o la versión del modelo.'); process.exit(1); }
  const datos = { catalogo: cat.version, modelo: modelo.version, fecha: cat.fecha };
  fs.writeFileSync(path.join(carpeta, 'versiones-datos.js'), '// Generado por web/publicar.mjs desde el catálogo y el modelo. No se edita a mano.\nwindow.VERSIONES = ' + JSON.stringify(datos) + ';\n');
  fs.copyFileSync(path.join(EDIFICIO, 'versiones.js'), path.join(carpeta, 'versiones.js'));
}
const huella = f => createHash('sha256').update(fs.readFileSync(f)).digest('hex');

// Cada página lleva su dirección canónica, y cada script u hoja de estilo propia, la huella de su contenido
// como versión, para que el navegador no sirva una copia antigua después de publicar.
function prepararPaginas(carpeta, ruta) {
  for (const nombre of fs.readdirSync(carpeta)) {
    if (!nombre.endsWith('.html')) continue;
    const f = path.join(carpeta, nombre);
    let h = fs.readFileSync(f, 'utf8');
    h = h.replace(/\s*<link rel="canonical"[^>]*>/g, '');
    const canonica = `<link rel="canonical" href="${ORIGEN_WEB}/${ruta}/${nombre}">`;
    if (!/<meta name="viewport"[^>]*>/.test(h)) throw new Error(`${ruta}/${nombre}: falta la etiqueta viewport`);
    h = h.replace(/(<meta name="viewport"[^>]*>)/, `$1\n  ${canonica}`);
    h = h.replace(/\b(src|href)="([^":?#]+\.(?:js|css))(?:\?v=[^"]*)?"/g, (todo, atributo, recurso) => {
      const fichero = path.join(carpeta, recurso);
      return fs.existsSync(fichero) ? `${atributo}="${recurso}?v=${huella(fichero).slice(0, 10)}"` : todo;
    });
    fs.writeFileSync(f, h);
  }
}


// web/edificio/index.html está escrito para el catálogo del libro: la zona local lleva las dos variantes (data-solo) y los
// destinos relativos del libro. En el catálogo del equipo se enseña la otra variante y los destinos se escriben desde su
// carpeta, para que se pueda salir aunque falle el JavaScript (cargar.js solo les añade ?lang=).
function adaptarParaEquipo(fichero) {
  const DESTINOS = { explorar: './', libroCat: '../../catalogosdd/', otro: '../../catalogosdd/', guia: '../../catalogosdd/guia/', arranque: '../../catalogosdd/arranque/', modelo: '../../catalogosdd/modelo/', visor: '../../catalogosdd/visor/', glosario: '../../catalogosdd/glosario/', fichas: '../../catalogosdd/fichas/', agentes: '../agentes.html' };
  let h = fs.readFileSync(fichero, 'utf8');
  const cambia = (re, f, minimo) => { let n = 0; h = h.replace(re, (...a) => { n++; return f(...a); }); if (n < minimo) throw new Error(`equipo/index.html: no encuentro ${re} (${n})`); };
  cambia(/<title>[^<]*<\/title>/, () => '<title>Catálogo del equipo de ejemplo · hardMent</title>', 1);
  cambia(/<[a-z0-9]+\b[^>]*\bdata-solo="(libro|equipo)"[^>]*>/g, (tag, v) => {
    const sin = tag.replace(/\s+hidden(?=[\s>])/, '');
    return v === 'libro' ? sin.replace(/>$/, ' hidden>') : sin;
  }, 4);
  cambia(/<a\b[^>]*\bdata-enlace="(\w+)"[^>]*>/g, (tag, k) => DESTINOS[k] === undefined ? tag : tag.replace(/href="[^"]*"/, `href="${DESTINOS[k]}"`), 3);
  cambia(/(data-tc="diffLink">)[^<]*(<\/a>)/, (_, a, b) => a + 'el catálogo del libro' + b, 1);
  fs.writeFileSync(fichero, h);
}

const catalogoSdd = path.join(DESTINO, 'catalogosdd');
const sistema = path.join(DESTINO, 'conocimiento-agentico');
// catalogosdd/guia/ (la guía explicada) no sale de aquí: la copia otra herramienta, que no está en este repositorio.
// Se aparta antes de borrar y se vuelve a poner después, para que publicar el edificio no la haga desaparecer.
const guia = path.join(catalogoSdd, 'guia');
const guiaApartada = fs.existsSync(guia) ? fs.mkdtempSync(path.join(DESTINO, '.guia-')) : null;
if (guiaApartada) fs.renameSync(guia, path.join(guiaApartada, 'guia'));
fs.rmSync(catalogoSdd, { recursive: true, force: true });
fs.rmSync(sistema, { recursive: true, force: true });

// 1. Catálogo del libro (general)
copiar(EDIFICIO, catalogoSdd);
fs.copyFileSync(path.join(MCP, 'buscar.js'), path.join(catalogoSdd, 'buscar.js'));
fs.copyFileSync(path.join(DIST, 'general/catalogo.json'), path.join(catalogoSdd, 'catalogo.json'));
ponIngles('general', catalogoSdd);
escribirVersiones(catalogoSdd);
prepararPaginas(catalogoSdd, 'catalogosdd');
prepararPaginas(path.join(catalogoSdd, 'glosario'), 'catalogosdd/glosario');
prepararPaginas(path.join(catalogoSdd, 'fichas'), 'catalogosdd/fichas');
prepararPaginas(path.join(catalogoSdd, 'modelo'), 'catalogosdd/modelo');
prepararPaginas(path.join(catalogoSdd, 'arranque'), 'catalogosdd/arranque');
prepararPaginas(path.join(catalogoSdd, 'visor'), 'catalogosdd/visor');
prepararPaginas(path.join(catalogoSdd, 'visor', 'app'), 'catalogosdd/visor/app');
if (guiaApartada) { fs.renameSync(path.join(guiaApartada, 'guia'), guia); fs.rmSync(guiaApartada, { recursive: true, force: true }); }

// 2. Páginas del sistema
copiar(SISTEMA, sistema);
escribirVersiones(sistema);
copiar(path.join(EDIFICIO, 'recursos'), path.join(sistema, 'recursos'));
prepararPaginas(sistema, 'conocimiento-agentico');
// El modelo fija la dirección del catálogo en /conocimiento-agentico/catalogo.json (conocimiento-agentico.json, clave catalogo): se publica allí el mismo índice general.
fs.copyFileSync(path.join(DIST, 'general/catalogo.json'), path.join(sistema, 'catalogo.json'));

// 3. Catálogo del equipo (local): el mismo edificio con otro índice
const equipo = path.join(sistema, 'equipo');
copiar(EDIFICIO, equipo);
fs.rmSync(path.join(equipo, 'modelo'), { recursive: true, force: true });
fs.rmSync(path.join(equipo, 'visor'), { recursive: true, force: true });     // el visor vive en el catálogo del libro
fs.rmSync(path.join(equipo, 'arranque'), { recursive: true, force: true });   // la petición de inicio vive en el catálogo del libro
fs.rmSync(path.join(equipo, 'glosario'), { recursive: true, force: true });   // el glosario es uno: vive en el catálogo del libro
fs.rmSync(path.join(equipo, 'fichas'), { recursive: true, force: true });     // las fichas de las piezas viven en el catálogo del libro
fs.copyFileSync(path.join(MCP, 'buscar.js'), path.join(equipo, 'buscar.js'));
fs.copyFileSync(path.join(DIST, 'equipo/catalogo.json'), path.join(equipo, 'catalogo.json'));
ponIngles('equipo', equipo);
escribirVersiones(equipo);
adaptarParaEquipo(path.join(equipo, 'index.html'));
prepararPaginas(equipo, 'conocimiento-agentico/equipo');

// 4. Descargas y MCP
for (const id of ['general', 'equipo']) {
  const d = path.join(sistema, 'descargas', id);
  fs.mkdirSync(d, { recursive: true });
  for (const n of ['catalogo.json', 'catalogo.zip', 'huellas.json']) fs.copyFileSync(path.join(DIST, id, n), path.join(d, n));
  const zipEn = zipIngles(id); // el paquete en inglés se construye aquí, no está en dist/
  fs.writeFileSync(path.join(d, 'catalogo-en.zip'), zipEn);
  const shaEn = createHash('sha256').update(zipEn).digest('hex');
  if (!fs.readFileSync(path.join(sistema, 'descargas.html'), 'utf8').includes(shaEn)) {
    console.error(`descargas.html no lleva la huella de descargas/${id}/catalogo-en.zip. Ejecuta antes: node web/herramientas/generar-sistema.mjs`);
    process.exit(1);
  }
}
// Las ediciones selladas, cada una en una dirección que no cambia: descargas/<capa>/ediciones/<versión>/.
// Sirve para fijar una versión (la opción --catalogo del MCP acepta esa dirección) y para volver a una anterior.
const EDICIONES = path.join(RAIZ, 'ediciones');
let archivadas = 0;
for (const id of ['general', 'equipo']) {
  for (const [version, sello] of Object.entries(ediciones[id] || {})) {
    const origen = path.join(EDICIONES, id, version);
    if (!fs.existsSync(path.join(origen, 'catalogo.json'))) { console.error(`Falta el archivo de la edición sellada ${id} ${version}: ediciones/${id}/${version}/`); process.exit(1); }
    const indice = JSON.parse(fs.readFileSync(path.join(origen, 'catalogo.json'), 'utf8'));
    if (indice.version !== version || indice.huella !== sello.huella) { console.error(`ediciones/${id}/${version}/ no es la edición sellada (${sello.huella.slice(0, 19)}…).`); process.exit(1); }
    const d = path.join(sistema, 'descargas', id, 'ediciones', version);
    fs.mkdirSync(d, { recursive: true });
    for (const n of ['catalogo.json', 'catalogo.zip', 'huellas.json']) fs.copyFileSync(path.join(origen, n), path.join(d, n));
    // El kit de la edición (el modelo y el extractor del visor, tal como los fijó su índice) se publica junto a ella.
    for (const [kid, k] of Object.entries(indice.kit || {})) {
      const zip = path.join(origen, 'kit', path.basename(k.ruta));
      if (!fs.existsSync(zip) || 'sha256:' + createHash('sha256').update(fs.readFileSync(zip)).digest('hex') !== k.huella) { console.error(`ediciones/${id}/${version}/kit/${path.basename(k.ruta)} falta o no es el ${kid} que fija el índice de la edición.`); process.exit(1); }
      fs.mkdirSync(path.join(d, 'kit'), { recursive: true });
      fs.copyFileSync(zip, path.join(d, 'kit', path.basename(k.ruta)));
    }
    archivadas++;
  }
}
fs.mkdirSync(path.join(sistema, 'mcp'), { recursive: true });
fs.copyFileSync(path.join(MCP, 'conocimiento-agentico-mcp.mjs'), path.join(sistema, 'mcp/conocimiento-agentico-mcp.mjs'));

// La página de descargas enseña la huella del MCP, escrita al generar las páginas. Si no coincide con el
// fichero que se publica, las páginas están generadas con un MCP anterior.
const huellaMcp = huella(path.join(MCP, 'conocimiento-agentico-mcp.mjs'));
if (!fs.readFileSync(path.join(sistema, 'descargas.html'), 'utf8').includes(huellaMcp)) {
  console.error('descargas.html no lleva la huella del MCP actual. Ejecuta antes: node web/herramientas/generar-sistema.mjs');
  process.exit(1);
}

const contar = d => fs.readdirSync(d, { recursive: true, withFileTypes: true }).filter(e => e.isFile()).length;
console.log(`Publicado en ${DESTINO}\n  catalogosdd/            ${contar(catalogoSdd)} ficheros\n  conocimiento-agentico/  ${contar(sistema)} ficheros`);
