# El modelo 3.0 (en obras), descrito

Generado a partir del modelo y de sus diccionarios de rótulos. El modelo está en obras y algún nombre puede cambiar. Un valor opcional puede tener una clave obligatoria. Por ejemplo, las cuatro claves de ratificación se escriben siempre y sus valores quedan vacíos hasta que se ratifica.

## Tipos de ficha

### Propósito (`purpose`)

Documento único del proyecto que dice qué se quiere construir, para quién y con qué límites. Las intenciones parten de él.

- Fichero: `intentions/purpose.md`
- Estados: Propuesto (`proposed`), Ratificado (`ratified`)

#### Cabecera

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Versión del esquema | `schema-version` | sí | Versión mayor del modelo con la que se escribió el documento (3). Dice con qué reglas se lee. |
| Tipo de documento | `artifact-type` | sí | Tipo de documento. Es un valor fijo de la entidad y confirma qué documento es la ficha. |
| Estado | `status` | sí | Estado del documento en la máquina de estados común: `proposed` mientras se propone, `ratified` cuando una persona lo aprobó y, donde se admite, `deprecated` cuando se retiró. El agente solo escribe `proposed`; ratificar o retirar lo decide una persona. |
| Responsable | `owner` | sí | Persona responsable del documento, la que decide sobre él. No puede ser un agente. |
| Ratificado por | `ratified-by` | según el caso | Persona que ratificó el documento. Queda vacío mientras el documento está `proposed`. Una ratificación hecha con otro modelo no se hereda: al migrar se vacía y la persona vuelve a ratificar. |
| Ratificado el | `ratified-at` | según el caso | Fecha de la ratificación. Queda vacía mientras no se haya ratificado. |
| Commit de ratificación | `ratified-commit` | según el caso | Identificador del commit declarado al ratificar: 40 caracteres hexadecimales en minúsculas. Si el proyecto está dentro de un repositorio Git (salvo que lleve `.sin-comprobar-git`), el comprobador exige que el commit exista y contenga el documento tal como se ratificó (`name-046`); sin Git lo avisa (`name-047`). Junto con el firmante y la fecha permite detectar la reutilización de una firma retirada (`name-043`). |
| Huella del contenido ratificado | `ratified-content` | según el caso | Huella `sha256:` de los bytes del documento entero. Para calcularla se vacían los cuatro campos `ratified-*` y, si hay `status`, `proposed` y `ratified` se consideran equivalentes. La calcula la herramienta de ratificar; cambiar solo el firmante, la fecha o el commit no la modifica. Si falta o no coincide cuando se exige, el comprobador da `name-044` y el visor retira los candados. |

#### Apartados

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Qué queremos | `what` | sí | Qué se quiere construir, con las palabras del proyecto. |
| Para quién | `who` | sí | Para quién es: las personas o equipos que lo usarán o lo pedirán. |
| Límites | `limits` | sí | Lo que queda fuera o lo que no se debe hacer. |

### Intención (`intention`)

Lo que la persona pide, con sus palabras, antes de convertirse en requisito. Una intención puede originar varios requisitos.

- Fichero: `intentions/{id}.md`
- Estados: Propuesto (`proposed`), Ratificado (`ratified`)

#### Cabecera

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Versión del esquema | `schema-version` | sí | Versión mayor del modelo con la que se escribió el documento (3). Dice con qué reglas se lee. |
| Tipo de documento | `artifact-type` | sí | Tipo de documento. Es un valor fijo de la entidad y confirma qué documento es la ficha. |
| Identificador | `id` | sí | Identificador `INT-NNNN`, igual al nombre del fichero. |
| Estado | `status` | sí | Estado del documento en la máquina de estados común: `proposed` mientras se propone, `ratified` cuando una persona lo aprobó y, donde se admite, `deprecated` cuando se retiró. El agente solo escribe `proposed`; ratificar o retirar lo decide una persona. |
| Pedida por | `requested-by` | sí | Persona que hizo la petición. |
| Recibida el | `received-at` | sí | Fecha en que llegó la petición. |
| Ratificado por | `ratified-by` | según el caso | Persona que ratificó el documento. Queda vacío mientras el documento está `proposed`. Una ratificación hecha con otro modelo no se hereda: al migrar se vacía y la persona vuelve a ratificar. |
| Ratificado el | `ratified-at` | según el caso | Fecha de la ratificación. Queda vacía mientras no se haya ratificado. |
| Commit de ratificación | `ratified-commit` | según el caso | Identificador del commit declarado al ratificar: 40 caracteres hexadecimales en minúsculas. Si el proyecto está dentro de un repositorio Git (salvo que lleve `.sin-comprobar-git`), el comprobador exige que el commit exista y contenga el documento tal como se ratificó (`name-046`); sin Git lo avisa (`name-047`). Junto con el firmante y la fecha permite detectar la reutilización de una firma retirada (`name-043`). |
| Huella del contenido ratificado | `ratified-content` | según el caso | Huella `sha256:` de los bytes del documento entero. Para calcularla se vacían los cuatro campos `ratified-*` y, si hay `status`, `proposed` y `ratified` se consideran equivalentes. La calcula la herramienta de ratificar; cambiar solo el firmante, la fecha o el commit no la modifica. Si falta o no coincide cuando se exige, el comprobador da `name-044` y el visor retira los candados. |
| Ticket | `ticket` | no | Clave del ticket del gestor de tareas que originó la petición; vacía si no hay ticket. El modelo no depende de ningún gestor concreto. |

#### Apartados

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Petición | `request` | sí | Las palabras de la persona tal como llegaron, sin resumir ni corregir. |
| Aclaraciones | `clarifications` | sí | Preguntas del agente y respuestas de la persona sobre la petición. Puede quedar vacío. |

### Capacidad (`capability`)

Tema del proyecto. La carpeta `specs/{name}/` agrupa sus requisitos y aparece con el primero de ellos.

- Fichero: `specs/{name}/`

### Requisito (`requirement`)

Comportamiento observable que el sistema debe tener, con identificador FR-NNN, NFR-NNN o SEC-NNN según sea funcional, de calidad o de seguridad.

- Fichero: `specs/{capability}/{id}.md`
- Estados: Propuesto (`proposed`), Ratificado (`ratified`), Retirado (`deprecated`)

#### Cabecera

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Versión del esquema | `schema-version` | sí | Versión mayor del modelo con la que se escribió el documento (3). Dice con qué reglas se lee. |
| Tipo de documento | `artifact-type` | sí | Tipo de documento. Es un valor fijo de la entidad y confirma qué documento es la ficha. |
| Identificador | `id` | sí | Identificador `FR-NNN`, `NFR-NNN` o `SEC-NNN`, igual al nombre del fichero sin extensión. Se conserva al renombrar el requisito. |
| Estado | `status` | sí | Estado del requisito: `proposed` mientras se propone, `ratified` cuando una persona lo aprobó y `deprecated` cuando una persona lo retiró. Pasos permitidos: sin estado → `proposed` (el agente o una persona); `proposed` → `ratified` (una persona, con la firma completa); `proposed` → `deprecated` (una persona, con autor, fecha y motivo); `ratified` → `deprecated` (una persona, con la firma histórica sin cambios, la retirada y `replaced-by`). Un retirado no se reactiva y `ratified` → `proposed` solo lo hace la migración cuando retira la firma y esta consta en `migration/firmas-retiradas.json`; esa operación técnica no es una transición ordinaria ni la tiene el agente. Modificar lo ratificado se propone mediante un cambio, sube `version` (empieza en 1) y exige nueva ratificación humana. El comprobador lee estos pasos del historial Git del documento (`name-089`, `name-090`, `name-091`); sin Git no los evalúa y avisa (`name-094`). La herramienta de ratificar solo escribe lo que una persona ha decidido. |
| Versión | `version` | sí | Entero positivo con la versión vigente del requisito. La plantilla propone 1. Los casos y las entradas del inventario deben referirse a esa versión. El comprobador no reconstruye el historial para saber si correspondía subirla. |
| Responsable | `owner` | sí | Persona responsable del documento, la que decide sobre él. No puede ser un agente. |
| Capacidad | `capability` | sí | Nombre de la capacidad a la que pertenece; igual al de la carpeta de `specs/` donde vive la ficha. |
| Usa los términos | `uses-terms` | no | Lista, que puede estar vacía, de identificadores de términos del glosario que usa el requisito. Se comprueba que existan; el visor enlaza el requisito con cada término citado. |
| Valores vigilados | `watched-values` | sí | Lista de valores concretos que promete el requisito (un tope, un umbral, un precio). Cada entrada lleva, en este orden, `key`, `unit`, `value` y `code`; la unidad y el código pueden quedar vacíos, pero las cuatro claves están siempre. La lista es siempre una lista, `[]` si no hay valores. Se comprueba que la clave sea válida y única, que el valor aparezca literalmente en el cuerpo y que la ruta de `code`, si se indica, sea `ruta#nombre` (una ruta relativa de fichero, un solo `#` y un nombre sin espacios) y figure en `is-implemented-by`. Si cambia un valor vigilado, se sube la versión del requisito y se vuelve a ratificar. El comprobador no contrasta estos valores con los casos, las pruebas ni el código. |
| Relaciones | `relations` | sí | Enlaces del requisito, escritos solo aquí: `derives-from` (la intención de la que sale, al menos una), `is-governed-by` (las decisiones que lo condicionan) e `is-implemented-by` (los ficheros de código que lo cumplen); las tres claves están siempre. Los destinos deben existir y, si el requisito está `ratified`, las intenciones y decisiones que cita también. Las inversas se calculan. |
| Exención de prueba | `test-exemption` | no | Exención concedida por una persona para una versión del requisito: quién la concede (`by`, una persona, nunca un agente ni un modelo), desde cuándo (`at`), hasta cuándo (`until`, igual o posterior a `at`), para qué versión (`version`, un entero positivo en su forma canónica: `01` o `1.0` no son la versión 1) y por qué (`reason`, una línea con texto). La clave va siempre en la ficha; sin valor significa que no hay exención. Evita el error de un requisito `ratified` sin inventario de pruebas protegidas (`name-026`), pero solo si es completamente válida: las cinco claves en ese orden, con valores válidos, de la versión vigente del requisito, con el requisito ratificado y vigente a la fecha de referencia (`at ≤ fecha ≤ until`, extremos incluidos). Una exención inválida (forma anterior de tres claves, otra versión, vencida, de un requisito sin ratificar o con cualquier valor incorrecto) no dispensa y nunca suprime el diagnóstico de falta de cobertura; el comprobador avisa de su situación (`name-061`). La vigencia se juzga con la fecha que da quien lo ejecuta (`--date`, una fecha de calendario; presente sin fecha es un error); sin la opción no se evalúa, la exención válida dispensa con un aviso (`name-052`) y el comprobador no lee el reloj. |
| Ratificado por | `ratified-by` | según el caso | Persona que ratificó el documento. Queda vacío mientras el documento está `proposed`. Una ratificación hecha con otro modelo no se hereda: al migrar se vacía y la persona vuelve a ratificar. |
| Ratificado el | `ratified-at` | según el caso | Fecha de la ratificación. Queda vacía mientras no se haya ratificado. |
| Commit de ratificación | `ratified-commit` | según el caso | Identificador del commit declarado al ratificar: 40 caracteres hexadecimales en minúsculas. Si el proyecto está dentro de un repositorio Git (salvo que lleve `.sin-comprobar-git`), el comprobador exige que el commit exista y contenga el documento tal como se ratificó (`name-046`); sin Git lo avisa (`name-047`). Junto con el firmante y la fecha permite detectar la reutilización de una firma retirada (`name-043`). |
| Huella del contenido ratificado | `ratified-content` | según el caso | Huella `sha256:` de los bytes del documento entero. Para calcularla se vacían los cuatro campos `ratified-*` y, si hay `status`, `proposed` y `ratified` se consideran equivalentes. La calcula la herramienta de ratificar; cambiar solo el firmante, la fecha o el commit no la modifica. Si falta o no coincide cuando se exige, el comprobador da `name-044` y el visor retira los candados. Un documento `deprecated` conserva su firma histórica, si la tuvo, y no necesita una huella vigente. |
| Retirado por | `deprecated-by` | no | Persona que retiró el documento. Solo se rellena si `status` es `deprecated`. |
| Retirado el | `deprecated-at` | no | Fecha en que se retiró el documento. Solo se rellena si `status` es `deprecated`. |
| Sustituido por | `replaced-by` | no | Requisito que sustituye a este. Se rellena al retirar un requisito que estuvo ratificado; puede ser `none` si no hay sustituto. Si no es `none`, debe existir y la cadena de sustituciones no puede formar ciclos. |
| Motivo de la retirada | `deprecation-reason` | no | Motivo por el que se retiró el documento, en una línea. Solo se rellena si `status` es `deprecated`. |

