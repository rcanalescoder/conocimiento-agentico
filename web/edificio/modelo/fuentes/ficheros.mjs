// Lo que se lee de cada carpeta y de cada fichero en la vista «Ficheros», en los dos idiomas. Las rutas no se escriben
// aquí: salen del modelo, del arranque y del ejemplo. Si aparece una ruta que ninguna regla describe, la generación avisa
// y la prueba falla. `breve` acompaña al nombre en el mapa; `sobre` se lee en la ficha y solo hace falta cuando el modelo
// no trae ya su descripción.
const T = (es, en) => ({ es, en });

// Las zonas del mapa: las carpetas del primer nivel y la raíz, en el orden en que se cuenta un proyecto.
export const ZONAS = [
  { id: 'intentions/', color: 'azul', sobre: T('Qué se pide y para quién.', 'What is asked for, and for whom.') },
  { id: 'specs/', color: 'azul', sobre: T('Los requisitos, una carpeta por capacidad.', 'The requirements, one folder per capability.') },
  { id: 'cases/', color: 'azul', sobre: T('Los ejemplos de cada requisito, con su resultado esperado.', 'The examples of each requirement, with their expected result.') },
  { id: 'adr/', color: 'naranja', sobre: T('Las decisiones técnicas y sus excepciones.', 'The technical decisions and their exceptions.') },
  { id: 'changes/', color: 'naranja', sobre: T('Cada cambio, del plan al cierre.', 'Each change, from plan to closing.') },
  { id: 'contracts/', color: 'naranja', sobre: T('Los límites de cada pieza y el plano de carpetas.', 'The limits of each piece and the folder layout.') },
  { id: 'src/', color: 'verde', sobre: T('El código de la aplicación.', 'The application code.') },
  { id: 'tests/', color: 'verde', sobre: T('Las pruebas y el inventario de las que están protegidas.', 'The tests and the inventory of the protected ones.') },
  { id: 'docs/', color: 'verde', sobre: T('Lo que hay que saber del proyecto: glosario, guías, revisiones y plantillas.', 'What you need to know about the project: glossary, guides, reviews and templates.') },
  { id: '', color: 'marino', sobre: T('Instrucciones para el agente, órdenes del proyecto y bitácora.', 'Instructions for the agent, project commands and logbook.') },
  { id: '.github/', color: 'marino', sobre: T('Responsables de cada ruta y comprobación al subir.', 'Owners of each path and the check on push.') },
  { id: 'throwaway/', color: 'marino', sobre: T('Borradores y notas de paso que se pueden borrar.', 'Drafts and passing notes that can be deleted.') },
  { id: '.claude/', color: 'violeta', sobre: T('Lo que carga Claude Code: hooks, ajustes y skills.', 'What Claude Code loads: hooks, settings and skills.') },
  { id: '.codex/', color: 'violeta', sobre: T('Lo que carga Codex: los hooks y su registro.', 'What Codex loads: the hooks and their registration.') },
  { id: '.agents/', color: 'violeta', sobre: T('Las skills que lee Codex.', 'The skills Codex reads.') }
];

const PLANTILLAS = {
  'architecture.md': T('la arquitectura', 'the architecture'), 'cases.md': T('los casos', 'the cases'), 'closing.md': T('el cierre', 'the closing'),
  'constitution.md': T('la constitución', 'the constitution'), 'decision.md': T('una decisión', 'a decision'), 'deltas.md': T('los requisitos afectados', 'the affected requirements'),
  'domain-model.md': T('el modelo del dominio', 'the domain model'), 'external-action.md': T('una acción externa', 'an external action'), 'glossary.md': T('el glosario', 'the glossary'),
  'integration-policy.yaml': T('la política de integración', 'the integration policy'), 'intention.md': T('una intención', 'an intention'), 'lessons.md': T('las lecciones', 'the lessons'),
  'method.md': T('el método', 'the method'), 'plan.md': T('el plan', 'the plan'), 'proposal.md': T('la propuesta', 'the proposal'), 'recovery.md': T('un ensayo de recuperación', 'a recovery rehearsal'),
  'requirement.md': T('un requisito', 'a requirement'), 'structure.json': T('el plano de carpetas', 'the folder layout'), 'tasks.md': T('las tareas', 'the tasks')
};
const plantilla = n => (PLANTILLAS[n] ? {
  breve: T('Para ' + PLANTILLAS[n].es, 'For ' + PLANTILLAS[n].en),
  sobre: T(`Plantilla para escribir ${PLANTILLAS[n].es}. Se copia y se rellena; la plantilla no se cambia.`, `Template for writing ${PLANTILLAS[n].en}. It is copied and filled in; the template itself does not change.`)
} : null);

