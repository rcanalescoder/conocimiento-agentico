// Las piezas del catálogo que también ayudan con una frase, aunque no hagan directamente lo que pide: el segundo nivel.
// El primero, «Cubre esta frase», son las piezas de cada hilo en bloques.mjs (como mucho tres por frase, o por trozo
// cuando la frase pide dos cosas distintas), con su reparto en reparto.mjs. Estas van en una lista plegada bajo la
// frase, una línea por pieza, sin flechas y sin reparto.
// Clave: «bloque.frase». Valor: { pieza: [línea es, línea en] }, con un tercer elemento 'alternativa' cuando la pieza
// resuelve lo mismo de otra manera. Si la frase tiene varios trozos, un número dice bajo cuál va (1 es el primero). Las líneas salen de la auditoría de las 119 frases
// (docs/propuestas/pagina-arranque/auditoria-codex.md), cuyas citas se comprobaron en catalog/. El generador falla si
// una alta de la auditoría no está en ninguno de los dos niveles, o si está en los dos.
export const AYUDAN = {
  '1.2': {
    'P-007': ['Comprueba una conducta visible con el valor de la especificación.', 'Checks visible behaviour against the specified value.'],
    'P-070': ['Escribe la prueba desde la regla antes de abrir la implementación y pregunta si falta el resultado.', 'Write the test from the rule before opening the implementation and ask about missing outcomes.'],
    'P-105': ['Prohíbe retocar el valor para lograr que pase y exige permiso para cambiar pruebas ratificadas.', 'Forbids adjusting an expected value to pass and requires consent for ratified test edits.'],
    'S-diente': ['Vincula prueba y regla ratificada y provoca un fallo de código para confirmar que lo detecta.', 'Links a test to a ratified rule and introduces a code fault to verify detection.'],
  },
  '1.4': {
    'P-079': ['Señala qué fallo escaparía a cada prueba del inventario.', 'Identifies faults each listed test would miss.'],
    'S-cierre': ['Al cerrar un cambio, identifica lo que queda sin probar y adjunta una muestra.', 'At change closure, list untested effects and attach an example.'],
  },
  '2.2': {
    'P-050': ['Pregunta si la especificación no resuelve la duda y registra la respuesta.', 'Ask about unresolved ambiguities and record the answers.'],
    'P-101': ['Pregunta de una en una, hasta cinco, y propone una opción.', 'Asks up to five questions one at a time and suggests an option.', 'alternativa'],
  },
  '2.3': {
    'P-032': ['Solo si delegas, elige y registra la opción recomendada como pendiente de ratificación.', 'Only if delegated, select and record the recommended option pending ratification.'],
    'P-106': ['Documenta decisiones de diseño relevantes y opciones descartadas.', 'Document significant design decisions and rejected options.'],
  },
  '2.8': {
    'S-mantener-skills': ['Revisa órdenes, conexiones y carpetas, prueba la skill y espera aprobación.', 'Review commands, connections and folders, test the skill and await approval.'],
  },
  '3.1': {
    'S-requisitos': ['Añade términos y avisa si aparecen sinónimos o palabras sin definir.', 'Adds terms and flags synonyms or undefined words.'],
    'P-009': ['Al revisar escenarios, señala sinónimos y usos ausentes del glosario.', 'When reviewing scenarios, flag synonyms and terms absent from the glossary.'],
  },
  '3.2': {
    'S-registrar-intencion': ['Registra texto, autor, fecha y procedencia en la intención.', 'Record wording, author, date and source in the intention.', 2],
  },
  '3.8': {
    'S-registrar-intencion': ['Conserva las palabras de quien pide y registra la procedencia.', 'Preserves the requester’s words and records the source.'],
  },
  '3.9': {
    'S-proponer-cambio': ['Parte de la intención y propone un cambio con motivo y alcance.', 'Starts from the intention and proposes a change with a reason and scope.'],
  },
  '3.10': {
    'P-017': ['Da un fichero a cada requisito y expresa qué debe ocurrir y cuándo.', 'Gives each requirement a file and states what must happen and when.'],
  },
  '3.11': {
    'S-casos-limite': ['Prepara entradas y resultados para los límites de la regla.', 'Prepares inputs and outcomes at rule boundaries.'],
  },
  '3.12': {
    'S-escribir-pruebas': ['Escribe una prueba por caso y ejecútala.', 'Write and run a test for each case.'],
  },
  '3.13': {
    'S-decisiones': ['Documenta el contexto de la decisión y por qué se descartan alternativas.', 'Records the decision context and reasons for rejecting options.'],
  },
  '3.14': {
    'S-contratos-verificables': ['En funciones críticas, formaliza las condiciones que se presuponen y lo que se promete.', 'For critical functions, formalise assumptions and promises.'],
    'P-030': ['Formula lo exigido al llamador y lo que garantiza la función.', 'Specify caller obligations and function guarantees.'],
  },
  '3.15': {
    'P-062': ['Vincula registro, orden, commit y resultado.', 'Links the log, command, commit and result.'],
  },
  '3.16': {
    'S-proponer-cambio': ['Registra quién ratifica los deltas, cuándo y sobre qué revisión.', 'Records who ratifies the deltas, when and on which revision.'],
  },
  '4.2': {
    'P-027': ['Guarda en intentions/ la que abre el cambio y con el cambio las siguientes.', 'Stores the opening request in intentions/ and later ones with the change.', 'alternativa'],
  },
  '4.3': {
    'P-005': ['Propone dominios y señala los casos ambiguos de una lista existente.', 'Proposes domains and flags ambiguous assignments in an existing list.'],
  },
  '4.4': {
    'P-125': ['Enlaza ficheros mediante targets y pruebas mediante una marca junto al requisito.', 'Links files through targets and marks tests beside requirements.', 'alternativa'],
    'S-incorporar-cambio': ['Prepara fichas, incrementa versiones modificadas y comprueba la ratificación.', 'Prepare files, increment changed versions and check ratification.'],
  },
  '4.5': {
    'P-025': ['Propón medidas para expresiones vagas y nombra los límites.', 'Suggest measures for vague wording and name limits.'],
    'P-107': ['Agrupa historias y criterios condicionales en requirements.md.', 'Groups stories and conditional criteria in requirements.md.', 'alternativa'],
  },
  '4.6': {
    'P-029': ['Propón entradas límite y resultados y espera confirmación.', 'Propose boundary inputs and outcomes and wait for confirmation.'],
    'S-escenarios': ['Ofrece escenarios por capacidad con resultados observables.', 'Offers scenarios by capability with observable results.', 'alternativa'],
    'P-028': ['Propón escenarios por regla y recoge dudas.', 'Propose scenarios for each rule and record questions.'],
  },
  '4.8': {
    'P-031': ['Si el diseño contradice una decisión o añade una pieza, detente y documenta la decisión.', 'Stop and document a decision if the design conflicts with an earlier one or adds a component.'],
  },
  '4.10': {
    'P-140': ['Guarda requisito, resultados por caso y responsable. Falla si falta una prueba aprobada en la lista.', 'Stores requirement, results by case and owner. Fails if an approved test is missing from the list.'],
    'P-074': ['Rechaza cambios de prueba o valor sin justificación y aprobación.', 'Reject test or value changes without justification and approval.'],
  },
  '4.11': {
    'P-027': ['Describe y justifica las diferencias con la especificación vigente.', 'Describe and justify changes to the current specification.'],
    'P-116': ['Abre la carpeta con motivo, alcance, diseño, tareas y deltas sin tocar specs/.', 'Starts a folder with rationale, scope, design, tasks and deltas without touching specs/.'],
    'P-117': ['Clasifica deltas por capacidad y añade escenarios.', 'Classify deltas by capability and add scenarios.'],
    'P-121': ['Prepara el archivo en la rama del cambio y confirma su llegada a la principal.', 'Prepare the archive on the change branch and confirm it reaches main.'],
    'P-062': ['Enlaza el registro real con el candidato y su resultado.', 'Link the actual run log to the candidate and result.'],
  },
  '4.12': {
    'S-modelo-dominio': ['Con generador, valida entidades y asociaciones en su formato de entrada.', 'With a generator, validate entities and associations in its input format.', 'alternativa'],
  },
  '4.13': {
    'P-121': ['Verifica que el candidato autorizado y comprobado llegó a la rama principal.', 'Verify that the checked, authorised candidate reached main.'],
    'S-proponer-cambio': ['Trabaja en la carpeta del cambio y deja intacta la especificación.', 'Work in the change folder and leave the specification intact.'],
  },
  '4.14': {
    'P-106': ['Conserva la decisión en su documento y enlázala desde el plan y la tarea.', 'Keep the decision in its own record and link from the plan and task.'],
    'P-122': ['Enlaza decisiones y propuestas relacionadas y avisa si cambian.', 'Link dependent decisions and proposals and flag changes.'],
  },
  '5.1': {
    'S-registrar-intencion': ['Confirma y registra la petición original.', 'Confirm and record the original request.'],
    'S-aclarar': ['Explica las consecuencias de opciones plausibles con ejemplos.', 'Illustrate the consequences of plausible choices.'],
    'P-053': ['Localiza contratos y demás acuerdos y comunica discrepancias.', 'Find contracts and other agreements and report discrepancies.'],
    'S-requisitos': ['Escribe los deltas y pide confirmar la redacción antes de ratificar con los casos.', 'Draft deltas and confirm wording before ratification with cases.'],
    'P-117': ['Incluye un escenario por requisito del delta como mínimo.', 'Include at least one scenario per requirement in the delta.'],
    'P-104': ['Escribe la propuesta aparte y espera la ratificación.', 'Keep the proposal separate and await ratification.'],
    'P-027': ['Registra la petición inicial y describe las diferencias sobre lo vigente.', 'Record the initial request and describe differences from current agreements.'],
    'P-003': ['Busca dudas al cruzar la petición con reglas previas y presenta las opciones juntas.', 'Find questions arising from interactions with existing rules and present options together.'],
    'P-028': ['Redacta escenarios por regla y señala dudas abiertas.', 'Draft scenarios per rule and flag open questions.'],
    'P-144': ['De las cinco situaciones, propón casos para las que se apliquen, con sus resultados, y espera aprobación.', 'Propose cases and outcomes for whichever of the five situations apply and await approval.'],
    'P-122': ['Enlaza decisiones y propuestas de las que depende el cambio y comprueba si variaron.', 'Link decisions and proposals the change depends on and check for revisions.'],
    'S-escenarios': ['Desarrolla el escenario del delta y somételo a ratificación. Si usas tests/*.feature, empieza el nombre de cada escenario con el identificador completo del caso.', 'Develop the delta scenario and submit it for ratification. If you use tests/*.feature, start each scenario name with the full case ID.', 'alternativa'],
  },
  '5.2': {
    'S-casos-limite': ['Guarda la tabla ratificada y pasa a escribir las pruebas.', 'Save the ratified table and move on to writing tests.'],
    'S-diente': ['Escribe la prueba de la regla protegida desde la revisión ratificada, incluso desde un delta.', 'Write the protected test from the ratified revision, even from a delta.'],
    'P-070': ['Deriva la prueba del requisito y pregunta si falta el valor.', 'Derive the test from the requirement and ask about missing values.'],
    'P-007': ['Comprueba el comportamiento visible con valores de la especificación.', 'Test visible behaviour against specified values.'],
  },
  '5.3': {
    'P-017': ['Muestra las pruebas y espera conformidad antes del código.', 'Show the tests and await acceptance before coding.', 1],
    'P-074': ['Rechaza cambios del inventario sin justificar y aprobar la revisión exacta.', 'Reject inventory edits without justification and approval for that revision.', 2],
    'P-037': ['Impide editar pruebas ratificadas y vuelve a comprobar antes del commit.', 'Block edits to ratified tests and check again before committing.', 2],
  },
  '5.4': {
    'P-144': ['Ejecuta los casos aprobados y separa comportamiento ausente, defecto previo y funcionalidad existente.', 'Run approved cases and distinguish missing behaviour, existing defects and existing functionality.'],
  },
  '5.5': {
    'P-144': ['Implementa lo que falta o corrige el defecto previo según la causa.', 'Implement missing behaviour or fix the existing defect according to the cause.'],
    'S-escribir-pruebas': ['Tras comprobar el fallo esperado, escribe el código y repite la batería sin retocar el valor para que pase.', 'After confirming the expected failure, write the code and rerun the suite without adjusting the expectation to pass.'],
  },
  '5.6': {
    'P-140': ['Explica el defecto en el commit y exige aprobación efectiva del responsable en el repositorio.', 'Explain the defect in the commit and require enforced owner approval in the repository.'],
    'P-074': ['Si el acuerdo se mantiene, conserva su versión y documenta el defecto y la aprobación.', 'If the agreement stands, keep its version and record the defect and approval.'],
  },
  '5.8': {
    'P-060': ['Actualiza o cita el cambio ratificado en el candidato.', 'Update or cite the ratified change in the candidate.'],
    'P-043': ['Agrupa requisito y prueba en la misma solicitud y espera revisión sobre el candidato.', 'Group requirement and test in one pull request and await review of the candidate.'],
    'S-proponer-cambio': ['Propón la redacción completa con escenarios y espera ratificación.', 'Propose the full new text with scenarios and await ratification.'],
    'P-121': ['Prepara el candidato con especificación, código, pruebas y expediente tras la ratificación.', 'Prepare the candidate with specification, code, tests and change record after ratification.'],
    'P-140': ['Detecta cambios de resultado sin cambio de requisito y discrepancias con el caso.', 'Detect outcome changes without requirement changes and mismatches with the case.'],
    'P-117': ['Propón el requisito completo modificado y su escenario.', 'Propose the full revised requirement and its scenario.'],
  },
  '6.1': {
    'P-043': ['Rechaza cambios sin autorización en casos o pruebas pese a que pasen.', 'Rejects unauthorised case or test changes even when tests pass.'],
  },
  '6.2': {
    'P-138': ['Instala los controles de edición, terminal y pruebas con su configuración.', 'Install the edit, terminal and test hooks with their configuration.', 1],
    'P-113': ['Pide permiso antes de tocar especificaciones y pruebas ratificadas.', 'Ask before touching specifications and ratified tests.', 1],
  },
  '6.4': {
    'P-139': ['Exige revisión de responsables para configuración y scripts si se activa en la rama.', 'Requires owner review for configuration and scripts when enabled on the branch.'],
    'P-043': ['Ejecuta la versión de confianza al integrar.', 'Run the trusted version at integration.'],
    'P-113': ['Pregunta antes de tocar permisos o configuración de integración continua.', 'Ask before changing permissions or CI configuration.'],
  },
  '7.2': {
    'P-074': ['Exige justificación y aprobación exacta al cambiar la prueba o su resultado.', 'Require justification and exact approval for test or outcome changes.', 2],
    'P-069': ['Identifica reglas sin prueba.', 'Identifies untested rules.', 1],
    'S-diente': ['Busca reglas sin prueba y redacta las que falten.', 'Find untested rules and write missing tests.', 1],
    'P-125': ['Avisa si falta un fichero descrito o una prueba.', 'Warn about missing target files or tests.', 1],
    'P-120': ['Contrasta implementación, deltas y tareas e informa de huecos.', 'Compare implementation, deltas and tasks and report gaps.', 3],
    'S-contrastar': ['Señala requisitos sin implementación ni prueba y código sin requisito.', 'Flags requirements lacking implementation and tests and code without a requirement.', 3],
    'P-011': ['Localiza discrepancias con fichero y línea sin elegir el valor correcto.', 'Locate mismatches by file and line without choosing the correct value.', 3],
    'P-035': ['Vuelve a ejecutar la prueba sobre el candidato a integración.', 'Rerun the test on the integration candidate.', 1],
  },
  '7.18': {
    'P-121': ['Integra el candidato completo solo con autorización y comprobaciones sobre ese commit.', 'Integrate the full candidate only with authorisation and checks on that commit.'],
    'S-incorporar-cambio': ['Exige revisión de la prueba y comprobaciones sobre la misma versión antes de integrar.', 'Require test review and checks on the same version before integration.'],
  },
  '7.22': {
    'P-048': ['Cita el requisito afectado y actualiza la especificación si hace falta.', 'Cite the affected requirement and update the specification if needed.'],
  },
  '7.24': {
    'P-068': ['Instala una comprobación de política e indica cómo exigirla en la rama.', 'Install a policy check and explain how to require it on the branch.'],
  },
  '8.1': {
    'P-068': ['Registra rutas sujetas a revisión y aplica la política al candidato en integración continua.', 'Record paths requiring review and enforce the policy on the candidate in CI.'],
  },
  '8.3': {
    'P-068': ['Haz obligatoria la comprobación de que la aprobación corresponde al candidato.', 'Require a check that approval matches the candidate.'],
  },
  '9.1': {
    'P-015': ['Propone errores verosímiles por regla y dónde introducirlos. No los aplica.', 'Proposes plausible faults per rule and where to introduce them. It does not apply them.', 2],
  },
  '13.1': {
    'P-017': ['Añade las carpetas y el orden de trabajo a AGENTS.md o, si solo usas Claude Code, a CLAUDE.md.', 'Put the folders and workflow in AGENTS.md, or in CLAUDE.md if you only use Claude Code.'],
    'P-055': ['Explica para cada regla la acción, el motivo y sus límites.', 'Give each rule an action, rationale and limits.'],
  },
  '13.3': {
    'H-06': ['Antes de compactar guarda rama, commit, ficheros y tareas en una nota desechable.', 'Before compaction it saves branch, commit, files and tasks in a disposable note.'],
    'H-07': ['Al cerrar guarda una instantánea del trabajo en una nota desechable.', 'At session end it saves a disposable work snapshot.'],
    'P-095': ['Añade al relevo el entorno, el modelo y los intentos de prueba.', 'Add environment, model and test attempts to the handover.'],
  },
  '14.1': {
    'P-089': ['Con poca cuota, usa el modelo económico capaz y trabaja en serie.', 'With low quota, use the cheapest capable model and work serially.', 1],
  },
  '15.2': {
    'S-auditar-agente': ['Revisa si los permisos exigen confirmación para esas acciones.', 'Check whether permissions require confirmation for those actions.'],
    'P-145': ['Deja por escrito cada acción externa para que la ejecute la persona o un programa limitado.', 'Write down each external action for a person or restricted program to perform.', 'alternativa'],
    'S-entregar': ['Espera la decisión de publicación y fecha de la versión.', 'Await the release decision and date.'],
  },
  '15.3': {
    'S-seguridad': ['Verifica que la integración busca secretos y registra controles ausentes.', 'Check that CI scans for secrets and record missing controls.'],
  },
  '16.1': {
    'H-04': ['Avisa del número de casillas abiertas en los cambios sin impedir el cierre.', 'Reports the number of open checkboxes across changes without blocking closure.'],
    'H-05': ['Puede devolver al agente las tareas abiertas del cambio seleccionado en lugar de limitarse a avisar.', 'Can send open tasks for the selected change back to the agent instead of just warning.', 'alternativa'],
    'S-auditar-agente': ['Informa de defensas revisadas, ausencias y puntos sin verificar.', 'Report checked safeguards, omissions and unverified items.'],
    'P-120': ['Señala qué requisitos no tienen implementación ni prueba y qué código queda fuera del encargo.', 'Report requirements lacking implementation and tests and code outside the request.'],
  },
  '16.7': {
    'P-138': ['Demuestra cada hook sobre un fichero de ejemplo.', 'Demonstrate each hook on a sample file.'],
    'P-139': ['Tras activar la protección, demuestra que un cambio de valor espera revisión.', 'After enabling protection, show that a changed value awaits review.'],
  },
  '16.8': {
    'S-cierre': ['Relaciona requisito y código y enlaza el registro de ejecución al cierre.', 'Links requirement and code and links to the execution log at closure.'],
  },
};