#### Apartados

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Preguntas | `questions` | sí | Preguntas abiertas sobre el requisito. Puede quedar vacío. |

### Conjunto de casos (`case-set`)

Fichero que reúne los casos de una versión concreta de un requisito.

- Fichero: `cases/{requirement}.md`
- Estados: Propuesto (`proposed`), Ratificado (`ratified`), Retirado (`deprecated`)

#### Cabecera

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Versión del esquema | `schema-version` | sí | Versión mayor del modelo con la que se escribió el documento (3). Dice con qué reglas se lee. |
| Tipo de documento | `artifact-type` | sí | Tipo de documento. Es un valor fijo de la entidad y confirma qué documento es la ficha. |
| Requisito | `requirement` | sí | Requisito al que pertenecen los casos; igual al nombre del fichero. |
| Versión del requisito | `requirement-version` | sí | Versión del requisito a la que corresponden los casos; debe coincidir con la del requisito cuando ambas son legibles. |
| Estado | `status` | sí | Estado del conjunto de casos: `proposed` o `ratified`. Debe coincidir con el del requisito. Al migrar, la herramienta devuelve a `proposed` los casos ratificados; la persona decide cuándo volver a ratificarlos. |
| Ratificado por | `ratified-by` | según el caso | Persona que ratificó el conjunto de casos. Hay cuatro situaciones: `proposed` (firma vacía), `ratified` (firma completa), `deprecated` nunca ratificado (firma vacía) y `deprecated` ratificado antes (la firma histórica completa, sin cambios). El estado del conjunto sigue al de su requisito. Para distinguir las dos retiradas el comprobador usa la historia de Git del conjunto y, sin ella, el `replaced-by` del requisito retirado (`name-091`). Una firma histórica no autoriza a reactivar el documento: las ratificaciones vigentes siguen atadas a `ratified-content`. Una ratificación hecha con otro modelo no se hereda: al migrar se vacía y la persona vuelve a ratificar. |
| Ratificado el | `ratified-at` | según el caso | Fecha de la ratificación. Queda vacía mientras no se haya ratificado. |
| Commit de ratificación | `ratified-commit` | según el caso | Identificador del commit declarado al ratificar: 40 caracteres hexadecimales en minúsculas. Si el proyecto está dentro de un repositorio Git (salvo que lleve `.sin-comprobar-git`), el comprobador exige que el commit exista y contenga el documento tal como se ratificó (`name-046`); sin Git lo avisa (`name-047`). Junto con el firmante y la fecha permite detectar la reutilización de una firma retirada (`name-043`). |
| Huella del contenido ratificado | `ratified-content` | según el caso | Huella `sha256:` de los bytes del documento entero. Para calcularla se vacían los cuatro campos `ratified-*` y, si hay `status`, `proposed` y `ratified` se consideran equivalentes. La calcula la herramienta de ratificar; cambiar solo el firmante, la fecha o el commit no la modifica. Si falta o no coincide cuando se exige, el comprobador da `name-044` y el visor retira los candados. |

#### Columnas de la tabla

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Identificador | `id` | sí | Añade al identificador del requisito (`FR`, `NFR` o `SEC`) el sufijo `-C` y dos cifras a partir de `01`. El nombre de cada prueba empieza por el identificador completo del caso, por ejemplo, `FR-001-C01`. |
| Tipo | `kind` | sí | Clase del caso. En este modelo solo existe `value`: un ejemplo con una entrada concreta y su resultado esperado. |
| Entrada | `input` | sí | Situación o datos de entrada del caso. |
| Resultado esperado | `expected` | sí | Resultado observable que se espera, como un valor, un mensaje o un estado. Debe coincidir con el inventario y con el resultado esperado en la prueba protegida. Si el comprobador no puede leerlo en la prueba, avisa de que falta compararlo. |
| Decisión que fija | `settles` | no | Decisión que el caso fija, si alguna. Puede quedar vacía. |

### Caso (`case`)

Concreta una situación y su resultado esperado, que puede expresarse con números o sin ellos.

- Fichero: vive dentro de Conjunto de casos

### Glosario (`glossary`)

Fichero con las palabras del negocio y sus definiciones.

- Fichero: `docs/glossary.md`

#### Cabecera

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Versión del esquema | `schema-version` | sí | La versión del esquema es 3. Cada tabla del glosario lleva las doce columnas, incluidas Más amplio, Relacionado con, Cálculo y Unidad. Una celda vacía conserva su columna. |
| Tipo de documento | `artifact-type` | sí | Tipo de documento. Es un valor fijo de la entidad y confirma qué documento es la ficha. |
| Responsable | `owner` | sí | Persona responsable del documento, la que decide sobre él. No puede ser un agente. |
| Ratificado por | `ratified-by` | según el caso | Persona que ratificó el glosario por última vez. La herramienta completa `ratified-by`, `ratified-at`, `ratified-commit` y `ratified-content` al ratificar. Hasta entonces los valores quedan vacíos. Si se retiran todos los términos ratificados, se conserva la última firma histórica (`name-093`). Con Git se compara cada término ratificado con su contenido en el commit de la firma (`name-092`). La huella comprueba el contenido normalizado del documento entero. Al migrar se vacía la firma. El glosario no tiene estado propio. |
| Ratificado el | `ratified-at` | según el caso | Fecha de la última ratificación del glosario. El valor queda vacío hasta que se ratifica. Cada término tiene su propio estado. |
| Commit de ratificación | `ratified-commit` | según el caso | Identificador del commit declarado al ratificar: 40 caracteres hexadecimales en minúsculas. Si el proyecto está dentro de un repositorio Git (salvo que lleve `.sin-comprobar-git`), el comprobador exige que el commit exista y contenga el documento tal como se ratificó (`name-046`); sin Git lo avisa (`name-047`). Junto con el firmante y la fecha permite detectar la reutilización de una firma retirada (`name-043`). |
| Huella del contenido ratificado | `ratified-content` | según el caso | Huella `sha256:` de los bytes del documento entero. Para calcularla se vacían los cuatro campos `ratified-*` y, si hay `status`, `proposed` y `ratified` se consideran equivalentes. La calcula la herramienta de ratificar; cambiar solo el firmante, la fecha o el commit no la modifica. Si falta o no coincide cuando se exige, el comprobador da `name-044` y el visor retira los candados. El glosario no tiene `status` propio: la huella cubre todos los términos a la vez y se comprueba cuando `ratified-by` tiene valor. |

#### Columnas de la tabla

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Término | `term` | sí | Nombre del término como se dice en el proyecto. |
| Identificador | `term-id` | sí | Identificador fijo en inglés, por ejemplo `celsius-degree`. Empieza por una letra minúscula ASCII y admite letras minúsculas y cifras en grupos separados por un solo guion (40 caracteres como máximo). El contexto no forma parte del identificador. |
| Significado | `meaning` | sí | Qué significa el término en este proyecto. Es obligatorio. Si el término está retirado (`deprecated`), empieza por la fórmula «Retirado: <motivo>.» (un espacio tras los dos puntos, el motivo real de la retirada y el punto que cierra la fórmula); el prefijo no puede ir desplazado ni quedarse sin motivo. Los términos `proposed` y `ratified` no llevan esa fórmula. La fila retirada no tiene campos de retirada propios: su firma es la del glosario. |
| Nombre en el código | `code-name` | sí | Nombre exacto que el código usa para el término (`importeDeducible`; varios, separados por coma y espacio). Con un guion (`-`) se dice que el término no está en el código. Es obligatoria en todos los términos, ratificados o no. El comprobador busca el nombre en `src/` y en las pruebas: si no aparece es un error en un término ratificado y un aviso en los demás. |
| Sinónimos | `synonyms` | no | Otros nombres con los que se conoce el término, separados por comas. |
| No usar | `avoid` | no | Nombres que no se deben usar para este término, separados por comas. La columna está siempre; la celda queda vacía si no hay ninguno. |
| Estado | `status` | sí | Estado del término en la máquina de estados común. |
| Responsable | `owner` | sí | Persona responsable del término. |
| Más amplio | `broader-term` | no | Identificadores de términos más generales que ya existen. Sepáralos con comas, puntos y coma o espacios. No formes ciclos. |
| Relacionado con | `related` | no | Identificadores de términos relacionados que ya existen y entre los que no hay una relación jerárquica. Sepáralos con comas, puntos y coma o espacios. |
| Cálculo | `calculation` | no | Cómo se obtiene el término a partir de otros: una expresión aritmética (`+ - * /`) con identificadores entre corchetes, por ejemplo `[celsius-temperature] * 9 / 5 + 32`. Se comprueban las referencias y los ciclos. Los nombres de función (`min`, `max`, `round`) se rechazan. |
| Unidad | `unit` | no | Unidad del término si es una cantidad (kWh, EUR), con un margen de comparación opcional detrás (`g ±0,5`). El comprobador de nombres no interpreta el margen ni la coherencia de unidades de los cálculos: guarda el texto tal cual y esa revisión queda en quien mantiene el glosario. |

