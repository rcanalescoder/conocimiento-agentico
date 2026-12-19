// .claude/hooks/proteger-ratificado.mjs
// Antes de editar, pide permiso si el fichero está ratificado. Si no puede comprobarlo, bloquea.
// Solo ve las herramientas de edición. Las órdenes de terminal las mira vigilar-terminal.mjs (H-08).
// Lee de .claude/hooks/proyecto.json: protegido.carpetas, protegido.ficheros, aprobadas, especificaciones.
// .claude/ y .codex/ están siempre protegidas, la lista las nombre o no.
// Funciona en Claude Code y en Codex. Donde la herramienta no puede preguntar desde un hook (Codex), bloquea y el cambio lo hace la persona a mano.
import { existsSync, lstatSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { dirname, isAbsolute, join, parse, posix, relative, resolve, sep } from 'node:path';

// Valores por defecto. No los cambies aquí: lo que tu proyecto tenga distinto va en .claude/hooks/proyecto.json. H-08 lee las mismas claves.
const CARPETAS = ['cases/', 'tests/dientes/', '.claude/', '.codex/'];
const FICHEROS = ['docs/constitucion.md', 'tests/dientes.yaml'];
// Las pruebas ratificadas, una por línea: «- prueba: tests/comision.test.mjs» (clave «aprobadas»); también se lee la forma inglesa «- test:».
// Las que no están en la lista se pueden crear y cambiar sin permiso. Si el proyecto no tiene la lista, no se protege ninguna.
const INVENTARIO = 'tests/dientes.yaml';
// Una especificación está ratificada si lo dice en una línea como «Estado: ratificada» o «status: ratified», también en la cabecera de la ficha.
const ESPECIFICACIONES = 'specs/';
const RATIFICADA = /^\W*(estado|status)\W+(ratificad[ao]|aprobad[ao]|ratified|approved)(?![\w-])/im;
// Si la ficha empieza con una cabecera (entre dos «---», con o sin BOM), el estado se lee solo en ella y solo en la columna 0: una clave sangrada (la de un bloque anidado) o una línea del cuerpo no cuentan. Sin cabecera, vale una línea del texto.
const estaRatificada = (texto) => {
  texto = texto.replace(/^\uFEFF/, '');
  const cabecera = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(texto);
  if (!cabecera) return RATIFICADA.test(texto);
  const campo = /^(estado|status)[ \t]*:.*$/im.exec(cabecera[1]);
  return Boolean(campo) && RATIFICADA.test(campo[0]);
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

// Las rutas que toca la edición: «file_path» en Claude Code y, en Codex, las cabeceras del parche de apply_patch. Una cabecera empieza en la columna 0; las líneas que empiezan por espacio, «+» o «-» son contenido.
function rutasDe(datos) {
  const pedida = datos.file_path || datos.notebook_path;
  if (typeof pedida === 'string' && pedida.trim()) return [pedida];
  if (typeof datos.command !== 'string') return [];
  const rutas = [...datos.command.matchAll(/^\*\*\* (?:Add File|Update File|Delete File|Move to): (.+?)\s*$/gm)].map((m) => m[1]);
  return [...new Set(rutas)];
}

// La carpeta del proyecto sale solo del entorno: CLAUDE_PROJECT_DIR o, si no hay, la primera carpeta con .git subiendo desde la carpeta de trabajo. Nunca de la ruta pedida.
function raizDelProyecto() {
  if (process.env.CLAUDE_PROJECT_DIR) return resolve(process.env.CLAUDE_PROJECT_DIR);
  const cwd = resolve(cwdEntrada || process.cwd());
  for (let d = cwd; ; d = dirname(d)) {
    if (existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return cwd;
  }
}

// H-02 no sigue enlaces simbólicos: si la ruta pedida pasa por uno, bloquea. Recorre, tal cual está escrita y sin normalizar, los tramos que siguen a una carpeta de partida (con su ruta real): un «..» sube un nivel, un «.» se ignora y cualquier otro tramo se mira con lstat. Como antes de cada «..» todos los tramos son carpetas reales, subir es igual de forma léxica que física. Si un tramo no existe, el resto ya no puede tener enlaces. Devuelve la ruta física.
const CON_ENLACE = 'la ruta pasa por un enlace simbólico; edita el fichero en su sitio.';
function recorrer(inicio, tramosTexto, motivo = CON_ENLACE) {
  const tramos = tramosTexto.split(/[\\/]+/).filter(Boolean);
  let actual = inicio;
  for (let i = 0; i < tramos.length; i++) {
    if (tramos[i] === '.') continue;
    if (tramos[i] === '..') { actual = dirname(actual); continue; }
    const siguiente = join(actual, tramos[i]);
    let estado;
    try { estado = lstatSync(siguiente); } catch (error) {
      // Un «..» detrás de un tramo que no existe no se puede seguir con certeza.
      if (error.code !== 'ENOENT' || tramos.slice(i + 1).includes('..')) bloquear(motivo);
      return join(actual, ...tramos.slice(i));
    }
    if (estado.isSymbolicLink()) bloquear(motivo);
    actual = siguiente;
  }
  return actual;
}

// Las carpetas con .git que contienen una ruta (de la raíz del sistema hacia abajo), mirando la ruta tal cual.
function repositoriosDe(ruta) {
  const carpetas = [];
  for (let d = ruta; ; d = dirname(d)) { carpetas.unshift(d); if (d === dirname(d)) break; }
  return carpetas.filter((d) => existsSync(join(d, '.git')));
}

// Ancla de una ruta absoluta: el tramo más largo sin «..» que exista. Por debajo de la raíz de su repositorio más externo (o del proyecto, si está dentro) no puede pasar por enlaces: su ruta real tiene que coincidir con la escrita. Lo que queda se recorre literalmente.
function anclaDe(cruda, existe, P) {
  const raiz = P.parse(cruda).root;
  const partes = cruda.slice(raiz.length).split(/[\\/]+/).filter(Boolean);
  const antes = partes.indexOf('..') < 0 ? partes.length : partes.indexOf('..');
  let n = antes;
  while (n > 0 && !existe(P.join(raiz, ...partes.slice(0, n)))) n--;
  return { ancla: P.join(raiz, ...partes.slice(0, n)), resto: partes.slice(n).join(P.sep) };
}
function recorrerAbsoluta(cruda, raizReal, raizPedida) {
  const { ancla, resto } = anclaDe(cruda, existsSync, { parse, join, sep });
  const real = realpathSync(ancla);
  const exterior = [...repositoriosDe(ancla), ...[raizPedida, raizReal].filter((f) => ancla === f || ancla.startsWith(f + sep))]
    .sort((a, b) => a.length - b.length)[0];
  if (exterior && real !== join(realpathSync(exterior), relative(exterior, ancla))) bloquear(CON_ENLACE);
  return recorrer(real, resto);
}

function pruebasRatificadas(raiz, inventarioConfigurado) {
  // Las barras invertidas valen como barras, también en la ruta que se configura.
  const inventario = posix.normalize(inventarioConfigurado.replace(/\\/g, '/'));
  const ruta = join(raiz, inventario);
  if (!existsSync(ruta)) return [];
  const texto = readFileSync(ruta, 'utf8');
  // Cada entrada empieza en una línea «- » y se valida por separado. Una entrada ambigua bloquea: mejor no editar que dar por buena una lista que no se entiende.
  const claves = { requisito: 'requisito', requirement: 'requisito', caso: 'caso', case: 'caso', prueba: 'prueba', test: 'prueba' };
  const lee = (crudo) => {
    let v = crudo.trim();
    const comilla = /^["']/.exec(v);
    if (comilla) {
      const fin = v.indexOf(comilla[0], 1);
      const resto = fin < 0 ? 'x' : v.slice(fin + 1).trim();
      return fin < 0 || (resto && !resto.startsWith('#')) ? null : v.slice(1, fin).trim();
    }
    v = v.replace(/(^|\s)#.*$/, '').trim();
    return /["']/.test(v) ? null : v;
  };
  const entradas = [];
  let vacio = false;
  let util = false;
  for (const linea of texto.split(/\r?\n/)) {
    const sinNota = linea.replace(/(^|\s)#.*$/, '').trim();
    if (/^---(\s+#.*)?\s*$/.test(linea) && entradas.length) bloquear(`${inventario} tiene más de un documento.`);
    if (sinNota === '[]' && entradas.length) bloquear(`${inventario} mezcla «[]» con entradas.`);
    if (/^\s*-(\s|$)/.test(linea)) {
      if (vacio) bloquear(`${inventario} es una lista vacía y tiene entradas.`);
      entradas.push([]);
    } else if (!entradas.length) {
      // «[]» es una lista vacía completa: un proyecto sin pruebas ratificadas todavía.
      if (sinNota === '[]' && !vacio) { vacio = true; util = true; continue; }
      // «---» (con o sin comentario detrás) es el marcador de documento YAML: vale solo en la primera línea útil.
      if (/^---(\s+#.*)?\s*$/.test(linea) && !util) { util = true; continue; }
      if (linea.trim() !== '' && !/^\s*#.*$/.test(linea)) bloquear(`${inventario} tiene líneas antes de su primera entrada.`);
      continue;
    }
    entradas[entradas.length - 1].push(linea.replace(/^\s*-\s*/, ''));
  }
  const parejas = new Set();
  const pruebas = new Set();
  for (const lineas of entradas) {
    const campos = {};
    for (const linea of lineas) {
      const m = /^\s*(?:(["'])([\w-]+)\1|([\w-]+))\s*:(.*)$/.exec(linea);
      const palabra = m && (m[2] ?? m[3]).toLowerCase();
      const nombre = m && Object.hasOwn(claves, palabra) && claves[palabra];
      if (!nombre) continue;
      const valor = lee(m[4]);
      if (valor === null) bloquear(`${inventario} tiene un valor con las comillas mal cerradas.`);
      if (valor === '') bloquear(`${inventario} tiene una clave sin valor.`);
      if (nombre in campos) bloquear(`${inventario} repite una clave dentro de una entrada.`);
      campos[nombre] = valor;
    }
    if (!campos.prueba) bloquear(`${inventario} tiene alguna entrada sin su línea «prueba:» (ni «test:»), o con más de una.`);
    if (campos.caso && !campos.requisito) bloquear(`${inventario} tiene un caso sin su requisito.`);
    // Una misma prueba puede cubrir varios casos: lo que no puede repetirse es la pareja requisito y caso.
    if (campos.requisito && campos.caso) {
      const pareja = `${campos.requisito}\n${campos.caso}`;
      if (parejas.has(pareja)) bloquear(`${inventario} repite una pareja de requisito y caso.`);
      parejas.add(pareja);
    }
    // A cada entrada se le aplica la misma regla que a una ruta pedida: sin «..» y sin pasar por enlaces.
    const escrita = campos.prueba.replace(/\\/g, '/');
    if (escrita.split('/').includes('..')) bloquear(`${inventario}: la entrada «${campos.prueba}» contiene «..»; escribe la ruta sin ellos.`);
    const limpia = posix.normalize(escrita);
    if (/^([\\/]|[a-z]:)/i.test(limpia)) bloquear(`${inventario}: la entrada «${campos.prueba}» está fuera del proyecto.`);
    pruebas.add(limpia);
  }
  const unicas = [...pruebas];
  const perdida = unicas.find((p) => !existsSync(join(raiz, p)));
  if (perdida) bloquear(`${inventario} nombra ${perdida}, que no existe.`);
  const raizReal = realpathSync(raiz);
  for (const p of unicas) {
    const fisica = recorrer(raizReal, p, `${inventario}: la entrada «${p}» pasa por un enlace simbólico; nombra el fichero en su sitio.`);
    if (!statSync(fisica).isFile()) bloquear(`${inventario}: la entrada «${p}» no es un fichero.`);
  }
  return unicas;
}

try {
  const entrada = JSON.parse(readFileSync(0, 'utf8'));
  if (typeof entrada.cwd === 'string') cwdEntrada = entrada.cwd;
  if (entrada.turn_id !== undefined) puedePreguntar = false;
  const pedidas = rutasDe(entrada.tool_input || {});
  if (!pedidas.length) bloquear('no se sabe qué fichero se quiere editar.');
  const protegidos = [];
  for (const pedida of pedidas) {
    // Una ruta relativa se recorre desde la carpeta de trabajo real y una absoluta desde su ancla: nunca se sigue un enlace. Con la ruta física resultante se aplica la unión de lo que protege cada carpeta con .git que la contiene (repositorios, submódulos, worktrees y otras copias) y, si está dentro, el proyecto.
    const raizPedida = raizDelProyecto();
    const raizReal = realpathSync(raizPedida);
    const dentroDe = (nombre, carpeta) => nombre.toLowerCase().startsWith(carpeta.toLowerCase());
    const fisica = isAbsolute(pedida) ? recorrerAbsoluta(pedida, raizReal, raizPedida) : recorrer(realpathSync(resolve(cwdEntrada || process.env.CLAUDE_PROJECT_DIR || process.cwd())), pedida);
    const raices = repositoriosDe(dirname(fisica));
    if ((fisica === raizReal || fisica.startsWith(raizReal + sep)) && !raices.includes(raizReal)) raices.push(raizReal);
    raices.sort((a, b) => a.length - b.length);
    let nombrado = false;
    for (const raiz of raices) {
      const fichero = relative(raiz, fisica).split(sep).join('/');
      const { valores, fallos } = leerConfiguracion(raiz, { 'protegido.carpetas': ['rutas', CARPETAS], 'protegido.ficheros': ['rutas', FICHEROS], aprobadas: ['ruta', INVENTARIO], especificaciones: ['ruta', ESPECIFICACIONES] });
      // .claude/ y .codex/ se protegen siempre: así el agente no puede cambiar esta configuración ni estos programas sin que lo apruebes.
      const limpia = (r) => posix.normalize(r.replace(/\\/g, '/'));
      const carpetas = [...new Set([...valores['protegido.carpetas'], '.claude/', '.codex/'].map((c) => limpia(c).replace(/\/*$/, '/')))];
      const especificaciones = limpia(valores.especificaciones).replace(/\/*$/, '/');
      // En Mac y en Windows, «Cases/» y «cases/» son la misma carpeta.
      const igual = (a, b) => a.toLowerCase() === b.toLowerCase();
      const dentro = (carpeta) => dentroDe(fichero, carpeta);
      // Con la configuración rota no se puede saber qué está protegido: se bloquea, salvo editar .claude/ o .codex/ (que está protegido de todas formas), para poder arreglarla.
      if (fallos.length && !dentro('.claude/') && !dentro('.codex/')) bloquear(fallos.join(' ') + ' Arréglalo a mano y vuelve a intentarlo.');
      // La lista solo se lee si hace falta: un inventario roto se tiene que poder arreglar.
      const protegido = carpetas.some(dentro)
        || valores['protegido.ficheros'].some((f) => igual(limpia(f), fichero))
        || pruebasRatificadas(raiz, valores.aprobadas).some((p) => igual(p, fichero))
        || (dentro(especificaciones) && existsSync(join(raiz, fichero)) && estaRatificada(readFileSync(join(raiz, fichero), 'utf8')));
      if (protegido && !nombrado) { protegidos.push(relative(raices[0], fisica).split(sep).join('/')); nombrado = true; }
    }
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
