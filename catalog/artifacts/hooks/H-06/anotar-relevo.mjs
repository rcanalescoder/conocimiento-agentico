// .claude/hooks/anotar-relevo.mjs
// Antes de resumir la conversación y al cerrar la sesión, anota lo que se puede saber sin preguntar al agente:
// la rama, el último commit, los ficheros sin guardar y las tareas abiertas. La próxima sesión lo lee con inicio.mjs (H-01).
// No sustituye a docs/relevo.md, donde el agente explica qué se decidió y qué falta.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';

// Adapta estas rutas a tu proyecto. La nota va a una carpeta que Git no sigue.
const NOTA = 'desechables/punto-de-trabajo.md';
const CAMBIOS = 'changes';
const TAREAS = 'tareas.md';

// La carpeta del proyecto en la que se trabaja. Si el agente ha pasado a otra copia del repositorio (un worktree), es esa.
function raizDe(desde) {
  const inicio = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  for (let d = desde || inicio; ; d = dirname(d)) {
    if (d === inicio || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return inicio;
  }
}

let entrada = {};
try { entrada = JSON.parse(readFileSync(0, 'utf8')); } catch { /* sin datos, se usa la carpeta donde empezó la sesión */ }
const raiz = raizDe(entrada.cwd);
const git = (...argumentos) => (spawnSync('git', argumentos, { cwd: raiz, encoding: 'utf8' }).stdout || '').trimEnd();

const abiertas = [];
const carpeta = join(raiz, CAMBIOS);
for (const cambio of existsSync(carpeta) ? readdirSync(carpeta) : []) {
  const ruta = join(carpeta, cambio, TAREAS);
  if (!existsSync(ruta)) continue;
  for (const m of readFileSync(ruta, 'utf8').matchAll(/^\s*- \[ \]\s*(.+?)\s*$/gm)) abiertas.push(`- ${cambio}: ${m[1]}`);
}

const nota = join(raiz, NOTA);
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
