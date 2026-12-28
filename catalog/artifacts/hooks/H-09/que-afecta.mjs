// .claude/hooks/que-afecta.mjs
// Cuando el agente abre un fichero de código, o crea uno, le enseña los requisitos, las decisiones y los contratos que lo nombran.
// Salta al leer y no al editar porque el aviso llega con el resultado de la herramienta: al editar ya sería tarde.
// Funciona en Claude Code y en Codex: al abrir un fichero, al editarlo con un parche (apply_patch) y al nombrarlo en una orden de terminal (cat, sed…); hasta tres ficheros por llamada.
// Solo informa: nunca bloquea una edición. Lo que impide integrar es la comprobación del repositorio.
// Lee de .claude/hooks/project.json: agreements, approved, notCode.
import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';

// Valores por defecto. No los cambies aquí: lo que tu proyecto tenga distinto va en .claude/hooks/project.json.
// Dónde está cada cosa.
const ACUERDOS = ['specs', 'adr', 'contracts'];
// La lista de pruebas aprobadas, con el requisito que vigila cada una.
const APROBADAS = 'tests/protected-tests.yaml';
// Sobre esto no se informa de nada: no es código.
const NO_ES_CODIGO = /^(specs|cases|adr|contracts|changes|intentions|docs|throwaway|\.claude|\.codex|\.git)\//i;
const RESTO = 40; // de los que no caben en ese máximo, cuántos nombra
const MAXIMO = 12;

