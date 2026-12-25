// Prosa de reglas propia del 3.0: sustituye la que la página heredaba del modelo anterior. Cada frase describe lo que dicen
// method/model.json, su diccionario de presentación, check-names (con forma.mjs y lib.mjs) o el proyecto de ejemplo.
// Cada texto se declara en los dos idiomas; EN30 es el diccionario que usa el traductor de la página.
export const EN30 = {};
const p = (es, en) => { EN30[es] = en; return es; };

// ---------- Reglas de cada tipo, por su identificador en el modelo ----------
export const TIPOS = {
  text: p('Una línea sin saltos. Si es obligatorio, no puede estar vacío ni ser solo espacios.', 'One line with no breaks. When required, it cannot be empty or only spaces.'),
  person: p('El nombre de una persona, nunca el de un agente o un modelo (claude, codex, gpt, agente y similares).', 'The name of a person, never that of an agent or a model (claude, codex, gpt, agent and the like).'),
  date: p('AAAA-MM-DD y una fecha que existe en el calendario.', 'YYYY-MM-DD and a date that exists in the calendar.'),
  integer: p('Número entero sin ceros a la izquierda. El mínimo depende del campo: las versiones empiezan en 1 y algunos recuentos admiten 0.', 'Whole number with no leading zeros. The minimum depends on the field: versions start at 1 and some counts allow 0.'),
  hash: p('Hash completo de un commit de Git: 40 caracteres hexadecimales en minúscula.', 'Full Git commit hash: 40 lowercase hexadecimal characters.'),
  'content-hash': p('`sha256:` y 64 hexadecimales: la huella de los bytes del documento entero, con los valores `ratified-*` vacíos y el `status` normalizado. Las claves no se quitan.', '`sha256:` followed by 64 hexadecimal characters: the fingerprint of the bytes of the whole document, with the `ratified-*` values emptied and `status` normalised. The keys are not removed.'),
  fingerprint: p('`sha256:` seguido de 64 caracteres hexadecimales.', '`sha256:` followed by 64 hexadecimal characters.'),
  'sha256-hex': p('64 caracteres hexadecimales en minúscula, sin el prefijo `sha256:`.', '64 lowercase hexadecimal characters, without the `sha256:` prefix.'),
  path: p('Ruta relativa a la raíz del proyecto, con /, sin ./ ni ..', 'Path relative to the project root, with /, no ./ or ..'),
  id: p('Identificador de la entidad que se indica, con su patrón.', 'Identifier of the stated entity, with its pattern.'),
  list: p('Lista de elementos sin repetidos. En YAML, en bloque; vacía se escribe [].', 'List of items with no repeats. In YAML, block style; an empty one is written [].'),
  enum: p('Uno de los valores que declara el modelo, escrito tal cual.', 'One of the values the model declares, written exactly.'),
  empty: p('La clave se escribe sin valor (clave:) en YAML y con null en JSON. Solo donde el modelo lo admite.', 'The key is written with no value (key:) in YAML and as null in JSON. Only where the model allows it.'),
  object: p('Objeto con las claves que fija el modelo, en su orden.', 'Object with the keys the model sets, in its order.'),
  location: p('ruta:línea (src/cola.py:31), ruta#nombre o ruta. La línea es un entero desde 1.', 'path:line (src/queue.py:31), path#name or path. The line is a whole number from 1.'),
  references: p('Identificadores o ubicaciones separados por comas; - si no afecta a nada.', 'Identifiers or locations separated by commas; - if it affects nothing.'),
  entries: p('k=v;… con k identificador de término y v un decimal; - si no hay entradas.', 'k=v;… with k a term identifier and v a decimal; - when there are no entries.'),
  values: p('NOMBRE=v;… con NOMBRE un identificador del código y v un decimal. Vacío si no hay.', 'NAME=v;… with NAME a code identifier and v a decimal. Empty when there are none.'),
  expression: p('Cálculo de un término: decimales, identificadores de término entre corchetes, + - * / y paréntesis, como [celsius-temperature] * 9 / 5 + 32. No hay funciones.', 'Calculation of a term: decimals, term identifiers in square brackets, + - * / and parentheses, as in [celsius-temperature] * 9 / 5 + 32. There are no functions.'),
  decimal: p('Decimal exacto, con coma en castellano y punto en inglés, sin exponente ni separador de millares.', 'Exact decimal, with a comma in Spanish and a point in English, with no exponent and no thousands separator.'),
  section: p('Texto Markdown bajo un título de apartado fijo.', 'Markdown text under a fixed section heading.'),
  table: p('Tabla Markdown con las columnas que fija el modelo.', 'Markdown table with the columns the model sets.'),
  any: p('El modelo no fija el tipo de este valor.', 'The model does not set the type of this value.')
};