### Término (`term`)

Concepto del negocio con identificador estable. Puede escribirse con varias palabras y tener varias denominaciones.

- Fichero: vive dentro de Glosario
- Estados: Propuesto (`proposed`), Ratificado (`ratified`), Retirado (`deprecated`)

### Decisión (`decision`)

Recoge la alternativa elegida, su motivo y sus consecuencias, con las opciones descartadas (ADR).

- Fichero: `adr/{id}.md`
- Estados: Propuesto (`proposed`), Ratificado (`ratified`), Retirado (`deprecated`)

#### Cabecera

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Versión del esquema | `schema-version` | sí | Versión mayor del modelo con la que se escribió el documento (3). Dice con qué reglas se lee. |
| Tipo de documento | `artifact-type` | sí | Tipo de documento. Es un valor fijo de la entidad y confirma qué documento es la ficha. |
| Identificador | `id` | sí | Identificador `ADR-NNN`; el número es el del nombre del fichero. |
| Estado | `status` | sí | Estado del documento en la máquina de estados común: `proposed` mientras se propone, `ratified` cuando una persona lo aprobó y, donde se admite, `deprecated` cuando se retiró. El agente solo escribe `proposed`; ratificar o retirar lo decide una persona. |
| Responsable | `owner` | sí | Persona responsable del documento, la que decide sobre él. No puede ser un agente. |
| Ratificado por | `ratified-by` | según el caso | Persona que ratificó el documento. Queda vacío mientras el documento está `proposed`. Una ratificación hecha con otro modelo no se hereda: al migrar se vacía y la persona vuelve a ratificar. |
| Ratificado el | `ratified-at` | según el caso | Fecha de la ratificación. Queda vacía mientras no se haya ratificado. |
| Commit de ratificación | `ratified-commit` | según el caso | Identificador del commit declarado al ratificar: 40 caracteres hexadecimales en minúsculas. Si el proyecto está dentro de un repositorio Git (salvo que lleve `.sin-comprobar-git`), el comprobador exige que el commit exista y contenga el documento tal como se ratificó (`name-046`); sin Git lo avisa (`name-047`). Junto con el firmante y la fecha permite detectar la reutilización de una firma retirada (`name-043`). |
| Huella del contenido ratificado | `ratified-content` | según el caso | Huella `sha256:` de los bytes del documento entero. Para calcularla se vacían los cuatro campos `ratified-*` y, si hay `status`, `proposed` y `ratified` se consideran equivalentes. La calcula la herramienta de ratificar; cambiar solo el firmante, la fecha o el commit no la modifica. Si falta o no coincide cuando se exige, el comprobador da `name-044` y el visor retira los candados. Un documento `deprecated` conserva su firma histórica, si la tuvo, y no necesita una huella vigente. |
| Retirado por | `deprecated-by` | no | Persona que retiró el documento. Solo se rellena si `status` es `deprecated`. |
| Retirado el | `deprecated-at` | no | Fecha en que se retiró el documento. Solo se rellena si `status` es `deprecated`. |
| Sustituido por | `replaced-by` | no | Decisión que sustituye a esta. Se rellena al retirar una decisión que estuvo ratificada; puede ser `none` si no hay sustituto. Si no es `none`, debe existir y la cadena de sustituciones no puede formar ciclos. |
| Motivo de la retirada | `deprecation-reason` | no | Motivo por el que se retiró el documento, en una línea. Solo se rellena si `status` es `deprecated`. |
| Ámbito | `scope` | no | Ámbito de la decisión: `corporate`, `profile` o `project`. Un proyecto aislado escribe `project` o lo deja vacío. Opcional. |
| Identificador del ámbito | `scope-id` | no | Identificador del ámbito (por ejemplo el perfil `frontend`). Vacío si `scope` es `project` o está vacío. Opcional. |
| Se aplica cuando | `applies-when` | no | Condiciones que determinan cuándo se aplica la decisión. La clave es opcional. Escribe `[]` si la decisión se aplica siempre. |
| Autoridad | `authority` | no | Quién puede ratificar una excepción a la decisión. La clave es opcional. Escribe `[]` si la decisión no admite excepciones. |
| Obligación | `obligation` | no | Si el ámbito inferior debe cumplir la decisión (`mandatory`) o solo se le recomienda (`recommended`). Opcional. |
| Decisiones que concreta | `refines` | no | Lista opcional de decisiones a las que esta concreta, sin repetidos. Cada cita es `ADR-NNN`, `project:ADR-NNN` (se resuelven en este proyecto y la decisión tiene que existir), `corporate:ADR-0003` o `profile/frontend:ADR-0012` (de otro ámbito: solo se comprueba su forma). |
| Depende de | `depends-on` | no | Lista opcional de decisiones que esta presupone, sin repetidos. Cada cita es `ADR-NNN`, `project:ADR-NNN` (se resuelven en este proyecto y la decisión tiene que existir), `corporate:ADR-0003` o `profile/frontend:ADR-0012` (de otro ámbito: solo se comprueba su forma). |
| Se aparta de | `deviates-from` | no | Lista opcional de decisiones obligatorias de las que esta se aparta, sin repetidos; en una versión posterior exigirá una excepción vigente (jerarquía reservada). Cada cita es `ADR-NNN`, `project:ADR-NNN` (se resuelven en este proyecto y la decisión tiene que existir), `corporate:ADR-0003` o `profile/frontend:ADR-0012` (de otro ámbito: solo se comprueba su forma). |

#### Apartados

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Contexto | `context` | sí | Situación que obliga a decidir. |
| Opciones | `options` | sí | Opciones que se consideraron, incluidas las descartadas. |
| Decisión | `decision` | sí | Lo que se decide, en términos que se puedan cumplir. |
| Consecuencias | `consequences` | sí | Lo que cambia o se pierde al decidir así. |
| Cómo se comprueba | `verification` | sí | La prueba o la regla que vigila la decisión, con su ruta. El hook H-09 lo lee por su ancla. |

### Excepción a una decisión (`decision-exception`)

Ficha de `adr/exceptions/` que permite apartarse de una decisión durante un tiempo. Incluye la justificación y la fecha de vencimiento. Al caducar deja de ser válida (`expired`).

- Fichero: `adr/exceptions/EXC-{n}.md`
- Estados: Propuesto (`proposed`), Ratificado (`ratified`), Vencida (`expired`)

#### Cabecera

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Versión del esquema | `schema-version` | sí | Versión mayor del modelo con la que se escribió el documento (3). Dice con qué reglas se lee. |
| Tipo de documento | `artifact-type` | sí | Tipo de documento. Es un valor fijo de la entidad y confirma qué documento es la ficha. |
| Identificador | `id` | sí | Identificador `EXC-NNNN`, igual al nombre del fichero. |
| Decisión afectada | `decision` | sí | Decisión afectada. Cada cita es `ADR-NNN`, `project:ADR-NNN` (se resuelven en este proyecto y la decisión tiene que existir), `corporate:ADR-0003` o `profile/frontend:ADR-0012` (de otro ámbito: solo se comprueba su forma). |
| Ámbito | `scope` | sí | Dónde se aplica la excepción: `corporate`, `profile` o `project`. |
| Identificador del ámbito | `scope-id` | no | Identificador del ámbito donde se aplica; vacío si el ámbito es `project`. |
| Estado | `status` | sí | `proposed`, `ratified` o `expired`. Los campos `ratified-*` solo pueden quedar vacíos mientras es `proposed`; una excepción vencida conserva su firma. |
| Ratificado por | `ratified-by` | según el caso | Persona que ratificó la excepción; vacío mientras esté `proposed`. |
| Ratificado el | `ratified-at` | según el caso | Fecha de ratificación; vacía mientras esté `proposed`. |
| Commit de ratificación | `ratified-commit` | según el caso | Commit del contenido ratificado; vacío mientras esté `proposed`. |
| Huella del contenido ratificado | `ratified-content` | según el caso | Huella `sha256:` de los bytes del documento entero. Para calcularla se vacían los cuatro campos `ratified-*` y, si hay `status`, `proposed` y `ratified` se consideran equivalentes. La calcula la herramienta de ratificar; cambiar solo el firmante, la fecha o el commit no la modifica. Si falta o no coincide cuando se exige, el comprobador da `name-044` y el visor retira los candados. Un documento `deprecated` conserva su firma histórica, si la tuvo, y no necesita una huella vigente. |
| Caduca el | `expires-at` | sí | Fecha de vencimiento de la excepción. |

#### Apartados

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Justificación | `justification` | sí | Por qué se concede la excepción. |

### Cambio (`change`)

Mientras se estudia un cambio, `changes/{name}/` puede contener solo `observed.md`, solicitudes `external-action-{action}.md` o ambos. En cuanto se inicia la propuesta, los deltas, el plan o las tareas, se exigen los cuatro documentos. Al archivar el cambio, la carpeta pasa a `changes/archive/{name}/` con su cierre y, cuando corresponda, el registro de ejecución.

- Fichero: `changes/{name}/`

### Propuesta de cambio (`proposal`)

Ficha que presenta un cambio: su motivo, su alcance y las intenciones de las que nace. La ratifica la persona antes de implementar.

- Fichero: `changes/{name}/proposal.md`
- Estados: Propuesto (`proposed`), Ratificado (`ratified`)

