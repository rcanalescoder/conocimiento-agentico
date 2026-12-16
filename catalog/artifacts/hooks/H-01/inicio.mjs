// .claude/hooks/inicio.mjs
// Al abrir la sesión, enseña al agente las reglas del proyecto y cómo quedó el trabajo.
// Lo que un hook de SessionStart escribe por pantalla entra en el contexto del agente.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Adapta estas rutas a tu proyecto.
const FICHEROS = ['docs/constitucion.md', 'docs/relevo.md', 'desechables/punto-de-trabajo.md'];

// Al empezar, el proyecto es la carpeta en la que se abre la sesión.
const raiz = process.env.CLAUDE_PROJECT_DIR || process.cwd();
for (const fichero of FICHEROS) {
  const ruta = join(raiz, fichero);
  if (existsSync(ruta)) console.log(`\n## ${fichero}\n\n${readFileSync(ruta, 'utf8').trim()}`);
}