// ---------- Cómo se escribe cada formato ----------
export const CODIFICACIONES = {
  ficha: [
    p('Markdown. Primera línea ---; cabecera YAML; línea ---; una línea en blanco; título # en la forma que fija la entidad; apartados ## con los títulos fijos de la entidad, en su orden.', 'Markdown. First line ---; YAML header; a --- line; one blank line; a # title in the form the entity sets; ## sections with the fixed headings of the entity, in their order.'),
    p('Las claves de la cabecera van en el orden del modelo. Algunas se pueden omitir, como `origin` en una propuesta o las de ámbito de una decisión; las demás se escriben siempre, aunque queden vacías. La cabecera no lleva comentarios.', 'Header keys follow the order of the model. Some may be left out, such as `origin` in a proposal or the scope keys of a decision; the rest are always written, even when empty. The header carries no comments.'),
    p('Los apartados se reconocen por su título en el idioma del proyecto; un apartado que queda vacío conserva su título.', 'Sections are recognised by their heading in the language of the project; an empty section keeps its heading.')
  ],
  tabla: [p('Tabla Markdown: fila de títulos idéntica a la del modelo en el idioma del proyecto, fila separadora y una fila por elemento. Una celda no lleva saltos de línea ni el carácter |. Una celda opcional sin valor queda vacía.', 'Markdown table: a heading row identical to that of the model in the language of the project, a separator row and one row per item. A cell has no line breaks and no | character. An optional cell with no value stays empty.')],
  listaYaml: [p('Cada entrada de la lista YAML lleva las claves en el orden del modelo. La plantilla incluye una entrada para rellenar. Si todavía no hay casos, deja el inventario solo con comentarios iniciales. El comprobador rechaza `[]`.', 'Use a YAML list with the keys in model order. The template includes one entry to fill in. If there are no cases yet, leave just the initial comments. The checker rejects `[]`.')],
  listaDeTareas: [p('Una tarea por línea: `- [ ] N. Título` o `- [x] N. Título`, con la lista opcional de requisitos entre paréntesis al final. N es un número desde 1.', 'One task per line: `- [ ] N. Title` or `- [x] N. Title`, with an optional list of requirements in parentheses at the end. N is a number from 1.')],
  json: [
    p('JSON con dos espacios de sangría y las claves del modelo; una clave desconocida o repetida es un error.', 'JSON indented with two spaces and using the keys of the model; an unknown or repeated key is an error.'),
    p('Son JSON `agent-knowledge.json`, `execution.json` de un cambio, la entrega `docs/deliveries/{id}.json`, el plano de carpetas `contracts/structure.json` y el contrato de una pieza en `contracts/pieces/`.', '`agent-knowledge.json`, the `execution.json` of a change, the delivery `docs/deliveries/{id}.json`, the folder map `contracts/structure.json` and the contract of a piece in `contracts/pieces/` are JSON.')
  ],
  documento: [p('Markdown libre que empieza por su título #. Si la entidad fija apartados, están con esos títulos y en ese orden.', 'Free Markdown that starts with its # title. When the entity sets sections, they appear with those headings and in that order.')],
  fichero: [p('Todo fichero de texto del modelo está en UTF-8 sin BOM, con saltos de línea LF, sin espacios al final de las líneas y con un solo salto de línea al final.', 'Every text file of the model is UTF-8 without BOM, with LF line endings, no trailing spaces and a single newline at the end.')],
  bloques: [p('Entre dos bloques (título, párrafo, grupo de líneas, tabla o título de apartado) hay una línea en blanco; no se dejan dos seguidas. Al final del fichero no hay línea en blanco.', 'Between two blocks (title, paragraph, group of lines, table or section heading) there is one blank line; never two in a row. There is no blank line at the end of the file.')],
  respuesta: [p('Markdown con los apartados de `change-summary` (preparado, sin preparar, sin seguimiento y riesgos), cada uno con su tabla. Se entrega en la conversación y no es un fichero. Con un contrato de canal `both`, la primera línea es la ruta del fichero y siguen los recuentos por tipo de hallazgo, en el orden de `output.finding-types`.', 'Markdown with the sections of `change-summary` (staged, unstaged, untracked and risks), each with its table. It is delivered in the conversation and is not a file. With a `both` channel contract, the first line is the path of the file, followed by the counts per finding type, in the order of `output.finding-types`.')]
};