// Lee project.json de .claude/hooks/ (o de .codex/hooks/). Devuelve los valores (los de por defecto donde falte la clave) y los fallos que haya encontrado.
const esRuta = (v) => typeof v === 'string' && v.trim() !== '' && !/^([\\/]|[a-z]:)/i.test(v) && !/^[.\\/]*$/.test(v) && !v.split(/[\\/]/).includes('..');
const TIPOS = {
  rutas: [(v) => Array.isArray(v) && v.every(esRuta), 'una lista de rutas relativas, sin «..»'],
  ruta: [esRuta, 'una ruta relativa, sin «..»'],
  expresion: [(v) => { try { return typeof v === 'string' && v !== '' && Boolean(new RegExp(v)); } catch { return false; } }, 'una expresión regular válida']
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

// La carpeta que manda la herramienta en la entrada, si no hay variable de Claude Code.
let cwdEntrada = '';
// Cuántos ficheros se tratan como máximo en una misma llamada (un parche o una orden de terminal pueden nombrar muchos).
const FICHEROS_MAXIMO = 3;
// Un documento que no se puede leer (una carpeta con nombre de fichero, por ejemplo) no impide mirar los demás.
const leer = (ruta) => { try { return readFileSync(ruta, 'utf8'); } catch { return ''; } };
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
// Las rutas que nombra un texto: «src/juego/bolas.js» o una carpeta entera, «src/juego/**».
const rutas = (texto) => texto.match(/[\w@.-]+(?:\/[\w@.*-]+)+/g) || [];
const nombra = (texto, fichero) => rutas(texto).some((r) => {
  const limpia = r.replace(/^\.\//, '').replace(/\.$/, '');
  if (!limpia.includes('*')) return limpia === fichero;
  const patron = limpia.split('**').map((x) => x.split('*').map((y) => y.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('[^/]*')).join('.*');
  return new RegExp(`^${patron}$`).test(fichero);
});
// Un fichero citado solo por su nombre, sin carpeta: «Código en partida.js».
const sueltos = (texto) => texto.match(/(?<![\w@./-])[\w@-]+(?:\.[\w-]+)*\.[a-z]{1,5}(?![\w/-])/gi) || [];
const loCitaSinCarpeta = (texto, fichero) => sueltos(texto).includes(basename(fichero));
// Lo que hay bajo un título del documento, hasta el título siguiente.
function apartado(texto, titulo) {
  const lineas = texto.split(/\r?\n/);
  const i = lineas.findIndex((l) => /^#{2,4}\s/.test(l) && titulo.test(l.replace(/^#+\s*/, '')));
  if (i < 0) return '';
  // Termina en el siguiente título del mismo nivel o de uno superior: sus subapartados cuentan.
  const nivel = lineas[i].match(/^#+/)[0].length;
  const fin = lineas.findIndex((l, j) => j > i && new RegExp(`^#{1,${nivel}}\\s`).test(l));
  return lineas.slice(i + 1, fin < 0 ? undefined : fin).map((l) => l.replace(/^#+\s*(.*\S)\s*$/, '$1:')).join(' ').replace(/\s+/g, ' ').trim().slice(0, 300);
}
// De una decisión interesan qué se decidió y con qué se vigila, que no suelen estar al principio del fichero.
function deDecision(texto) {
  const decision = apartado(texto, /^(la )?decisi[oó]n\b|^(the )?decision\b/i);
  const vigila = apartado(texto, /^c[oó]mo se (comprueba|vigila)|^comprobaci[oó]n|^how it is checked|^verification\b/i);
  if (!decision && !vigila) return resumen(texto);
  return [decision, vigila ? `Cómo se comprueba: ${vigila}` : 'No tiene un apartado «Cómo se comprueba».'].filter(Boolean).join(' ');
}
// Lo que dice el documento, sin la cabecera ni los títulos, en unas líneas.
const resumen = (texto) => texto.replace(/^---\r?\n[\s\S]*?\r?\n---/, '').replace(/^#.*$/gm, '').replace(/\s+/g, ' ').trim().slice(0, 300);

// Lo que sabe el proyecto de un fichero, o '' si no hay nada que decir. 
function contextoDe(fichero, raiz) {
  const { valores, fallos } = leerConfiguracion(raiz, { agreements: ['rutas', ACUERDOS], approved: ['ruta', APROBADAS], notCode: ['expresion', NO_ES_CODIGO.source] });
  if (fallos.length) console.error(`${fallos.join(' ')} Para lo que falla se usan los valores por defecto.`);
  if (fichero.startsWith('../') || new RegExp(valores.notCode, 'i').test(fichero)) return '';

  const documentos = valores.agreements.filter((c) => existsSync(join(raiz, c))).flatMap((c) =>
    readdirSync(join(raiz, c), { recursive: true }).map((f) => `${c}/${String(f).split(sep).join('/')}`)
      .filter((f) => /\.(md|json|ya?ml)$/i.test(f)).map((f) => ({ f, texto: leer(join(raiz, f)) })));
  // Qué es una decisión y qué un requisito se sabe por la carpeta o, si project.json pone otras, por el identificador que llevan dentro.
  const esDecision = (d) => /(^|\/)adr\//i.test(d.f) || /^adr-\d+/i.test(basename(d.f)) || /^(id:[ \t]*["']?|#[ \t]*)ADR-\d+/m.test(d.texto);
  // Un contrato no es un requisito aunque esté en Markdown.
  const esRequisito = (d) => /\.md$/i.test(d.f) && !esDecision(d) && !/(^|\/)contracts\//i.test(d.f) && (/(^|\/)specs\//i.test(d.f) || /^id:/m.test(d.texto));
  const hallados = new Set(documentos.filter((d) => nombra(d.texto, fichero)));
  // Los que lo citan solo por el nombre se enseñan con esa advertencia: puede haber otro fichero que se llame igual.
  const porNombre = new Set(documentos.filter((d) => !hallados.has(d) && loCitaSinCarpeta(d.texto, fichero)));
  for (const d of porNombre) hallados.add(d);
  // Las decisiones que cita cada requisito hallado: is-governed-by: ADR-003 → adr/003-….md
  for (const d of [...hallados]) for (const [, n] of d.texto.matchAll(/\bADR-(\d+)\b/g))
    for (const a of documentos) if (esDecision(a) && new RegExp(`^(adr-)?0*${Number(n)}\\b`, 'i').test(basename(a.f))) hallados.add(a);

  // De un requisito se dice si tiene prueba aprobada, antes del resumen, para que no dependa de dónde se corte.
  // Solo se sabe si el requisito sale en esa lista, sin contar los comentarios. Si la lista no existe, no se dice nada.
  const aprobadas = existsSync(join(raiz, valores.approved)) ? leer(join(raiz, valores.approved)).replace(/(^|\s)#.*$/gm, '') : null;
  const prueba = (d) => {
    if (aprobadas === null || !esRequisito(d)) return '';
    const id = (d.texto.match(/^id:\s*["']?([\w.-]+)/m) || [])[1] || basename(d.f, '.md');
    const esta = new RegExp(`(?:^|[{,])[ \\t]*(?:-[ \\t]+)?["']?requirement["']?[ \\t]*:[ \\t]*["']?${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`, 'm').test(aprobadas);
    return esta ? ` (sale en ${valores.approved}: tiene prueba aprobada)` : ` (no sale en ${valores.approved}: sin prueba aprobada)`;
  };
  const linea = (d) => `- ${d.f}${prueba(d)}${porNombre.has(d) ? ' (lo cita solo por el nombre, sin carpeta: comprueba que es este fichero)' : ''}` +
    (d.f.endsWith('.md') ? ': ' + (esDecision(d) ? deDecision(d.texto) : resumen(d.texto)) : '');

  if (hallados.size) {
    // Las decisiones van primero: son las que menos se ven en el código. De lo que no cabe se da la ruta, para que se pueda abrir.
    const orden = [...hallados].sort((a, b) => esDecision(b) - esDecision(a));
    const lista = orden.slice(0, MAXIMO).map(linea), resto = orden.slice(MAXIMO, MAXIMO + RESTO).map((d) => d.f);
    if (resto.length) lista.push(`- También lo nombran, y hay que abrirlos para saber qué dicen: ${resto.join(', ')}${orden.length > MAXIMO + RESTO ? ` y ${orden.length - MAXIMO - RESTO} más` : ''}.`);
    return `Antes de cambiar ${fichero}, ten en cuenta lo que ya está acordado sobre él:\n${lista.join('\n')}\nSi el cambio no encaja con algo de esto, dilo antes de seguir.`;
  }
  return '';
}

// Los ficheros que toca la llamada: file_path (Claude Code), las líneas de un parche (apply_patch, en Codex) o, en una orden de terminal, las palabras que son ficheros del proyecto.
function ficherosDe(entrada) {
  const datos = entrada.tool_input || {};
  const base = cwdEntrada || process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const pedida = datos.file_path || datos.notebook_path;
  if (typeof pedida === 'string' && pedida.trim()) return [pedida];
  if (typeof datos.command !== 'string') return [];
  if (entrada.tool_name !== 'Bash') return [...new Set([...datos.command.matchAll(/^[ \t]*\*\*\* (?:Add File|Update File|Move to): (.+?)\s*$/gm)].map((m) => m[1]))];
  const raiz = raizDe(join(base, 'x'));
  return [...new Set(datos.command.split(/[\s"'`<>|;&()=,]+/))].filter((p) => {
    if (!p || p.startsWith('-') || p.includes('*')) return false;
    try { return statSync(resolve(base, p)).isFile() && relative(raiz, rutaReal(resolve(base, p))).split(sep)[0] !== '..'; } catch { return false; }
  });
}

try {
  const entrada = JSON.parse(readFileSync(0, 'utf8'));
  if (typeof entrada.cwd === 'string') cwdEntrada = entrada.cwd;
  const textos = [];
  for (const pedida of ficherosDe(entrada)) {
    if (textos.length >= FICHEROS_MAXIMO) break;
    const ruta = rutaReal(resolve(cwdEntrada || process.env.CLAUDE_PROJECT_DIR || process.cwd(), pedida));
    const raiz = raizDe(ruta);
    const fichero = relative(raiz, ruta).split(sep).join('/');
    const texto = contextoDe(fichero, raiz);
    if (texto) textos.push(texto);
  }
  if (textos.length) console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', additionalContext: textos.join('\n\n') } }));
} catch (e) {
  console.error('No se ha podido buscar qué afecta al fichero: ' + e.message);
}
