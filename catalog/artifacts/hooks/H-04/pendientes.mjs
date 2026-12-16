// .claude/hooks/pendientes.mjs
// Cuando el agente termina de responder, te avisa si quedan tareas sin marcar. No le impide parar.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

// Adapta esto a tu proyecto: se miran todos los changes/<cambio>/tareas.md.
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
const carpeta = join(raizDe(entrada.cwd), CAMBIOS);
let abiertas = 0;
for (const cambio of existsSync(carpeta) ? readdirSync(carpeta) : []) {
  const ruta = join(carpeta, cambio, TAREAS);
  if (existsSync(ruta)) abiertas += (readFileSync(ruta, 'utf8').match(/^\s*- \[ \]/gm) || []).length;
}
if (abiertas) console.log(JSON.stringify({ systemMessage: `Tareas sin marcar en ${CAMBIOS}/: ${abiertas}.` }));