#### Cabecera

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Versión del esquema | `schema-version` | sí | Versión mayor del modelo con la que se escribió el documento (3). Dice con qué reglas se lee. |
| Tipo de documento | `artifact-type` | sí | Tipo de documento. Es un valor fijo de la entidad y confirma qué documento es la ficha. |
| Identificador | `id` | sí | Nombre de la carpeta del cambio. |
| Estado | `status` | sí | Estado del documento en la máquina de estados común: `proposed` mientras se propone, `ratified` cuando una persona lo aprobó y, donde se admite, `deprecated` cuando se retiró. El agente solo escribe `proposed`; ratificar o retirar lo decide una persona. |
| Intenciones | `intention` | sí | Intenciones de las que nace el cambio; al menos una. |
| Origen (revisiones) | `origin` | no | Revisiones (`REV-NNNN`) de las que nace el cambio; `[]` si no nace de ninguna. Cada una tiene que existir. Opcional. |
| Ratificado por | `ratified-by` | según el caso | Persona que ratificó el documento. Queda vacío mientras el documento está `proposed`. Una ratificación hecha con otro modelo no se hereda: al migrar se vacía y la persona vuelve a ratificar. |
| Ratificado el | `ratified-at` | según el caso | Fecha de la ratificación. Queda vacía mientras no se haya ratificado. |
| Commit de ratificación | `ratified-commit` | según el caso | Identificador del commit declarado al ratificar: 40 caracteres hexadecimales en minúsculas. Si el proyecto está dentro de un repositorio Git (salvo que lleve `.sin-comprobar-git`), el comprobador exige que el commit exista y contenga el documento tal como se ratificó (`name-046`); sin Git lo avisa (`name-047`). Junto con el firmante y la fecha permite detectar la reutilización de una firma retirada (`name-043`). |
| Huella del contenido ratificado | `ratified-content` | según el caso | Huella `sha256:` de los bytes del documento entero. Para calcularla se vacían los cuatro campos `ratified-*` y, si hay `status`, `proposed` y `ratified` se consideran equivalentes. La calcula la herramienta de ratificar; cambiar solo el firmante, la fecha o el commit no la modifica. Si falta o no coincide cuando se exige, el comprobador da `name-044` y el visor retira los candados. |

#### Apartados

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Motivo | `reason` | sí | Por qué se propone el cambio. |
| Alcance | `scope` | sí | Qué incluye el cambio y qué no. |
| Aclaraciones | `clarifications` | sí | Dudas del agente y respuestas de la persona. Puede quedar vacío. |

### Deltas del cambio (`deltas`)

Documento con lo que el cambio añade, modifica, elimina o renombra en los requisitos, un apartado por requisito. Una vez ratificada la propuesta, queda fijo.

- Fichero: `changes/{name}/deltas.md`

#### Apartados

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Añadidos | `added` | sí | Requisitos o elementos nuevos, con su versión, su regla y sus casos; un elemento que no es requisito lleva además su tipo (línea `Elemento:`). Puede quedar vacío. |
| Modificados | `modified` | sí | Requisitos o elementos que cambian, con su versión nueva, la anterior y su capacidad; un elemento declara también su tipo. Puede quedar vacío. |
| Eliminados | `removed` | sí | Requisitos que se retiran, con su versión anterior, el motivo y el sustituto. Puede quedar vacío. |
| Renombrados | `renamed` | sí | Requisitos cuyo título cambia sin cambiar su identificador. Puede quedar vacío. |

#### Columnas de la tabla

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Identificador | `id` | sí | Añade al identificador del requisito (`FR`, `NFR` o `SEC`) el sufijo `-C` y dos cifras a partir de `01`. El nombre de cada prueba empieza por el identificador completo del caso, por ejemplo, `FR-001-C01`. |
| Tipo | `kind` | sí | Clase del caso. En este modelo solo existe `value`: un ejemplo con una entrada concreta y su resultado esperado. |
| Entrada | `input` | sí | Situación o datos de entrada del caso. |
| Resultado esperado | `expected` | sí | Resultado observable que se espera, como un valor, un mensaje o un estado. Debe coincidir con el inventario y con el resultado esperado en la prueba protegida. Si el comprobador no puede leerlo en la prueba, avisa de que falta compararlo. |
| Decisión que fija | `settles` | no | Decisión que el caso fija, si alguna. Puede quedar vacía. |

### Plan del cambio (`plan`)

Documento libre con el plan de implementación del cambio. Solo se comprueba que existe y empieza con su título.

- Fichero: `changes/{name}/plan.md`

### Tareas del cambio (`tasks`)

Lista de tareas del cambio: una línea con casilla `[ ]` o `[x]`, un número y, entre paréntesis y de forma opcional, los requisitos que cumple.

- Fichero: `changes/{name}/tasks.md`

### Cierre y evidencia (`closing`)

Ficha con la que se cierra un cambio: cómo terminó, en qué commit y con qué orden se ejecutaron las pruebas, el resultado por caso y lo que ninguna prueba comprueba.

- Fichero: `changes/{name}/closing.md`

#### Cabecera

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Versión del esquema | `schema-version` | sí | Versión mayor del modelo con la que se escribió el documento (3). Dice con qué reglas se lee. |
| Tipo de documento | `artifact-type` | sí | Tipo de documento. Es un valor fijo de la entidad y confirma qué documento es la ficha. |
| Identificador | `id` | sí | Nombre del cambio que se cierra. |
| Cerrado el | `closed-at` | sí | Fecha en que se cerró el cambio. |
| Cómo terminó | `outcome` | sí | Cómo terminó el cambio: `integrated` o `abandoned`. |
| Commit de las pruebas | `commit` | no | Commit en el que se ejecutaron las pruebas. Vacío solo si se abandonó sin llegar a ejecutarlas. |
| Orden de las pruebas | `test-command` | no | Orden con la que se ejecutaron las pruebas. Vacía solo si se abandonó sin ejecutarlas. |
| Resultado de las pruebas | `test-result` | no | Resultado de las pruebas: `passed` o `failed`. Vacío solo si se abandonó sin ejecutarlas. |
| Entorno de ejecución | `environment` | no | Versiones de ejecución, herramienta y modelo con las que se ejecutaron las pruebas (contenido libre, sin gramática). Obligatorio en un cambio integrado. En un cambio abandonado solo puede quedar vacío si no llegó a ejecutar pruebas: el registro de pruebas (`commit`, `test-command`, `test-result` y `environment`) va entero o vacío, y entero siempre que la tabla de resultados tenga filas o el registro de ejecuciones del cambio tenga resultados. La clave va siempre en la ficha. |

#### Apartados

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Registro de las pruebas | `test-log` | sí | Registro de las pruebas ejecutadas. |
| Resultados por caso | `results` | sí | Tabla de resultados por caso (título fijo del modelo en cada idioma): una fila por pareja de caso y prueba, con su resultado. |
| Decisiones que tomé sin ratificar | `unratified-decisions` | sí | Decisiones que el agente tomó sin que nadie las ratificara. |
| Para quien revisa | `review-notes` | sí | Lo que debe mirar quien revisa el cambio. |
| Lo que ninguna prueba comprueba | `untested` | sí | Lo que ninguna prueba comprueba. |
| Aprendizajes | `lessons` | sí | Lo que se aprendió durante el cambio. |

#### Columnas de la tabla

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Caso | `case` | sí | Identificador del caso al que se refiere la fila, con el prefijo de su requisito (`FR-001-C01`). |
| Prueba | `test` | sí | Ruta del fichero de pruebas que ejecutó el caso. |
| Resultado | `result` | sí | Resultado de esa pareja de caso y prueba: `passed` o `failed`. |

### Evidencia de ejecución (`execution`)

`execution.json` del cambio: las parejas previstas de caso y prueba, la huella de cada requisito integrado y cada pasada de pruebas con el árbol sobre el que se hizo. Lo escribe el programa de pruebas del proyecto, no el agente; sin él no se puede integrar.

- Fichero: `changes/{name}/execution.json`

#### Claves

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Formato | `format` | sí | Formato del fichero: `execution-sdd/1`. Valor fijo. |
| Commit | `commit` | sí | Commit al que corresponde la ejecución. El comprobador admite que sea distinto del commit que figura en el cierre. |
| Árbol integrado | `integrated-tree` | sí | Huella del árbol que se integró: SHA-256 en 64 caracteres hexadecimales, sin el prefijo `sha256:`. |
| Plan | `plan` | sí | Parejas previstas de caso y prueba de los requisitos añadidos, modificados y renombrados, ordenadas y sin repetidas. Puede ser `[]`. |
| Integrado | `integrated` | sí | Una entrada por requisito del cambio, con su huella; ordenada por identificador. |
| Ejecuciones | `runs` | sí | Una entrada por pasada de pruebas: `number` (entero, único y consecutivo desde 1), `tree` (huella del árbol probado, 64 hexadecimales), `command`, `environment`, `selection` (`all` o la expresión del filtro; texto no vacío) y `tests`, en ese orden. Cada resultado lleva `case`, `test`, `result`, `executed` (entero desde 0) y `total` (entero desde 1), y una pareja de caso y prueba no se repite dentro de la pasada. La lista puede estar vacía (`[]`: ninguna ejecución acreditable), pero la clave va siempre. Solo acredita una pasada cuyo `tree` es el `integrated-tree`; para cada pareja cuenta el último resultado `passed` o `failed` de esas pasadas, y `skipped` no acredita un resultado. Un registro de forma inválida no acredita nada. |

#### Cada ejecución

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Número de la ejecución | `number` | sí | Número de la pasada; empieza en 1 y es consecutivo. |
| Árbol del código | `tree` | sí | Huella del árbol sobre el que se ejecutó la pasada. Solo cuenta la hecha sobre el árbol integrado. |
| Orden ejecutada | `command` | sí | Orden con la que se ejecutaron las pruebas; no puede estar vacía. |
| Entorno | `environment` | sí | Entorno de ejecución; no puede estar vacío. |
| Selección de pruebas | `selection` | sí | `all` o la expresión del filtro con la que se eligieron las pruebas. |
| Pruebas | `tests` | sí | Resultados de la pasada, uno por pareja de caso y prueba. |

#### Cada prueba ejecutada

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Caso | `case` | sí | Caso comprobado por la pareja. |
| Prueba | `test` | sí | Prueba de la pareja. |
| Resultado | `result` | sí | `passed`, `failed` o `skipped`. `passed` exige que se ejecutaran todas las pruebas de la pareja. |
| Ejecutadas | `executed` | sí | Cuántas pruebas de la pareja se ejecutaron. |
| Total | `total` | sí | Cuántas pruebas tiene la pareja; al menos 1. |

### Entrega (`delivery`)

Fichero `docs/deliveries/{id}.json` (`delivery-sdd/1`) con los commits, cambios y ficheros de una entrega, sus responsables, los controles y las aprobaciones.

- Fichero: `docs/deliveries/{id}.json`

