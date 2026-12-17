// .claude/hooks/proteger-ratificado.mjs
// Antes de editar, pide permiso si el fichero está ratificado. Si no puede comprobarlo, bloquea.
// Solo ve las herramientas de edición. Las órdenes de terminal las mira vigilar-terminal.mjs (H-08).
// Lee de .claude/hooks/proyecto.json: protegido.carpetas, protegido.ficheros, aprobadas, especificaciones.
// .claude/ está siempre protegida, la lista la nombre o no.
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { basename, dirname, join, posix, relative, resolve, sep } from 'node:path';

// Valores por defecto. No los cambies aquí: lo que tu proyecto tenga distinto va en .claude/hooks/proyecto.json. H-08 lee las mismas claves.
const CARPETAS = ['cases/', 'tests/dientes/', '.claude/'];
const FICHEROS = ['docs/constitucion.md', 'tests/dientes.yaml'];
// Las pruebas ratificadas, una por línea: «- prueba: tests/comision.test.mjs» (clave «aprobadas»).
// Las que no están en la lista se pueden crear y cambiar sin permiso. Si el proyecto no tiene la lista, no se protege ninguna.
const INVENTARIO = 'tests/dientes.yaml';
// Una especificación está ratificada si lo dice en una línea como «Estado: ratificada» o «status: ratified», también en la cabecera de la ficha.
const ESPECIFICACIONES = 'specs/';
const RATIFICADA = /^\W*(estado|status)\W+(ratificad[ao]|aprobad[ao]|ratified|approved)(?![\w-])/im;
// Si la ficha empieza con una cabecera y el estado está ahí, vale ese.
const estaRatificada = (texto) => {
  const cabecera = /^---\r?\n([\s\S]*?)\r?\n---/.exec(texto);
  const campo = cabecera && /^\s*(estado|status)\s*:.*$/im.exec(cabecera[1]);
  return RATIFICADA.test(campo ? campo[0] : texto);
};

// Lee .claude/hooks/proyecto.json. Devuelve los valores (los de por defecto donde falte la clave) y los fallos que haya encontrado.
const esRuta = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TIPOS = {
  rutas: [(v) => Array.isArray(v) && v.every(esRuta), 'una lista de rutas relativas, sin «..»'],
  ruta: [esRuta, 'una ruta relativa, sin «..»']
};
function leerConfiguracion(raiz, esperado) {
  const valores = {};
  const fallos = [];
  let datos = {};
  const ruta = join(raiz, '.claude', 'hooks', 'proyecto.json');
  if (existsSync(ruta)) {
    try {
      datos = JSON.parse(readFileSync(ruta, 'utf8'));
      if (!datos || typeof datos !== 'object' || Array.isArray(datos)) throw new Error('tiene que ser un objeto');
    } catch (error) {
      datos = {};
      fallos.push(`.claude/hooks/proyecto.json no es un JSON válido (${error.message}).`);
    }
  }
  for (const [clave, [tipo, defecto]] of Object.entries(esperado)) {
    const [padre, hijo] = clave.split('.');
    let valor = datos[padre];
    valores[clave] = defecto;
    if (hijo && valor !== undefined) {
      if (!valor || typeof valor !== 'object' || Array.isArray(valor)) { fallos.push(`.claude/hooks/proyecto.json: la clave «${padre}» debe ser un objeto.`); continue; }
      valor = valor[hijo];
    }
    if (valor === undefined) continue;
    if (TIPOS[tipo][0](valor)) valores[clave] = valor;
    else fallos.push(`.claude/hooks/proyecto.json: la clave «${clave}» debe ser ${TIPOS[tipo][1]}.`);
  }
  return { valores, fallos: [...new Set(fallos)] };
}

function bloquear(motivo) {
  console.error('Edición bloqueada: ' + motivo);
  process.exit(2);
}

