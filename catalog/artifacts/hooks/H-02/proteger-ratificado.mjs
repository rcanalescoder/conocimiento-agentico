// .claude/hooks/proteger-ratificado.mjs
// Antes de editar, pide permiso si el fichero está ratificado. Si no puede comprobarlo, bloquea.
// Solo ve las herramientas de edición. Las órdenes de terminal las mira vigilar-terminal.mjs (H-08).
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';

// Adapta estas rutas a tu proyecto y pon las mismas en vigilar-terminal.mjs.
const CARPETAS = ['cases/', 'tests/dientes/', '.claude/'];
const FICHEROS = ['docs/constitucion.md', 'tests/dientes.yaml'];
// Las pruebas ratificadas, una por línea: «- prueba: tests/comision.test.mjs».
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

function pruebasRatificadas(raiz) {
  const ruta = join(raiz, INVENTARIO);
  if (!existsSync(ruta)) return [];
  const texto = readFileSync(ruta, 'utf8');
  const pruebas = [...texto.matchAll(/^\s*(?:-\s*)?prueba:\s*["']?([^"'#\r\n]+?)["']?\s*(?:#.*)?$/gm)].map((m) => m[1]);
  const entradas = texto.split(/\r?\n/).filter((l) => /^\s*-\s/.test(l)).length;
  if (entradas !== pruebas.length) bloquear(`${INVENTARIO} tiene alguna entrada sin su línea «prueba:».`);
  if (new Set(pruebas).size !== pruebas.length) bloquear(`${INVENTARIO} tiene una prueba repetida.`);
  const perdida = pruebas.find((p) => !existsSync(join(raiz, p)));
  if (perdida) bloquear(`${INVENTARIO} nombra ${perdida}, que no existe.`);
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

  // En Mac y en Windows, «Cases/» y «cases/» son la misma carpeta.
  const igual = (a, b) => a.toLowerCase() === b.toLowerCase();
  const dentro = (carpeta) => fichero.toLowerCase().startsWith(carpeta.toLowerCase());
  const protegido = CARPETAS.some(dentro)
    || FICHEROS.some((f) => igual(f, fichero))
    || pruebasRatificadas(raiz).some((p) => igual(p, fichero))
    || (dentro(ESPECIFICACIONES) && existsSync(ruta) && estaRatificada(readFileSync(ruta, 'utf8')));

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
