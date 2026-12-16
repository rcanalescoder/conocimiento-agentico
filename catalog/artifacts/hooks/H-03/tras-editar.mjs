// .claude/hooks/tras-editar.mjs
// Después de editar código, le da formato, lo revisa y pasa las pruebas. Si algo falla, el agente lo ve en el momento.
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';

// Adapta estas dos líneas a tu proyecto: qué ficheros son código y con qué orden se pasan las pruebas.
const CODIGO = /\.(js|mjs|cjs|ts|tsx|jsx)$/;
const PRUEBAS = 'npm test --silent';
const MINUTOS = 5;

// La carpeta del proyecto en la que se trabaja. Si el agente ha pasado a otra copia del repositorio (un worktree), es esa.
function raizDe(desde) {
  const inicio = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  for (let d = desde || inicio; ; d = dirname(d)) {
    if (d === inicio || existsSync(join(d, '.git'))) return d;
    if (d === dirname(d)) return inicio;
  }
}
let raiz = raizDe();

// Lo que se escribe aquí con la salida 2 le llega al agente. Solo el final, para no llenarle el contexto.
function avisar(que, salida = '') {
  console.error(`${que}\n${salida.trim().split('\n').slice(-25).join('\n')}`);
  process.exit(2);
}

function ejecutar(que, orden, argumentos, opciones = {}) {
  const r = spawnSync(orden, argumentos, { cwd: raiz, encoding: 'utf8', timeout: MINUTOS * 60000, ...opciones });
  if (r.error || r.status !== 0) avisar(que, `${r.stdout || ''}\n${r.stderr || ''}\n${r.error ? r.error.message : ''}`);
}

let fichero;
try { fichero = JSON.parse(readFileSync(0, 'utf8')).tool_input.file_path; } catch { /* se avisa abajo */ }
if (typeof fichero !== 'string') avisar('No se sabe qué fichero se ha editado, así que no se ha comprobado nada.');
if (!CODIGO.test(fichero)) process.exit(0);
raiz = raizDe(dirname(fichero));

// Prettier y ESLint solo se usan si el proyecto ya los tiene instalados.
const prettier = join(raiz, 'node_modules/prettier/bin/prettier.cjs');
const eslint = join(raiz, 'node_modules/eslint/bin/eslint.js');
if (existsSync(prettier)) ejecutar(`No se ha podido dar formato a ${fichero}:`, process.execPath, [prettier, '--write', fichero]);
if (existsSync(eslint)) ejecutar(`ESLint encuentra fallos en ${fichero}:`, process.execPath, [eslint, fichero]);
ejecutar(`Después de editar ${fichero}, falla «${PRUEBAS}»:`, PRUEBAS, [], { shell: true });
