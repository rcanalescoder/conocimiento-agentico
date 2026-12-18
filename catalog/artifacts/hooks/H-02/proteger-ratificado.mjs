// .claude/hooks/proteger-ratificado.mjs
// Antes de editar, pide permiso si el fichero está ratificado. Si no puede comprobarlo, bloquea.
// Solo ve las herramientas de edición. Las órdenes de terminal las mira vigilar-terminal.mjs (H-08).
// Lee de .claude/hooks/proyecto.json: protegido.carpetas, protegido.ficheros, aprobadas, especificaciones.
// .claude/ y .codex/ están siempre protegidas, la lista las nombre o no.
// Funciona en Claude Code y en Codex. Donde la herramienta no puede preguntar desde un hook (Codex), bloquea y el cambio lo hace la persona a mano.
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { basename, dirname, join, posix, relative, resolve, sep } from 'node:path';

// Valores por defecto. No los cambies aquí: lo que tu proyecto tenga distinto va en .claude/hooks/proyecto.json. H-08 lee las mismas claves.
const CARPETAS = ['cases/', 'tests/dientes/', '.claude/', '.codex/'];
const FICHEROS = ['docs/constitucion.md', 'tests/dientes.yaml'];
// Las pruebas ratificadas, una por línea: «- prueba: tests/comision.test.mjs» (clave «aprobadas»); también se lee la forma inglesa «- test:».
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

// Lee proyecto.json de .claude/hooks/ (o de .codex/hooks/). Devuelve los valores (los de por defecto donde falte la clave) y los fallos que haya encontrado.
const esRuta = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TIPOS = {
  rutas: [(v) => Array.isArray(v) && v.every(esRuta), 'una lista de rutas relativas, sin «..»'],
  ruta: [esRuta, 'una ruta relativa, sin «..»']
};
function leerConfiguracion(raiz, esperado) {
  const valores = {};
  const fallos = [];
  let datos = {};
  // El fichero va en .claude/hooks/ o, si solo se usa Codex, en .codex/hooks/. Si están los dos, no se sabe cuál manda.
  const rutaClaude = join(raiz, '.claude', 'hooks', 'proyecto.json');
  const rutaCodex = join(raiz, '.codex', 'hooks', 'proyecto.json');
  const ambos = existsSync(rutaClaude) && existsSync(rutaCodex);
  const ruta = existsSync(rutaClaude) ? rutaClaude : rutaCodex;
  const nombre = ruta === rutaCodex ? '.codex/hooks/proyecto.json' : '.claude/hooks/proyecto.json';
  if (ambos) fallos.push('Existen .claude/hooks/proyecto.json y .codex/hooks/proyecto.json a la vez: deja solo uno.');
  else if (existsSync(ruta)) {
    try {
      datos = JSON.parse(readFileSync(ruta, 'utf8'));
      if (!datos || typeof datos !== 'object' || Array.isArray(datos)) throw new Error('tiene que ser un objeto');
    } catch (error) {
      datos = {};
      fallos.push(`${nombre} no es un JSON válido (${error.message}).`);
    }
  }
  for (const [clave, [tipo, defecto]] of Object.entries(esperado)) {
    const [padre, hijo] = clave.split('.');
    let valor = datos[padre];
    valores[clave] = defecto;
    if (hijo && valor !== undefined) {
      if (!valor || typeof valor !== 'object' || Array.isArray(valor)) { fallos.push(`${nombre}: la clave «${padre}» debe ser un objeto.`); continue; }
      valor = valor[hijo];
    }
    if (valor === undefined) continue;
    if (TIPOS[tipo][0](valor)) valores[clave] = valor;
    else fallos.push(`${nombre}: la clave «${clave}» debe ser ${TIPOS[tipo][1]}.`);
  }
  return { valores, fallos: [...new Set(fallos)] };
}

function bloquear(motivo) {
  console.error('Edición bloqueada: ' + motivo);
  process.exit(2);
}

// Solo Claude Code deja que un hook pregunte a la persona: define CLAUDE_PROJECT_DIR y su entrada no trae «turn_id» (que solo manda Codex, aunque herede la variable). En otro caso, lo protegido se bloquea.
let puedePreguntar = Boolean(process.env.CLAUDE_PROJECT_DIR);
// La carpeta que manda la herramienta en la entrada, si no hay variable de Claude Code.
let cwdEntrada = '';

// Las rutas que toca la edición: «file_path» en Claude Code y, en Codex, las líneas del parche de apply_patch.
function rutasDe(datos) {
  const pedida = datos.file_path || datos.notebook_path;
  if (typeof pedida === 'string' && pedida.trim()) return [pedida];
  if (typeof datos.command !== 'string') return [];
  const rutas = [...datos.command.matchAll(/^[ \t]*\*\*\* (?:Add File|Update File|Delete File|Move to): (.+?)\s*$/gm)].map((m) => m[1]);
  return [...new Set(rutas)];
}