// ---------- Reglas de cada entidad (sustituyen a las heredadas) ----------
const CADA_FIRMA = p('La persona decide y autoriza la ratificación; la herramienta escribe los cuatro campos `ratified-*`, huella incluida. Cada documento lleva su propia firma.', 'The person decides and authorises the ratification; the tool writes the four `ratified-*` fields, fingerprint included. Each document carries its own signature.');
export const ENTIDADES = {
  purpose: [CADA_FIRMA],
  intention: [
    p('La petición inicial del catálogo no es una intención: queda registrada en agent-knowledge.json.', 'The initial catalogue prompt is not an intention: it is recorded in agent-knowledge.json.'),
    p('Una propuesta o un requisito `ratified` solo pueden citar intenciones `ratified`.', 'A `ratified` proposal or requirement can cite only `ratified` intentions.'),
    CADA_FIRMA
  ],
  capability: [p('Agrupa los requisitos de un tema. Una capacidad sin requisitos no existe como carpeta.', 'Groups the requirements of one topic. A capability with no requirements does not exist as a folder.')],
  requirement: [
    p('Tras el título, un párrafo con la regla. Como pauta de redacción, «Cuando <disparador>, el sistema DEBERÁ <respuesta observable>.», con un solo DEBERÁ; check-names no comprueba esa palabra.', 'After the title, a paragraph with the rule. As a writing guideline, «When <trigger>, the system SHALL <observable response>.», with a single SHALL; check-names does not check that word.'),
    p('Un requisito `ratified` necesita su fichero de casos `ratified`, con `requirement-version` igual a su `version`, y una entrada del inventario por cada caso, salvo que una exención de pruebas válida lo dispense. Sus decisiones citadas tienen que estar ratificadas.', 'A `ratified` requirement needs its case file `ratified`, with `requirement-version` equal to its `version`, and an inventory entry for each case, unless a valid test exemption excuses it. The decisions it cites must be ratified.'),
    p('Si está `proposed`, no necesita pruebas ni exención.', 'While `proposed`, it needs neither tests nor an exemption.'),
    p('Modificar el contenido cubierto por la huella, incluido `is-implemented-by`, exige una versión nueva y otra ratificación. Los valores de la firma se excluyen del cálculo.', 'Changes to the content covered by the hash, including `is-implemented-by`, require a new version and fresh ratification. Signature values are excluded from the calculation.')
  ],
  'case-set': [
    p('Cada identificador de caso lleva el prefijo de su requisito y no se repite; un número retirado no se reutiliza.', 'Each case identifier carries the prefix of its requirement and is not repeated; a retired number is not reused.'),
    p('El `status` del fichero de casos es el de su requisito, y solo pasa a `deprecated` junto con él.', 'The `status` of the case file is that of its requirement, and it becomes `deprecated` only together with it.'),
    p('Hoy check-names solo admite el tipo de caso `value`; un caso de tipo `rule` se rechaza.', 'Today check-names accepts only the case kind `value`; a case of kind `rule` is rejected.')
  ],
  glossary: [p('Un párrafo de introducción y un apartado ## por contexto, cada uno con su tabla. El ejemplo tiene un solo contexto.', 'An introductory paragraph and one ## section per context, each with its table. The example has a single context.')],
  decision: [
    p('Una decisión `ratified` no se modifica: se sustituye por otra, y la antigua apunta a ella con `replaced-by`.', 'A `ratified` decision is not modified: another one replaces it, and the old one points to it with `replaced-by`.'),
    p('Los requisitos que la citan se calculan desde `is-governed-by`; no se repiten aquí.', 'The requirements that cite it are computed from `is-governed-by`; they are not repeated here.'),
    p('El fichero se llama como su identificador: adr/ADR-001.md.', 'The file is named after its identifier: adr/ADR-001.md.')
  ],
  'decision-exception': [p('Permite apartarse de una decisión durante un tiempo. Vive en adr/exceptions/; pasada la fecha de `expires-at` deja de valer (`expired`).', 'It allows a departure from a decision for a time. It lives in adr/exceptions/; after the `expires-at` date it no longer applies (`expired`).')],
  change: [
    p('Un mismo nombre no puede estar abierto y archivado a la vez, y `archive`, `templates` y `new` están reservados.', 'The same name cannot be open and archived at once, and `archive`, `templates` and `new` are reserved.'),
    p('Mientras se estudia el cambio, basta con `observed.md` o una petición `external-action-{action}.md`. Al crear cualquiera de los cuatro documentos de trabajo hay que reunir `proposal.md`, `deltas.md`, `plan.md` y `tasks.md`. Al archivar se exige `closing.md`.', 'While the change is under consideration, `observed.md` or a request named `external-action-{action}.md` is enough. Once you create any working document, include all four files (`proposal.md`, `deltas.md`, `plan.md` and `tasks.md`). Archiving requires `closing.md`.'),
    p('El ejemplo incluye `execution.json`. Actualmente `check-names` también acepta el cambio integrado si se retira ese fichero.', 'The example includes `execution.json`. The current checker also accepts the integrated change if you remove that file.')
  ],
  closing: [
    p('La cabecera recoge el commit, la orden de pruebas, su resultado y el entorno; la tabla de resultados, una fila por caso y prueba.', 'The header records the commit, the test command, its result and the environment; the results table, one row per case and test.'),
    p('Con `outcome: integrated`, `test-result` es `passed`; con `outcome: abandoned` el registro puede quedar vacío si no se ejecutaron pruebas.', 'With `outcome: integrated`, `test-result` is `passed`; with `outcome: abandoned` the record may stay empty when no tests were run.'),
    p('Si alguna fila de la tabla es `failed`, `test-result` es `failed`.', 'If any row of the table is `failed`, `test-result` is `failed`.')
  ],
  test: [
    p('La prueba protegida de un requisito es tests/protected/{requirement}.mjs. check-names lee sus llamadas `test(...)` activas cuyo título empieza por el identificador del caso, como FR-001-C01.', 'The protected test of a requirement is tests/protected/{requirement}.mjs. check-names reads its active `test(...)` calls whose title starts with the case identifier, such as FR-001-C01.'),
    p('Lo comentado, `test.skip` y `test.todo` no cuentan. El comprobador lee la aserción sin ejecutar la prueba. Si un valor difiere del caso, da un error. Si no puede leer la entrada o el resultado, avisa de qué falta por comprobar.', 'Commented code, `test.skip` and `test.todo` do not count. The checker reads the assertion without running the test. A value that differs from the case is an error. If it cannot read the input or the expected result, it warns you which value still needs checking.')
  ],
  'protected-test-entry': [
    p('Empieza el inventario con un comentario. Añade una entrada por caso. Dos entradas pueden usar el mismo fichero de prueba.', 'Start the inventory with a comment. Add one entry per case. Two entries may use the same test file.'),
    p('`requirement` coincide con el prefijo de `case`, `value` con el resultado esperado del caso y `version` con la del requisito.', '`requirement` matches the prefix of `case`, `value` the expected result of the case and `version` that of the requirement.'),
    p('Las claves del fichero van en inglés en los dos idiomas.', 'The keys of the file are in English in both languages.')
  ],
  contract: [p('Los contratos de `contracts/` siguen su formato estándar (JSON Schema, OpenAPI…). El plano de carpetas tiene su propia ficha en `contracts/structure.json` y los contratos de piezas van en `contracts/pieces/`.', 'Contracts under `contracts/` follow their standard format (JSON Schema, OpenAPI…). The folder map has its own entry at `contracts/structure.json` and piece contracts go in `contracts/pieces/`.')],
  'agent-knowledge': [p('`pieces` registra la petición inicial usada y cada pieza copiada al proyecto, con su huella. Si hay `AGENTS.md` y `CLAUDE.md`, registra cada skill una vez en `.agents/skills/` y cada hook en su ruta de instalación.', '`pieces` records the initial prompt used and each piece copied into the project, with its fingerprint. When both `AGENTS.md` and `CLAUDE.md` exist, record each skill once under `.agents/skills/` and each hook at its installation path.')],
  'folder-note': [p('En `README.md`, escribe la ruta de la carpeta como título (por ejemplo, `# specs`), deja una línea en blanco y añade una línea que explique qué guarda.', 'In `README.md`, use the folder path as the heading (for example, `# specs`), leave a blank line and add one line explaining what the folder contains.')],
  execution: [
    p('Registro de las pasadas de pruebas de un cambio. Lo escribe el programa de pruebas del proyecto, no el agente.', 'Record of the test runs of a change. The test program of the project writes it, not the agent.'),
    p('Solo una pasada sobre el árbol integrado (`integrated-tree`) acredita un resultado; las de otro árbol se avisan y no cuentan.', 'Only a run on the integrated tree (`integrated-tree`) accredits a result; runs on another tree raise a warning and do not count.')
  ],
  delivery: [
    p('Recoge lo que viaja junto hacia la rama principal: los commits, los cambios (`changes`), los ficheros con su dueño, los controles y las aprobaciones. La escribe el programa de integración.', 'It gathers what travels together to the main branch: the commits, the changes (`changes`), the files with their owner, the controls and the approvals. The integration program writes it.'),
    p('Lleva los cinco controles base. Cada uno termina en `pass`, `fail` o `skipped` con motivo, y los obligatorios no pueden fallar.', 'It carries the five base controls. Each ends in `pass`, `fail` or `skipped` with a reason, and required ones cannot fail.'),
    p('Cada dueño de los ficheros afectados aprueba la entrega sobre el commit comprobado.', 'Each owner of the affected files approves the delivery on the checked commit.')
  ],
  review: [p('Ficheros `docs/reviews/REV-NNNN.md`. Una revisión se resuelve contra su `base-commit`, no contra el árbol actual.', 'Files `docs/reviews/REV-NNNN.md`. A review is resolved against its `base-commit`, not against the current tree.')],
  observation: [p('Vive en `observed.md`, dentro de un cambio. Se queda en `proposed`: una observación no se ratifica.', 'It lives in `observed.md`, inside a change. It stays `proposed`: an observation is not ratified.')],
  'term-mappings': [p('Documento `docs/term-mappings.md` con parejas de términos; sus identificadores Pnn son locales al fichero y la columna de hallazgo es -. Son propuestas: no se ratifican.', 'Document `docs/term-mappings.md` with pairs of terms; their Pnn identifiers are local to the file and the finding column is -. They are proposals: they are not ratified.')],
  'change-summary': [p('Lo que un agente dice en la conversación sobre la copia de trabajo. No es un fichero.', 'What an agent says in the conversation about the working copy. It is not a file.')],
  'piece-contract': [p('Fichero `contracts/pieces/{piece}.json` en formato `piece-contract/1`. Sus reglas solo se aplican si está instalado; sin contrato, una revisión es válida con las reglas comunes.', 'File `contracts/pieces/{piece}.json` in `piece-contract/1` format. Its rules apply only when it is installed; without a contract, a review is valid under the common rules.')],
  experiment: [
    p('Cada experimento tiene su carpeta `docs/experiments/EXP-NNNN/` con su ficha (`sheet.md`) y su material.', 'Each experiment has its folder `docs/experiments/EXP-NNNN/` with its sheet (`sheet.md`) and its material.'),
    p('Con `status: done` son obligatorios `material` y `material-sha256`. Si la huella no coincide o el material no está, check-names avisa.', 'With `status: done`, `material` and `material-sha256` are required. If the fingerprint does not match or the material is missing, check-names warns.')
  ]
};