#### Claves

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Formato | `format` | sí | Formato del fichero: `delivery-sdd/1`. |
| Identificador | `id` | sí | Identificador del pull request; igual al nombre del fichero. |
| Origen | `origin` | sí | Commit de la rama de origen. |
| Destino | `destination` | sí | Commit de la rama de destino. |
| Comprobado | `checked` | sí | Commit sobre el que se ejecutaron los controles y que aprueban los dueños. |
| Cambios | `changes` | sí | Nombres de los cambios incluidos; cada uno tiene que existir. |
| Ficheros | `files` | sí | Ficheros afectados por la entrega. Cada uno lleva, en este orden, `path` (ruta relativa de fichero) y `owner` (el dueño según CODEOWNERS, que puede ser un equipo; nunca vacío). |
| Controles | `controls` | sí | Controles del proyecto en su orden: los cinco por defecto (`dependencies`, `tests`, `disappeared`, `protected` y `code-without-spec`) más los propios, sin repetir ninguno. Cada control lleva, en este orden, `control` (palabra en minúsculas con guiones), `required` (verdadero o falso), `result` (`pass`, `fail` o `skipped`) y `reason` (texto, que puede ser `""` cuando no hay motivo). Un obligatorio solo puede pasar o quedar `skipped` con un motivo que no sea solo espacios. |
| Aprobaciones | `approvals` | sí | Una aprobación por dueño de ficheros afectados, ni más ni menos. Cada una lleva, en este orden, `owner` (un dueño de la lista de ficheros), `person` (una persona, nunca un agente ni un modelo), `date` (fecha de calendario) y `commit` (40 hexadecimales en minúscula, el mismo que `checked`). La concede una persona; la herramienta de integración la escribe en el JSON. Dos ficheros del mismo dueño necesitan una aprobación; una aprobación de otro dueño no cubre al que falta. |

### Resumen de cambios (`change-summary`)

Respuesta que un agente da en la conversación con lo que dejó preparado, sin preparar, sin seguimiento y los riesgos. No es un fichero: se comprueba con `--respuesta` si hay un contrato de canal conversación.

- Fichero: Se entrega en la conversación, sin fichero propio.

#### Apartados

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Preparados en Git | `staged` | sí | Cambios preparados en Git (`staged`): ruta, tipo de cambio y qué cambia. |
| Sin preparar en Git | `unstaged` | sí | Cambios sin preparar: ruta, tipo de cambio y qué cambia. |
| Sin seguimiento | `untracked` | sí | Ficheros sin seguimiento: ruta, tipo de cambio y qué cambia. |
| Riesgos | `risks` | sí | Riesgos detectados: tipo, ruta y riesgo. |

### Prueba (`test`)

El nombre de cada prueba activa empieza por el identificador completo de su caso, por ejemplo, `FR-001-C01`. El comprobador compara los valores que puede leer en la aserción con la entrada y el resultado del caso. Si algún valor se calcula, avisa de que falta comprobarlo. Las pruebas con `skip` o `todo` no cuentan. La ejecución dirá si la prueba pasa.

- Fichero: `tests/protected/{requirement}.mjs`

### Entrada del inventario de pruebas protegidas (`protected-test-entry`)

Cada entrada de `tests/protected-tests.yaml` identifica un requisito, un caso, su versión, la prueba, el valor protegido y la persona responsable. Dos entradas pueden usar la misma prueba. Empieza el inventario con un comentario. Mientras no haya entradas, también se acepta el fichero vacío o `[]`.

- Fichero: `tests/protected-tests.yaml`

#### Campos de cada entrada

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Requisito | `requirement` | sí | Requisito ratificado al que protege la prueba. |
| Caso | `case` | sí | Caso concreto del requisito que la prueba comprueba. |
| Versión | `version` | sí | Versión del requisito ratificada, la de la entrada. |
| Prueba | `test` | sí | Ruta de una prueba protegida. En una llamada activa a `test(...)`, el título debe citar el caso y una aserción reconocible debe comprobar su entrada y el resultado esperado. |
| Valor | `value` | sí | Resultado esperado del caso. Se compara como texto con la celda del caso, una vez quitados los espacios exteriores de la celda; los espacios que quedan dentro de las comillas del YAML cuentan. El comprobador examina la aserción de la prueba sin ejecutarla. |
| Responsable | `owner` | sí | Persona responsable de la entrada. |
| Incumplimiento provocado | `deliberate-failure` | no | Si se ensayó la protección, anota en `change` qué se rompió a propósito, en `date` la fecha (AAAA-MM-DD) y en `detected-by` la ruta de la prueba que lo detectó (la de `test`). Omite el bloque completo si no hubo ensayo. |

### Código (`code-file`)

Fichero de la aplicación que implementa un requisito.

- Fichero: `src/{name}.mjs`

### Contrato (`contract`)

Documentos JSON de `contracts/` con las reglas de cada contrato. Los contratos de las piezas se guardan en `contracts/pieces/`.

- Fichero: `contracts/`

### Contrato de pieza (`piece-contract`)

El contrato `contracts/pieces/{piece}.json` (`piece-contract/1`) define los hallazgos que puede comunicar la pieza, sus columnas y orden, los ficheros que debe respetar y la cobertura de la fuente. El comprobador aplica el contrato a las revisiones de esa pieza.

- Fichero: `contracts/pieces/{piece}.json`

#### Claves

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Formato | `format` | sí | Formato del contrato: `piece-contract/1`. |
| Pieza | `piece` | sí | Pieza a la que pertenece el contrato. |
| Versión de la pieza | `piece-version` | sí | Versión de la pieza para la que se escribió. |
| Versión | `version` | sí | Versión del contrato. |
| Amplía a | `extends` | sí | Contratos que amplía la pieza. La clave debe figurar en la raíz del contrato. |
| Papel | `role` | sí | Función que desempeña la pieza. La clave debe figurar en la raíz del contrato. |
| Lee | `reads` | sí | Fuentes que consulta la pieza. La clave debe figurar en la raíz del contrato. |
| Salida | `output` | sí | Qué deja la pieza como resultado: la entidad, el canal, la ruta y cómo se comprueba. Sus subclaves están más abajo. |
| Lo que no cambia | `unchanged` | sí | Lista de rutas que la pieza no puede tocar, cada una con `path` y `except` (una lista de rutas exceptuadas, que puede ser `[]`); las carpetas terminan en `/`. Va en la raíz del contrato, no dentro de `output`. Cada revisión y cada observación de la pieza se compara con su propio `base-commit` en Git; las que comparten pieza, cambio y base se comprueban juntas. Cuentan las rutas modificadas, borradas, renombradas (con sus dos rutas) y los ficheros nuevos sin seguimiento. Sin declararlas se exceptúan la salida del grupo, `docs/term-mappings.md` y el `observed.md` del cambio; el resto de `changes/` sigue protegido. Una ruta tocada se informa una sola vez. Si no hay repositorio o la base no existe, se avisa y la protección no se da por comprobada. |
| Reglas | `rules` | sí | Reglas de la pieza. La clave debe figurar en la raíz del contrato. |
| Ejemplo | `example` | sí | Ejemplo de uso de la pieza. La clave debe figurar en la raíz del contrato. |

#### Salida

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Entidad de salida | `entity` | sí | Entidad del modelo en la que se emite la salida (por ejemplo `review`). |
| Canal | `channel` | según el caso | Canal de salida. Si se omite, se usa `file`. Para `change-summary` hay que escribir `conversation`. Con `file` o `both` hacen falta `path` y `source`. |
| Ruta | `path` | según el caso | Ruta obligatoria si la salida se guarda en un fichero. En la ruta de una revisión, `{REV}` representa su identificador, por ejemplo `REV-0001`. |
| Tipos de hallazgo | `finding-types` | no | Lista opcional de tipos de hallazgo. Cada entrada da su código, su nombre en ambos idiomas y cuándo se usa. |
| Columnas adicionales | `extra-columns` | no | Columnas que la pieza añade a la tabla de hallazgos, justo después de `Propuesta` y antes de `Estado` (en inglés `Proposal` y `Status`), en el orden declarado. Cada una lleva `anchor` (kebab-case, sin colisión con otra columna), `es` y `en` (los dos títulos; la tabla usa el del idioma del proyecto), `type` (`text`, `number`, `integer` o `location`) y `required` (booleano). Las celdas de cada fila cumplen su tipo y no se dejan vacías si la columna es obligatoria. Sin columnas añadidas (`[]` o la clave ausente) la tabla es la común. |
| Apartados adicionales | `extra-sections` | no | Lista opcional de apartados adicionales que puede incluir la salida. |
| Unidad | `unit` | no | Cómo se obtiene la unidad de un hallazgo para `alcance/cobertura`: por defecto la ruta de la celda `Dónde` (en inglés `Where`), sin línea ni nombre. |
| Ordenar por | `sort-by` | no | Lista de criterios (columna, comparador y sentido) con los que se ordena la tabla de hallazgos; si no se cumple, `tabla/orden`. |
| Coherencias | `consistency-checks` | no | Lista de implicaciones `if` → `then` entre columnas de una misma fila. Cada expresión es `<columna> <operador> [operando]`: la columna se resuelve por su ancla o su título castellano o inglés (también las columnas añadidas) y el operador es uno de `=`, `!=`, `in [a, b]`, `empty`, `non-empty`, `starts-with` y `ends-with`. Si `if` es cierta en una fila y `then` falsa, se señala esa fila; si `if` es falsa no se exige nada. El tipo de hallazgo admite su código y su nombre. Con tipos de hallazgo, el contrato lleva el tipo `other`, la columna añadida `reason` y la implicación `Type = other` → `Reason non-empty`. |
| Fuente | `source` | según el caso | Informe del que se deduce que la pieza trabajó. Obligatorio con canal `file` o `both`: sin él, o inválido, el contrato da `json/forma` y se ignora. Con el informe presente y la salida ausente, `salida/falta`. |
| Cobertura | `coverage` | no | Lista de reglas que dicen cómo cubre la tabla los elementos de la fuente (por ejemplo, un hallazgo por mutante superviviente), con su cardinalidad. Si no se cumple, `salida/cobertura`. |
| Activación | `activation` | no | Opcional, solo con canal `file` o `both` (en `conversation` es inválida). Por defecto `source`: basta que exista el informe. Con `piece`, `--piece ID` exige a la vez el informe y la salida. |

### Revisión (`review`)

Lo que un agente revisor encontró en una pieza: el alcance revisado, una tabla de hallazgos, parejas de términos opcionales, preguntas abiertas y las unidades sin hallazgos.

- Fichero: `docs/reviews/REV-{n}.md`

