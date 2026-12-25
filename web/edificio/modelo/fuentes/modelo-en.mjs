// Versión inglesa (británica) de los textos de modelo.json que enseña la página. Se busca por el texto castellano exacto:
// si el modelo cambia una regla, el generador avisa de que falta su traducción y la enseña en castellano hasta que se añada aquí.
export const EN = {
  'existe changes/{name}/': '`changes/{name}/` exists', 'existe changes/archive/{name}/': '`changes/archive/{name}/` exists',
  "salvo si estuvo ratified":
    "unless it was ever ratified",
  "La persona ratifica el propósito a la vez que la primera propuesta de cambio, con la misma firma (como las intenciones que cita esa propuesta).":
    "The person ratifies the purpose together with the first change proposal, with the same signature (like the intentions that proposal cites).",
  "el agente o una persona":
    "the agent or a person",
  "la persona":
    "the person",
  "ratified → proposed. Lo ratificado se modifica con un cambio que sube version y se vuelve a ratificar.":
    "ratified → proposed. Something ratified is modified through a change that raises version and is ratified again.",
  "El agente no escribe ratified ni deprecated por su cuenta.":
    "The agent never writes ratified or deprecated on its own.",
  "si no hay ticket":
    "if there is no ticket",
  "El título es un resumen corto que escribe el agente; es contenido. La petición va en su apartado como párrafos sin comillas ni cita, exactamente con las palabras de la persona.":
    "The title is a short summary written by the agent; it is content. The request goes in its section as paragraphs, without quotation marks or block quotes, in exactly the person's words.",
  "Las palabras de la persona tal como llegaron, sin resumir ni corregir.":
    "The person's words as they arrived, not summarised or corrected.",
  "La petición inicial del catálogo no es una intención: queda en conocimiento-agentico.json. INT-0001 es la descripción de la aplicación que la persona da durante el arranque; el arranque no termina sin ella.":
    "The catalogue's initial prompt is not an intention: it stays in conocimiento-agentico.json. INT-0001 is the description of the application that the person gives during setup; setup does not finish without it.",
  "La persona ratifica una intención a la vez que la primera propuesta de cambio que la cita, con la misma firma. Una propuesta ratified y un requisito ratified solo pueden citar intenciones ratified (enlace/estado).":
    "The person ratifies an intention together with the first change proposal that cites it, with the same signature. A ratified proposal and a ratified requirement may only cite ratified intentions (enlace/estado).",
  "Agrupa los requisitos de un tema. Una capacidad sin requisitos no existe como carpeta.":
    "Groups the requirements on one topic. A capability with no requirements does not exist as a folder.",
  "Empieza en 1 y sube con cada modificación ratificada.":
    "Starts at 1 and goes up with each ratified modification.",
  "Igual al nombre de su carpeta.":
    "Same as the name of its folder.",
  "Valores concretos que promete el requisito (un tope, un umbral, un precio), para que el visor y las verjas comparen la ficha con sus casos, sus pruebas protegidas y su código. Sin valores vigilados se escribe []. Cada mapa lleva todas sus claves en este orden. Cambiar cualquiera de ellos es una versión nueva del requisito y exige ratificarla. Que el código tenga ese valor no lo comprueba comprobar-modelo, sino la verja de código.":
    "Concrete values the requirement promises (a cap, a threshold, a price), so that the viewer and the gates can compare the record with its cases, its protected tests and its code. With no watched values, write []. Each map carries all its keys in this order. Changing any of them is a new version of the requirement and must be ratified. Whether the code holds that value is checked by the code gate, not by check-model.",
  "Cumple identidad.nombres.patron y es única dentro del requisito.":
    "Follows identidad.nombres.patron and is unique within the requirement.",
  "si no tiene unidad":
    "if it has no unit",
  "Aparece literalmente, como subcadena y sin conversión numérica, en el cuerpo Markdown posterior al título.":
    "Appears literally, as a substring and without numeric conversion, in the Markdown body after the title.",
  "si no hay constante":
    "if there is no constant",
  "Ruta de fichero seguida de # y un nombre no vacío, sin espacios ni otro #. La ruta está en relations.implemented_by.":
    "A file path followed by # and a non-empty name, with no spaces and no other #. The path is in relations.implemented_by.",
  "Ficheros de código, no pruebas ni fichas.":
    "Code files, not tests or records.",
  "salvo que la persona exima de prueba un requisito ratified":
    "unless the person exempts a ratified requirement from testing",
  "La única forma de dejar un requisito ratificado sin prueba. La pone la persona; comprobar la lista en cada ejecución (P-142).":
    "The only way to leave a ratified requirement without a test. The person sets it; check lists it on every run (P-142).",
  "salvo si status es deprecated":
    "unless status is deprecated",
  "salvo si status es deprecated y estuvo ratified":
    "unless status is deprecated and it was ever ratified",
  "cases/{id}.md o cases/{id}.json":
    "cases/{id}.md or cases/{id}.json",
  "las pruebas cuyo texto nombra alguno de sus casos":
    "the tests whose text names any of its cases",
  "las entradas de tests/dientes.yaml con requisito igual a su id":
    "the entries in tests/teeth.yaml whose requirement equals its id",
  "Tras el título, un párrafo con la regla que contiene exactamente una vez DEBERÁ (en: SHALL). La forma «Cuando <disparador>, el sistema DEBERÁ <respuesta observable>.» es la pauta; el comprobador solo mira esa palabra, de modo que una ficha tiene una sola regla.":
    "After the title, a paragraph with the rule, containing SHALL exactly once (es: DEBERÁ). The form “When <trigger>, the system SHALL <observable response>.” is the pattern; the checker only looks at that word, so a record holds a single rule.",
  "Si está ratified, su fichero de casos está ratified con requirement_version igual a su version, y cada caso tiene al menos una prueba que lo nombra, salvo que tenga una test_exemption que dispense (bien formada, de la versión del requisito y vigente en la fecha de referencia) (caso/sin-prueba).":
    "If it is ratified, its cases file is ratified with requirement_version equal to its version, and every case has at least one test that names it, unless it has a test_exemption that exempts (well formed, for the requirement's version and valid on the reference date) (caso/sin-prueba).",
  "Si está proposed, no necesita pruebas ni exención.":
    "If it is proposed, it needs neither tests nor an exemption.",
  "implemented_by se puede editar sin volver a ratificar; el resto de la ficha, no.":
    "implemented_by can be edited without ratifying again; the rest of the record cannot.",
  "en un requisito, un cambio que lo lleva en Eliminados; en una decisión, otra que la sustituye; en un término, en el glosario":
    "for a requirement, a change that lists it under Removed; for a decision, another that replaces it; for a term, in the glossary",
  "deprecated → cualquier otro. Lo retirado no vuelve; se crea algo nuevo.":
    "deprecated → anything else. What is retired does not come back; something new is created.",
  "Igual al nombre del fichero.":
    "Same as the file name.",
  "La versión del requisito a la que corresponden.":
    "The version of the requirement they belong to.",
  "value: un ejemplo con valor esperado; rule: una regla que se cumple siempre. Los valores son los mismos en los dos idiomas.":
    "value: an example with an expected value; rule: a rule that always holds. The values are the same in both languages.",
  "Observable: un valor, un mensaje o un estado que una prueba puede comparar.":
    "Observable: a value, a message or a state that a test can compare.",
  "al menos una prueba lee los casos como datos; ninguna prueba lee la tabla Markdown":
    "at least one test reads the cases as data; no test reads the Markdown table",
  "Si existe el .json no existe el .md, y al revés. Objeto con las claves de la cabecera en la raíz, en su orden, y un array cases con un objeto por caso cuyas claves son las anclas id, kind, input, expected, settles; una celda vacía es null. Todos los valores de cada caso son cadenas JSON, como el tipo texto de la tabla; null solo en settles.":
    "If the .json exists the .md does not, and vice versa. An object with the header keys at the root, in their order, and a cases array with one object per case whose keys are the anchors id, kind, input, expected, settles; an empty cell is null. Every value of each case is a JSON string, like the text type in the table; null only in settles.",
  "Cada identificador lleva el prefijo de su requisito; en orden creciente, sin repetidos; se admiten huecos porque un caso retirado desaparece en la versión siguiente y su número no se reutiliza.":
    "Each identifier carries its requirement's prefix; in increasing order, without repeats; gaps are allowed because a retired case disappears in the next version and its number is never reused.",
  "Un fichero de casos solo pasa a deprecated junto con su requisito; no lleva campos de retirada propios.":
    "A cases file only becomes deprecated together with its requirement; it has no retirement fields of its own.",
  "Un requisito ratificado sin al menos un caso no está aceptado (modelo común, regla 3).":
    "A ratified requirement without at least one case is not accepted (modelo común, regla 3).",
  "El status del fichero de casos es igual al de su requisito (casos/estado).":
    "The status of the cases file equals that of its requirement (casos/estado).",
  "si ningún término se ha ratificado todavía":
    "if no term has been ratified yet",
  "La última ratificación. Un término ratified tiene que estar igual en ratified_commit.":
    "The latest ratification. A ratified term must be identical in ratified_commit.",
  "Separados por comas.":
    "Comma-separated.",
  "Separadas por comas. La columna está siempre; la celda queda vacía si no hay ninguna.":
    "Comma-separated. The column is always there; the cell stays empty if there are none.",
  "Los dos párrafos, literales y separados por una línea en blanco, entre el título y el primer contexto. El comprobador los compara tal cual.":
    "The two paragraphs, verbatim and separated by a blank line, between the title and the first context. The checker compares them exactly.",
  "Un término deprecated empieza su Significado por «Retirado: <motivo>.» (en: «Retired: <reason>.»). Un término no lleva campos de retirada propios: la firma es la del glosario.":
    "A deprecated term starts its Meaning with “Retired: <reason>.” (es: «Retirado: <motivo>.»). A term has no retirement fields of its own: the signature is the glossary's.",
  "Los dos párrafos de parrafo y un apartado ## por contexto. El arranque deja un solo contexto, ## general, con la tabla aunque no tenga filas.":
    "The two paragraphs from parrafo and one ## section per context. Setup leaves a single context, ## general, with its table even if it has no rows.",
  "ADR- y el número del nombre del fichero.":
    "ADR- and the number in the file name.",
  "La prueba o la regla que la vigila, con su ruta. Lo lee H-09 por su ancla.":
    "The test or rule that guards it, with its path. H-09 reads it by its anchor.",
  "Una decisión ratified no se modifica; se sustituye por otra con replaced_by.":
    "A ratified decision is not modified; it is replaced by another one with replaced_by.",
  "Los requisitos que la citan se calculan desde decided_by; no se repiten aquí.":
    "The requirements that cite it are computed from decided_by; they are not repeated here.",
  "Las tres cifras de su identificador: adr/001-nombre.md es ADR-001.":
    "The three digits of its identifier: adr/001-name.md is ADR-001.",
  "abierto":
    "open",
  "se puede escribir con el cambio abierto; obligatorio para archivarlo":
    "may be written while the change is open; required to archive it",
  "Un mismo nombre no puede estar abierto y archivado a la vez (estructura/doble).":
    "The same name cannot be open and archived at once (estructura/doble).",
  "Fuera de sus cinco ficheros, la carpeta de un cambio es abierta: puede haber otros ficheros de trabajo, que no pueden llamarse como un alias de los cinco.":
    "Apart from its five files, a change folder is open: there may be other working files, which cannot be named like an alias of the five.",
  "existe changes/{nombre}/":
    "changes/{nombre}/ exists",
  "existe changes/archivo/{nombre}/":
    "changes/archive/{nombre}/ exists",
  "El nombre de la carpeta del cambio.":
    "The name of the change folder.",
  "si status es proposed":
    "if status is proposed",
  "En Añadidos: ### {id} — {título}; la línea Versión: {n}; el párrafo de la regla igual que en la ficha; y la tabla de todos sus casos con las columnas de la entidad casos. En Modificados, lo mismo más la línea Versión anterior: {n} justo después de Versión: y la línea Capacidad: {capacidad} con la capacidad en la que queda. En Eliminados: ### {id} — {título} y las líneas Versión anterior: {n}, Motivo: y Sustituido por: ({id} o none). En Renombrados: una línea {id}: {título anterior} → {título nuevo} (versión {n}); solo cambia el título, que también sube la versión. Cambiar de capacidad, o el título a la vez que la regla, va en Modificados. En inglés: Version:, Previous version:, Capability:, Reason:, Replaced by:, (version {n}). La cabecera completa de la ficha la escribe quien integra el cambio en specs/.":
    "Under Added: ### {id} — {title}; the line Version: {n}; the rule paragraph exactly as in the record; and the table of all its cases with the columns of the cases entity. Under Modified, the same plus the line Previous version: {n} right after Version: and the line Capability: {capability} with the capability it ends up in. Under Removed: ### {id} — {title} and the lines Previous version: {n}, Reason: and Replaced by: ({id} or none). Under Renamed: one line {id}: {old title} → {new title} (version {n}); only the title changes, and that also raises the version. Moving to another capability, or changing the title and the rule together, goes under Modified. In Spanish: Versión:, Versión anterior:, Capacidad:, Motivo:, Sustituido por:, (versión {n}). Whoever integrates the change into specs/ writes the record's full header.",
  "Un requisito aparece como mucho en un delta de cada cambio.":
    "A requirement appears in at most one delta of each change.",
  "Las filas de las tablas de casos de los deltas cuentan como casos: su número sale de la misma cuenta.":
    "The rows of the case tables in the deltas count as cases: their number comes from the same counter.",
  "En un cambio abierto, un requisito de Añadidos no existe todavía en specs/ y uno de Modificados, Eliminados o Renombrados sí existe (delta/forma). En un cambio archivado no se compara con specs/: es historia.":
    "In an open change, a requirement under Added does not yet exist in specs/ and one under Modified, Removed or Renamed does (delta/forma). An archived change is not compared with specs/: it is history.",
  "Los enlaces de un cambio abierto se resuelven contra specs/ más los deltas de ese mismo cambio.":
    "The links of an open change are resolved against specs/ plus the deltas of that same change.",
  "Los identificadores de caso son únicos dentro de la tabla de cada delta; pueden coincidir con los de cases/, porque son de otra versión.":
    "Case identifiers are unique within the table of each delta; they may coincide with those in cases/, because they belong to another version.",
  "La tabla de casos de un delta lleva las cinco columnas de la entidad casos, también Decisión que fija aunque esté vacía, y no lleva título propio.":
    "A delta's case table has the five columns of the cases entity, including What it settles even when empty, and no title of its own.",
  "la propuesta de su cambio está proposed":
    "its change's proposal is proposed",
  "la propuesta está ratified y el cambio está abierto":
    "the proposal is ratified and the change is open",
  "el cambio está archivado con outcome: integrated. Es un hecho histórico y no depende de la versión actual del requisito.":
    "the change is archived with outcome: integrated. It is a historical fact and does not depend on the requirement's current version.",
  "el cambio está archivado con outcome: abandoned":
    "the change is archived with outcome: abandoned",
  "cambio + número":
    "change + number",
  "La lista de requisitos entre paréntesis es opcional.":
    "The list of requirements in brackets is optional.",
  "El nombre del cambio.":
    "The name of the change.",
  "si outcome es abandoned y no se llegaron a ejecutar pruebas":
    "if outcome is abandoned and no tests were ever run",
  "El commit en el que se ejecutaron las pruebas.":
    "The commit in which the tests were run.",
  "Versiones de ejecución, herramienta y modelo.":
    "Versions of runtime, tool and model.",
  "Una fila por pareja de caso y prueba, sacada de la ejecución hecha en commit.":
    "One row per pair of case and test, taken from the run made at commit.",
  "El registro de las pruebas, test_command y environment son contenido: el modelo fija que estén, no su forma.":
    "The test log, test_command and environment are content: the model requires them to be there, not their form.",
  "Con outcome integrated: test_result passed, todas las tareas marcadas [x] y la propuesta ratified.":
    "With outcome integrated: test_result passed, every task ticked [x] and the proposal ratified.",
  "Con outcome abandoned no se exige nada de eso.":
    "With outcome abandoned none of that is required.",
  "El registro de las pruebas es la orden, el commit y las líneas que importan, no la salida entera.":
    "The test log is the command, the commit and the lines that matter, not the whole output.",
  "Si alguna fila de Resultados por caso es failed, test_result es failed (cierre/resultados).":
    "If any row of Results by case is failed, test_result is failed (cierre/resultados).",
  "Los enlaces de un cierre archivado solo se comprueban en su forma, no contra el árbol actual: son historia.":
    "The links of an archived closing are only checked for form, not against the current tree: they are history.",
  "la pareja de su ruta y un caso; si un fichero tiene varias pruebas del mismo caso, su resultado es failed si alguna falla":
    "the pair of its path and a case; if a file has several tests for the same case, its result is failed if any of them fails",
  "Una prueba es la pareja de su ruta y un caso. El identificador del caso aparece, con sus guiones, en el texto de la prueba: su descripción (test(), it()), el nombre del escenario Gherkin (o su etiqueta @caso) o un comentario en la línea anterior a la prueba. Así sirve en lenguajes que no admiten guiones en los nombres. Una prueba puede nombrar varios casos o ninguno; si no nombra ninguno, no cuenta para ningún requisito.":
    "A test is the pair of its path and a case. The case identifier appears, with its hyphens, in the text of the test: its description (test(), it()), the name of the Gherkin scenario (or its @case tag) or a comment on the line before the test. That way it works in languages that do not allow hyphens in names. A test may name several cases or none; if it names none, it counts for no requirement.",
  "Solo los ficheros de tests/ con estas extensiones son pruebas; en ellos cuenta cualquier aparición del patrón. Inventarios, notas y datos no son pruebas.":
    "Only the files in tests/ with these extensions are tests; in them, any occurrence of the pattern counts. Inventories, notes and data are not tests.",
  "el caso":
    "the case",
  "La versión del requisito ratificada.":
    "The ratified version of the requirement.",
  "Dentro de la carpeta de pruebas protegidas.":
    "Inside the protected tests folder.",
  "Igual al resultado esperado de su caso.":
    "Equal to the expected result of its case.",
  "Una prueba está protegida si está en la carpeta de protegidas y en el inventario.":
    "A test is protected if it is in the protected folder and in the inventory.",
  "Las claves de este fichero van en el idioma del proyecto porque así se publicaron; es la única excepción a las claves invariantes.":
    "The keys in this file are in the project's language because that is how they were published; it is the only exception to the invariant keys.",
  "Una sola entrada por caso.":
    "A single entry per case.",
  "Cada fichero de la carpeta de protegidas con una extensión de entidades.prueba, salvo su nota, aparece en al menos una entrada, y cada entrada nombra un fichero que existe. Dos entradas pueden compartir fichero si la prueba nombra los dos casos. Un caso no puede tener dos entradas. Si se incumple, es dientes/sin-inventario.":
    "Every file in the protected folder with an extension from entidades.prueba, except its note, appears in at least one entry, and every entry names a file that exists. Two entries may share a file if the test names both cases. A case cannot have two entries. Breaking this is dientes/sin-inventario.",
  "requisito coincide con el prefijo de caso.":
    "requirement matches the case prefix.",
  "valor es igual a la celda Resultado esperado de su caso, comparados como texto después de quitar los espacios de los extremos; en un caso rule, el texto de la regla. El tipo del valor (número o texto) es contenido: el modelo no lo fija.":
    "value equals the Expected result cell of its case, compared as text after trimming spaces at both ends; for a rule case, the text of the rule. The type of the value (number or text) is content: the model does not fix it.",
  "version es la version del requisito en specs/, que tiene que estar ratified (dientes/version).":
    "version is the requirement's version in specs/, which must be ratified (dientes/version).",
  "Fuera de estructura.json, cada contrato está en el formato estándar de su tipo (JSON Schema, OpenAPI…). El modelo no fija su interior.":
    "Apart from structure.json, each contract is in the standard format for its kind (JSON Schema, OpenAPI…). The model does not fix what is inside.",
  "fechas en orden no decreciente; puede haber varias entradas el mismo día":
    "dates in non-decreasing order; there may be several entries on the same day",
  "Exactamente la versión de docs/modelo/modelo.json.":
    "Exactly the version of docs/model/model.json.",
  "La cuenta de identificadores (identidad.cuenta).":
    "The identifier counter (identidad.cuenta).",
  "La edición del catálogo usada, como 1.0.20.":
    "The catalogue edition used, such as 1.0.20.",
  "La que da el índice del catálogo.":
    "The one given by the catalogue index.",
  "La que da el catálogo para esa pieza y versión, también si se ha adaptado; adaptada: true dice que la copia difiere.":
    "The one the catalogue gives for that piece and version, even if it has been adapted; adaptada: true says the copy differs.",
  "en las peticiones, que no se copian":
    "for prompts, which are not copied",
  "Donde está la copia; con las dos herramientas, la de .agents/skills/.":
    "Where the copy is; with both tools, the one in .agents/skills/.",
  "piezas lleva primero la petición inicial usada (P-142, o P-143 en un equipo) y después cada pieza copiada al proyecto, en orden de id por bytes.":
    "piezas lists first the initial prompt used (P-142, or P-143 in a team) and then every piece copied into the project, in byte order of id.",
  "Exactamente en las carpetas que tienen nota en arranque.siempre de su idioma. En ninguna otra carpeta cerrada puede haber nota (estructura/sobra); en las abiertas, el modelo no la pide.":
    "Exactly in the folders that have a note in arranque.siempre for its language. No other closed folder may have a note (estructura/sobra); in open folders, the model does not ask for one.",
  "# {carpeta}, con la ruta relativa a la raíz y sin barra final (# tests/dientes), una línea en blanco y una línea que dice qué guarda.":
    "# {folder}, with the path relative to the root and no trailing slash (# tests/teeth), a blank line and one line saying what it holds.",
  "Una línea sin saltos. Si es obligatorio, no puede estar vacío ni ser solo espacios.":
    "A single line with no line breaks. If required, it cannot be empty or only spaces.",
  "Texto con el nombre de una persona. No puede contener como palabra suelta, sin distinguir mayúsculas, ninguna de estas: claude, codex, gpt, chatgpt, gemini, copilot, agente, agent, modelo, model, assistant, asistente, llm, bot.":
    "Text with a person's name. It cannot contain as a separate word, case-insensitively, any of these: claude, codex, gpt, chatgpt, gemini, copilot, agente, agent, modelo, model, assistant, asistente, llm, bot.",
  "AAAA-MM-DD y una fecha que existe en el calendario.":
    "YYYY-MM-DD and a date that exists in the calendar.",
  "Número natural en decimal, desde 1, sin ceros a la izquierda.":
    "A natural number in decimal, from 1, without leading zeros.",
  "Hash completo de Git: 40 caracteres hexadecimales en minúscula. comprobar-modelo solo mira la forma; comprobar mira que exista.":
    "Full Git hash: 40 lower-case hexadecimal characters. check-model only looks at the form; check makes sure it exists.",
  "Ruta relativa a la raíz, con /, sin ./ ni ..; una carpeta termina en /. En un enlace tiene que existir y quedar dentro del proyecto tras resolver enlaces simbólicos.":
    "Path relative to the root, with /, without ./ or ..; a folder ends in /. In a link it must exist and stay inside the project after resolving symbolic links.",
  "sha256: seguido de 64 caracteres hexadecimales.":
    "sha256: followed by 64 hexadecimal characters.",
  "Identificador de la entidad que se indica, con su patrón.":
    "Identifier of the entity indicated, with its pattern.",
  "Lista YAML; vacía se escribe []. Sin repetidos. Cuando de es mapa, claves describe cada elemento: la primera subclave sigue a '- ' y las demás se alinean con ella.":
    "YAML list; empty is written []. No repeats. When de is mapa, claves describes each element: the first subkey follows '- ' and the rest line up with it.",
  "Uno de los valores que se indican, escrito tal cual.":
    "One of the values indicated, written exactly as shown.",
  "La clave se escribe sin valor (clave:) en YAML y con null en JSON. Solo donde el atributo lo admite.":
    "The key is written with no value (key:) in YAML and as null in JSON. Only where the attribute allows it.",
  "Mapa YAML con las subclaves que fija el modelo, todas presentes y en su orden. Sin valor se escribe la clave sola (clave:).":
    "YAML map with the subkeys the model fixes, all present and in their order. With no value, the key is written on its own (key:).",
  "Markdown. Primera línea ---; cabecera YAML; línea ---; una línea en blanco; título # en la forma que fija la entidad; apartados ## con los títulos fijos de la entidad, en su orden.":
    "Markdown. First line ---; YAML header; line ---; a blank line; # title in the form the entity fixes; ## sections with the entity's fixed titles, in their order.",
  "Subconjunto de YAML: estilo de bloque, sangría de dos espacios, claves en el orden del modelo y todas presentes, sin anclas, etiquetas, comentarios ni claves repetidas. Todos los escalares se leen como texto y después se comprueba su tipo declarado. Comillas dobles solo y siempre que el valor sea true, false, null, yes, no o ~ siendo texto, empiece por uno de - ? : , [ ] { } # & * ! | > ' \" % @ `, tenga espacios al principio o al final o contenga ': ' o ' #'. Listas en bloque con '- ' (dos espacios más de sangría que su clave) o [] si están vacías. Las tildes, eñes y espacios internos no obligan a comillas. Las subclaves de un mapa van a dos espacios de su clave y sus listas a dos más (relations a 0, derives_from a 2, sus elementos a 4).":
    "A subset of YAML: block style, two-space indentation, keys in the model's order and all present, with no anchors, tags, comments or repeated keys. Every scalar is read as text and then checked against its declared type. Double quotes only, and always, when the value is true, false, null, yes, no or ~ as text, starts with one of - ? : , [ ] { } # & * ! | > ' \" % @ `, has spaces at the start or end, or contains ': ' or ' #'. Block lists with '- ' (two more spaces of indentation than their key) or [] when empty. Accents, ñ and inner spaces do not require quotes. A map's subkeys go two spaces in from their key and their lists two more (relations at 0, derives_from at 2, its items at 4).",
  "Los títulos ## fijos de la entidad, en el idioma del proyecto y en su orden. El lector obtiene el ancla comparando el título con el del modelo; las anclas no se escriben en el Markdown. Un apartado que admite vacío conserva su título. Después de los fijos se pueden añadir otros ##; el lector los ignora.":
    "The entity's fixed ## titles, in the project's language and in their order. The reader works out the anchor by comparing the title with the model's; anchors are not written in the Markdown. A section that may be empty keeps its title. After the fixed ones, other ## sections may be added; the reader ignores them.",
  "Tabla Markdown: fila de títulos idéntica a la del modelo en el idioma del proyecto; separador exacto |---|---|… con un --- por columna; celdas con un espacio a cada lado; una fila por elemento. Una celda no lleva saltos de línea ni el carácter |. Una celda opcional sin valor queda vacía (| |).":
    "Markdown table: header row identical to the model's in the project's language; exact separator |---|---|… with one --- per column; cells with one space on each side; one row per element. A cell has no line breaks and no | character. An optional cell with no value stays empty (| |).",
  "Secuencia YAML de mapas con el mismo subconjunto de YAML que las fichas; cada mapa con las claves del modelo en su orden y todas presentes. Sin elementos, el documento es []. Solo se admiten comentarios # antes del primer elemento.":
    "YAML sequence of maps with the same YAML subset as the records; each map with the model's keys in their order and all present. With no elements, the document is []. Comments # are only allowed before the first element.",
  "Una tarea por línea: '- [ ] N. Título' o '- [x] N. Título', opcionalmente seguida de ' (FR-001, FR-002)'. N empieza en 1 y sube de uno en uno. Puede haber líneas sangradas debajo con detalles; el lector las ignora. Si una línea de tarea termina en paréntesis, tiene que ser exactamente la lista de requisitos; el título no lleva paréntesis.":
    "One task per line: '- [ ] N. Title' or '- [x] N. Title', optionally followed by ' (FR-001, FR-002)'. N starts at 1 and goes up one at a time. There may be indented lines underneath with details; the reader ignores them. If a task line ends in brackets, they must hold exactly the list of requirements; the title has no brackets.",
  "JSON con dos espacios de sangría, todas las claves del modelo presentes y en su orden; lo vacío es null; una clave desconocida o repetida es un error.":
    "JSON with two-space indentation, every model key present and in its order; empty is null; an unknown or repeated key is an error.",
  "json/forma con esquema completo solo se aplica a conocimiento-agentico.json y a los ficheros de casos en JSON, cuyo esquema está en este modelo. De contracts/estructura.json y de la configuración de los hooks solo se comprueba que existen y que son JSON válido; su esquema es el de su pieza (P-141, los hooks).":
    "json/forma with the full schema only applies to conocimiento-agentico.json and to case files in JSON, whose schema is in this model. For contracts/structure.json and the hook configuration, the checker only makes sure they exist and are valid JSON; their schema is that of their piece (P-141, the hooks).",
  "Markdown libre que empieza por su título #. Si la entidad fija apartados, están con esos títulos y en ese orden.":
    "Free Markdown that starts with its # title. If the entity fixes sections, they are there with those titles and in that order.",
  "Todo fichero de texto del modelo está en UTF-8 sin BOM, con saltos de línea LF, sin espacios al final de las líneas, y termina en exactamente un salto de línea (fichero/codificacion).":
    "Every text file in the model is UTF-8 without BOM, with LF line endings, no trailing spaces, and ends in exactly one line break (fichero/codificacion).",
  "Entre dos bloques (título, párrafo, grupo de líneas, tabla, título de apartado) hay exactamente una línea en blanco. Las líneas de un grupo van seguidas, sin línea en blanco: Versión:/Versión anterior:/Capacidad:; Versión anterior:/Motivo:/Sustituido por:; Petición:/Decidimos:/Supuestos:; Encargo:/Límite:/Consumido:/Último efecto confirmado:/Efectos dudosos:. Un apartado vacío es su título seguido de una línea en blanco, sin texto como «Ninguna». Los títulos no llevan dos puntos. Al final del fichero no hay línea en blanco: si el último apartado está vacío, el fichero termina en su título y un salto de línea.":
    "Between two blocks (title, paragraph, group of lines, table, section title) there is exactly one blank line. The lines of a group go together, with no blank line: Version:/Previous version:/Capability:; Previous version:/Reason:/Replaced by:; Request:/We decided:/Assumptions:; Assignment:/Limit:/Used:/Last confirmed effect:/Doubtful effects:. An empty section is its title followed by a blank line, with no text such as “None”. Titles have no colon. There is no blank line at the end of the file: if the last section is empty, the file ends with its title and a line break.",
  "INT-0001 describe algo que tiene que seguir en marcha para usarse (un servidor, una interfaz web). El comprobador solo exige que, si existe uno, exista el otro.":
    "INT-0001 describes something that has to keep running to be used (a server, a web interface). The checker only requires that, if one exists, so does the other.",
  "el remoto origin apunta a github.com":
    "the origin remote points to github.com",
  "la persona fija reglas de equipo que no son de una sola decisión":
    "the person sets team rules that do not belong to a single decision",
  "Lo que existe al terminar la petición inicial, antes de que la persona haya pedido nada a la aplicación salvo su descripción. La prueba de convergencia compara cada ejecución con esta lista. Rutas en castellano; la versión inglesa sale de los nombres de cada entidad.":
    "What exists when the initial prompt finishes, before the person has asked the application for anything except its description. The convergence test compares every run with this list. Paths in Spanish; the English version comes from each entity's names.",
  "Con las dos herramientas manda AGENTS.md y CLAUDE.md contiene una sola línea, @AGENTS.md. Las tres skills están en .agents/skills/ y en .claude/skills/ con el mismo contenido byte a byte (estructura/copia-distinta). Sin enlaces simbólicos. Tiene que haber al menos una de las dos (.claude/ o .codex/); si no hay ninguna, es estructura/herramienta y no se exigen sus ficheros.":
    "With both tools, AGENTS.md rules and CLAUDE.md holds a single line, @AGENTS.md. The three skills are in .agents/skills/ and in .claude/skills/ with byte-for-byte identical content (estructura/copia-distinta). No symbolic links. There must be at least one of the two (.claude/ or .codex/); if there is neither, it is estructura/herramienta and their files are not required.",
  "comprobar, no comprobar-modelo":
    "check, not check-model",
  "specs/, cases/ y tests/dientes/: solo su nota":
    "specs/, cases/ and tests/teeth/: only their note",
  "changes/: solo su nota y archivo/ con su nota":
    "changes/: only its note and archive/ with its note",
  "adr/: su nota y las decisiones técnicas que el agente propuso, todas proposed":
    "adr/: its note and the technical decisions the agent proposed, all proposed",
  "Los alias de aliasDeRutas, exactamente esa lista.":
    "The aliases in aliasDeRutas, exactly that list.",
  "Una carpeta de cambio con número delante o con punto.":
    "A change folder with a number in front or with a dot.",
  "Un fichero con forma del modelo fuera de su sitio.":
    "A file with a model form outside its place.",
  "La cabecera de una ficha escrita en JSON.":
    "A record header written in JSON.",
  "Propósito, INT-0001, decisiones técnicas y términos están proposed: el agente no ratifica. Su número es contenido y no se compara. Hay al menos una entrada de bitácora y la primera pieza instalada es la petición inicial.":
    "Purpose, INT-0001, technical decisions and terms are proposed: the agent does not ratify. Their number is content and is not compared. There is at least one logbook entry and the first piece installed is the initial prompt.",
  "De los documentos del arranque (README.md, docs/metodo.md, docs/modelo-dominio.md, CLAUDE.md o AGENTS.md si se usa una sola herramienta, .github/CODEOWNERS) el modelo fija que existan, no su contenido. contracts/estructura.json y la configuración de los hooks siguen el esquema de su pieza; el comprobador solo mira que sean JSON válido. docs/plantillas/ lleva copia literal de las plantillas del catálogo de la misma versión del modelo; el comprobador no las lee. De docs/modelo/conformidad/ solo se mira que existe; lo que contenga, incluida una nota, no se comprueba.":
    "Of the setup documents (README.md, docs/method.md, docs/domain-model.md, CLAUDE.md or AGENTS.md if only one tool is used, .github/CODEOWNERS) the model requires that they exist, not their content. contracts/structure.json and the hook configuration follow the schema of their piece; the checker only makes sure they are valid JSON. docs/templates/ holds a verbatim copy of the catalogue's templates for the same model version; the checker does not read them. Of docs/model/conformance/ it only checks that it exists; whatever it contains, including a note, is not checked.",
  "comprobar-modelo comprueba siempre siempre y segunHerramienta. estadoAlTerminar y vacias describen solo el momento en que termina el arranque: los usa la prueba de convergencia, no el comprobador.":
    "check-model always checks siempre and segunHerramienta. estadoAlTerminar and vacias only describe the moment setup finishes: the convergence test uses them, not the checker.",
  "Ficheros ejecutables en la raíz, sin extensión, con primera línea #!. En Windows puede haber además uno .cmd con el mismo nombre.":
    "Executable files at the root, with no extension and a first line #!. On Windows there may also be a .cmd file with the same name.",
  "comprobar-modelo comprueba que cada orden presente es un fichero normal (no un enlace simbólico), ejecutable y con primera línea #! (orden/forma).":
    "check-model makes sure each command present is a regular file (not a symbolic link), executable and with first line #! (orden/forma).",
  "Ningún fichero ni carpeta del modelo es un enlace simbólico (estructura/enlace).":
    "No file or folder of the model is a symbolic link (estructura/enlace).",
  "En una carpeta cerrada solo caben los ficheros del modelo y su nota; cualquier otro es estructura/sobra. El resto de carpetas son abiertas: la de cada cambio, docs/, tests/ fuera de la de protegidas, contracts/ y lo que el modelo no nombra.":
    "A closed folder only holds the model's files and its note; anything else is estructura/sobra. All other folders are open: each change folder, docs/, tests/ outside the protected one, contracts/ and whatever the model does not name.",
  "conocimiento-agentico.json, clave idioma":
    "conocimiento-agentico.json, key idioma",
  "Un proyecto usa un solo idioma para nombres de fichero, títulos de apartado y columnas. Mezclar los dos es el error idioma/mezcla.":
    "A project uses a single language for file names, section titles and columns. Mixing the two is the error idioma/mezcla.",
  "modelo.json es el mismo fichero en los dos idiomas (lleva los nombres es y en). comprobador.md, las plantillas y las skills se copian de la edición del catálogo en el idioma del proyecto.":
    "modelo.json is the same file in both languages (it carries the es and en names). checker.md, the templates and the skills are copied from the catalogue edition in the project's language.",
  "La lista cerrada de alias de rutas. En modo estricto cada una es estructura/alias (error); en tolerante es alias/ruta (aviso) y se lee como su ruta. Si varios alias encajan, se aplica el de prefijo más largo.":
    "The closed list of path aliases. In strict mode each one is estructura/alias (error); in tolerant mode it is alias/ruta (warning) and is read as its path. If several aliases match, the one with the longest prefix applies.",
  "en un proyecto es":
    "in a Spanish-language project",
  "en un proyecto en":
    "in an English-language project",
  "Solo en modo tolerante y solo estos valores, comparados sin mayúsculas. Cada uno da el aviso alias/estado.":
    "Only in tolerant mode and only these values, compared case-insensitively. Each one gives the warning alias/estado.",
  "Los identificadores se dan con la cuenta de identidad.cuenta.":
    "Identifiers are issued from the counter in identidad.cuenta.",
  "Renombrar un requisito, una decisión o un término no cambia su identificador.":
    "Renaming a requirement, a decision or a term does not change its identifier.",
  "El identificador del fichero y el de su cabecera coinciden.":
    "The identifier in the file name and the one in its header match.",
  "requisito":
    "requirement",
  "cambio":
    "change",
  "capacidad":
    "capability",
  "contexto":
    "context",
  "decisión (parte del fichero tras el número)":
    "decision (the part of the file name after the number)",
  "Solo letras ASCII: una capacidad se llama conversion, no conversión.":
    "ASCII letters only: a capability is called conversion, not conversión.",
  "Único en todo el glosario, también frente a los sinónimos de cualquier término (comparados sin mayúsculas, sin tildes y sin espacios a los lados). uses_terms lleva siempre el identificador sin cualificar. Se fija al proponerlo y no cambia.":
    "Unique across the whole glossary, also against the synonyms of any term (compared ignoring case, accents and spaces at either end). uses_terms always holds the unqualified identifier. It is fixed when proposed and does not change.",
  "De una cita de fuera solo se comprueba la forma.":
    "Of a citation from outside, only the form is checked.",
  "conocimiento-agentico.json, clave ultimos":
    "conocimiento-agentico.json, key ultimos",
  "ultimos lleva siempre las seis claves FR, NFR, SEC, INT, ADR y C, en ese orden, con 0 si no se ha usado; C es un mapa con una clave por requisito que tenga casos, en orden alfabético. Se escribe con la sangría de dos espacios del JSON, no en una línea.":
    "ultimos always holds the six keys FR, NFR, SEC, INT, ADR and C, in that order, with 0 if unused; C is a map with one key per requirement that has cases, in alphabetical order. It is written with the JSON's two-space indentation, not on one line.",
  "ultimos guarda el número más alto que se ha dado en cada secuencia; los casos, por requisito, en orden alfabético de requisito.":
    "ultimos stores the highest number issued in each sequence; cases, per requirement, in alphabetical order of requirement.",
  "Quien crea una entidad con número sube su cuenta en el mismo commit. Ningún identificador existente puede pasar de su cuenta (id/cuenta).":
    "Whoever creates a numbered entity raises its counter in the same commit. No existing identifier may go beyond its counter (id/cuenta).",
  "siguiente responde la cuenta más uno. Así un número no se reutiliza aunque su ficha o su fila desaparezcan.":
    "siguiente answers the counter plus one. That way a number is never reused even if its record or its row disappears.",
  "Se numera en el orden en que se escribe; preguntar el siguiente no reserva. Si al unir dos ramas se repite un número, se renumera lo que siga proposed y no esté en la rama principal, y la cuenta queda en el mayor.":
    "Numbers are given in the order things are written; asking for the next one does not reserve it. If merging two branches repeats a number, whatever is still proposed and not on the main branch is renumbered, and the counter stays at the highest.",
  "Si ultimos no tiene entrada para un requisito, su cuenta de casos es 0. La entrada es obligatoria en cuanto ese requisito tiene algún caso.":
    "If ultimos has no entry for a requirement, its case counter is 0. The entry becomes mandatory as soon as that requirement has a case.",
  ".git/":
    ".git/",
  "node_modules/":
    "node_modules/",
  "desechables/ (salvo que existe su nota)":
    "desechables/ (except that its note exists)",
  "throwaway/ (salvo que existe su nota)":
    "throwaway/ (except that its note exists)",
  "De soloEstructura se comprueba qué ficheros hay, no su contenido. De soloExiste, solo que la carpeta existe: dentro están los proyectos rotos de los casos de conformidad y no dan ningún hallazgo.":
    "Of soloEstructura, the checker looks at which files are there, not at their content. Of soloExiste, only that the folder exists: inside are the broken projects of the conformance cases, and they produce no findings.",
  "ratified_by es la persona, ratified_at la fecha y ratified_commit el commit completo en el que estaba el contenido que aprobó. comprobar compara el fichero en ese commit con el actual, descontando status, los campos ratified_*, deprecated_*, replaced_by, deprecation_reason e implemented_by. Cualquier otra diferencia, incluida una errata, es una versión nueva: se propone como delta en un cambio, la ficha de specs/ sigue ratified en su versión hasta integrarlo, y al integrarlo la persona ratifica la versión nueva. Las decisiones no tienen versión: una decisión ratificada no se modifica, se sustituye por otra. Solo la orden aprobar escribe ratified_by, ratified_at y ratified_commit. Una puerta externa (la de una fábrica de software o un trabajo de CI) se limita a ejecutar aprobar y no guarda campos propios de quién, cuándo o huella.":
    "ratified_by is the person, ratified_at the date and ratified_commit the full commit holding the content they approved. check compares the file at that commit with the current one, leaving out status, the ratified_* fields, deprecated_*, replaced_by, deprecation_reason and implemented_by. Any other difference, even a typo, is a new version: it is proposed as a delta in a change, the record in specs/ stays ratified at its version until it is integrated, and on integration the person ratifies the new version. Decisions have no version: a ratified decision is not modified, it is replaced by another. Only the approve command writes ratified_by, ratified_at and ratified_commit. An external gate (a software factory's or a CI job) just runs approve and keeps no fields of its own for who, when or fingerprint.",
  "Una cadena de replaced_by no puede volver a su punto de partida (estado/ciclo). El sustituto existe y puede estar proposed. none es un valor válido.":
    "A chain of replaced_by cannot loop back to where it started (estado/ciclo). The replacement exists and may be proposed. none is a valid value.",
  "Los tres campos ratified_* están juntos o vacíos juntos. Vacíos si status es proposed; llenos si es ratified; si es deprecated, llenos si estuvo ratificado y vacíos si no (estado/firma).":
    "The three ratified_* fields are filled together or empty together. Empty if status is proposed; filled if it is ratified; if it is deprecated, filled if it was ever ratified and empty if not (estado/firma).",
  "owner es siempre una persona, la que decidirá sobre esa ficha; el agente la pregunta en el arranque y nunca se pone a sí mismo.":
    "owner is always a person, the one who will decide on that record; the agent asks for them during setup and never puts itself.",
  "Cada ficha lleva el ratified_commit del contenido que se aprobó; pueden coincidir entre fichas, y nada exige que coincidan.":
    "Each record carries the ratified_commit of the content that was approved; they may coincide across records, and nothing requires them to.",
  "Son contenido, y ni el comprobador ni la prueba de convergencia los comparan: el texto de títulos, párrafos y celdas no fijados literalmente; los identificadores de términos y los nombres de capacidades y cambios (dentro de su patrón); las huellas; las personas; los responsables de CODEOWNERS; las versiones de environment y la orden de test_command.":
    "These are content, and neither the checker nor the convergence test compares them: the text of titles, paragraphs and cells not fixed literally; term identifiers and the names of capabilities and changes (within their pattern); fingerprints; people; the owners in CODEOWNERS; the versions in environment and the command in test_command.",
  "El catálogo no reparte el programa. Reparte su comportamiento y los casos de conformidad; el agente lo escribe en el proyecto y lo hace pasar por ellos. Nuestro lector de referencia, que usan el visor y el auditor, cumple los mismos casos y no se copia a ningún proyecto. Cómo se informa cada hallazgo (ruta, línea, identificador, precedencia) está en comprobador.md, no aquí.":
    "The catalogue does not hand out the program. It hands out its behaviour and the conformance cases; the agent writes it in the project and runs it against them. Our reference reader, used by the viewer and the auditor, passes the same cases and is not copied into any project. How each finding is reported (path, line, identifier, precedence) is in checker.md, not here.",
  "`conocimiento-agentico.json` no declara `modelo`, o no es exactamente la versión del `modelo.json` del proyecto":
    "`conocimiento-agentico.json` does not declare `modelo`, or it is not exactly the version of the project's `model.json`",
  "`conocimiento-agentico.json` no declara `idioma` o no es `es` ni `en`; es entonces el único hallazgo":
    "`conocimiento-agentico.json` does not declare `idioma` or it is neither `es` nor `en`; it is then the only finding",
  "los dos párrafos fijos del glosario no están, literales, entre el título y el primer contexto":
    "the glossary's two fixed paragraphs are not there, verbatim, between the title and the first context",
  "existe un nombre de fichero, título de apartado o columna del otro idioma":
    "there is a file name, section title or column from the other language",
  "falta una ruta de `arranque.siempre` o de la columna de la herramienta presente (`.claude/` o `.codex/`)":
    "a path from `arranque.siempre` or from the column of the tool present (`.claude/` or `.codex/`) is missing",
  "en modo estricto, existe una ruta de `aliasDeRutas`":
    "in strict mode, a path from `aliasDeRutas` exists",
  "en modo tolerante, se ha leído algo por su alias":
    "in tolerant mode, something has been read through its alias",
  "dos claves de una cabecera dan el mismo destino al traducir sus alias":
    "two keys in a header lead to the same destination when their aliases are translated",
  "un fichero con nombre de requisito, de casos o de decisión está fuera de su carpeta":
    "a file named like a requirement, a cases file or a decision is outside its folder",
  "hay un fichero que no es del modelo en una carpeta cerrada":
    "there is a file that does not belong to the model in a closed folder",
  "con las dos herramientas, una skill de `.agents/skills/` y la de `.claude/skills/` no son iguales byte a byte, o `CLAUDE.md` no es exactamente `@AGENTS.md`":
    "with both tools, a skill in `.agents/skills/` and the one in `.claude/skills/` are not byte-for-byte identical, or `CLAUDE.md` is not exactly `@AGENTS.md`",
  "existe `arrancar` sin `parar`, o al revés":
    "`start` exists without `stop`, or the other way round",
  "no existe ni `.claude/` ni `.codex/` (ruta `-`)":
    "neither `.claude/` nor `.codex/` exists (path `-`)",
  "un fichero o carpeta del modelo es un enlace simbólico":
    "a file or folder of the model is a symbolic link",
  "una orden de la raíz no es un fichero normal, no es ejecutable o su primera línea no empieza por `#!`":
    "a command at the root is not a regular file, is not executable or its first line does not start with `#!`",
  "conviven `cases/X.md` y `cases/X.json`, o un cambio abierto y uno archivado con el mismo nombre; en modo tolerante, también un nombre y su alias, o dos rutas que acaban en la misma al leer los alias":
    "`cases/X.md` and `cases/X.json` coexist, or an open and an archived change share a name; in tolerant mode, also a name and its alias, or two paths that end up the same once aliases are read",
  "una ficha no empieza por `---` o su cabecera no es YAML del subconjunto del modelo":
    "a record does not start with `---` or its header is not YAML from the model's subset",
  "falta una clave de la cabecera":
    "a header key is missing",
  "hay una clave que el modelo no tiene para esa entidad":
    "there is a key the model does not have for that entity",
  "las claves no están en el orden del modelo":
    "the keys are not in the model's order",
  "un valor no es de su tipo o no está en su lista, o está vacío donde el modelo no lo permite":
    "a value is not of its type or not in its list, or it is empty where the model does not allow it",
  "el título `#` no tiene la forma de la entidad":
    "the `#` title does not have the entity's form",
  "falta un apartado fijo o están en otro orden":
    "a fixed section is missing or they are in another order",
  "un identificador no cumple su patrón":
    "an identifier does not match its pattern",
  "el identificador de la cabecera no coincide con el del nombre del fichero":
    "the identifier in the header does not match the one in the file name",
  "dos entidades del mismo tipo tienen el mismo identificador":
    "two entities of the same kind have the same identifier",
  "la cuenta de una secuencia llega a su máximo (999; 9999 en intenciones; 99 casos por requisito) y se pide el siguiente":
    "a sequence's counter reaches its maximum (999; 9999 for intentions; 99 cases per requirement) and the next one is requested",
  "un identificador pasa de la cuenta de `ultimos` en `conocimiento-agentico.json`, o falta la cuenta de una secuencia que se usa":
    "an identifier goes beyond the counter in `ultimos` in `conocimiento-agentico.json`, or the counter for a sequence in use is missing",
  "un nombre de cambio, capacidad o contexto no cumple el patrón, es reservado o pasa de 40 caracteres":
    "a change, capability or context name does not match the pattern, is reserved or is longer than 40 characters",
  "un requisito o una propuesta `ratified` cita una intención que no está `ratified`":
    "a `ratified` requirement or proposal cites an intention that is not `ratified`",
  "un fichero del modelo no está en UTF-8 sin BOM con saltos LF, tiene espacios al final de una línea o no termina en exactamente un salto de línea":
    "a model file is not UTF-8 without BOM with LF line endings, has trailing spaces on a line or does not end in exactly one line break",
  "entre dos bloques no hay exactamente una línea en blanco, o un grupo de líneas lleva líneas en blanco dentro":
    "there is not exactly one blank line between two blocks, or a group of lines has blank lines inside",
  "una nota de carpeta no empieza por `# ` y la ruta de su carpeta":
    "a folder note does not start with `# ` and its folder's path",
  "una relación apunta a algo que no existe (intención, decisión, término, fichero de código, caso)":
    "a relation points to something that does not exist (intention, decision, term, code file, case)",
  "la fila de títulos de una tabla no es exactamente la del modelo":
    "a table's header row is not exactly the model's",
  "la fila separadora no es exactamente `|---|` repetido una vez por columna, o las celdas no llevan un espacio a cada lado":
    "the separator row is not exactly `|---|` repeated once per column, or the cells do not have one space on each side",
  "un JSON del método no se puede leer; o `conocimiento-agentico.json` o un fichero de casos en JSON tienen una clave desconocida, repetida o ausente, o no siguen el orden del modelo":
    "a method JSON cannot be read; or `conocimiento-agentico.json` or a cases file in JSON has an unknown, repeated or missing key, or does not follow the model's order",
  "una celda obligatoria está vacía o un valor no es de su tipo":
    "a required cell is empty or a value is not of its type",
  "los tres campos `ratified_*` no están todos llenos o todos vacíos; están vacíos en algo `ratified`, o llenos en algo `proposed`":
    "the three `ratified_*` fields are not all filled or all empty; they are empty in something `ratified`, or filled in something `proposed`",
  "algo está `deprecated` sin `deprecated_by`, `deprecated_at` y `deprecation_reason`, o sin `replaced_by` cuando estuvo ratificado; o un término retirado no empieza su significado por «Retirado:». Solo requisitos y decisiones llevan campos de retirada":
    "something is `deprecated` without `deprecated_by`, `deprecated_at` and `deprecation_reason`, or without `replaced_by` when it had been ratified; or a retired term does not start its meaning with “Retired:”. Only requirements and decisions have retirement fields",
  "una cadena de `replaced_by` vuelve a su punto de partida":
    "a chain of `replaced_by` loops back to where it started",
  "el párrafo de la regla no contiene exactamente una vez `DEBERÁ` (`SHALL`)":
    "the rule paragraph does not contain `SHALL` (`DEBERÁ`) exactly once",
  "un caso no lleva el prefijo de su requisito, o los casos no van en orden creciente":
    "a case does not carry its requirement's prefix, or the cases are not in increasing order",
  "un requisito `ratified` no tiene fichero de casos o su fichero no tiene ninguna fila":
    "a `ratified` requirement has no cases file or its file has no rows",
  "un caso de un requisito `ratified` no tiene ninguna prueba que lo nombre y el requisito no tiene `test_exemption`":
    "a case of a `ratified` requirement has no test that names it and the requirement has no `test_exemption`",
  "el `status` del fichero de casos no es el de su requisito":
    "the cases file's `status` is not its requirement's",
  "un requisito tiene `test_exemption`; el aviso dice quién, cuándo y por qué (P-142 pide listarlo en cada ejecución)":
    "a requirement has `test_exemption`; the warning says who, when and why (P-142 asks for it to be listed on every run)",
  "`requirement_version` de un fichero de casos no es la `version` de su requisito":
    "a cases file's `requirement_version` is not its requirement's `version`",
  "una entrada del inventario de pruebas protegidas no tiene las claves del modelo, en su orden":
    "an entry in the protected tests inventory does not have the model's keys, in their order",
  "el caso de una entrada no existe, o es de otro requisito":
    "an entry's case does not exist, or belongs to another requirement",
  "la `version` de una entrada no es la de su requisito en `specs/`, o ese requisito no está `ratified`":
    "an entry's `version` is not its requirement's in `specs/`, or that requirement is not `ratified`",
  "el `valor` de una entrada no es igual, quitando espacios de los extremos, al resultado esperado de su caso":
    "an entry's `value` is not equal, after trimming spaces at both ends, to its case's expected result",
  "la prueba de una entrada no está en la carpeta de protegidas o no nombra su caso":
    "an entry's test is not in the protected folder or does not name its case",
  "un fichero de la carpeta de protegidas con extensión de prueba, salvo su nota, no está en el inventario; una entrada no tiene fichero; o un caso tiene dos entradas":
    "a file in the protected folder with a test extension, except its note, is not in the inventory; an entry has no file; or a case has two entries",
  "un `key` de `watched_values` repetido, en cada aparición después de la primera; suprime el `ficha/valor` por duplicado":
    "a repeated `key` in `watched_values`, at every occurrence after the first; it suppresses the duplicate `ficha/valor`",
  "el `value` de un valor vigilado no aparece en el cuerpo de la ficha":
    "the `value` of a watched value does not appear in the body of the record",
  "la ruta de un `code` válido no está en `relations.implemented_by`":
    "the path of a valid `code` is not in `relations.implemented_by`",
  "una línea que empieza por `- [` en `tareas.md` no cumple el patrón, o los números no van seguidos desde 1":
    "a line starting with `- [` in `tasks.md` does not match the pattern, or the numbers do not run consecutively from 1",
  "a un cambio abierto le falta uno de sus cuatro ficheros, o a uno archivado su cierre":
    "an open change is missing one of its four files, or an archived one its closing",
  "una fila de «Resultados por caso» es `failed` y `test_result` no":
    "a row of “Results by case” is `failed` and `test_result` is not",
  "un cambio archivado con `outcome: integrated` tiene `test_result: failed`, tareas sin marcar o la propuesta sin ratificar":
    "an archived change with `outcome: integrated` has `test_result: failed`, unticked tasks or an unratified proposal",
  "un apartado de `deltas.md` no tiene la forma del modelo; repite un requisito o un caso dentro de su tabla; o, en un cambio abierto, añade un requisito que ya está en `specs/` o modifica, elimina o renombra uno que no está":
    "a section of `deltas.md` does not have the model's form; repeats a requirement or a case inside its table; or, in an open change, adds a requirement that is already in `specs/` or modifies, removes or renames one that is not",
  "un identificador o un sinónimo se repite en el glosario (sin mayúsculas, tildes ni espacios a los lados)":
    "an identifier or a synonym is repeated in the glossary (ignoring case, accents and spaces at either end)",
  "una entrada de la bitácora no tiene la forma del modelo o las fechas no van en orden":
    "a logbook entry does not have the model's form or the dates are out of order",
  "Cada variante parte de base-es o base-en, aplica sus cambios y dice qué debe escribir comprobar-modelo: los hallazgos en orden, cada uno como «nivel id ruta:linea codigo» (sin el mensaje), y el código de salida. Las bases se preparan así: antes de aplicar los cambios de cada variante se quita de la copia el ejemplo de la ontología (docs/revisiones, contracts/piezas, docs/correspondencias.md, el observado.md de conversion-basica, REV y OBS de ultimos, las dos filas y las tres columnas del glosario 3 y el contenido de proyecto.json, que queda en {}), salvo en las variantes con conEjemplos: true, que parten de la base completa. Está descrito en comprobador.md, apartado La 2.9.1.":
    "Each case starts from base-es or base-en, applies its changes and states what check-model must write: the findings in order, each as “level id path:line code” (without the message), and the exit code. The bases are prepared like this: before applying the changes of each case, the ontology example is removed from the copy (docs/reviews, contracts/pieces, docs/correspondences.md, the observed.md of basic-conversion, REV and OBS in ultimos, the two rows and three columns of glossary 3 and the contents of project.json, which is left as {}), except in cases with conEjemplos: true, which start from the complete base. It is described in comprobador.md, section La 2.9.1.",
  "Solo en modo tolerante. Cada clave leída por alias da el aviso alias/clave; una clave con valor null se ignora con el mismo aviso. En modo tolerante también se lee una cabecera escrita como objeto JSON entre las dos líneas --- (aviso alias/cabecera-json).":
    "Only in tolerant mode. Each key read through an alias gives the warning alias/clave; a key whose value is null is ignored with the same warning. In tolerant mode a header written as a JSON object between the two --- lines is also read (warning alias/cabecera-json).",
  "La única forma de dejar un requisito ratificado sin prueba. La pone la persona y fija su vencimiento (until) y su alcance (version) al ratificarla. Con las cinco subclaves, en este orden y con valor, dispensa mientras la fecha de referencia (--fecha) esté entre at y until, ambos incluidos, y version sea la del requisito; fuera de eso da requisito/exencion-vencida o requisito/exencion-ajena y no dispensa. Sin --fecha dispensa con el aviso requisito/exencion-sin-comprobar. La forma anterior a la 2.8.0 (solo by, at y reason) da requisito/exencion-antigua y no dispensa: hay que ratificarla de nuevo. Comprobar la lista en cada ejecución (P-142): requisito/exento sale siempre que alguna subclave tiene valor.":
    "The only way to leave a ratified requirement without a test. The person sets it and fixes its expiry (until) and its scope (version) when ratifying it. With the five subkeys, in this order and filled in, it exempts while the reference date (--fecha) is between at and until, both included, and version is the requirement's; otherwise it gives requisito/exencion-vencida or requisito/exencion-ajena and does not exempt. Without --fecha it exempts with the warning requisito/exencion-sin-comprobar. The form from before 2.8.0 (only by, at and reason) gives requisito/exencion-antigua and does not exempt: it must be ratified again. Check the list on every run (P-142): requisito/exento appears whenever any subkey has a value.",
  "Último día en que vale la exención, incluido. No es anterior a at.":
    "Last day on which the exemption is valid, inclusive. It is not earlier than at.",
  "La version del requisito a la que se aplica. Si el requisito cambia de versión, la exención hay que ratificarla de nuevo.":
    "The requirement version it applies to. If the requirement changes version, the exemption must be ratified again.",
  "un caso de un requisito `ratified` no tiene ninguna prueba que lo nombre y el requisito no tiene una `test_exemption` que dispense (el mensaje dice si la tiene pero no vale)":
    "a case of a `ratified` requirement has no test that names it and the requirement has no `test_exemption` that exempts it (the message says if it has one that is not valid)",
  "un requisito tiene `test_exemption` con al menos una subclave con valor; el aviso dice quién, cuándo y por qué, y el estado de la exención (P-142 pide listarlo en cada ejecución)":
    "a requirement has `test_exemption` with at least one subkey filled in; the warning says who, when and why, and the state of the exemption (P-142 asks for it to be listed on every run)",
  "una `test_exemption` de un requisito `ratified` tiene exactamente `by`, `at` y `reason`, con valor (la forma de la 2.7.x); no dispensa y hay que ratificarla de nuevo con `until` y `version`":
    "a `test_exemption` of a `ratified` requirement has exactly `by`, `at` and `reason`, filled in (the 2.7.x form); it does not exempt and must be ratified again with `until` and `version`",
  "la `version` de la exención no es la `version` del requisito; no dispensa":
    "the `version` of the exemption is not the requirement's `version`; it does not exempt",
  "la fecha de `--fecha` está fuera de `[at, until]` (los dos extremos incluidos); no dispensa":
    "the `--fecha` date is outside `[at, until]` (both ends included); it does not exempt",
  "la exención está bien formada y no es ajena, y no se ha dado `--fecha`; dispensa, con este aviso":
    "the exemption is well formed and not for another version, and `--fecha` has not been given; it exempts, with this warning",
  "el apartado «Encargo y consumo» del relevo no tiene sus cinco líneas con su etiqueta, en orden y con valores de su forma, o la unidad de `Consumido` no es la de `Límite`":
    "the «Assignment and usage» section of the handover does not have its five lines with their labels, in order and with values in their form, or the unit of `Used` is not that of `Limit`",
  "`Consumido` es mayor que `Límite`, con las dos cantidades válidas y la misma unidad":
    "`Used` is greater than `Limit`, with both quantities valid and the same unit",
  "Al integrar (comprobar-modelo --integrar) se exigen además cierre y ejecucion.json (execution.json en inglés), descritos en entidades.ejecucion; fuera de la integración no son obligatorios en un cambio abierto.":
    "When integrating (comprobar-modelo --integrar), the closing and execution.json (ejecucion.json in Spanish) are also required, as described in entidades.ejecucion; outside integration they are not mandatory in an open change.",
  "El commit del cierre del cambio.":
    "The commit at which the change was closed.",
  "SHA-256 (64 hex) del árbol que se integró; misma definición que arbol.":
    "SHA-256 (64 hex) of the tree that was integrated; same definition as arbol.",
  "Las parejas previstas (parejas del inventario de destino de los requisitos de Añadidos, Modificados y Renombrados), ordenadas por caso y luego prueba en bytes UTF-8, sin repetidas. Puede ser [].":
    "The expected pairs (pairs in the destination inventory for the requirements under Added, Modified and Renamed), sorted by case and then by test in UTF-8 bytes, with no repeats. It may be [].",
  "Una por requisito del cambio, ordenada por identificador. La huella es de 64 hex.":
    "One per requirement of the change, sorted by identifier. The fingerprint is 64 hex.",
  "Una por vuelta; puede ser [].":
    "One per run; it may be [].",
  "Evidencia de ejecución de un cambio. La escribe el programa de pruebas del proyecto, no el agente. No existe en cambios 2.7.x ni hace falta en modo normal; al integrar (comprobar-modelo --integrar) es obligatoria. No es un sexto fichero de la carpeta del cambio: la carpeta sigue siendo abierta.":
    "Execution evidence for a change. It is written by the project's test program, not by the agent. It does not exist in 2.7.x changes and is not needed in normal mode; when integrating (comprobar-modelo --integrar) it is mandatory. It is not a sixth file of the change folder: the folder remains open.",
  "Una clave repetida o ausente, una lista fuera de orden o repetida, un texto vacío o una prueba incoherente es json/forma (línea 0, con el nombre del fichero como identificador); con forma inválida no se evalúa nada derivado del fichero.":
    "A repeated or missing key, a list out of order or with repeats, an empty text or an inconsistent test is json/forma (line 0, with the file name as identifier); with an invalid shape nothing derived from the file is evaluated.",
  "Solo un intento cuyo arbol es el de arbol_integrado acredita; los demás son obsoletos.":
    "Only a run whose arbol is the one in arbol_integrado vouches for the change; the others are obsolete.",
  "`cierre.md` | `outcome` | el cambio":
    "`closing.md` | `outcome` | the change",
  "`cierre.md` | `closed_at` | el cambio":
    "`closing.md` | `closed_at` | the change",
  "`propuesta.md` | `ratified_commit` | el cambio":
    "`proposal.md` | `ratified_commit` | the change",
  "`propuesta.md` | primera distinta | el cambio":
    "`proposal.md` | first differing line | the change",
  "`deltas.md` | primera distinta | el cambio":
    "`deltas.md` | first differing line | the change",
  "la ficha o `deltas.md` | `version` o encabezado | el requisito":
    "the requirement file or `deltas.md` | `version` or heading | the requirement",
  "la ficha o el fichero de casos | primera distinta | el requisito o el caso":
    "the requirement file or the cases file | first differing line | the requirement or the case",
  "`tests/dientes.yaml` | 0 | el caso":
    "`tests/teeth.yaml` | 0 | the case",
  "la ficha o el fichero de casos | `test_exemption` o primera distinta | el requisito":
    "the requirement file or the cases file | `test_exemption` or first differing line | the requirement",
  "`tests/dientes.yaml` (pareja) o `deltas.md` (caso) | 0 o encabezado | el caso":
    "`tests/teeth.yaml` (pair) or `deltas.md` (case) | 0 or heading | the case",
  "ficha, casos o inventario | primera distinta | el requisito":
    "requirement file, cases or inventory | first differing line | the requirement",
  "la ficha | primera distinta (1 en las altas) | el requisito":
    "the requirement file | first differing line (1 for additions) | the requirement",
  "la ficha | primera distinta | el requisito":
    "the requirement file | first differing line | the requirement",
  "`ejecucion.json` | 0, `commit`, `plan` o `integrado` | el cambio, el commit, la pareja o el requisito":
    "`execution.json` | 0, `commit`, `plan` or `integrado` | the change, the commit, the pair or the requirement",
  "`ejecucion.json` | `arbol_integrado` | el cambio":
    "`execution.json` | `arbol_integrado` | the change",
  "`ejecucion.json` | `n` | el `n`":
    "`execution.json` | `n` | the `n`",
  "`ejecucion.json` | `plan` | el caso":
    "`execution.json` | `plan` | the case",
  "`cierre.md` | la fila o la cabecera de la tabla | el caso":
    "`closing.md` | the row or the table header | the case",
  "En un cambio abierto, un requisito de Añadidos no existe todavía en specs/ y uno de Modificados, Eliminados o Renombrados sí existe (delta/forma). Excepción: en el cambio que se integra (comprobar-modelo --integrar CAMBIO) el Añadido ya existe en specs/, ratificado en la versión 1, y no es delta/forma; otro cambio abierto que añada un requisito que ya existe sigue dando delta/forma. En un cambio archivado no se compara con specs/: es historia.":
    "In an open change, a requirement under Added does not yet exist in specs/ and one under Modified, Removed or Renamed does (delta/forma). An archived change is not compared with specs/: it is history. Exception: in the change being integrated (comprobar-modelo --integrar CHANGE) the added requirement already exists in specs/, ratified at version 1, and is not delta/forma; another open change that adds a requirement that already exists still gives delta/forma.",
  "json/forma con esquema completo solo se aplica a conocimiento-agentico.json y a los ficheros de casos en JSON, cuyo esquema está en este modelo. De contracts/estructura.json y de la configuración de los hooks solo se comprueba que existen y que son JSON válido; su esquema es el de su pieza (P-141, los hooks). En la 2.8.0 se aplica también a changes/<cambio>/ejecucion.json (execution.json en inglés), con la forma de entidades.ejecucion.":
    "json/forma with the full schema only applies to conocimiento-agentico.json and to case files in JSON, whose schema is in this model. For contracts/structure.json and the hook configuration, the checker only makes sure they exist and are valid JSON; their schema is that of their piece (P-141, the hooks). From 2.8.0 it also applies to changes/<change>/execution.json (ejecucion.json in Spanish), with the shape given in entidades.ejecucion.",
  "2: tabla de 8 columnas; 3: tabla de 11 (con Más amplio, Cálculo y Unidad). Mezclar versión y columnas es tabla/columnas.":
    "2: table of 8 columns; 3: table of 11 (with Broader, Calculation and Unit). Mixing the version and the columns is tabla/columnas.",
  "Opcional. Vocabularios externos citados desde el glosario, ordenados por contexto en bytes UTF-8, sin repetidos. Solo se comprueba la forma.":
    "Optional. External vocabularies cited from the glossary, ordered by context in UTF-8 bytes, without repeats. Only the form is checked.",
  "REV-NNNN, igual al nombre del fichero (id/fichero).":
    "REV-NNNN, equal to the file name (id/fichero).",
  "La pieza revisada. No se exige que esté en piezas.":
    "The piece reviewed. It need not be among the installed pieces.",
  "Una línea. No se exige que siga instalada.":
    "One line. It need not still be installed.",
  "El commit examinado. Se resuelve solo en --vinculos.":
    "The commit examined. It is resolved only with --vinculos.",
  "si la revisión no pertenece a un cambio":
    "if the review does not belong to a change",
  "Nombre de un cambio abierto o archivado (enlace/roto si no existe).":
    "Name of an open or archived change (enlace/roto if it does not exist).",
  "Una unidad por línea (- <unidad>). Hallazgos y Sin hallazgos son disjuntos y su unión es el Alcance (alcance/cobertura). La unidad de un hallazgo es la ruta de su celda Dónde; el contrato puede declarar otra.":
    "One unit per line (- <unit>). Findings and No findings are disjoint and their union is the Scope (alcance/cobertura). The unit of a finding is the path in its Where cell; the contract may declare another.",
  "Sin contrato, un identificador libre (^[a-z][a-z0-9-]*$). Con contrato, uno de sus tiposDeHallazgo (es o en según el idioma).":
    "Without a contract, a free identifier (^[a-z][a-z0-9-]*$). With a contract, one of its tiposDeHallazgo (es or en according to the language).",
  "El agente escribe open; una persona pone accepted o rejected. No lleva firma.":
    "The agent writes open; a person sets accepted or rejected. It carries no signature.",
  "REV-NNNN-HNN, o - (siempre - en docs/correspondencias.md).":
    "REV-NNNN-HNN, or - (always - in docs/correspondences.md).",
  "Identificador global de término, sin prefijo de contexto.":
    "Global term identifier, without a context prefix.",
  "Desde la 2.9.1 va siempre vacía: el margen lo declara el término en su Unidad y cualquier contenido es tabla/celda. En un proyecto 2.9.0 es un número mayor o igual que 0 (vacío es 0) que se aplica a las tres comparaciones de la fila.":
    "Always empty since 2.9.1: the term declares the margin in its Unit and any content is tabla/celda. In a 2.9.0 project it is a number greater than or equal to 0 (empty means 0) that applies to the three comparisons of the row.",
  "Obligatorio si Valor A y Valor B están vacíos (evidencia cualitativa).":
    "Mandatory if Value A and Value B are empty (qualitative evidence).",
  "Termina en ?.":
    "Ends in ?.",
  "El porqué de la pregunta, en una línea.":
    "The reason for the question, in one line.",
  "Una unidad por línea.":
    "One unit per line.",
  "Carpeta abierta: solo se vigila que los ficheros llamados REV-*.md tengan el nombre REV-NNNN.md (id/formato). Una revisión se resuelve contra su base_commit, nunca contra el árbol actual.":
    "Open folder: the only check is that files called REV-*.md are named REV-NNNN.md (id/formato). A review is resolved against its base_commit, never against the current tree.",
  "Obligatorio e igual al nombre de la carpeta (id/fichero), abierta o archivada.":
    "Mandatory and equal to the folder name (id/fichero), open or archived.",
  "Solo proposed; ratified es ficha/valor.":
    "Only proposed; ratified is ficha/valor.",
  "Cada NOMBRE tiene que aparecer en un fichero versionado del commit base fuera de docs/ y changes/, o ser el Nombre en el código de un término (valores/nombre, en --vinculos).":
    "Each NAME must appear in a versioned file of the base commit outside docs/ and changes/, or be the Name in code of a term (valores/nombre, with --vinculos).",
  "La orden que se ejecuta desde la raíz. Obligatoria con evidencia prueba o ejecucion; vacía con codigo o documento.":
    "The command run from the root. Mandatory with prueba or ejecucion evidence; empty with codigo or documento.",
  "Código de salida, dos puntos y un resumen (0: 4 passed). Estado comprobado exige que empiece por 0: .":
    "Exit code, a colon and a summary (0: 4 passed). Status comprobado requires it to start with 0: .",
  "Con prueba, la ubicación de la prueba; con ejecucion, la de lo ejercitado. Un fichero que existe no acredita nada.":
    "With prueba, the location of the test; with ejecucion, that of what was exercised. A file that exists proves nothing.",
  "No es un sexto fichero de la carpeta del cambio (cambio.ficheros no cambia): un fichero con ese nombre en la carpeta de un cambio, abierto o archivado, se lee como entidad. Una observación nunca se ratifica tal cual.":
    "It is not a sixth file of the change folder (cambio.ficheros does not change): a file with that name in the folder of a change, open or archived, is read as an entity. An observation is never ratified as it stands.",
  "Documento sin cabecera de ficha con la misma tabla de parejas (columna Hallazgo siempre -, identificadores Pnn locales). Una pareja es una propuesta: no lleva Estado ni se ratifica; aceptarla es del titular del vocabulario.":
    "A document without a card header with the same pairs table (Finding column always -, local Pnn identifiers). A pair is a proposal: it carries no Status and is not ratified; accepting it is up to the owner of the vocabulary.",
  "git/grupo: las rutas de cada grupo son las que da git status --porcelain=v2 --untracked-files=all. El fichero de la respuesta se guarda fuera del árbol del proyecto para no alterar git status. Desde la 2.9.1, con un contrato de conversación cuya salida.entidad es resumenDeCambios (solo admite el canal conversacion; con otro canal es json/forma), los tres encabezados son obligatorios aunque Git esté limpio: cada uno que falte es git/grupo en la línea 0 de la respuesta (varios ausentes salen como una sola línea, porque tienen las mismas coordenadas). --pieza ID elige el contrato cuando hay más de uno de conversación y es obligatorio si hay ambigüedad; también puede elegir un contrato de canal ambos. Desde la 2.9.2, sin --pieza no se selecciona ningún contrato (aunque haya uno solo): no se exige resumen ni se comprueban los recuentos de ambos.":
    "git/grupo: the paths of each group are those given by git status --porcelain=v2 --untracked-files=all. The response file is kept outside the project tree so as not to alter git status. Since 2.9.1, with a conversation contract whose salida.entidad is resumenDeCambios (it only admits the conversacion channel; with another channel it is json/forma), the three group headings are mandatory even when Git is clean: each missing one is git/grupo on line 0 of the response (several missing ones come out as a single line, because they share coordinates). --pieza ID chooses the contract when there is more than one conversation contract, and it is mandatory if there is any ambiguity; it can also choose a contract with channel ambos. Since 2.9.2, without --pieza no contract is selected (even if there is only one): no summary is required and the counts of ambos are not checked.",
  "Lo que un agente dice en la conversación sobre la copia de trabajo. No se guarda; el comprobador la recibe con --respuesta FICHERO (o - por la entrada estándar). Su regla git/grupo se evalúa en --vinculos.":
    "What an agent says in the conversation about the working copy. It is not stored; the checker receives it with --respuesta FILE (or - on standard input). Its git/grupo rule is evaluated with --vinculos.",
  "El contrato de una pieza, instalado en el proyecto. Solo si está instalado se aplican las reglas que dependen de él; sin contrato, una revisión es válida con las reglas comunes. Texto de la pieza y contrato van separados. Una regla nunca nombra una pieza concreta.":
    "The contract of a piece, installed in the project. The rules that depend on it apply only if it is installed; without a contract, a review is valid under the common rules. The text of the piece and the contract are kept apart. A rule never names a specific piece.",
  "ruta:línea (src/cola.py:31), ruta#nombre (tests/matricula.feature#FR-002-C01) o ruta. La línea es un entero desde 1; la ruta es relativa, sin ./ ni .., con /.":
    "path:line (src/cola.py:31), path#name (tests/matricula.feature#FR-002-C01) or path. The line is an integer from 1; the path is relative, without ./ or .., with /.",
  "Lista separada por comas de identificadores (FR, caso, ADR, término) o ubicaciones; - si no afecta a nada. Sin repetidos.":
    "Comma-separated list of identifiers (FR, case, ADR, term) or locations; - if it affects nothing. No repeats.",
  "k=v;… (separados por punto y coma y un espacio opcional) con k identificador de término y v un numero. - si no hay entradas.":
    "k=v;… (separated by a semicolon and an optional space) with k a term identifier and v a number. - if there are no inputs.",
  "NOMBRE=v;… con NOMBRE un identificador del código (^[A-Za-z_][A-Za-z0-9_]*$, como MAX_PAGINAS) y v un numero. Vacío si no hay.":
    "NAME=v;… with NAME a code identifier (^[A-Za-z_][A-Za-z0-9_]*$, such as MAX_PAGINAS) and v a number. Empty if there are none.",
  "Cálculo de un término: números decimales con punto en los dos idiomas, identificadores de término, + - * /, paréntesis, y las funciones min(a, b), max(a, b) y round(x, n) con n entero literal entre 0 y 9. Nada más: no hay eval.":
    "Calculation of a term: decimal numbers with a point in both languages, term identifiers, + - * /, parentheses, and the functions min(a, b), max(a, b) and round(x, n) with n a literal integer between 0 and 9. Nothing else: there is no eval.",
  "Decimal exacto: ^-?(0|[1-9][0-9]*)([,.][0-9]+)?$, con coma en castellano y punto en inglés, sin exponente, NaN ni infinito. Sin tope de dígitos.":
    "Exact decimal: ^-?(0|[1-9][0-9]*)([,.][0-9]+)?$, with a comma in Spanish and a point in English, no exponent, NaN or infinity. No limit on digits.",
  "json/forma con esquema completo solo se aplica a conocimiento-agentico.json y a los ficheros de casos en JSON, cuyo esquema está en este modelo. De contracts/estructura.json y de la configuración de los hooks solo se comprueba que existen y que son JSON válido; su esquema es el de su pieza (P-141, los hooks). En la 2.8.0 se aplica también a changes/<cambio>/ejecucion.json (execution.json en inglés), con la forma de entidades.ejecucion. En la 2.9.0 se aplica también a contracts/piezas/<pieza>.json (contratoDePieza) solo en lo que el comprobador usa, y la clave vocabularios de conocimiento-agentico.json.":
    "json/forma with a full schema applies only to conocimiento-agentico.json and to the case files in JSON, whose schema is in this model. For contracts/estructura.json and the hooks configuration the only check is that they exist and are valid JSON; their schema is that of their piece (P-141, the hooks). In 2.8.0 it also applies to changes/<change>/ejecucion.json (execution.json in English), with the shape of entidades.ejecucion. In 2.9.0 it also applies to contracts/piezas/<piece>.json (contratoDePieza), only in what the checker uses, and to the vocabularios key of conocimiento-agentico.json.",
  "Markdown con los apartados de resumenDeCambios (Preparados, Sin preparar, Sin seguimiento, Riesgos), cada uno con su tabla. En un contrato con canal ambos, la primera línea es la ruta del fichero y siguen una línea por tipo de hallazgo con al menos un hallazgo, <tipo>: <número>, en el orden de tiposDeHallazgo.":
    "Markdown with the sections of resumenDeCambios (Staged, Not staged, Untracked, Risks), each with its table. In a contract with channel ambos, the first line is the path of the file and a line follows for each finding type with at least one finding, <type>: <number>, in the order of tiposDeHallazgo.",
  "H, Q y P de una revisión llevan el identificador completo (REV-0001-H01), consecutivo desde 01 dentro del fichero en cualquier orden de presentación (id/salto si no); no entran en ultimos. Q de una observación y P de correspondencias son locales a su fichero.":
    "H, Q and P of a review carry the full identifier (REV-0001-H01), consecutive from 01 within the file in any presentation order (id/salto if not); they do not enter ultimos. Q of an observation and P of correspondences are local to their file.",
  "revisión":
    "review",
  "docs/correspondencias.md":
    "docs/correspondences.md",
  "Único en todo el glosario, también frente a los sinónimos de cualquier término (comparados sin mayúsculas, sin tildes y sin espacios a los lados). uses_terms lleva siempre el identificador sin cualificar. Se fija al proponerlo y no cambia. En el glosario, el término citado de un vocabulario externo se escribe contexto:nombreFijo; su nombreFijo es único en todo el glosario (glosario/repetido) y se usa sin cualificar en uses_terms.":
    "Unique across the whole glossary, also against the synonyms of any term (compared without capitals, accents or surrounding spaces). uses_terms always carries the unqualified identifier. It is fixed when the term is proposed and does not change. In the glossary, a term cited from an external vocabulary is written context:fixedName; its fixed name is unique across the whole glossary (glosario/repetido) and is used unqualified in uses_terms.",
  "De una cita de fuera solo se comprueba la forma. En la celda Identificador del glosario solo caben citas de términos (contexto:nombreFijo); contexto:ADR-009 allí es id/formato. Su contexto tiene que estar declarado en vocabularios (vocabulario/sin-declarar).":
    "Only the form of an outside citation is checked. Only citations of terms (context:fixedName) fit in the glossary Identifier cell; context:ADR-009 there is id/formato. Its context must be declared in vocabularios (vocabulario/sin-declarar).",
  "ultimos lleva siempre las seis claves FR, NFR, SEC, INT, ADR y C, en ese orden, con 0 si no se ha usado; C es un mapa con una clave por requisito que tenga casos, en orden alfabético. Se escribe con la sangría de dos espacios del JSON, no en una línea. Pueden seguir a C, opcionales y en este orden, REV y OBS (2.9.0): si faltan, su cuenta es 0 y cualquier REV-NNNN u OBS-NNN que exista da id/cuenta.":
    "ultimos always carries the six keys FR, NFR, SEC, INT, ADR and C, in that order, with 0 if not used; C is a map with one key per requirement that has cases, in alphabetical order. It is written with the JSON two-space indentation, not on one line. REV and OBS (2.9.0) may follow C, optional and in that order: if absent, their count is 0 and any REV-NNNN or OBS-NNN that exists gives id/cuenta.",
  "en un proyecto aislado se entiende project":
    "in an isolated project, the scope is understood to be project",
  "El ámbito de la decisión. Un proyecto aislado escribe project o lo deja vacío.":
    "The scope of the decision. An isolated project writes project or leaves it empty.",
  "si scope es project o está vacío":
    "if scope is project or empty",
  "El identificador del ámbito (el perfil tecnológico, por ejemplo frontend).":
    "The scope identifier (the technology profile, for example frontend).",
  "Condiciones sobre hechos declarados del proyecto (lenguaje, tipo de componente, datos personales). [] si siempre aplica. En la 2.10.0 el comprobador no las evalúa.":
    "Conditions on declared facts of the project (language, component type, personal data). [] if it always applies. In 2.10.0 the checker does not evaluate them.",
  "Quién puede ratificar excepciones a esta decisión. [] si no admite excepciones. En la 2.10.0 el comprobador no la cruza con las excepciones.":
    "Who may ratify exceptions to this decision. [] if it admits no exceptions. In 2.10.0 the checker does not cross it with the exceptions.",
  "en un proyecto aislado":
    "in an isolated project",
  "Si el ámbito inferior debe cumplirla o solo se le recomienda.":
    "Whether the lower scope must comply with it or is only recommended to.",
  "Decisiones a las que esta concreta. Fuera del proyecto se cita por ámbito e identificador (corporate:ADR-0003, profile/frontend:ADR-0012).":
    "Decisions that this one makes more specific. Outside the project it is cited by scope and identifier (corporate:ADR-0003, profile/frontend:ADR-0012).",
  "Decisiones que esta presupone.":
    "Decisions that this one presupposes.",
  "Decisiones obligatorias de las que esta se aparta; en una versión posterior exigirá una excepción vigente (jerarquía reservada).":
    "Mandatory decisions that this one departs from; a later version will require a valid exception (hierarchy reserved).",
  "EXC-NNNN, igual al nombre del fichero (id/fichero).":
    "EXC-NNNN, equal to the file name (id/fichero).",
  "La decisión afectada, con su ámbito si no es del proyecto.":
    "The decision concerned, with its scope if it is not the project's.",
  "Dónde se aplica la excepción.":
    "Where the exception applies.",
  "si scope es project":
    "if scope is project",
  "El identificador del ámbito donde se aplica.":
    "The identifier of the scope where it applies.",
  "Fecha de vencimiento.":
    "Expiry date.",
  "Una excepción permite que un ámbito inferior se aparte de una decisión obligatoria de un ámbito superior. Es la única subcarpeta que admite adr/. Pasada la fecha expires_at cuenta como vencida aunque nadie cambie su estado. En la 2.10.0 solo se valida su forma: el cruce con la jerarquía de decisiones (decision/jerarquia, excepcion/autoridad) está reservado.":
    "An exception lets a lower scope depart from a mandatory decision of a higher scope. It is the only subfolder that adr/ admits. Once the expires_at date has passed it counts as expired even if nobody changes its status. In 2.10.0 only its form is validated: the cross with the decision hierarchy (decision/jerarquia, excepcion/autoridad) is reserved.",
  "Las revisiones (REV-NNNN) de las que nace el cambio. [] si no nace de ninguna. Cada una debe existir (enlace/roto).":
    "The reviews (REV-NNNN) the change comes from. [] if it comes from none. Each must exist (enlace/roto).",
  "El identificador del pull request; igual al nombre del fichero (id/fichero).":
    "The pull request identifier; equal to the file name (id/fichero).",
  "El commit de la rama de origen.":
    "The commit of the source branch.",
  "El commit de la rama de destino.":
    "The commit of the destination branch.",
  "El commit sobre el que se ejecutaron los controles y que aprueban los dueños.":
    "The commit on which the checks were run and which the owners approve.",
  "Los nombres de los cambios incluidos; cada uno debe existir (enlace/roto).":
    "The names of the included changes; each must exist (enlace/roto).",
  "Los ficheros afectados con su dueño.":
    "The affected files with their owner.",
  "La lista de controles del proyecto con su orden. resultado es pass, fail u omitido; motivo es texto (vacío si no hay).":
    "The project's list of checks, in order. resultado is pass, fail or omitido; motivo is text (empty if there is none).",
  "Una por dueño de ficheros afectados.":
    "One per owner of affected files.",
  "Lo que viaja junto hacia la rama principal (en Git, un pull request). Es opcional. La escribe el programa de integración, no el agente; cada cambio incluido la nombra en su cierre.md. Las claves van en castellano en las dos lenguas, como en ejecucion.json. Las reglas de permisos y los hooks del proyecto (.claude/, .codex/) son controles anteriores a la entrega y no se repiten aquí. El dueño de cada fichero lo escribe en la entrega el programa de integración a partir de su fuente de propietarios (CODEOWNERS).":
    "What travels together to the main branch (in Git, a pull request). It is optional. The integration program writes it, not the agent; each included change names it in its cierre.md. The keys are in Spanish in both languages, as in ejecucion.json. The permission rules and the project hooks (.claude/, .codex/) are checks that come before the delivery and are not repeated here. The owner of each file is written into the delivery by the integration program from its source of owners (CODEOWNERS).",
  "Cada control obligatorio debe estar en pass, o en omitido con motivo; un fail o un omitido sin motivo es entrega/control. Los cinco controles por defecto de la verja deben aparecer.":
    "Each mandatory check must be pass, or omitido with a reason; a fail or an omitido without a reason is entrega/control. The five default checks of the gate must appear.",
  "Cada dueño de los ficheros afectados necesita una aprobación de una persona sobre el commit comprobado; si falta o es de otro commit, es entrega/aprobacion.":
    "Each owner of the affected files needs an approval from a person on the checked commit; if it is missing or belongs to another commit, it is entrega/aprobacion.",
  "si se usa pieces":
    "if pieces is used",
  "Para revisar varios elementos a la vez. Una revisión usa piece y piece_version, o pieces, nunca los dos (revision/pieza). [] si usa piece.":
    "To review several elements at once. A review uses piece and piece_version, or pieces, never both (revision/pieza). [] if it uses piece.",
  "Carpeta abierta: solo se vigila que los ficheros llamados REV-*.md tengan el nombre REV-NNNN.md (id/formato). Una revisión se resuelve contra su base_commit, nunca contra el árbol actual. Desde la 2.10.0 los hallazgos admiten en su contrato una columna opcional Evidencia con el EXP o la ruta que los respalda (aún no la comprueba el lector).":
    "Open folder: the only check is that files called REV-*.md are named REV-NNNN.md (id/formato). A review is resolved against its base_commit, never against the current tree. From 2.10.0 the findings admit in their contract an optional Evidencia column with the EXP or the path that backs them (the reader does not check it yet).",
  "EXP-NNNN, igual al nombre de la carpeta (id/fichero).":
    "EXP-NNNN, equal to the folder name (id/fichero).",
  "Quién lo ejecutó; puede ser un agente.":
    "Who ran it; it may be an agent.",
  "si nadie lo ha revisado":
    "if nobody has reviewed it",
  "Quién revisó el experimento y qué parte; puede ser un agente.":
    "Who reviewed the experiment and which part; it may be an agent.",
  "La revisión (REV-NNNN), la decisión (ADR-NNN) o el cambio al que sirve.":
    "The review (REV-NNNN), the decision (ADR-NNN) or the change it serves.",
  "El commit sobre el que se hizo.":
    "The commit on which it was made.",
  "si status no es done":
    "if status is not done",
  "La carpeta del material, relativa a la raíz del proyecto.":
    "The material folder, relative to the project root.",
  "SHA-256 de las líneas «<sha256>  <ruta relativa>» de todos los ficheros del material, ordenadas por ruta en orden de bytes y terminadas en salto de línea.":
    "SHA-256 of the lines «<sha256>  <relative path>» of all the files of the material, sorted by path in byte order and ending in a line break.",
  "Obligatorio con contenido si status es done (experimento/incompleto).":
    "Mandatory with content if status is done (experimento/incompleto).",
  "Carpeta abierta: la de cada experimento guarda su ficha y su material. Solo se vigila que las carpetas llamadas EXP-* tengan el nombre EXP-NNNN y su ficha. Un experimento no decide nada: lo cita quien decide.":
    "Open folder: each experiment's folder holds its sheet and its material. The only check is that folders called EXP-* are named EXP-NNNN and have their sheet. An experiment decides nothing: whoever decides cites it.",
  "Con status done son obligatorios el contenido de Resultados y de Límites, material y material_sha256 (experimento/incompleto).":
    "With status done, the content of Resultados and Límites, material and material_sha256 are mandatory (experimento/incompleto).",
  "Con status done y el material en el árbol, la huella recalculada debe coincidir con material_sha256; si no, o si el material no está, es el aviso experimento/huella.":
    "With status done and the material in the tree, the recalculated fingerprint must match material_sha256; otherwise, or if the material is missing, it is the warning experimento/huella.",
  "Reservado en la 2.10.0: reviewed_by obligatorio cuando una decisión o un cambio ratificado cita el experimento (todavía no hay campo de cita).":
    "Reserved in 2.10.0: reviewed_by mandatory when a decision or a ratified change cites the experiment (there is no citation field yet).",
  "un experimento `done` no tiene contenido en Resultados o en Límites, o le faltan `material` o `material_sha256` (2.10.0)":
    "a `done` experiment has no content in Resultados or Límites, or lacks `material` or `material_sha256` (2.10.0)",
  "la huella recalculada del material no es `material_sha256`, o el material no está en el árbol (2.10.0)":
    "the recalculated fingerprint of the material is not `material_sha256`, or the material is not in the tree (2.10.0)",
  "un control obligatorio de una entrega está en `fail`, o `omitido` sin motivo, o faltan controles de la verja (2.10.0)":
    "a mandatory check of a delivery is `fail`, or `omitido` without a reason, or checks of the gate are missing (2.10.0)",
  "un dueño de ficheros afectados no tiene aprobación, la aprobación es de otro commit que el comprobado, o no es de una persona (2.10.0)":
    "an owner of affected files has no approval, the approval is for a different commit than the checked one, or is not from a person (2.10.0)",
  "una revisión usa a la vez `piece` y `pieces`, ninguno, o `piece` sin `piece_version` o al revés (2.10.0)":
    "a review uses `piece` and `pieces` together, neither, or `piece` without `piece_version` or the reverse (2.10.0)",
  "el JSON de casos generado del Markdown no coincide con él: ruta, huella, versión, estado o casos (2.10.0)":
    "the case JSON generated from the Markdown does not match it: path, fingerprint, version, status or cases (2.10.0)",
  // lo que en el 3.0 cambia respecto de los textos anteriores
  "El 3.0 todavía no fija los ficheros propios de cada herramienta.": "Version 3.0 does not yet fix the files specific to each tool.",
  "specs/, cases/ y tests/protected/: solo su nota": "specs/, cases/ and tests/protected/: only their note",
  "changes/: solo su nota y archive/ con su nota": "changes/: only its note, plus archive/ with its own note",
  "Un nombre de la versión anterior, como los que traduce el migrador.": "A name from the previous version, such as the ones the migrator translates.",
  "Una carpeta de cambio con un punto o un espacio en el nombre.": "A change folder with a dot or a space in its name.",
  "De los documentos que solo explican, como README.md o las notas de cada carpeta, el modelo fija dónde van y no lo que cuentan.": "For documents that only explain, such as README.md or the folder notes, the model fixes where they go, not what they say.",
  "En una carpeta cerrada solo caben los ficheros del modelo y su nota. El resto de carpetas son abiertas: la de cada cambio, docs/, tests/ fuera de la de protegidas, contracts/ y lo que el modelo no nombra.": "A closed folder holds only the model’s files and its note. All other folders are open: the one for each change, docs/, tests/ outside the protected folder, contracts/ and anything the model does not name.",
  "agent-knowledge.json, clave `language`": "agent-knowledge.json, key `language`",
  "Los nombres de fichero, de clave y de columna van siempre en inglés. El idioma del proyecto decide lo que se escribe dentro: la prosa y los títulos de los apartados.": "File, key and column names are always in English. The project language decides what is written inside them: the prose and the section headings.",
  "model.json es el mismo fichero en los dos idiomas. Las plantillas se copian en el idioma del proyecto.": "model.json is the same file in both languages. Templates are copied in the project language.",
  "": "",
  "agent-knowledge.json, clave `sequences`": "agent-knowledge.json, key `sequences`",
  "`sequences` guarda el número más alto que se ha dado en cada secuencia: FR, NFR, SEC, INT, ADR y C, y además REV y OBS cuando se usan. C lleva una entrada por requisito con casos.": "`sequences` keeps the highest number handed out in each sequence: FR, NFR, SEC, INT, ADR and C, plus REV and OBS when they are used. C has one entry per requirement that has cases.",
  "Quien crea una pieza con número sube su cuenta en el mismo commit. Ningún identificador puede pasar de su cuenta.": "Whoever creates a numbered piece raises its count in the same commit. No identifier may go beyond its count.",
  "El número nuevo es la cuenta más uno, de modo que un número no se reutiliza aunque su ficha o su fila desaparezcan.": "The new number is the count plus one, so a number is never reused, even if its record or its row disappears.",
  "Si al unir dos ramas se repite un número, se renumera lo que siga proposed y no esté en la rama principal, y la cuenta queda en el mayor.": "If merging two branches repeats a number, the one that is still proposed and not on the main branch is renumbered, and the count keeps the higher value.",
  "De las plantillas y de la copia del modelo se comprueba qué ficheros hay, no su contenido.": "For the templates and the copy of the model, only which files are there is checked, not their content.",
  "`ratified-by` es la persona, `ratified-at` la fecha, `ratified-commit` el commit en el que estaba lo que aprobó y `ratified-content` la huella de esos bytes. La persona escribe la firma; check-names comprueba que la huella coincide con el fichero y que el commit existe en Git. La huella no cuenta los propios campos de la firma ni el paso de proposed a ratified: cualquier otra diferencia, incluida una errata, es una versión nueva, que se propone como delta en un cambio. Las decisiones no tienen versión: una decisión ratificada no se modifica, se sustituye por otra.": "`ratified-by` is the person, `ratified-at` the date, `ratified-commit` the commit holding what they approved and `ratified-content` the fingerprint of those bytes. The person writes the signature; check-names verifies that the fingerprint matches the file and that the commit exists in Git. The fingerprint leaves out the signature fields themselves and the step from proposed to ratified: any other difference, a typo included, is a new version, proposed as a delta within a change. Decisions have no version: a ratified decision is not edited, it is replaced by another one.",
  "El comprobador 3.0, check-names, viene con los materiales: es un programa que se ejecuta con Node sobre la carpeta del proyecto. Los casos de conformidad de esta versión todavía no están publicados.": "The 3.0 checker, check-names, ships with the materials: it is a program you run with Node on the project folder. Conformance cases for this version are not published yet.",
 'La orden de comprobación es check-names: se ejecuta con Node indicando la carpeta del proyecto, y admite el idioma de los mensajes con `--lang es` o `--lang en`.': 'The check command is check-names: you run it with Node, giving it the project folder, and choose the message language with `--lang es` or `--lang en`.',
  'Sale con 0 si no hay errores y con 1 si hay alguno; los avisos no cambian la salida.': 'It exits with 0 when there are no errors and with 1 when there is any; warnings do not change the exit code.',
};