export const GLOSARIO = {
  parrafoRegla: p('Es el párrafo de introducción de la plantilla, entre el título y el primer contexto; check-names no exige su texto.', 'This is the introductory paragraph of the template, between the title and the first context; check-names does not require its wording.'),
  retirada: p('El significado de un término `deprecated` empieza por «Retirado: <motivo>.» (en inglés, «Retired: <reason>.»). El término no lleva firma propia: la firma es la del glosario.', 'The meaning of a `deprecated` term starts with «Retired: <reason>.» (in Spanish, «Retirado: <motivo>.»). The term carries no signature of its own: the signature is that of the glossary.')
};

export const IDENTIDAD = {
  reglas: [
    p('Los identificadores FR, NFR, SEC, INT, ADR, C, REV y OBS se dan con la cuenta de `sequences`; los casos, por requisito.', 'FR, NFR, SEC, INT, ADR, C, REV and OBS identifiers are given from the count in `sequences`; cases, per requirement.'),
    p('Renombrar un requisito, una decisión o un término no cambia su identificador.', 'Renaming a requirement, a decision or a term does not change its identifier.'),
    p('El identificador del fichero y el de su cabecera coinciden.', 'The identifier in the file name and the one in its header match.'),
    p('Los hallazgos, preguntas y parejas de una revisión, una observación o las correspondencias tienen identificadores locales, sin cuenta.', 'Findings, questions and pairs in a review, an observation or the term mappings have local identifiers, with no count.')
  ],
  termino: p('El identificador sigue la gramática de nombres y no cambia. En `uses-terms` va sin cualificar. La cita de un vocabulario externo (contexto:nombre) todavía no se admite en la celda Identificador. Evitar sinónimos repetidos es una pauta para el agente; check-names no lo comprueba.', 'The identifier follows the name grammar and does not change. In `uses-terms` it is unqualified. A citation of an external vocabulary (context:name) is not yet accepted in the Identifier cell. Avoiding repeated synonyms is a guideline for the agent; check-names does not check it.'),
  cita: p('Una decisión se cita como ADR-001 (local), project:ADR-001 (también se resuelve en el proyecto), corporate:ADR-0003 o profile/frontend:ADR-0012 (de estas dos solo se comprueba la forma).', 'A decision is cited as ADR-001 (local), project:ADR-001 (also resolved in the project), corporate:ADR-0003 or profile/frontend:ADR-0012 (for these two only the form is checked).'),
  ambito: p('check-names lee el modelo de method/model.json (o el que se indique con `--model`) y toma el idioma de `--lang` o, si no se da, del sufijo -en de la carpeta.', 'check-names reads the model from method/model.json (or the one given with `--model`) and takes the language from `--lang` or, when not given, from the -en suffix of the folder.')
};

