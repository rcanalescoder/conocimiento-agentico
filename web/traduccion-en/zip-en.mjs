// El paquete de descarga en inglés (catalogo-en.zip) de cada catálogo, construido en memoria y reproducible byte a byte:
// mismas entradas ordenadas por ruta y la fecha de la edición, con el escritor de zip de build/nucleo.mjs.
// Uso: node web/traduccion-en/zip-en.mjs <general|equipo> <salida.zip>
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { escribirZip, leerAviso, ficherosDelMetodo } from '../../build/nucleo.mjs';
import { construye } from './unir.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

// Nombres de fichero de cada pieza dentro del zip inglés (las carpetas y SKILL.md / adr.md no cambian).
const NOMBRE_EN = { 'peticion.md': 'prompt.md', 'configuracion.json': 'configuration.json' };
const rutaEn = (fichero) => {
  const i = fichero.lastIndexOf('/');
  const nombre = fichero.slice(i + 1);
  return fichero.slice(0, i + 1) + (NOMBRE_EN[nombre] || nombre);
};

function leeme(indice, traducidas, total, aviso) {
  const c = indice.cifras;
  return `# ${indice.id === 'equipo' ? 'Team catalogue' : 'Book catalogue'} (English package)

${aviso ? `> **Legal notice: read it before using this package.** It is free, educational and experimental material, with no warranty.
> You use it at your own risk. Review every piece before using it: hooks and skills can make your agent run commands on your
> computer. Make backups. Whatever your agent does with these pieces is the responsibility of whoever runs it. The full text is in
> \`LEGAL-NOTICE.md\`, version ${aviso.versionEn}; it is a translation, and the Spanish version in \`AVISO-LEGAL.md\` prevails.
> Using the package means accepting it; if you do not agree, do not use it.

` : ''}Version ${indice.version}, edition of ${indice.fecha}. Identifier: ${indice.id}. Checksum of the Spanish index: ${indice.huella}.

This package holds the pieces of the catalogue (prompts, skills, hooks and decision records) in English. It is a translation:
the original is in Spanish and is the one that is sealed and versioned (\`catalogo.zip\`, on the same download page).

## What is inside

- \`catalogo.json\`: the sealed index, exactly as published, in Spanish. It lists the dimensions, capabilities, relations,
  versions and checksums. Its \`fichero\` fields give the paths of the Spanish package, not of this one.
- \`catalogo-en.json\`: the English side of the index (titles, descriptions, capability names, text of the pieces),
  keyed by the same identifiers as \`catalogo.json\`.
- \`AGENTS.md\`: instructions for an agent that is given this package ("use this catalogue").
${aviso ? '- \`LEGAL-NOTICE.md\` and \`AVISO-LEGAL.md\`: the legal notice, in English and in the Spanish original, which prevails.\n' : ''}- \`SHA256SUMS\`: the sha256 checksum of every other file in this package. Check it with \`shasum -a 256 -c SHA256SUMS\`.
- \`artifacts/prompts/<ID>/prompt.md\`, \`artifacts/skills/<ID>/SKILL.md\`, \`artifacts/hooks/<ID>/configuration.json\`
  (with the keys \`event\`, \`matcher\` and \`command\`), \`artifacts/adrs/<ID>/adr.md\` and \`starter/<ID>/prompt.md\`: the
  pieces, with the same identifiers as in the Spanish package.

${traducidas} of the ${total} pieces have an English text; the rest are given in Spanish. The checksums in \`catalogo.json\`
refer to the Spanish originals: to check this package, use \`SHA256SUMS\`.

## Provenance

Book: «${indice.procedencia.libro.titulo.en || indice.procedencia.libro.titulo.es}», by ${indice.procedencia.libro.autor} (the book is in Spanish).
${indice.procedencia.libro.ediciones.length ? `Editions: ${indice.procedencia.libro.ediciones.join(', ')}.\n` : ''}Page: ${indice.procedencia.libro.pagina.en || indice.procedencia.libro.pagina.es}

Figures: ${c.dimensiones} dimensions, ${c.capacidades} capabilities, ${c.peticiones} prompts, ${c.skills} skills, ${c.hooks} hooks, ${c.adr} ADRs.
${indice.id === 'equipo' ? `\nEffective team catalogue: it starts from the book catalogue ${indice.base.version} (${indice.base.huella}) and adds the team's own pieces, which carry \`origen: "equipo"\`.\n` : ''}
This package is a generated output: do not edit it by hand.
`;
}


function agentes(indice, nombreSkill, aviso) {
  const url = `https://hardment.com/conocimiento-agentico/${indice.id === 'equipo' ? 'equipo/' : ''}catalogo.json`;
  return `# Instructions for the agent: ${indice.nombre.en || indice.nombre.es} ${indice.version} (English package)

You have been given this package so that you can use its knowledge in a project. This is an English translation of the original
package, which is in Spanish (\`catalogo.zip\`, on the same download page). Read it as follows.
${aviso ? `
## First of all: the legal notice

This package is used under the legal notice in \`LEGAL-NOTICE.md\` (the Spanish original, which prevails, is \`AVISO-LEGAL.md\`),
version ${aviso.versionEn}. Before installing, activating or applying any piece:

1. Tell the user, in one or two sentences, that it is free material with no warranty, that they use it at their own risk and that
   they are responsible for what you do with the pieces, and where the full notice is.
2. Before installing a hook or a skill that runs commands, tell them which commands.
3. If they do not agree, stop. Do not accept the notice on their behalf: only the person saying, in their own words, that they accept it counts.
` : ''}
## What is here

