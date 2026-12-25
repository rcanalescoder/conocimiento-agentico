// Lo que deja el arranque en un proyecto nuevo, con los nombres del modelo 3.0: identificadores en inglés y
// kebab-case, iguales en los dos idiomas (solo cambian las tres skills, que se llaman como su pieza del catálogo).
// Lo que se lee (para qué guarda cada carpeta y cuándo aparece un fichero) va en los dos idiomas. El proyecto de
// ejemplo, con sus fichas, no se escribe aquí: sale del que declara build/modelo-vigente.mjs.

export const NODOS = [
 {"ruta":".github/","clase":"siempre"},
 {"ruta":".github/CODEOWNERS","clase":"siempre"},
 {"ruta":".github/workflows/","clase":"condicion"},
 {"ruta":".github/workflows/check.yml","clase":"condicion","condicion":{"es":"el remoto origin apunta a github.com","en":"the origin remote points to github.com"}},
 {"ruta":"README.md","clase":"siempre"},
 {"ruta":"adr/","clase":"siempre","cerrada":true,"guarda":{"es":"Guarda las decisiones técnicas, una por fichero.","en":"Keeps the technical decisions, one per file."}},
 {"ruta":"adr/README.md","clase":"siempre","entidad":"folder-note"},
 {"ruta":"agent-knowledge.json","clase":"siempre","entidad":"agent-knowledge"},
 {"ruta":"approve","clase":"siempre"},
 {"ruta":"cases/","clase":"siempre","cerrada":true,"guarda":{"es":"Guarda los casos de cada requisito, un fichero por requisito.","en":"Keeps the cases of each requirement, one file per requirement."}},
 {"ruta":"cases/README.md","clase":"siempre","entidad":"folder-note"},
 {"ruta":"changes/","clase":"siempre","cerrada":true,"guarda":{"es":"Guarda los cambios abiertos; los cerrados pasan a archive/.","en":"Keeps the open changes; closed ones move to archive/."}},
 {"ruta":"changes/README.md","clase":"siempre","entidad":"folder-note"},
 {"ruta":"changes/archive/","clase":"siempre","cerrada":true,"guarda":{"es":"Guarda los cambios cerrados, uno por carpeta.","en":"Keeps the closed changes, one per folder."}},
 {"ruta":"changes/archive/README.md","clase":"siempre","entidad":"folder-note"},
 {"ruta":"check","clase":"siempre"},
 {"ruta":"check-model","clase":"siempre"},
 {"ruta":"contracts/","clase":"siempre","entidad":"contract","guarda":{"es":"Guarda los contratos de la aplicación.","en":"Keeps the application's contracts."}},
 {"ruta":"contracts/README.md","clase":"siempre","entidad":"folder-note"},
 {"ruta":"contracts/structure.json","clase":"siempre","entidad":"contract"},
 {"ruta":"docs/","clase":"siempre","guarda":{"es":"Guarda la documentación del proyecto.","en":"Keeps the project's documentation."}},
 {"ruta":"docs/README.md","clase":"siempre","entidad":"folder-note"},
 {"ruta":"docs/constitution.md","clase":"condicion","condicion":{"es":"la persona fija reglas de equipo que no son de una sola decisión","en":"the person sets team rules that do not belong to a single decision"}},
 {"ruta":"docs/domain-model.md","clase":"siempre"},
 {"ruta":"docs/glossary.md","clase":"siempre","entidad":"glossary"},
 {"ruta":"docs/handover.md","clase":"siempre","entidad":"handover"},
 {"ruta":"docs/method.md","clase":"siempre"},
 {"ruta":"docs/model/","clase":"siempre","cerrada":true},
 {"ruta":"docs/model/model.json","clase":"siempre"},
 {"ruta":"docs/templates/","clase":"siempre","cerrada":true},
 {"ruta":"docs/templates/cases.md","clase":"siempre"},
 {"ruta":"docs/templates/decision.md","clase":"siempre"},
 {"ruta":"docs/templates/glossary.md","clase":"siempre"},
 {"ruta":"docs/templates/intention.md","clase":"siempre"},
 {"ruta":"docs/templates/requirement.md","clase":"siempre"},
 {"ruta":"integrate","clase":"condicion","condicion":{"es":"el proyecto no tiene repositorio remoto","en":"the project has no remote repository"}},
 {"ruta":"intentions/","clase":"siempre","cerrada":true,"guarda":{"es":"Guarda el propósito y las intenciones de la persona, tal como las pidió.","en":"Keeps the purpose and the person's intentions, as they were asked."}},
 {"ruta":"intentions/INT-0001.md","clase":"siempre","entidad":"intention"},
 {"ruta":"intentions/README.md","clase":"siempre","entidad":"folder-note"},
 {"ruta":"intentions/purpose.md","clase":"siempre","entidad":"purpose"},
 {"ruta":"logbook.md","clase":"siempre","entidad":"logbook"},
 {"ruta":"specs/","clase":"siempre","cerrada":true,"guarda":{"es":"Guarda los requisitos, una carpeta por capacidad.","en":"Keeps the requirements, one folder per capability."}},
 {"ruta":"specs/README.md","clase":"siempre","entidad":"folder-note"},
 {"ruta":"start","clase":"condicion","condicion":{"es":"hay algo que arrancar","en":"there is something to start"}},
 {"ruta":"stop","clase":"condicion","condicion":{"es":"hay algo que arrancar","en":"there is something to start"}},
 {"ruta":"tests/","clase":"siempre","entidad":"test","guarda":{"es":"Guarda las pruebas de la aplicación.","en":"Keeps the application's tests."}},
 {"ruta":"tests/README.md","clase":"siempre","entidad":"folder-note"},
 {"ruta":"tests/protected-tests.yaml","clase":"siempre","entidad":"protected-test-entry"},
 {"ruta":"tests/protected/","clase":"siempre","entidad":"protected-test-entry","cerrada":true,"guarda":{"es":"Guarda las pruebas protegidas, una por requisito ratificado.","en":"Keeps the protected tests, one per ratified requirement."}},
 {"ruta":"tests/protected/README.md","clase":"siempre","entidad":"folder-note"},
 {"ruta":"throwaway/","clase":"siempre","guarda":{"es":"Guarda borradores y pruebas que se pueden borrar sin perder nada.","en":"Keeps drafts and tests that can be deleted without losing anything."}},
 {"ruta":"throwaway/README.md","clase":"siempre","entidad":"folder-note"}
];