export const ESTADOS = {
  ratificacion: p('`ratified-by` es la persona, `ratified-at` la fecha, `ratified-commit` el commit con lo que aprobó y `ratified-content` la huella del documento. La persona decide y autoriza; la herramienta de ratificación escribe los campos. Incluso sin Git, `check-names` compara la huella con el contenido local. Con el historial de Git puede verificar además el commit y el documento que se aprobó. Cambiar el contenido ratificado, aunque sea una errata, pide versión nueva y ratificación nueva.', '`ratified-by` is the person, `ratified-at` the date, `ratified-commit` the commit holding what they approved and `ratified-content` the fingerprint of the document. The person decides and authorises; the ratification tool writes the fields. Even without Git, `check-names` compares the hash with the local content. With Git history, it can also verify the commit and the approved document. Changing ratified content, even a typo, calls for a new version and a new ratification.'),
  firmas: p('Los cuatro campos `ratified-*` van juntos: vacíos si `status` es `proposed`, llenos si es `ratified`; en `deprecated`, llenos si estuvo ratificado. Una firma retirada no se reutiliza.', 'The four `ratified-*` fields go together: empty when `status` is `proposed`, filled when it is `ratified`; in `deprecated`, filled if it had been ratified. A withdrawn signature is not reused.'),
  devolucion: p('ratified → proposed. Lo ratificado se modifica con un cambio que sube `version` y se vuelve a ratificar; la única excepción es la migración que retira firmas, que queda registrada en `migration/firmas-retiradas.json`.', 'ratified → proposed. Ratified content is modified through a change that raises `version` and is ratified again; the only exception is a migration that withdraws signatures, which is recorded in `migration/firmas-retiradas.json`.'),
  agente: p('El agente no ratifica ni retira por su cuenta: lo decide la persona.', 'The agent does not ratify or retire on its own: the person decides.'),
  otros: p('Cada ficha lleva su propio `ratified-commit`; pueden coincidir. No todas las entidades usan estos tres estados: una excepción puede quedar `expired`, una observación se queda en `proposed`, un experimento es `planned`, `done` o `abandoned`, y el propósito, las intenciones y las propuestas no se retiran.', 'Each record carries its own `ratified-commit`; they may coincide. Not every entity uses these three states: an exception may become `expired`, an observation stays `proposed`, an experiment is `planned`, `done` or `abandoned`, and the purpose, intentions and proposals are not retired.')
};