- \`catalogo.json\`: the full index, sealed and in Spanish. \`dimensiones\` (the questions to ask about a project), \`capacidades\`
  (what one needs to know how to do; a capability with no pieces is a **gap**: the catalogue knows it is needed and has no piece for it),
  \`piezas\` (the pieces that address a capability) and, in the team catalogue, \`cambios\` (what went into each version, who approved it and where it comes from).
  Its \`fichero\` fields give the paths of the Spanish package, not of this one: here the pieces are named as listed below.
- \`catalogo-en.json\`: the English side of the index (titles, descriptions, capability names, text of the pieces), keyed by the same identifiers.
- \`artifacts/prompts/<ID>/prompt.md\`: prompts, texts for asking an agent to do something. \`artifacts/skills/<ID>/SKILL.md\`: skills.
  \`artifacts/hooks/<ID>/configuration.json\`: the configuration of the hooks (\`event\`, \`matcher\`, \`command\`), with the program each one runs (\`.mjs\`) next to it. \`artifacts/adrs/<ID>/adr.md\`: decisions (ADRs).
  \`starter/P-142/prompt.md\`: the starter prompt, the same one the catalogue page shows; for an application that already exists, \`starter/P-143/prompt.md\`.
- \`metodo/esquema.json\`: the schema of the method (folder and file names, keys, statuses, identifiers, with their read-only aliases). \`metodo/plantillas/en/\`: the seven verbatim templates; copy them to \`docs/templates/\` (\`teeth.yaml\` to \`tests/teeth.yaml\`, \`glossary.md\` to \`docs/glossary.md\`) without changing their form, and fill in only the content.
  In \`catalogo.json\`, each has in \`pasos\` the pieces that go with each paragraph: use them before writing your own. \`starter/P-000/prompt.md\` is the first prompt in the book, as published.
- Each piece has in \`catalogo.json\` its \`id\`, its \`version\`, its \`huella\` (checksum) and its provenance. A piece with \`origen: "equipo"\`
  belongs to the team; if it has \`adapta\`, it is the team's version of a book piece and, in this team, it is the one that applies.
- Some pieces have no English text yet; they are given in Spanish.

## Before using anything

1. Check that the package is intact: run \`shasum -a 256 -c SHA256SUMS\` in the folder where you unzipped it. Every file must say \`OK\`.
   Do not use \`huella\` in \`catalogo.json\` for this: it is the checksum of the original Spanish piece (in \`catalogo.zip\`), not of the English text in this package.
   If a file fails, do not use it and tell the user.
2. To search, read \`catalogo.json\` and \`catalogo-en.json\`: look in the titles, descriptions and \`aplicabilidad\` of the pieces and in the names and
   \`que\` of the capabilities. If you have the MCP server "conocimiento-agentico", it is easier: \`search\`, \`get\` and \`download\`. It supports
   the option \`--idioma en\` (or the variable \`CONOCIMIENTO_AGENTICO_IDIOMA=en\`), which gives the pieces in English.
3. The ADRs with \`ambito: "empresa"\` that are in force are rules: do not skip them. If the project cannot meet one, propose an exception
   to the user (a project ADR with a reason and an expiry date) and let whoever can approve it do so.

## When you install a piece

Do not install or activate anything without the user's permission. When you have it, copy the file as it is and note it in
\`conocimiento-agentico.json\`, at the root of the project. A prompt is used as text. A skill goes where your agent reads it
(\`<name>\` is the \`name:\` in its frontmatter):

- Claude Code: \`.claude/skills/<name>/SKILL.md\`.
- Codex and other agents: \`.agents/skills/<name>/SKILL.md\`, or the skills folder the project already uses. If you are not sure,
  ask the user where to put it before copying it.

A hook is two things: the \`.mjs\` program, which goes in \`.claude/hooks/\` (or \`.codex/hooks/\` if only Codex is used), and its configuration. In Claude Code it is added to \`.claude/settings.json\` without
deleting what is already there: \`event\` is the key inside \`hooks\`. Copy \`onFailure\` too where the configuration has it (\`siFalla: block\`): without it, if the program does not start, the hook blocks nothing. With \`siFalla: allow\` do not add it: if the program fails, the action goes ahead. In Codex it is added to \`.codex/hooks.json\` with the \`codex\` block of the configuration (event, matcher, command and timeout, and \`onFailure: block\` where it has it; whether Codex honours it when the program does not start has yet to be checked), pointing at the same copy of the program; the project has to be trusted, the hooks are approved with \`/hooks\`, they have to be approved again if their declaration changes, and Codex cannot ask from a hook, so what is protected stays blocked and the person makes the change by hand. Show the user the whole program before putting it in place, and
check in a new session that it acts. Do not change the program: whatever differs in the project goes in \`project.json\`, next to the programs, and each program says at the top which keys it reads. Prompt P-138 explains how to do it and also works for other tools.

Note in \`ruta\` the path where you left it:

\`\`\`json
{ "catalogo": "${url}", "version": "${indice.version}",
  "piezas": [{ "id": "S-aclarar", "version": "1.1", "huella": "sha256:…", "ruta": ".claude/skills/${nombreSkill}/SKILL.md" }] }
\`\`\`

The \`huella\` you note is the one \`catalogo.json\` gives for the piece (the Spanish original), so that later you can tell whether there is a new version
(tool \`novedades\` of the MCP, or \`node conocimiento-agentico-mcp.mjs --novedades\` in a session-start hook).

## If you adapt a piece

If in the project you change a piece so that it works better, leave the local version where it is and note in
\`conocimiento-agentico.json\` that it is adapted. When the adaptation has worked in real work (tests that pass, a failure
that no longer repeats), offer to send it to the team with the \`propose\` tool of the MCP: only with the user's yes, only the text
of the piece, saying what happened and where the log of the session is. Offer it only if the MCP server was started with \`--buzon <folder>\` (the
folder where \`propose\` leaves the improvements); without it, \`propose\` writes nothing: do not offer it and, if the user wants to send
the improvement, tell them the folder has to be set up first. It stays unconsolidated: the administrator reviews it, their agent
consolidates it and a person decides whether it goes into a new version.

This package is a generated output: do not edit it by hand. Checksum of the Spanish index: ${indice.huella}.
`;
}