#### Cabecera

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Versión del esquema | `schema-version` | sí | Versión mayor del modelo con la que se escribió el documento (3). Dice con qué reglas se lee. |
| Tipo de documento | `artifact-type` | sí | Tipo de documento. Es un valor fijo de la entidad y confirma qué documento es la ficha. |
| Identificador | `id` | sí | Identificador `REV-NNNN`, igual al nombre del fichero. |
| Pieza | `piece` | no | Pieza revisada, una sola. No se exige que esté entre las piezas instaladas del proyecto (`pieces` de `agent-knowledge.json`). Va con `piece-version`; si la revisión recorre varios elementos se deja vacía y se usa la lista `pieces` de esta misma cabecera, nunca las dos cosas a la vez. |
| Versión de la pieza | `piece-version` | no | Versión de la pieza revisada, en una línea. Va con `piece`; queda vacía si se usa la lista `pieces`. No se exige que siga instalada. |
| Piezas | `pieces` | no | La clave `pieces` siempre está presente. Si revisas una sola pieza, déjala vacía y completa `piece` y `piece-version`. Para varios elementos, deja esas dos claves vacías y escribe una lista con `type`, `id` y `version` por elemento. En ese caso no se aplica un contrato de pieza. |
| Commit de partida | `base-commit` | sí | Commit examinado en la revisión. |
| Cambio | `change` | no | Cambio al que pertenece la revisión, abierto o archivado; vacío si no pertenece a ninguno. |

#### Apartados

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Alcance | `scope` | sí | Las unidades revisadas, una por línea con la forma `- <unidad>` (también en «Sin hallazgos»; los dos títulos se conservan aunque no tengan unidades). La unidad de un hallazgo es por defecto la ruta de `Dónde`, sin la línea ni el nombre que siguen a `:` o `#`; el contrato puede tomar la celda de otra columna (`from-column`) o la ubicación entera (`as: location`), una sola modalidad. Los hallazgos y «Sin hallazgos» no comparten ninguna unidad y juntos cubren exactamente el alcance; se señala cada unidad sin cubrir, repetida, ajena al alcance o en los dos conjuntos. |
| Hallazgos | `findings` | sí | Tabla de hallazgos (identificador, tipo, dónde, a qué afecta, hallazgo, propuesta y estado). El agente los escribe y una persona decide su estado. |
| Parejas de términos | `pairs` | no | Opcional. Tabla de parejas de términos del glosario que el revisor compara, con diez columnas en este orden: identificador, hallazgo, término A, término B, relación, entradas, valor A, valor B, margen y ejemplo. Si el apartado existe se valida la tabla completa, aunque no tenga filas. El identificador de la pareja es `REV-NNNN-Pnn`, de la revisión actual, único y consecutivo desde `P01` (hasta `P99`), cualquiera que sea su orden. El hallazgo es `REV-NNNN-Hnn` de una fila de la tabla de hallazgos de esta revisión o `-`. Los dos términos son identificadores globales del glosario, sin prefijo de contexto. La relación es `exact`, `broader`, `narrower`, `related` o `distinct`. Las entradas son `término=número` separadas por `;` (con un espacio opcional detrás) o `-` si no hay. Valor A y valor B, si se informan, son decimales exactos del idioma (coma en castellano, punto en inglés). El margen va siempre vacío, también sin `0`: el margen pertenece a la unidad del término. El ejemplo es obligatorio cuando Valor A y Valor B están los dos vacíos. |
| Preguntas | `questions` | sí | Preguntas que quedaron abiertas, cada una terminada en `?`. |
| Sin hallazgos | `no-findings` | sí | Unidades del alcance sin hallazgos, una por línea. Puede quedar vacío. |

### Observación (`observation`)

Comportamiento que el código ya tiene antes de especificarlo, dentro de un cambio (`observed.md`): cada fila declara los valores observados y dónde se ven. Siempre está en `proposed`.

- Fichero: `changes/{name}/observed.md`
- Estados: Propuesto (`proposed`)

#### Cabecera

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Versión del esquema | `schema-version` | sí | Versión mayor del modelo con la que se escribió el documento (3). Dice con qué reglas se lee. |
| Tipo de documento | `artifact-type` | sí | Tipo de documento. Es un valor fijo de la entidad y confirma qué documento es la ficha. |
| Pieza | `piece` | sí | Pieza que hizo la observación. |
| Versión de la pieza | `piece-version` | sí | Versión de esa pieza. |
| Commit de partida | `base-commit` | sí | Commit sobre el que se observó. |
| Cambio | `change` | sí | Cambio al que pertenece; igual al nombre de la carpeta, abierta o archivada. |
| Estado | `status` | sí | Siempre `proposed`: una observación no se ratifica. |

#### Apartados

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Comportamientos observados | `behaviors` | sí | Tabla de comportamientos observados (`OBS-NNN`, únicos en todo el proyecto), con evidencia, fuente, estado y, cuando procede, valores, orden y resultado. Puede quedar vacío. |
| Preguntas | `questions` | sí | Tabla de preguntas abiertas de la observación, cada una terminada en `?`. Puede quedar vacío. |
| Fuera de alcance | `out-of-scope` | sí | Lo que queda fuera de la observación. Puede quedar vacío. |

### Correspondencias entre términos (`term-mappings`)

En `docs/term-mappings.md` se proponen correspondencias entre términos de dos vocabularios. Las acepta quien mantiene el vocabulario de destino.

- Fichero: `docs/term-mappings.md`

#### Columnas de la tabla

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Identificador de la pareja | `pair-id` | sí | Identificador local de la pareja en la secuencia `PC`, por ejemplo `P01`. |
| Hallazgo | `finding` | sí | Hallazgo de una revisión del que sale la pareja; en este documento siempre `-`. |
| Término A | `term-a` | sí | Primer término, por su identificador global sin prefijo de contexto. |
| Término B | `term-b` | sí | Segundo término de la pareja. |
| Relación | `relation` | sí | Relación entre los dos términos: `exact`, `broader`, `narrower`, `related` o `distinct`. |
| Entradas | `inputs` | sí | Valores de entrada con los que se calcula cada lado de la pareja. |
| Valor de A | `value-a` | no | Valor que produce el primer término con las entradas indicadas. Opcional. Si aparece, es un decimal exacto del idioma, con la misma definición que Valor B: coma decimal en castellano y punto en inglés, sin signo `+`, sin ceros a la izquierda, sin exponentes ni millares. |
| Valor de B | `value-b` | no | Valor que produce el segundo término con las entradas indicadas. Opcional. Si aparece, es un decimal exacto del idioma: entero, negativo, cero o con parte decimal de cualquier número de cifras, con coma en castellano y punto en inglés; sin signo `+`, sin ceros a la izquierda, sin parte decimal incompleta, sin exponentes ni millares y sin `NaN` ni infinitos. Se conserva con toda su precisión: no se convierte a número de coma flotante. |
| Margen | `margin` | no | Deja siempre vacía esta celda. El margen se declara en la columna Unidad del término. |
| Ejemplo | `example` | no | Ejemplo cualitativo; obligatorio si Valor A y Valor B están vacíos. |

### Experimento (`experiment`)

Ficha de un experimento: qué hipótesis prueba, qué variantes, con qué banco y condiciones, cómo reproducirlo y qué resultó. Lleva la huella de su material cuando está hecho.

- Fichero: `docs/experiments/EXP-{n}/sheet.md`
- Estados: Previsto (`planned`), Hecho (`done`), Abandonado (`abandoned`)

#### Cabecera

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Versión del esquema | `schema-version` | sí | Versión mayor del modelo con la que se escribió el documento (3). Dice con qué reglas se lee. |
| Tipo de documento | `artifact-type` | sí | Tipo de documento. Es un valor fijo de la entidad y confirma qué documento es la ficha. |
| Identificador | `id` | sí | Identificador `EXP-NNNN`, igual al nombre de la carpeta. |
| Estado | `status` | sí | `planned`, `done` o `abandoned`. No usa los estados de acuerdo. |
| Responsable | `owner` | sí | Quién lo ejecutó; puede ser un agente. |
| Revisado por | `reviewed-by` | no | Quién lo revisó y qué parte; puede ser un agente. Vacío si nadie lo ha revisado. |
| Hipótesis para | `hypothesis-for` | sí | Un solo identificador, sin espacios, de la revisión (`REV-0001` a `REV-9999`), la decisión (`ADR-001` a `ADR-999`) o el cambio (su nombre canónico) al que sirve el experimento. Se comprueba la forma de cada alternativa; no se exige que exista. |
| Commit de partida | `base-commit` | sí | Commit sobre el que se hizo el experimento. |
| Material | `material` | no | Carpeta con el material del experimento, relativa a la raíz del proyecto. Obligatoria con valor si está `done`; puede quedar vacía en los demás estados. |
| Huella SHA-256 del material | `material-sha256` | no | Huella SHA-256 (64 hexadecimales en minúscula, sin prefijo `sha256:`) del material del experimento: para cada fichero de la carpeta `material` una línea con su SHA-256, dos espacios, su ruta relativa y un salto de línea; las líneas se ordenan por los bytes de la ruta, sin `.git` ni `node_modules`, y la huella es el SHA-256 del conjunto. Obligatoria con valor si el experimento está `done`; vacía en los demás estados. El comprobador la recalcula: que el material no esté en el árbol, que la ruta no se pueda leer o que la huella recalculada sea otra es un aviso (`name-062`); que falte o esté mal formada, un error. |

#### Apartados

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Hipótesis | `hypothesis` | sí | Qué se quiere comprobar. |
| Variantes | `variants` | sí | Las variantes comparadas. |
| Banco de pruebas | `test-bench` | sí | El banco o casos de prueba usados. |
| Condiciones | `conditions` | sí | Condiciones en las que se ejecutó. |
| Cómo reproducirlo | `reproduction` | sí | Cómo repetir el experimento. |
| Resultados | `results` | sí | Lo que salió. Obligatorio con contenido si el experimento está `done` (`experimento/incompleto`). |
| Límites | `limits` | sí | Lo que el experimento no demuestra. Obligatorio con contenido si está `done`. |
| Huella | `fingerprint` | no | Opcional. Huella del material. |

### Relevo (`handover`)

Documento que deja el estado del trabajo para la sesión siguiente: lo aprobado, lo pendiente de ratificar, por dónde se iba y, opcionalmente, el encargo y su consumo.

- Fichero: `docs/handover.md`