export const ARRANQUE = {
  nota: p('El árbol ilustra cómo se organiza el conversor con las plantillas del modelo 3.0. El contenido de tu proyecto dependerá de lo que acuerdes con el agente. Sin Git, check-names da por buena una carpeta con intentions/purpose.md, docs/glossary.md y tests/protected-tests.yaml; que salga con 0 no quiere decir que la preparación esté completa.', 'The tree shows how the converter uses the model 3.0 templates. The contents of your project depend on what you agree with the agent. Without Git, check-names passes a folder holding intentions/purpose.md, docs/glossary.md and tests/protected-tests.yaml; exiting with 0 does not mean the preparation is complete.'),
  quienLoMira: p('check-names comprueba la forma de lo que encuentra; no distingue el momento del arranque.', 'check-names checks the form of what it finds; it does not tell the start of the project apart from any other moment.'),
  forma: p('La orden es `node tools/check-names.mjs <proyecto> [--lang es|en] [--date AAAA-MM-DD]`.', 'The command is `node tools/check-names.mjs <project> [--lang es|en] [--date YYYY-MM-DD]`.'),
  comprobacion: p('Sale con 0 si no hay errores, con 1 si hay alguno y con 2 si no ha podido completar la comprobación; los avisos no cambian la salida.', 'It exits with 0 when there are no errors, 1 when there is any and 2 when it could not complete the check; warnings do not change the exit code.'),
  carpetas: p('En las carpetas del modelo van los ficheros que este declara y su nota: una nota suelta, por ejemplo en docs/, puede dar un error. La carpeta de cada cambio admite además ficheros de trabajo.', 'The folders of the model hold the files it declares and their note: a loose note, for instance under docs/, can raise an error. The folder of each change also accepts working files.')
};