// La ruta de verdad, aunque el fichero no exista todavía o se llegue a él por un enlace.
function rutaReal(ruta) {
  if (existsSync(ruta)) return realpathSync(ruta);
  return dirname(ruta) === ruta ? ruta : join(rutaReal(dirname(ruta)), basename(ruta));
}

// La carpeta del proyecto al que pertenece el fichero. Si está en otra copia del repositorio (un worktree), es esa.
function raizDe(ruta) {
  const inicio = realpathSync(process.env.CLAUDE_PROJECT_DIR || cwdEntrada || process.cwd());
  for (let d = dirname(ruta); ; d = dirname(d)) {
    if ((process.env.CLAUDE_PROJECT_DIR && d === inicio) || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return inicio;
  }
}

function pruebasRatificadas(raiz, inventario) {
  const ruta = join(raiz, inventario);
  if (!existsSync(ruta)) return [];
  const texto = readFileSync(ruta, 'utf8');
  const pruebas = [...texto.matchAll(/^\s*(?:-\s*)?(?:prueba|test):\s*["']?([^"'#\r\n]+?)["']?\s*(?:#.*)?$/gm)].map((m) => m[1]);
  const entradas = texto.split(/\r?\n/).filter((l) => /^\s*-\s/.test(l)).length;
  if (entradas !== pruebas.length) bloquear(`${inventario} tiene alguna entrada sin su línea «prueba:» (ni «test:»).`);
  if (new Set(pruebas).size !== pruebas.length) bloquear(`${inventario} tiene una prueba repetida.`);
  const perdida = pruebas.find((p) => !existsSync(join(raiz, p)));
  if (perdida) bloquear(`${inventario} nombra ${perdida}, que no existe.`);
  return pruebas;
}

try {
  const entrada = JSON.parse(readFileSync(0, 'utf8'));
  if (typeof entrada.cwd === 'string') cwdEntrada = entrada.cwd;
  if (entrada.turn_id !== undefined) puedePreguntar = false;
  const pedidas = rutasDe(entrada.tool_input || {});
  if (!pedidas.length) bloquear('no se sabe qué fichero se quiere editar.');
  const protegidos = [];
  for (const pedida of pedidas) {
    const ruta = rutaReal(resolve(cwdEntrada || process.env.CLAUDE_PROJECT_DIR || process.cwd(), pedida));
    const raiz = raizDe(ruta);
    const fichero = relative(raiz, ruta).split(sep).join('/');

    const { valores, fallos } = leerConfiguracion(raiz, { 'protegido.carpetas': ['rutas', CARPETAS], 'protegido.ficheros': ['rutas', FICHEROS], aprobadas: ['ruta', INVENTARIO], especificaciones: ['ruta', ESPECIFICACIONES] });
    // .claude/ y .codex/ se protegen siempre: así el agente no puede cambiar esta configuración ni estos programas sin que lo apruebes.
    const limpia = (r) => posix.normalize(r.replace(/\\/g, '/'));
    const carpetas = [...new Set([...valores['protegido.carpetas'], '.claude/', '.codex/'].map((c) => limpia(c).replace(/\/*$/, '/')))];
    const especificaciones = limpia(valores.especificaciones).replace(/\/*$/, '/');

    // En Mac y en Windows, «Cases/» y «cases/» son la misma carpeta.
    const igual = (a, b) => a.toLowerCase() === b.toLowerCase();
    const dentro = (carpeta) => fichero.toLowerCase().startsWith(carpeta.toLowerCase());
    // Con la configuración rota no se puede saber qué está protegido: se bloquea, salvo editar .claude/ o .codex/ (que está protegido de todas formas), para poder arreglarla.
    if (fallos.length && !dentro('.claude/') && !dentro('.codex/')) bloquear(fallos.join(' ') + ' Arréglalo a mano y vuelve a intentarlo.');
    const protegido = carpetas.some(dentro)
      || valores['protegido.ficheros'].some((f) => igual(limpia(f), fichero))
      || pruebasRatificadas(raiz, valores.aprobadas).some((p) => igual(p, fichero))
      || (dentro(especificaciones) && existsSync(ruta) && estaRatificada(readFileSync(ruta, 'utf8')));
    if (protegido) protegidos.push(fichero);
  }

  if (protegidos.length) {
    const lista = protegidos.join(', ');
    const uno = protegidos.length === 1;
    if (!puedePreguntar) bloquear(`${lista} ${uno ? 'está protegido' : 'están protegidos'} y esta herramienta no puede preguntarte desde un hook: el cambio lo hace la persona a mano.`);
    console.log(JSON.stringify({ hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'ask',
      permissionDecisionReason: `${lista} ${uno ? 'está protegido' : 'están protegidos'}. Revisa el cambio antes de aceptarlo.`
    } }));
  }
} catch (error) {
  bloquear(error.message);
}