const SKILLS = [
  [/(comprobar-dependencias|check-dependencies)/, T('Revisar dependencias', 'Check dependencies'), T('Enseña al agente a mirar qué versión hay de cada biblioteca, si sigue teniendo soporte y qué cambiaría al actualizarla.', 'Teaches the agent to check which version of each library is in use, whether it is still supported and what updating it would change.')],
  [/(detectar-vulnerabilidades|detect-vulnerabilities)/, T('Buscar vulnerabilidades', 'Find vulnerabilities'), T('Enseña al agente a consultar qué bibliotecas del proyecto tienen vulnerabilidades conocidas.', "Teaches the agent to look up which of the project's libraries have known vulnerabilities.")],
  [/(documentar|document)/, T('Documentar', 'Document'), T('Enseña al agente a poner al día el manual para quien usa el programa, quien lo mantiene y quien decide.', 'Teaches the agent to update the manual for whoever uses the program, maintains it or makes the decisions.')]
];

// [ruta, breve, sobre]: gana la primera regla que casa.
const REGLAS = [
  // la raíz
  [/^README\.md$/, T('Qué es y cómo empezar', 'What it is and how to start')],
  [/^logbook\.md$/, T('Diario de sesiones', 'Session journal')],
  [/^agent-knowledge\.json$/, T('Edición y piezas instaladas', 'Edition and installed pieces')],
  [/^AGENTS\.md$/, T('Instrucciones para Codex', 'Instructions for Codex'), T('Las instrucciones del proyecto que lee Codex al empezar. Si se usan las dos herramientas, las reglas viven aquí y CLAUDE.md solo remite a este fichero.', 'The project instructions Codex reads when it starts. If both tools are used, the rules live here and CLAUDE.md only points to this file.')],
  [/^CLAUDE\.md$/, T('Instrucciones para Claude Code', 'Instructions for Claude Code'), T('Las instrucciones del proyecto que lee Claude Code al empezar. Si también se usa Codex, solo remite a AGENTS.md.', 'The project instructions Claude Code reads when it starts. If Codex is used too, it only points to AGENTS.md.')],
  [/^check$/, T('Pasa todas las comprobaciones', 'Runs every check'), T('La orden que hay que pasar antes de dar algo por hecho: comprueba el modelo y ejecuta las pruebas.', 'The command to run before calling anything done: it checks the model and runs the tests.')],
  [/^check-model$/, T('Comprueba fichas y enlaces', 'Checks records and links'), T('La orden que comprueba que los ficheros cumplen el modelo: campos, estados y enlaces.', 'The command that checks that the files follow the model: fields, states and links.')],
  [/^approve$/, T('Registra una ratificación', 'Records a ratification'), T('La orden con la que una persona deja escrito que aprueba una ficha.', 'The command a person uses to put their approval of a record in writing.')],
  [/^integrate$/, T('Integra sin repositorio remoto', 'Integrates without a remote'), T('La orden que integra un cambio cuando no hay repositorio remoto: pasa la comprobación y pide el visto bueno de una persona.', 'The command that integrates a change when there is no remote repository: it runs the check and asks a person for approval.')],
  [/^start$/, T('Arranca la aplicación', 'Starts the application'), T('La orden que arranca la aplicación, para no tener que recordar cómo se hace en cada proyecto.', 'The command that starts the application, so nobody has to remember how each project does it.')],
  [/^stop$/, T('Para la aplicación', 'Stops the application'), T('La orden que para lo que arrancó start.', 'The command that stops what start launched.')],
  [/^\.gitignore$/, T('Lo que Git no guarda', 'What Git does not keep'), T('Los ficheros que no entran en el repositorio. El modelo lo admite en la raíz.', 'The files that stay out of the repository. The model allows it in the root.')],
  [/^Jenkinsfile$/, T('Comprobación en Jenkins', 'Check in Jenkins'), T('La comprobación al subir, para los proyectos que usan Jenkins. El modelo lo admite en la raíz.', 'The check on push, for projects that use Jenkins. The model allows it in the root.')],
  // la petición, los requisitos y los casos
  [/^intentions\/purpose\.md$/, T('Para quién es y hasta dónde llega', 'Who it is for and how far it goes')],
  [/^intentions\/INT-\d+\.md$/, T('La petición, con sus palabras', 'The request, in its own words')],
  [/^specs\/[^/]+\/$/, T('Una capacidad', 'A capability'), T('Una capacidad del sistema: la carpeta reúne sus requisitos.', 'A capability of the system: the folder gathers its requirements.')],
  [/^specs\/[^/]+\/[A-Z]+-\d+\.md$/, T('Un requisito', 'A requirement')],
  [/^cases\/[A-Z]+-\d+\.md$/, T('Entradas y salidas esperadas', 'Inputs and expected outputs')],
  // las decisiones
  [/^adr\/exceptions\/$/, T('Permisos para apartarse', 'Permissions to deviate'), T('Los permisos temporales para apartarse de una decisión.', 'The temporary permissions to deviate from a decision.')],
  [/^adr\/exceptions\/EXC-\d+\.md$/, T('Un permiso con caducidad', 'A permission that expires')],
  [/^adr\/ADR-\d+\.md$/, T('Una decisión y sus motivos', 'A decision and its reasons')],
  // los cambios
  [/^changes\/archive\/$/, T('Los cambios cerrados', 'The closed changes')],
  [/^changes\/\{name\}\/$/, T('Un cambio en marcha', 'A change in progress'), T('Un cambio abierto: mientras se trabaja, aquí están su propuesta, su plan y sus tareas. Al cerrarlo, la carpeta pasa a archive/.', 'An open change: while the work goes on, its proposal, plan and tasks are here. When it closes, the folder moves to archive/.')],
  [/^changes\/\{name\}\/external-action-\{action\}\.md$/, T('Petición de algo de fuera', 'Request for something outside'), T('Pide una acción fuera del proyecto. No se hace hasta que una persona decide.', 'Asks for an action outside the project. It is not done until a person decides.')],
  [/^changes\/archive\/[^/]+\/$/, T('Un cambio cerrado', 'A closed change'), T('Un cambio cerrado: la carpeta reúne su propuesta, su plan, sus tareas y su cierre.', 'A closed change: the folder gathers its proposal, plan, tasks and closing.')],
  [/\/proposal\.md$/, T('Qué se cambia y por qué', 'What changes and why')],
  [/\/deltas\.md$/, T('Requisitos que toca', 'Requirements it touches')],
  [/\/plan\.md$/, T('Cómo se va a hacer', 'How it will be done')],
  [/\/tasks\.md$/, T('Los pasos, uno a uno', 'The steps, one by one')],
  [/\/execution\.json$/, T('Pruebas ejecutadas', 'Tests that were run')],
  [/\/closing\.md$/, T('Resultado y pendientes', 'Result and what is left')],
  [/\/observed\.md$/, T('Lo que el código ya hacía', 'What the code already did')],
  [/\/external-action-[^/{]+\.md$/, T('Petición de algo de fuera', 'Request for something outside'), T('Pide una acción fuera del proyecto. No se hace hasta que una persona decide.', 'Asks for an action outside the project. It is not done until a person decides.')],
  // los contratos
  [/^contracts\/structure\.json$/, T('El plano de carpetas', 'The folder layout')],
  [/^contracts\/pieces\/$/, T('Un contrato por pieza', 'One contract per piece'), T('Los contratos de las piezas del catálogo que usa el proyecto.', 'The contracts of the catalogue pieces the project uses.')],
  [/^contracts\/pieces\/P-\d+\.json$/, T('Qué entra y qué sale', 'What goes in and what comes out'), T('El contrato de una pieza: qué recibe, qué devuelve y qué no puede tocar.', 'The contract of a piece: what it receives, what it returns and what it must not touch.')],
  // el código y las pruebas
  [/^src\/experiment-material\/$/, T('Material del experimento', 'Experiment material'), T('Lo que hace falta para repetir el experimento del ejemplo.', 'What is needed to repeat the experiment in the example.')],
  [/^src\/experiment-material\/task\.md$/, T('La tarea que se repite', 'The task that is repeated'), T('La tarea que recibe cada variante del experimento.', 'The task each variant of the experiment receives.')],
  [/^src\/experiment-material\/outputs\.txt$/, T('Las salidas obtenidas', 'The outputs obtained'), T('Las salidas que dio cada variante del experimento.', 'The outputs each variant of the experiment gave.')],
  [/^src\/.+\.mjs$/, T('El código que lo cumple', 'The code that fulfils it')],
  [/^tests\/protected-tests\.yaml$/, T('Inventario de las protegidas', 'Inventory of the protected ones')],
  [/^tests\/protected\/$/, T('Pruebas que no se tocan', 'Tests nobody touches')],
  [/^tests\/protected\/.+\.mjs$/, T('La prueba del requisito', 'The test of the requirement')],
  [/^tests\/characterisation\/$/, T('Lo que el código hace hoy', 'What the code does today'), T('Las pruebas que guardan lo que el código ya hacía antes de cambiarlo.', 'The tests that record what the code already did before it was changed.')],
  [/^tests\/characterisation\/.+\.md$/, T('Un comportamiento encontrado', 'A behaviour that was found'), T('Describe algo que el código ya hacía. Una persona decide si se conserva o se corrige.', 'Describes something the code already did. A person decides whether it is kept or corrected.')],
  [/^tests\/characterisation\/.+\.mjs$/, T('La prueba que lo guarda', 'The test that records it'), T('La prueba que falla si cambia un comportamiento que el código ya tenía.', 'The test that fails if a behaviour the code already had changes.')],
  [/^tests\/\{name\}\.feature$/, T('Escenarios en Gherkin', 'Scenarios in Gherkin'), T('Los casos escritos como escenarios, para los equipos que usan Gherkin.', 'The cases written as scenarios, for teams that use Gherkin.')],
  // la documentación
  [/^docs\/glossary\.md$/, T('Los términos del negocio', 'The business terms')],
  [/^docs\/term-mappings\.md$/, T('Cómo se llama cada cosa fuera', 'What each thing is called elsewhere')],
  [/^docs\/handover\.md$/, T('Por dónde seguir', 'Where to pick up')],
  [/^docs\/domain-model\.md$/, T('Los conceptos y sus reglas', 'The concepts and their rules')],
  [/^docs\/method\.md$/, T('Los pasos y quién decide', 'The steps and who decides')],
  [/^docs\/architecture\.md$/, T('Las partes del sistema', 'The parts of the system')],
  [/^docs\/constitution\.md$/, T('Las reglas del equipo', 'The team rules')],
  [/^docs\/lessons\.md$/, T('Errores y cómo no repetirlos', 'Mistakes and how not to repeat them')],
  [/^docs\/integration-policy\.yaml$/, T('Cuándo se puede integrar', 'When a change can be integrated')],
  [/^docs\/recovery\.md$/, T('Ensayos de recuperación', 'Recovery rehearsals')],
  [/^docs\/security\.md$/, T('Datos sensibles y avisos', 'Sensitive data and advisories'), T('Los datos sensibles y cómo se protegen, las vulnerabilidades encontradas en las bibliotecas y las excepciones aceptadas.', 'The sensitive data and how it is protected, the vulnerabilities found in the libraries and the accepted exceptions.')],
  [/^docs\/testing-guide\.md$/, T('Cómo se prueba', 'How it is tested'), T('Cómo se prueba el proyecto: qué pruebas hay, con qué orden se pasan y dónde se escriben las nuevas.', 'How the project is tested: which tests exist, which command runs them and where new ones go.')],
  [/^docs\/trials\.md$/, T('Ensayos realizados', 'Trials carried out'), T('Los ensayos que se han hecho con el proyecto. El modelo le reserva el sitio y no le pide un formato.', 'The trials carried out with the project. The model reserves its place and asks for no format.')],
  [/^docs\/project-catalogue\.md$/, T('Otros proyectos del equipo', 'Other projects of the team'), T('Los nombres de los proyectos del equipo, con el enlace a lo que se aprendió en cada uno.', "The names of the team's projects, with a link to what was learned in each one.")],
  [/^docs\/value-map\.json$/, T('Qué valor está cubierto', 'What value is covered'), T('El mapa de valor: qué espera cada persona del proyecto, qué está cubierto y qué falta.', 'The value map: what each person expects from the project, what is covered and what is missing.')],
  [/^docs\/value-map\.html$/, T('El mapa, para leerlo', 'The map, to read it'), T('La página que enseña el mapa de valor en el navegador.', 'The page that shows the value map in the browser.')],
  [/^docs\/manual\/$/, T('El manual', 'The manual'), T('El manual del programa, un documento por lector.', "The program's manual, one document per reader.")],
  [/^docs\/manual\/summary\.md$/, T('Para quien decide', 'For whoever decides'), T('Qué hace el programa y qué valor da, para quien decide.', 'What the program does and what value it gives, for whoever decides.')],
  [/^docs\/manual\/user-guide\.md$/, T('Para quien lo usa', 'For whoever uses it'), T('Cómo se usa el programa, para quien trabaja con él.', 'How the program is used, for whoever works with it.')],
  [/^docs\/manual\/maintenance\.md$/, T('Para quien lo mantiene', 'For whoever maintains it'), T('Cómo se instala, se prueba y se arregla el programa, para quien lo mantiene.', 'How the program is installed, tested and fixed, for whoever maintains it.')],
  [/^docs\/releases\/$/, T('Novedades por versión', 'Changes by version'), T('Las notas de cada versión publicada.', 'The notes of each published version.')],
  [/^docs\/releases\/\{version\}\.md$/, T('Novedades de una versión', 'What a version brings'), T('Lo que cambia en una versión publicada.', 'What changes in a published version.')],
  [/^docs\/reviews\/$/, T('Las revisiones', 'The reviews'), T('Las revisiones hechas sobre las piezas del proyecto.', "The reviews made of the project's pieces.")],
  [/^docs\/reviews\/REV-\d+\.md$/, T('Hallazgos y quién los resuelve', 'Findings and who resolves them')],
  [/^docs\/experiments\/$/, T('Los experimentos', 'The experiments'), T('Los experimentos del proyecto, uno por carpeta.', "The project's experiments, one per folder.")],
  [/^docs\/experiments\/EXP-\d+\/$/, T('Un experimento', 'An experiment'), T('Un experimento: la carpeta reúne su hoja y su material.', 'An experiment: the folder gathers its sheet and its material.')],
  [/^docs\/experiments\/EXP-\d+\/sheet\.md$/, T('Hipótesis, variantes y límite', 'Hypothesis, variants and limit')],
  [/^docs\/deliveries\/$/, T('Las entregas', 'The deliveries'), T('Lo que se ha entregado a revisión, un fichero por entrega.', 'What has been handed over for review, one file per delivery.')],
  [/^docs\/deliveries\/.+\.json$/, T('Qué se entregó y quién aprobó', 'What was delivered and who approved'), T('Una entrega: los ficheros que lleva, sus comprobaciones y quién la aprobó.', 'A delivery: the files it carries, its checks and who approved it.')],
  [/^docs\/model\/$/, T('El modelo que usa el proyecto', 'The model the project uses'), T('La copia del modelo que usa el proyecto, para poder comprobarlo sin conexión.', 'The copy of the model the project uses, so it can be checked offline.')],
  [/^docs\/model\/model\.json$/, T('Tipos, campos y relaciones', 'Types, fields and relations'), T('La definición del modelo que lee check-model: tipos de ficha, campos, estados y relaciones.', 'The definition of the model check-model reads: record types, fields, states and relations.')],
  [/^docs\/templates\/$/, T('Una plantilla por ficha', 'One template per record'), T('Las plantillas con las que se escribe cada ficha.', 'The templates each record is written from.')],
  // GitHub y lo desechable
  [/^\.github\/CODEOWNERS$/, T('Quién aprueba cada ruta', 'Who approves each path'), T('Los responsables de cada ruta, para que nadie cambie requisitos, casos, contratos, decisiones ni pruebas sin la aprobación de una persona.', "The owners of each path, so nobody changes requirements, cases, contracts, decisions or tests without a person's approval.")],
  [/^\.github\/workflows\/$/, T('Lo que se ejecuta al subir', 'What runs on push'), T('Las comprobaciones que GitHub ejecuta al subir un cambio.', 'The checks GitHub runs when a change is pushed.')],
  [/^\.github\/workflows\/check\.yml$/, T('Pasa check al subir', 'Runs check on push'), T('Ejecuta en GitHub la misma orden check al subir un cambio.', 'Runs the same check command in GitHub when a change is pushed.')],
  [/^throwaway\/workpoint\.md$/, T('Nota de paso de los hooks', 'Passing note from the hooks'), T('La nota que escriben los hooks con el punto en que quedó la sesión. Se puede perder sin daño.', 'The note the hooks write with the point where the session stopped. It can be lost without harm.')],
  // las herramientas
  [/^\.claude\/settings\.json$/, T('Conecta los hooks', 'Connects the hooks'), T('Los ajustes de Claude Code en este proyecto: dicen qué hook salta en cada momento.', "Claude Code's settings in this project: they say which hook fires at each moment.")],
  [/^\.codex\/hooks\.json$/, T('Conecta los hooks', 'Connects the hooks'), T('El registro de hooks de Codex: dice cuál salta en cada momento.', "Codex's hook registration: it says which one fires at each moment.")],
  [/^\.(claude|codex)\/hooks\/$/, T('Los hooks y sus datos', 'The hooks and their data'), T('Los hooks del proyecto y lo que hay que adaptar en ellos.', "The project's hooks and what has to be adapted in them.")],
  [/\/hooks\/project\.json$/, T('Lo propio de este proyecto', 'What is specific to this project'), T('Lo que los hooks necesitan saber de este proyecto: sus carpetas, sus tipos de fichero y la orden de pruebas.', 'What the hooks need to know about this project: its folders, its file types and the test command.')],
  [/^\.(claude|agents)\/skills\/$/, T('Una carpeta por skill', 'One folder per skill'), T('Las skills del proyecto, una carpeta por cada una.', "The project's skills, one folder each.")],
  // las guías de carpeta, que se llaman igual en todas
  [/\/README\.md$/, T('Qué se guarda aquí', 'What is kept here'), T('Explica qué se guarda en la carpeta y cómo se escribe.', 'Explains what the folder keeps and how it is written.')]
];

/** Lo que se lee de una ruta: { breve, sobre } o null si ninguna regla la describe. */
export function describe(ruta, L) {
  const dos = x => (x ? { breve: x.breve[L], ...(x.sobre ? { sobre: x.sobre[L] } : {}) } : null);
  const zona = ZONAS.find(z => z.id && z.id === ruta);
  if (zona) return { breve: zona.sobre[L], sobre: zona.sobre[L] };
  const deSkill = /^\.(claude|agents)\/skills\/[^/]+\/(SKILL\.md)?$/.exec(ruta);
  if (deSkill) {
    const s = SKILLS.find(([re]) => re.test(ruta));
    return s ? { breve: s[1][L], sobre: s[2][L] } : null;
  }
  if (/^docs\/templates\/[^/]+$/.test(ruta)) return dos(plantilla(ruta.split('/').pop()));
  const r = REGLAS.find(([re]) => re.test(ruta));
  return r ? dos({ breve: r[1], sobre: r[2] }) : null;
}

// Los rótulos de la vista.
export const ROTULOS = {
  es: {
    aria: 'Todas las carpetas y ficheros del proyecto', mapa: 'Todos los ficheros', enlaces: 'Enlaces entre ficheros', lista: 'Lista', mapaAria: 'Mapa de las carpetas y los ficheros del proyecto',
    recorrido: 'De la intención al código', 'tipo-documento': 'Documento', 'tipo-datos': 'Datos', 'tipo-codigo': 'Código', 'tipo-prueba': 'Prueba', 'tipo-programa': 'Programa',
    nivelAria: 'Qué se ve de los ficheros',
    raiz: 'Raíz del proyecto', total: '{rutas} rutas: {ficheros} ficheros y {carpetas} carpetas', parcial: '{n} de {total} rutas',
    todas: 'Todas', todasD: 'Lo que puede haber en un proyecto',
    'clase-siempre': 'Siempre', 'clase-siempreD': 'Lo deja el arranque',
    'clase-trabajo': 'Con el trabajo', 'clase-trabajoD': 'Aparece al hacer cambios',
    'clase-herramienta': 'Por la herramienta', 'clase-herramientaD': 'Con Claude Code o con Codex',
    'clase-condicion': 'Según el proyecto', 'clase-condicionD': 'Si se cumple su condición',
    'clase-opcional': 'Opcional', 'clase-opcionalD': 'Si el equipo lo usa',
    filtrosAria: 'Cuándo aparece cada fichero', soloAhora: 'Solo lo que ya tiene un proyecto',
    ahoraInicio: 'Un proyecto recién arrancado tiene {n} de estas rutas. El ejemplo de esta página enseña {ejemplo}.', ahoraCambio: 'Con el primer cambio, un proyecto tiene {n} de estas rutas, {nuevas} de ellas nuevas. El ejemplo de esta página enseña {ejemplo}.',
    esta: 'Ya está', nuevo: 'Nuevo con el cambio', falta: 'Aún no está', relacionado: 'Relacionado con el elegido',
    nRutas: '{n} rutas', unaRuta: '1 ruta', nada: 'Ninguna ruta coincide.', quitar: 'Quitar filtros',
    si: 'Si {c}.', cuando: 'Cuándo aparece', enEjemplo: 'En este momento', escribe: 'Quién lo escribe', tipo: 'Tipo de ficha', campos: 'hasta {n} campos', contiene: 'Qué contiene',
    porque: { siempre: 'Siempre: lo deja el arranque.', trabajo: 'Con el trabajo: aparece cuando un cambio lo necesita.', claude: 'Solo si el proyecto usa Claude Code.', codex: 'Solo si el proyecto usa Codex.', soloCodex: 'Solo si el proyecto usa Codex sin Claude Code.', opcional: 'Es opcional: el modelo le reserva el sitio y el equipo decide si lo usa.', sinRemoto: 'Solo si el proyecto no tiene repositorio remoto.' },
    quien: { agent: 'el agente', person: 'una persona', tool: 'una herramienta' },
    enlazaCon: 'Enlaza con', leEnlazan: 'Lo enlazan', veces: '{n} veces', sinMuestra: 'El arranque lo deja siempre, pero el ejemplo de esta página no lo incluye.', sinEnlaces: 'En este momento del ejemplo no tiene enlaces con otros ficheros.',
    abrir: 'Ver su contenido y sus campos', cerrar: 'Cerrar la ficha', ficha: 'Ficha del fichero', verCambio: 'Verlo con el primer cambio'
  },
  en: {
    aria: 'Every folder and file of the project', mapa: 'All the files', enlaces: 'Links between files', lista: 'List', mapaAria: 'Map of the project folders and files',
    recorrido: 'From intention to code', 'tipo-documento': 'Document', 'tipo-datos': 'Data', 'tipo-codigo': 'Code', 'tipo-prueba': 'Test', 'tipo-programa': 'Program',
    nivelAria: 'What to see of the files',
    raiz: 'Project root', total: '{rutas} paths: {ficheros} files and {carpetas} folders', parcial: '{n} of {total} paths',
    todas: 'All', todasD: 'What a project can have',
    'clase-siempre': 'Always', 'clase-siempreD': 'Left by the setup',
    'clase-trabajo': 'As work progresses', 'clase-trabajoD': 'Appears as changes are made',
    'clase-herramienta': 'Tool-specific', 'clase-herramientaD': 'With Claude Code or Codex',
    'clase-condicion': 'Project-dependent', 'clase-condicionD': 'If its condition is met',
    'clase-opcional': 'Optional', 'clase-opcionalD': 'If the team uses it',
    filtrosAria: 'When each file appears', soloAhora: 'Only what a project already has',
    ahoraInicio: 'A project that has just started has {n} of these paths. The example on this page shows {ejemplo}.', ahoraCambio: 'With the first change, a project has {n} of these paths, {nuevas} of them new. The example on this page shows {ejemplo}.',
    esta: 'Already there', nuevo: 'New with the change', falta: 'Not there yet', relacionado: 'Related to the selected one',
    nRutas: '{n} paths', unaRuta: '1 path', nada: 'No path matches.', quitar: 'Clear filters',
    si: 'If {c}.', cuando: 'When it appears', enEjemplo: 'At this point', escribe: 'Who writes it', tipo: 'Record type', campos: 'up to {n} fields', contiene: 'What it contains',
    porque: { siempre: 'Always: the setup leaves it.', trabajo: 'With the work: it appears when a change needs it.', claude: 'Only if the project uses Claude Code.', codex: 'Only if the project uses Codex.', soloCodex: 'Only if the project uses Codex without Claude Code.', opcional: 'It is optional: the model reserves its place and the team decides whether to use it.', sinRemoto: 'Only if the project has no remote repository.' },
    quien: { agent: 'the agent', person: 'a person', tool: 'a tool' },
    enlazaCon: 'Links to', leEnlazan: 'Linked from', veces: '{n} times', sinMuestra: 'The setup always leaves it, but the example on this page does not include it.', sinEnlaces: 'At this point of the example it has no links with other files.',
    abrir: 'See its content and fields', cerrar: 'Close the card', ficha: 'File card', verCambio: 'See it with the first change'
  }
};
