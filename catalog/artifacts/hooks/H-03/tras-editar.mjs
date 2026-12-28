// .claude/hooks/tras-editar.mjs
// Después de editar código, le da formato, lo revisa y pasa las pruebas. Si algo falla, el agente lo ve en el momento.
// Funciona en Claude Code y en Codex. Ve las ediciones con file_path (Claude Code), con parche (apply_patch, en Codex) y las órdenes de terminal:
// tras una orden de terminal no sabe qué fichero cambió, así que mira con git qué código ha cambiado desde la última vez que pasaron las pruebas.
// Para que los ficheros y las funciones sigan siendo pequeños, ponlo en ESLint como error (por ejemplo, max-lines con 180 y max-lines-per-function con 40): también se avisa de eso.
// Lee de .claude/hooks/project.json: code, tests, minutes.
import { existsSync, readFileSync, statSync, utimesSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';

// Valores por defecto. No los cambies aquí: lo que tu proyecto tenga distinto va en .claude/hooks/project.json.
// Qué ficheros son código y con qué orden se pasan las pruebas.
const CODIGO = /\.(js|mjs|cjs|ts|tsx|jsx)$/;
const PRUEBAS = 'npm test --silent';
const MINUTOS = 5;

// Lee project.json de .claude/hooks/ (o de .codex/hooks/). Devuelve los valores (los de por defecto donde falte la clave) y los fallos que haya encontrado.
const TIPOS = {
  texto: [(v) => typeof v === 'string' && v.trim() !== '', 'un texto que no esté vacío'],
  expresion: [(v) => { try { return typeof v === 'string' && v !== '' && Boolean(new RegExp(v)); } catch { return false; } }, 'una expresión regular válida'],
  numero: [(v) => typeof v === 'number' && Number.isFinite(v) && v > 0 && v <= 10000, 'un número mayor que cero y no mayor que 10000']
};
function leerConfiguracion(raiz, esperado) {
  const valores = {};
  const fallos = [];
  let datos = {};
  // El fichero va en .claude/hooks/ o, si solo se usa Codex, en .codex/hooks/. Si están los dos, no se sabe cuál manda.
  const rutaClaude = join(raiz, '.claude', 'hooks', 'project.json');
  const rutaCodex = join(raiz, '.codex', 'hooks', 'project.json');
  const ambos = existsSync(rutaClaude) && existsSync(rutaCodex);
  const ruta = existsSync(rutaClaude) ? rutaClaude : rutaCodex;
  const nombre = ruta === rutaCodex ? '.codex/hooks/project.json' : '.claude/hooks/project.json';
  if (ambos) fallos.push('Existen .claude/hooks/project.json y .codex/hooks/project.json a la vez: deja solo uno.');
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

// Lo que manda la herramienta por la entrada.
let entrada = {};
try { entrada = JSON.parse(readFileSync(0, 'utf8')); } catch { /* se avisa abajo */ }
const cwdEntrada = typeof entrada.cwd === 'string' ? entrada.cwd : '';

// La carpeta del proyecto en la que se trabaja. Si el agente ha pasado a otra copia del repositorio (un worktree), es esa.
function raizDe(desde) {
  const inicio = process.env.CLAUDE_PROJECT_DIR || cwdEntrada || process.cwd();
  for (let d = desde || inicio; ; d = dirname(d)) {
    if ((process.env.CLAUDE_PROJECT_DIR && d === inicio) || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return inicio;
  }
}
let raiz = raizDe();
let minutos = MINUTOS;

// Lo que se escribe aquí con la salida 2 le llega al agente. Solo el final, para no llenarle el contexto.
function avisar(que, salida = '') {
  console.error(`${que}\n${salida.trim().split('\n').slice(-25).join('\n')}\nArregla la causa: no desactives una regla ni una prueba para que pase.`);
  process.exit(2);
}

function ejecutar(que, orden, argumentos, opciones = {}) {
  const r = spawnSync(orden, argumentos, { cwd: raiz, encoding: 'utf8', timeout: minutos * 60000, ...opciones });
  if (r.error || r.status !== 0) avisar(que, `${r.stdout || ''}\n${r.stderr || ''}\n${r.error ? r.error.message : ''}`);
}

// Las rutas que toca un parche de apply_patch (Codex).
const rutasDeParche = (texto) => [...new Set([...texto.matchAll(/^[ \t]*\*\*\* (?:Add File|Update File|Delete File|Move to): (.+?)\s*$/gm)].map((m) => m[1]))];

const datos = entrada.tool_input || {};
const porTerminal = entrada.tool_name === 'Bash';
let ficheros = [];
if (typeof datos.file_path === 'string') ficheros = [datos.file_path];
else if (porTerminal) ficheros = [];
else if (typeof datos.command === 'string') {
  // Un parche sin rutas reconocibles: no hay nada que comprobar.
  ficheros = rutasDeParche(datos.command).map((r) => resolve(cwdEntrada || raiz, r));
  if (!ficheros.length) process.exit(0);
} else avisar('No se sabe qué fichero se ha editado, así que no se ha comprobado nada.');
raiz = raizDe(ficheros.length ? dirname(ficheros[0]) : undefined);
const { valores, fallos } = leerConfiguracion(raiz, { code: ['expresion', CODIGO.source], tests: ['texto', PRUEBAS], minutes: ['numero', MINUTOS] });
if (fallos.length) console.error(`${fallos.join(' ')} Para lo que falla se usan los valores por defecto.`);
const esCodigo = new RegExp(valores.code);
minutos = valores.minutes;

// La marca de la última vez que pasaron las pruebas: un fichero vacío cuya fecha de modificación es esa. Va en .claude/ o, si solo se usa Codex, en .codex/.
const carpetaMarca = ['.claude', '.codex'].map((c) => join(raiz, c)).find((c) => existsSync(c));
const marca = carpetaMarca ? join(carpetaMarca, '.pruebas-pasadas') : null;

// Cuándo cambió un fichero. De uno borrado, cuándo cambió la carpeta más cercana que queda: borrarlo la cambia.
function cambiado(ruta) {
  for (let r = ruta; ; r = dirname(r)) {
    try { return statSync(r).mtimeMs; } catch { if (r === dirname(r)) return 0; }
  }
}

let codigo;
if (porTerminal) {
  // No se sabe qué fichero cambió la orden: se mira qué código tiene cambios más recientes que las últimas pruebas que pasaron. Sin Git no se hace nada.
  const git = (...argumentos) => spawnSync('git', ['-c', 'core.quotepath=off', ...argumentos], { cwd: raiz, encoding: 'utf8' });
  const g = git('ls-files', '-z', '-m', '-o', '--exclude-standard');
  if (g.error || g.status !== 0) process.exit(0);
  // Lo que ya está preparado con «git add» no sale como modificado: se añade lo que cambia respecto al último commit (si lo hay).
  const preparado = git('diff', '-z', '--name-only', 'HEAD');
  const desde = marca && existsSync(marca) ? statSync(marca).mtimeMs : 0;
  codigo = [...new Set([...g.stdout.split('\0'), ...(preparado.status === 0 ? preparado.stdout.split('\0') : [])])].filter((f) => f && !/^\.(claude|codex)\//.test(f) && !f.includes('node_modules/') && esCodigo.test(f)).filter((f) => cambiado(join(raiz, f)) > desde);
  if (!codigo.length) process.exit(0);
} else {
  codigo = ficheros.filter((f) => esCodigo.test(f));
  if (!codigo.length) process.exit(0);
  // Prettier y ESLint solo se usan si el proyecto ya los tiene instalados.
  const prettier = join(raiz, 'node_modules/prettier/bin/prettier.cjs');
  const eslint = join(raiz, 'node_modules/eslint/bin/eslint.js');
  for (const fichero of codigo.filter((f) => existsSync(f))) {
    if (existsSync(prettier)) ejecutar(`No se ha podido dar formato a ${fichero}:`, process.execPath, [prettier, '--write', fichero]);
    if (existsSync(eslint)) ejecutar(`ESLint encuentra fallos en ${fichero}:`, process.execPath, [eslint, fichero]);
  }
}
const que = porTerminal ? `la orden de terminal (ha cambiado ${codigo.slice(0, 3).join(', ')})` : codigo.slice(0, 3).join(', ');
ejecutar(`Después de ${porTerminal ? '' : 'editar '}${que}, falla «${valores.tests}»:`, valores.tests, [], { shell: true });
if (marca) { try { writeFileSync(marca, ''); const ahora = new Date(); utimesSync(marca, ahora, ahora); } catch { /* sin marca, la próxima vez se vuelve a comprobar */ } }