#### Apartados

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Lo aprobado | `approved` | sí | Lo que ya está aprobado. Puede quedar vacío. |
| Lo pendiente | `pending` | sí | Lo que espera ratificación. Puede quedar vacío. |
| Por dónde seguir | `where-to-continue` | sí | Por dónde iba el trabajo y qué toca después. |
| Encargo | `assignment` | no | Opcional. Si existe, aparece una sola vez, justo después de «Por dónde seguir» y antes de los apartados libres, con exactamente cinco líneas consecutivas, sin líneas en medio y en este orden: el encargo, su límite, lo consumido (solo lo confirmado), el último efecto confirmado y los efectos dudosos. Cada etiqueta es la del idioma del documento y va seguida de `: `. Las cantidades son un decimal exacto (coma en castellano, punto en inglés; sin signo, sin ceros a la izquierda, sin millares ni exponentes) y una unidad sin espacios, y la unidad de lo consumido es literalmente la del límite. Cada efecto dudoso lleva tres partes no vacías, `operación — referencia — cómo comprobarla`, y las entradas se separan con ` ; `; los efectos dudosos no se suman a lo consumido. Una línea mal escrita o una unidad distinta rechaza el relevo (`relevo/consumo`); consumir más que el límite, con las dos cantidades válidas y de la misma unidad, solo da un aviso (`relevo/excedido`); consumir justo el límite es válido. |

### Bitácora (`logbook`)

Diario del proyecto: una entrada por fecha con la petición que la originó, lo que se decidió y los supuestos. Las fechas van en orden no decreciente.

- Fichero: `logbook.md`

### Conocimiento agéntico del proyecto (`agent-knowledge`)

`agent-knowledge.json` de la raíz: declara el idioma y la versión del modelo del proyecto, la cuenta de identificadores y las piezas del catálogo instaladas, con su huella.

- Fichero: `agent-knowledge.json`

#### Claves

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Idioma | `language` | sí | Idioma de los títulos y rótulos del proyecto (`es` o `en`). Las rutas, las claves y los valores técnicos son los mismos en ambos idiomas. |
| Versión del modelo | `model-version` | sí | Versión exacta de `method/model.json`. Si migras el proyecto, la versión de origen queda en el informe de migración. |
| Últimos números usados | `sequences` | sí | Cuenta de identificadores: el mayor número dado en cada secuencia con cuenta (los casos, por requisito; `REV` y `OBS` son opcionales). Quien crea una ficha la sube en el mismo commit. |
| Catálogo | `catalog` | sí | Dirección del índice del catálogo del que se instalaron las piezas. Valor fijo. |
| Versión | `version` | sí | Edición del catálogo usada, por ejemplo `1.0.20`. |
| Huella del catálogo | `catalog-hash` | sí | Huella que da el índice del catálogo para esa edición. |
| Piezas instaladas | `pieces` | sí | Si `pieces` tiene entradas, la primera identifica la petición utilizada y lleva `path: null`. Para empezar se usa `P-150`. También se admiten `P-142` para una aplicación nueva y `P-143` para una existente si se aplicó directamente la guía correspondiente. Después se registran los hooks (`H-`) y las skills (`S-`), sin repetir identificadores y en orden ascendente de sus bytes UTF-8. Cada entrada lleva, en este orden, `id`, `version`, `hash`, `path` y `adapted`. Usa siempre la huella del catálogo para esa versión y marca `adapted: true` si has adaptado la pieza. Cada copia lleva su ruta relativa. Si hay `AGENTS.md` y `CLAUDE.md`, registra cada skill una sola vez con la ruta de `.agents/skills/` y cada hook donde lo hayas instalado. La clave `pieces` es obligatoria y admite `[]`. |
| Vocabularios | `vocabularies` | no | Opcional. Vocabularios externos citados desde el glosario, ordenados por contexto. Solo se comprueba su forma. |

#### Datos de cada pieza

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Identificador de la pieza | `id` | sí | Identificador de la pieza: `P-NNN` (petición), `H-NN` (hook) o `S-nombre` (skill). |
| Versión de la pieza | `version` | sí | Versión de la pieza instalada. |
| Huella de la pieza | `hash` | sí | Huella que da el catálogo para esa pieza y versión, también si la copia se ha adaptado. |
| Ruta de la pieza | `path` | según el caso | Incluye siempre la clave `path`. Escribe la ruta de cada copia instalada y el valor JSON `null` para una petición, que se usa sin copiarla. |
| Adaptada al proyecto | `adapted` | sí | `true` si la copia del proyecto difiere de la del catálogo. |

#### Vocabulario

| Rótulo | Identificador | Valor obligatorio | Para qué sirve |
|---|---|---|---|
| Contexto | `context` | sí | Nombre del contexto del vocabulario externo: empieza por una letra minúscula y sigue con minúsculas, cifras y guiones. |
| Origen | `origin` | sí | De dónde procede el vocabulario. |
| Revisión del vocabulario | `revision` | sí | Commit de la revisión del vocabulario que se usó. |

### Nota de carpeta (`folder-note`)

El fichero `README.md` indica qué guarda la carpeta. Escribe su ruta como título (por ejemplo, `# specs`), deja una línea en blanco y añade una línea descriptiva.

- Fichero: `{folder}/README.md`

## Documentos y órdenes opcionales

Cada proyecto incorpora los que necesita. Los apartados orientan la redacción. El comprobador valida la forma de la política, las órdenes y el ensayo de la prueba protegida.

- Carpetas que conservan su nombre en la raíz: `.claude`, `.github`, `.agents`, `.codex`
- Ficheros de la raíz: `AGENTS.md`, `CLAUDE.md`, `.gitignore`, `Jenkinsfile`
- Marcas de la última ejecución correcta de las pruebas (H-03) (`.claude`, `.codex`): `.pruebas-pasadas`, `.tests-passed`
- Documentos sin formato fijo: `docs/testing-guide.md`, `docs/security.md`, `docs/trials.md`, `docs/project-catalogue.md`, `docs/value-map.json`, `docs/value-map.html`, `docs/manual/summary.md`, `docs/manual/user-guide.md`, `docs/manual/maintenance.md`, `docs/manual/`
- Notas de publicación: `docs/releases/{version}.md`
- Escenarios: `tests/{name}.feature`
- El comprobador deja fuera los materiales del modelo y los ficheros desechables: `docs/model/`, `throwaway/`

### Modelo del dominio (`domain-model`)

Explica con los términos del glosario qué representa cada concepto y qué regla obliga a cambiar varios datos a la vez.

- Fichero: `docs/domain-model.md`
- Lo escribe: `agent`, `person`
- Se relaciona con:
  - `uses-glossary-terms` → `glossary`. Cada concepto del dominio se explica con términos que ya están definidos en el glosario.
  - `cites-requirement` → `requirement`. Las reglas que obligan a cambiar varios datos a la vez se acuerdan en los requisitos.

- `concepts` — Entidades y objetos valor. Distingue lo que mantiene su identidad de lo que se compara por su valor.
- `identity-and-units` — Identidad y unidades. Indica qué identifica a cada entidad y en qué unidades se expresan las medidas.
- `aggregates` — Agregados, raíces y reglas. Agrupa los datos que tienen que cambiar juntos y explica qué reglas protege la raíz.
- `questions` — Preguntas abiertas. Anota las dudas que todavía pueden cambiar el modelo.

### Método de trabajo (`method`)

Define las palabras del método, el recorrido de un cambio y quién propone, comprueba y aprueba cada paso.

- Fichero: `docs/method.md`
- Lo escribe: `agent`, `person`
- Se relaciona con:
  - `complements-glossary` → `glossary`. Las palabras del método se definen aquí; las del negocio, en el glosario.
  - `describes-change` → `change`. Explica los pasos por los que pasa un cambio y quién aprueba cada uno.
  - `describes-commands` → `commands`. Las órdenes ejecutan los pasos que el método describe.

- `vocabulary` — Vocabulario del método. Explica qué significan los términos del método en el proyecto.
- `workflow` — Recorrido de un cambio. Sigue una petición desde que se plantea hasta que se comprueba y se archiva.
- `responsibilities` — Responsabilidades. Distingue las tareas del agente de las decisiones que toma una persona.

### Arquitectura (`architecture`)

Sitúa las partes de la aplicación existente. Distingue lo que se observa en el código de las hipótesis y enlaza cada decisión con su comprobación.

- Fichero: `docs/architecture.md`
- Lo escribe: `agent`, `person`
- Se relaciona con:
  - `locates-code` → `code-file`. Sitúa cada parte de la aplicación en el código que la contiene.
  - `cites-decision` → `decision`. Enlaza las decisiones que explican por qué la aplicación está organizada así.
  - `is-mapped-by` → `structure`. El plano de carpetas dice en qué carpeta está cada parte, en un formato que un programa puede leer.
  - `cites-observation` → `observation`. Lo que se ve en el código sin que nadie lo haya acordado se anota como observación.

- `parts` — Mapa de partes. Identifica cada parte de la aplicación existente y su cometido.
- `dependencies` — Dependencias. Indica qué parte llama a cuál y qué necesita para funcionar.
- `deployment` — Despliegue. Explica dónde se ejecuta cada parte y cómo se pone en marcha.
- `data-flows` — Datos que salen del sistema. Indica qué datos se envían, a dónde y para qué.
- `checks` — Decisiones y comprobaciones. Vincula cada decisión con la comprobación que permite detectar un incumplimiento.
- `assumptions` — Supuestos por confirmar. Señala qué se ha deducido y qué permitiría confirmarlo.

### Constitución (`constitution`)

Empareja cada regla del proyecto con la comprobación que la vigila. Separa las propuestas que aún carecen de comprobación.

- Fichero: `docs/constitution.md`
- Lo escribe: `agent`, `person`
- Se relaciona con:
  - `follows-decision` → `decision`. Una regla del proyecto nace de una decisión que alguien tomó. El documento no anota cuál.
  - `is-guarded-by-policy` → `integration-policy`. La política de integración puede pedir que una persona revise los cambios en estas reglas. Se escribe en la política, no aquí.
  - `cites-test` → `test`. Cada regla lleva al lado la prueba o comprobación que permite detectar su incumplimiento.

- `rules-and-checks` — Reglas y comprobaciones. Escribe cada regla junto a la prueba o comprobación que detecta si se incumple.
  - `rule` — Regla
  - `check` — Comprobación
- `unverified-rules` — Reglas pendientes de comprobación. Separa las propuestas que aún carecen de una comprobación acordada.

### Plano de carpetas (`structure`)

Indica qué carpetas pertenecen a cada parte y qué funciones utiliza una parte de otra.

- Fichero: `contracts/structure.json`
- Lo escribe: `agent`, `person`
- Se relaciona con:
  - `maps-parts` → `architecture`. Las partes son las que describe el documento de arquitectura.
  - `lists-contract-calls` → `contract`. Anota qué funciones usa una parte de otra; el contrato fija cómo se llaman.
  - `maps-code` → `code-file`. Indica qué carpetas del código pertenecen a cada parte.