// La ruta de verdad, aunque el fichero no exista todavía o se llegue a él por un enlace.
function rutaReal(ruta) {
  if (existsSync(ruta)) return realpathSync(ruta);
  return dirname(ruta) === ruta ? ruta : join(rutaReal(dirname(ruta)), basename(ruta));
}

// La carpeta del proyecto al que pertenece el fichero. Si está en otra copia del repositorio (un worktree), es esa.
function raizDe(ruta) {
  const inicio = realpathSync(process.env.CLAUDE_PROJECT_DIR || process.cwd());
  for (let d = dirname(ruta); ; d = dirname(d)) {
    if (d === inicio || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return inicio;
  }
}

function pruebasRatificadas(raiz, inventario) {
  const ruta = join(raiz, inventario);
  if (!existsSync(ruta)) return [];
  const texto = readFileSync(ruta, 'utf8');
  const pruebas = [...texto.matchAll(/^\s*(?:-\s*)?prueba:\s*["']?([^"'#\r\n]+?)["']?\s*(?:#.*)?$/gm)].map((m) => m[1]);
  const entradas = texto.split(/\r?\n/).filter((l) => /^\s*-\s/.test(l)).length;
  if (entradas !== pruebas.length) bloquear(`${inventario} tiene alguna entrada sin su línea «prueba:».`);
  if (new Set(pruebas).size !== pruebas.length) bloquear(`${inventario} tiene una prueba repetida.`);
  const perdida = pruebas.find((p) => !existsSync(join(raiz, p)));
  if (perdida) bloquear(`${inventario} nombra ${perdida}, que no existe.`);
  return pruebas;
}

try {
  const entrada = JSON.parse(readFileSync(0, 'utf8'));
  const datos = entrada.tool_input || {};
  const pedida = datos.file_path || datos.notebook_path;
  if (typeof pedida !== 'string' || !pedida.trim()) bloquear('no se sabe qué fichero se quiere editar.');
  const ruta = rutaReal(resolve(entrada.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd(), pedida));
  const raiz = raizDe(ruta);
  const fichero = relative(raiz, ruta).split(sep).join('/');

  const { valores, fallos } = leerConfiguracion(raiz, { 'protegido.carpetas': ['rutas', CARPETAS], 'protegido.ficheros': ['rutas', FICHEROS], aprobadas: ['ruta', INVENTARIO], especificaciones: ['ruta', ESPECIFICACIONES] });
  // .claude/ se protege siempre: así el agente no puede cambiar esta configuración ni estos programas sin preguntarte.
  const limpia = (r) => posix.normalize(r.replace(/\\/g, '/'));
  const carpetas = [...new Set([...valores['protegido.carpetas'], '.claude/'].map((c) => limpia(c).replace(/\/*$/, '/')))];
  const especificaciones = limpia(valores.especificaciones).replace(/\/*$/, '/');

  // En Mac y en Windows, «Cases/» y «cases/» son la misma carpeta.
  const igual = (a, b) => a.toLowerCase() === b.toLowerCase();
  const dentro = (carpeta) => fichero.toLowerCase().startsWith(carpeta.toLowerCase());
  // Con la configuración rota no se puede saber qué está protegido: se bloquea, salvo editar .claude/ (preguntando), para poder arreglarla.
  if (fallos.length && !dentro('.claude/')) bloquear(fallos.join(' ') + ' Arréglalo a mano y vuelve a intentarlo.');
  const protegido = carpetas.some(dentro)
    || valores['protegido.ficheros'].some((f) => igual(limpia(f), fichero))
    || pruebasRatificadas(raiz, valores.aprobadas).some((p) => igual(p, fichero))
    || (dentro(especificaciones) && existsSync(ruta) && estaRatificada(readFileSync(ruta, 'utf8')));

  if (protegido) {
    console.log(JSON.stringify({ hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'ask',
      permissionDecisionReason: `${fichero} está protegido. Revisa el cambio antes de aceptarlo.`
    } }));
  }
} catch (error) {
  bloquear(error.message);
}