const siempre = NODOS.filter(n => n.clase === 'siempre' && !n.ruta.endsWith('/')).map(n => n.ruta);

export const ARRANQUE = {
  siempre: { es: siempre, en: siempre },
  segunHerramienta: {"claude":{"es":["CLAUDE.md",".claude/settings.json",".claude/hooks/project.json",".claude/skills/comprobar-dependencias/SKILL.md",".claude/skills/detectar-vulnerabilidades/SKILL.md",".claude/skills/documentar/SKILL.md"],"en":["CLAUDE.md",".claude/settings.json",".claude/hooks/project.json",".claude/skills/check-dependencies/SKILL.md",".claude/skills/detect-vulnerabilities/SKILL.md",".claude/skills/document/SKILL.md"]},"codex":{"es":["AGENTS.md",".codex/hooks.json",".codex/hooks/project.json",".agents/skills/comprobar-dependencias/SKILL.md",".agents/skills/detectar-vulnerabilidades/SKILL.md",".agents/skills/documentar/SKILL.md"],"en":["AGENTS.md",".codex/hooks.json",".codex/hooks/project.json",".agents/skills/check-dependencies/SKILL.md",".agents/skills/detect-vulnerabilities/SKILL.md",".agents/skills/document/SKILL.md"]}},
  siCondicion: NODOS.filter(n => n.condicion).map(n => ({
    rutas: { es: [n.ruta], en: [n.ruta] }, condicion: n.condicion
  })),
  estadoAlTerminar: {"es":"Propósito, INT-0001, decisiones técnicas y términos están proposed: el agente no ratifica. Su número es contenido y no se compara. Hay al menos una entrada de bitácora y la primera entrada de pieces identifica la petición utilizada (P-150, o P-142 o P-143 si se aplicó directamente la guía).","en":"Purpose, INT-0001, technical decisions and terms are proposed: the agent does not ratify. Their number is content and is not compared. There is at least one logbook entry and the first entry in pieces identifies the prompt used (P-150, or P-142 or P-143 if the guide was used directly)."},
  vacias: [{"es":"specs/, cases/ y tests/protected/: solo su nota","en":"specs/, cases/ and tests/protected/: only their note"},{"es":"changes/: solo su nota y archive/ con su nota","en":"changes/: only its note and archive/ with its note"},{"es":"adr/: su nota y las decisiones técnicas que el agente propuso, todas proposed","en":"adr/: its note and the technical decisions the agent proposed, all proposed"}]
};

// El recorrido de un requisito por el proyecto de ejemplo, fichero a fichero (el código lo añade el generador).
export const RECORRIDO = [
  ['purpose', 'intentions/purpose.md'], ['intention', 'intentions/INT-0001.md'],
  ['proposal', 'changes/archive/conversion-basica/proposal.md'], ['requirement', 'specs/conversion/FR-001.md'],
  ['decision', 'adr/ADR-001.md'], ['case-set', 'cases/FR-001.md'], ['test', 'tests/protected/FR-001.mjs'],
  ['protected-test-entry', 'tests/protected-tests.yaml'], ['closing', 'changes/archive/conversion-basica/closing.md']
].map(([entidad, ruta]) => ({ entidad, ruta }));

// Qué ficha es cada fichero del proyecto de ejemplo (la primera regla que casa).
export const CLASES = [
  [/^adr\/exceptions\//, 'decision-exception'], [/^adr\/[^/]+\.md$/, 'decision'], [/^cases\//, 'case-set'],
  [/\/closing\.md$/, 'closing'], [/\/deltas\.md$/, 'deltas'], [/\/plan\.md$/, 'plan'], [/\/proposal\.md$/, 'proposal'], [/\/tasks\.md$/, 'tasks'],
  [/\/execution\.json$/, 'execution'], [/\/observed\.md$/, 'observation'], [/^changes\/archive\/[^/]+\/$/, 'change'],
  [/^contracts\/pieces\/.+\.json$/, 'piece-contract'], [/^docs\/term-mappings\.md$/, 'term-mappings'],
  [/^docs\/deliveries\//, 'delivery'], [/^docs\/experiments\/(EXP-\d+\/(sheet\.md)?)?$/, 'experiment'], [/^docs\/reviews\//, 'review'],
  [/^specs\/[^/]+\/$/, 'capability'], [/^specs\/[^/]+\/[^/]+\.md$/, 'requirement'], [/^tests\/protected\/.+\.mjs$/, 'test']
];

// Lo del proyecto de ejemplo que no es del arranque: marcas para sus pruebas y restos de la migración.
export const FUERA_DEL_EJEMPLO = /^(\.sin-comprobar-git|migration\/|README\.md$)/;