/** Devuelve el catalogo-en.zip del catálogo `id` ('general' o 'equipo') como Buffer, leyendo dist/<id>/catalogo.json. */
export function zipIngles(id) {
  const jsonSellado = fs.readFileSync(path.join(RAIZ, 'dist', id, 'catalogo.json'));
  const indice = JSON.parse(jsonSellado.toString('utf8'));
  const en = construye(indice);
  const entradas = [
    { ruta: 'catalogo.json', datos: jsonSellado },
    { ruta: 'catalogo-en.json', datos: Buffer.from(JSON.stringify(en), 'utf8') }
  ];
  entradas.push(...ficherosDelMetodo(indice.metodo));
  let traducidas = 0;
  for (const p of indice.piezas) {
    const t = en.piezas[p.id] || {};
    let texto = p.contenido;
    if (p.tipo === 'hook') {
      const h = JSON.parse(p.contenido);
      const ingles = { event: h.evento, matcher: h.matcher, command: t.orden !== undefined ? t.orden : h.orden, ...(h.siFalla === 'block' ? { onFailure: 'block' } : {}),
        ...(h.codex ? { codex: { event: h.codex.evento, matcher: h.codex.matcher, command: t.ordenCodex !== undefined ? t.ordenCodex : h.codex.orden, timeout: h.codex.timeout, ...(h.codex.onFailure ? { onFailure: h.codex.onFailure } : {}) } } : {}) };
      if (p.programa) {
        const carpeta = p.fichero.slice(0, p.fichero.lastIndexOf('/') + 1);
        entradas.push(t.programa ? { ruta: carpeta + t.programa.fichero, datos: Buffer.from(t.programa.contenido, 'utf8') } : { ruta: p.programa.fichero, datos: Buffer.from(p.programa.contenido, 'utf8') });
      }
      if (t.orden !== undefined) traducidas++;
      texto = JSON.stringify(ingles, null, 2) + '\n';
    } else if (t.contenido !== undefined) {
      traducidas++;
      texto = t.contenido;
    }
    entradas.push({ ruta: rutaEn(p.fichero), datos: Buffer.from(texto, 'utf8') });
  }
  // El nombre con el que se instala una skill es el `name:` de su texto ya traducido, nunca uno escrito a mano.
  const textoSkill = (id) => { const e = entradas.find((x) => x.ruta === rutaEn((indice.piezas.find((p) => p.id === id) || {}).fichero || '')); return e ? e.datos.toString('utf8') : ''; };
  const ejemplo = ['S-aclarar', ...indice.piezas.filter((p) => p.tipo === 'skill').map((p) => p.id)].find((id) => /^name:\s*\S/m.test(textoSkill(id)));
  const nombreSkill = ejemplo ? textoSkill(ejemplo).match(/^name:\s*(\S+)/m)[1] : '<name>';
  const aviso = leerAviso(RAIZ);
  entradas.push({ ruta: 'README.md', datos: Buffer.from(leeme(indice, traducidas, indice.piezas.length, aviso), 'utf8') });
  entradas.push({ ruta: 'AGENTS.md', datos: Buffer.from(agentes(indice, nombreSkill, aviso), 'utf8') });
  if (aviso) entradas.push({ ruta: 'AVISO-LEGAL.md', datos: aviso.es }, { ruta: 'LEGAL-NOTICE.md', datos: aviso.en });
  // SHA256SUMS: formato de `shasum -a 256 -c` (suma, dos espacios, ruta), de todo salvo él mismo.
  const sumas = [...entradas].sort((a, b) => (a.ruta < b.ruta ? -1 : a.ruta > b.ruta ? 1 : 0))
    .map((e) => `${createHash('sha256').update(e.datos).digest('hex')}  ${e.ruta}`).join('\n') + '\n';
  entradas.push({ ruta: 'SHA256SUMS', datos: Buffer.from(sumas, 'utf8') });
  return escribirZip(entradas, indice.fecha);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [id, salida] = process.argv.slice(2);
  if (!['general', 'equipo'].includes(id) || !salida) { console.error('Uso: node web/traduccion-en/zip-en.mjs <general|equipo> <salida.zip>'); process.exit(1); }
  const zip = zipIngles(id);
  fs.writeFileSync(salida, zip);
  console.log(`${salida}: ${zip.length} bytes`);
}
