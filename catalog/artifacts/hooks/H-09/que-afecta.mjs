// .claude/hooks/que-afecta.mjs
// Cuando el agente abre un fichero de código, o crea uno, le enseña los requisitos, las decisiones y los contratos que lo nombran.
// Salta al leer y no al editar porque el aviso llega con el resultado de la herramienta: al editar ya sería tarde.
// Solo informa: nunca bloquea una edición. Lo que impide integrar es la comprobación del repositorio.
import { existsSync, readdirSync, readFileSync, realpathSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';

// Dónde está cada cosa. Adáptalo a tu proyecto.
const ACUERDOS = ['specs', 'adr', 'contracts'];
// Sobre esto no se informa de nada: no es código.
const NO_ES_CODIGO = /^(specs|cases|adr|contracts|changes|intentions|docs|desechables|\.claude|\.git)\//i;
const MAXIMO = 12;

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
// Las rutas que nombra un texto: «src/juego/bolas.js» o una carpeta entera, «src/juego/**».
const rutas = (texto) => texto.match(/[\w@.-]+(?:\/[\w@.*-]+)+/g) || [];
const nombra = (texto, fichero) => rutas(texto).some((r) => {
  const limpia = r.replace(/^\.\//, '').replace(/\.$/, '');
  if (!limpia.includes('*')) return limpia === fichero;
  const patron = limpia.split('**').map((x) => x.split('*').map((y) => y.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('[^/]*')).join('.*');
  return new RegExp(`^${patron}$`).test(fichero);
});
// Lo que dice el documento, sin la cabecera ni los títulos, en unas líneas.
const resumen = (texto) => texto.replace(/^---\r?\n[\s\S]*?\r?\n---/, '').replace(/^#.*$/gm, '').replace(/\s+/g, ' ').trim().slice(0, 300);

try {
  const entrada = JSON.parse(readFileSync(0, 'utf8'));
  const pedida = (entrada.tool_input || {}).file_path || (entrada.tool_input || {}).notebook_path;
  if (typeof pedida !== 'string' || !pedida.trim()) process.exit(0);
  const ruta = rutaReal(resolve(entrada.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd(), pedida));
  const raiz = raizDe(ruta);
  const fichero = relative(raiz, ruta).split(sep).join('/');
  if (fichero.startsWith('../') || NO_ES_CODIGO.test(fichero)) process.exit(0);

  const documentos = ACUERDOS.filter((c) => existsSync(join(raiz, c))).flatMap((c) =>
    readdirSync(join(raiz, c), { recursive: true }).map((f) => `${c}/${String(f).split(sep).join('/')}`)
      .filter((f) => /\.(md|json|ya?ml)$/i.test(f)).map((f) => ({ f, texto: readFileSync(join(raiz, f), 'utf8') })));
  const hallados = new Set(documentos.filter((d) => nombra(d.texto, fichero)));
  // Las decisiones que cita cada requisito hallado: decided_by: ADR-003 → adr/003-….md
  for (const d of [...hallados]) for (const [, n] of d.texto.matchAll(/\bADR-(\d+)\b/g))
    for (const a of documentos) if (a.f.startsWith('adr/') && new RegExp(`^(adr-)?0*${Number(n)}\\b`, 'i').test(basename(a.f))) hallados.add(a);

  if (hallados.size) {
    const lista = [...hallados].slice(0, MAXIMO).map((d) => `- ${d.f}${d.f.endsWith('.md') ? ': ' + resumen(d.texto) : ''}`);
    if (hallados.size > MAXIMO) lista.push(`- y ${hallados.size - MAXIMO} más.`);
    console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse',
      additionalContext: `Antes de cambiar ${fichero}, ten en cuenta lo que ya está acordado sobre él:\n${lista.join('\n')}\nSi el cambio no encaja con algo de esto, dilo antes de seguir.` } }));
  }
} catch (e) {
  console.error('No se ha podido buscar qué afecta al fichero: ' + e.message);
}
