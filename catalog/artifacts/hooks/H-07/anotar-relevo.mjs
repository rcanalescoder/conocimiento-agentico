// .claude/hooks/anotar-relevo.mjs
// Antes de resumir la conversación y al cerrar la sesión, anota lo que se puede saber sin preguntar al agente:
// la rama, el último commit, los ficheros sin guardar y las tareas abiertas. La próxima sesión lo lee con inicio.mjs (H-01).
// No sustituye a docs/handover.md, donde el agente explica qué se decidió y qué falta.
// Lee de .claude/hooks/project.json: note, changes, tasks.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';

// Valores por defecto. No los cambies aquí: lo que tu proyecto tenga distinto va en .claude/hooks/project.json.
// La nota se vuelve a escribir en cada sesión: añade throwaway/ a .gitignore para que Git no la siga.
const NOTA = 'throwaway/workpoint.md';
const CAMBIOS = 'changes';
const TAREAS = 'tasks.md';

// Lee project.json de .claude/hooks/ (o de .codex/hooks/). Devuelve los valores (los de por defecto donde falte la clave) y los fallos que haya encontrado.
const esRuta = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TIPOS = {
  ruta: [esRuta, 'una ruta relativa, sin «..»']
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

// La carpeta del proyecto en la que se trabaja. Si el agente ha pasado a otra copia del repositorio (un worktree), es esa.
function raizDe(desde) {
  const inicio = process.env.CLAUDE_PROJECT_DIR || (typeof entrada.cwd === 'string' && entrada.cwd) || process.cwd();
  for (let d = desde || inicio; ; d = dirname(d)) {
    if ((process.env.CLAUDE_PROJECT_DIR && d === inicio) || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return inicio;
  }
}

let entrada = {};
try { entrada = JSON.parse(readFileSync(0, 'utf8')); } catch { /* sin datos, se usa la carpeta donde empezó la sesión */ }
const raiz = raizDe(entrada.cwd);
const { valores, fallos } = leerConfiguracion(raiz, { note: ['ruta', NOTA], changes: ['ruta', CAMBIOS], tasks: ['ruta', TAREAS] });
if (fallos.length) console.error(`${fallos.join(' ')} Para lo que falla se usan los valores por defecto.`);
const git = (...argumentos) => (spawnSync('git', argumentos, { cwd: raiz, encoding: 'utf8' }).stdout || '').trimEnd();

const abiertas = [];
const carpeta = join(raiz, valores.changes);
for (const cambio of existsSync(carpeta) ? readdirSync(carpeta) : []) {
  const ruta = join(carpeta, cambio, valores.tasks);
  if (!existsSync(ruta)) continue;
  for (const m of readFileSync(ruta, 'utf8').matchAll(/^\s*- \[ \][ \t]*(.*?)[ \t]*\r?$/gm)) abiertas.push(`- ${cambio}: ${m[1] || '(casilla sin texto)'}`);
}

const nota = join(raiz, valores.note);
mkdirSync(dirname(nota), { recursive: true });
writeFileSync(nota, [
  '# Punto de trabajo',
  '',
  'Lo anota un hook, no el agente. No dice si las pruebas pasan: ejecútalas antes de seguir.',
  '',
  `Anotado: ${new Date().toLocaleString('es-ES')}`,
  `Rama: ${git('branch', '--show-current') || 'ninguna'}`,
  `Último commit: ${git('log', '-1', '--format=%h %s') || 'ninguno'}`,
  '',
  'Ficheros sin guardar en un commit:',
  git('status', '--short') || 'ninguno',
  '',
  'Tareas sin marcar:',
  abiertas.join('\n') || 'ninguna',
  ''
].join('\n'));