export const IDIOMAS30 = {
  regla: p('Los nombres de fichero y de clave van siempre en inglés. El idioma del proyecto decide la prosa y los títulos de apartados y de columnas.', 'File and key names are always in English. The language of the project sets the prose and the headings of sections and columns.'),
  copias: p('model.json es el mismo fichero en los dos idiomas. Las plantillas existen en castellano y en inglés.', 'model.json is the same file in both languages. The templates exist in Spanish and in English.')
};

export const comprobadorNota = (sembrados) => p(`check-names es un programa que se ejecuta con Node sobre la carpeta del proyecto. El piloto lo prueba con ${sembrados} casos de errores sembrados; la publicación de la batería de conformidad y una validación independiente están pendientes.`, `check-names is a program run with Node on the project folder. The pilot tests it with ${sembrados} planted-error cases; the conformance test suite has yet to be published and independent validation is still pending.`);

export const CALCULADAS = {
  'has-case': p('Los casos cuyo identificador pertenece a este requisito (`is-case-of`).', 'The cases whose identifier belongs to this requirement (`is-case-of`).'),
  'has-case → is-cited-by-test': p('Las pruebas que citan el identificador de alguno de sus casos. No hay una relación directa entre requisito y prueba.', 'The tests that cite the identifier of one of its cases. There is no direct relationship between requirement and test.'),
  'is-protected-by': p('Las entradas del inventario que protegen este requisito.', 'The inventory entries that protect this requirement.')
};

export const AMBITO = { requirement: p('por requisito', 'per requirement') };