- `parts` — Parte y carpetas de código (`part`, `folders`)
- `calls` — Origen, destino, función y parámetros (`from`, `to`, `function`, `parameters`)

### Lecciones (`lessons`)

Reúne lo aprendido al cerrar un cambio o al corregir una conversación, con los casos en los que vale y la corrección que conviene hacer en una regla, una especificación o el código. Cada lección es una entrada con sus campos y sus tres apartados.

- Fichero: `docs/lessons.md`
- Lo escribe: `agent`, `person`
- Se relaciona con:
  - `comes-from-logbook` → `logbook`. La lección dice de qué día y conversación viene; la bitácora guarda lo que pasó en esa sesión.
  - `comes-from-change` → `change`. Al cerrar un cambio se anota lo que enseñó, con la prueba que lo demuestra.
  - `leads-to-requirement` → `requirement`. Cuando la persona confirma la lección, su regla se lleva al sitio donde se aplica, como un requisito, una prueba o una instrucción del agente.

- `status` — Estado. pendiente | aplicado | descartado
- `kind` — Clase. experiencia | norma confirmada por la persona
- `origin` — Fecha y origen. [día y cambio, incidencia o conversación]
- `destination` — Destino. [regla, prueba, hook, skill o instrucción donde se aplica, con su commit; vacío mientras esté pendiente]
- `applies-when` — Se aplica cuando. [casos como el que se vio]
- `not-when` — No se aplica cuando. [casos distintos; si no se sabe, escribir «solo se ha visto en este caso»]
- `evidence` — Hecho y evidencia. Describe lo ocurrido y enlaza la prueba o el registro que lo demuestra. Si es algo que dijo la persona, sus palabras entre comillas. Si solo lo recuerda el agente, dilo.
- `lesson` — Qué hemos aprendido. Explica qué se probó, qué no sirvió y qué funcionó.
- `action` — Cambio que se propone. Indica qué harías de otra manera y cómo comprobarías el resultado. Al retirar una lección, el motivo y cuál la sustituye.

### Política de integración (`integration-policy`)

Define qué comprobar sobre el mismo commit que se va a integrar. Las tres claves contienen listas de rutas de prueba, rutas de fichero o carpeta y motivos de bloqueo, respectivamente.

- Fichero: `docs/integration-policy.yaml`
- Lo escribe: `agent`, `person`
- Se relaciona con:
  - `can-block-delivery` → `delivery`. Dice qué cambios detienen la entrega hasta que los mire una persona.
  - `requires-listed-test` → `protected-test-entry`. Las pruebas que hay que pasar antes de integrar están en el inventario de protegidas.
  - `guards-constitution` → `constitution`. Puede incluir las reglas del proyecto entre los ficheros que una persona revisa antes de integrar.

- `required-tests` — Pruebas obligatorias
- `human-review-paths` — Rutas que requieren revisión humana
- `blocking-changes` — Cambios que detienen el trabajo

### Ensayo de recuperación (`recovery`)

Contrasta lo que guarda la aplicación con lo que cubre la copia y registra el resultado de restaurarla en un entorno aislado.

- Fichero: `docs/recovery.md`
- Lo escribe: `agent`, `person`
- Se relaciona con:
  - `covers-stored-data` → `architecture`. Los datos que hay que poder recuperar son los que la arquitectura dice que se guardan.
  - `records-drill` → `logbook`. La bitácora puede recoger la fecha y el resultado del ensayo de recuperación.

- `stored-data` — Qué se guarda. Identifica qué datos conserva la aplicación y qué se perdería si fallase.
- `backup-coverage` — Qué recoge la copia. Detalla qué incluye la copia y qué hay que obtener por separado.
- `restoration` — Cómo se restaura. Recoge los pasos para restaurar en un entorno limpio y verificar el resultado.
- `last-drill` — Último ensayo. Anota la fecha, lo que se logró recuperar y cualquier incidencia.

### Pruebas de caracterización (`characterisation`)

Registran lo que hace hoy el código con entradas fijas. El comportamiento sigue sin acordar y estas pruebas quedan fuera del inventario de protegidas.

- Fichero: `tests/characterisation/`
- Lo escribe: `agent`
- Se relaciona con:
  - `reproduces-observation` → `observation`. Reproduce con entradas fijas lo que una observación dice que hace el código.
  - `records-code-version` → `code-file`. Anota qué versión del código se ejecutó para obtener los resultados.

- `version-and-environment` — Versión y entorno. Identifica la versión observada y el entorno de ejecución.
- `inputs` — Entradas fijas. Fija los datos y las condiciones para poder repetir la prueba.
- `observations` — Resultados observados. Describe la salida actual sin darla por acordada.
- `variations` — Variaciones entre ejecuciones. Compara varias ejecuciones y anota cualquier diferencia.

### Petición de acción externa (`external-action`)

Guarda una petición por acción en la carpeta del cambio. La persona decide si la ejecuta. Anota los permisos que faltan sin incluir credenciales.

- Fichero: `changes/{name}/external-action-{action}.md`
- Fichero si el cambio está archivado: `changes/archive/{name}/external-action-{action}.md`
- Lo escribe: `agent`
- Se relaciona con:
  - `belongs-to-change` → `change`. La petición se guarda en la carpeta del cambio que la necesita.
  - `follows-proposal` → `proposal`. El motivo de la acción se apoya en lo que propone el cambio.
  - `is-noted-in-handover` → `handover`. Si la acción queda pendiente de permiso, el relevo lo dice a la sesión siguiente.

- `action` — Acción solicitada. Describe qué necesita hacer una persona fuera del proyecto.
- `destination` — Destino. Precisa quién debe recibir la petición o en qué sistema se haría la operación.
- `content` — Contenido exacto. Incluye el texto o los datos que la persona tiene que revisar antes de actuar.
- `reason` — Motivo. Explica por qué el cambio depende de esa acción.
- `missing-permissions` — Permisos que faltan. Indica qué autorización o acceso falta para poder realizar la acción.

### Órdenes de la raíz (`commands`)

Órdenes que se ejecutan desde la raíz. Cada proyecto tiene solo las que necesita. `integrate` se usa únicamente cuando el proyecto carece de remoto. Cada orden es un fichero ejecutable sin extensión con primera línea que empieza por `#!`.

- Fichero: `./`
- Lo escribe: `agent`, `person`
- Se relaciona con:
  - `follows-method` → `method`. Cada orden ejecuta un paso que el método ya describe.
  - `runs-policy-checks` → `integration-policy`. La orden de comprobar ejecuta las pruebas que la política exige antes de integrar.
  - `runs-listed-tests` → `protected-test-entry`. La orden de comprobar incluye las pruebas protegidas del inventario.

- `check` — Ejecutar las comprobaciones y las pruebas
- `approve` — Registrar la aprobación de la persona
- `check-model` — Comprobar el modelo del proyecto
- `start` — Arrancar la aplicación
- `stop` — Parar la aplicación
- `integrate` — Integrar localmente cuando no hay remoto

## Relaciones

| De | Relación | A | Cómo se anota |
|---|---|---|---|
| Requisito | procede de (`derives-from`) | Intención | se escribe en la ficha de origen |
| Intención | da origen a (`gives-rise-to`) | Requisito | se calcula, no se escribe |
| Requisito | está condicionado por (`is-governed-by`) | Decisión | se escribe en la ficha de origen |
| Decisión | condiciona a (`governs`) | Requisito | se calcula, no se escribe |
| Requisito | está implementado por (`is-implemented-by`) | Código | se escribe en la ficha de origen |
| Código | implementa a (`implements`) | Requisito | se calcula, no se escribe |
| Requisito | utiliza (`uses-terms`) | Término | se escribe en la ficha de origen |
| Término | es utilizado por (`is-used-by`) | Requisito | se calcula, no se escribe |
| Caso | es caso de (`is-case-of`) | Requisito | se escribe en la ficha de origen |
| Requisito | tiene como caso (`has-case`) | Caso | se calcula, no se escribe |
| Prueba | cita el caso (`cites-case`) | Caso | se lee de la prueba |
| Caso | es citado por la prueba (`is-cited-by-test`) | Prueba | se calcula, no se escribe |
| Entrada del inventario de pruebas protegidas | protege al requisito (`protects-requirement`) | Requisito | se escribe en la ficha de origen |
| Requisito | está protegido por (`is-protected-by`) | Entrada del inventario de pruebas protegidas | se calcula, no se escribe |
| Entrada del inventario de pruebas protegidas | protege el caso (`protects-case`) | Caso | se escribe en la ficha de origen |
| Caso | está protegido por la entrada (`is-protected-by-entry`) | Entrada del inventario de pruebas protegidas | se calcula, no se escribe |
| Entrada del inventario de pruebas protegidas | utiliza la prueba (`uses-test`) | Prueba | se escribe en la ficha de origen |
| Prueba | es utilizada por la entrada (`is-used-by-entry`) | Entrada del inventario de pruebas protegidas | se calcula, no se escribe |
| Término | se calcula a partir de (`is-calculated-from`) | Término | se escribe en la ficha de origen |
| Término | contribuye al cálculo de (`contributes-to`) | Término | se calcula, no se escribe |
| Término | es más estrecho que (`is-narrower-than`) | Término | se escribe en la ficha de origen |
| Término | es más amplio que (`is-broader-than`) | Término | se calcula, no se escribe |
| Término | está relacionado con (`is-related-to`) | Término | se escribe en la ficha de origen |
| Propuesta de cambio | nace de (`is-motivated-by`) | Intención | se escribe en la ficha de origen |
| Intención | da lugar a la propuesta (`motivates`) | Propuesta de cambio | se calcula, no se escribe |
| Revisión | es revisión de (`is-review-of`) | Cambio | se escribe en la ficha de origen |
| Cambio | tiene la revisión (`has-review`) | Revisión | se calcula, no se escribe |
| Observación | es observación de (`is-observation-of`) | Cambio | se escribe en la ficha de origen |
| Cambio | tiene la observación (`has-observation`) | Observación | se calcula, no se escribe |
| Propuesta de cambio | nace de (`originates-from`) | Revisión | se escribe en la ficha de origen |
| Revisión | es origen de (`is-origin-of`) | Propuesta de cambio | se calcula, no se escribe |
| Excepción a una decisión | exceptúa a (`excepts-decision`) | Decisión | se escribe en la ficha de origen |
| Decisión | tiene la excepción (`has-exception`) | Excepción a una decisión | se calcula, no se escribe |
| Entrega | entrega (`delivers-change`) | Cambio | se escribe en la ficha de origen |
| Cambio | se entrega en (`is-delivered-by`) | Entrega | se calcula, no se escribe |
