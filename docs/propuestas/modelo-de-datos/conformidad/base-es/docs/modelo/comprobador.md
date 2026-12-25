# Comportamiento del comprobador del modelo

Versión 2.10.1, la misma que `modelo.json`. El catálogo no reparte este programa: el agente lo escribe en el proyecto, en el lenguaje que tenga a mano, con este comportamiento, y lo da por bueno cuando produce exactamente las salidas de los casos de `conformidad/`. Se llama `comprobar-modelo` (en inglés, `check-model`), es un fichero ejecutable de la raíz sin extensión y con primera línea `#!`, y `comprobar` lo ejecuta como uno de sus pasos.

## Qué recibe

```
comprobar-modelo [--tolerante] [--json] [--fecha AAAA-MM-DD] [RAIZ]
comprobar-modelo --integrar CAMBIO --fecha AAAA-MM-DD [--desde COMMIT] [RAIZ]
comprobar-modelo --desde COMMIT [--fecha AAAA-MM-DD] [RAIZ]
comprobar-modelo [--vinculos [--ejecutar] [--respuesta FICHERO|-] [--pieza ID]] [RAIZ]
comprobar-modelo base [RAIZ]
comprobar-modelo siguiente TIPO [RAIZ]
```

`--vinculos`, `--ejecutar`, `--respuesta` y `base` son de la 2.9.0, `--pieza` de la 2.9.1 y su uso sin `--respuesta` de la 2.9.2; están descritos en «Ontología, vínculos con Git y contrato de pieza».

`--integrar` y `--desde` están descritos en «Integrar un cambio y acreditar lo integrado».

`--fecha` da la fecha de referencia con la que se comprueba la vigencia de las exenciones de prueba (`test_exemption`). Es la única fuente de la fecha: el comprobador no lee el reloj, así que la misma fecha da siempre las mismas líneas. Una fecha que no existe en el calendario (`2026-02-30`) o que no tiene la forma `AAAA-MM-DD` sale con 2, igual que darla dos veces, darla sin valor o usarla junto con `siguiente`. En inglés se admite también `--date`.

`RAIZ` es la carpeta del proyecto; por defecto, la actual. Lee primero `conocimiento-agentico.json` para saber el idioma, y después el modelo de `docs/modelo/modelo.json` (en inglés, `docs/model/model.json`) dentro de esa raíz, nunca de otro sitio. No lee `.git/` ni `node_modules/`, salvo que se pida `--integrar` o `--desde`: entonces usa Git solo en lectura; de `desechables/` (`throwaway/`) solo mira que exista su nota. De `docs/modelo/conformidad/` solo mira que existe. De `docs/plantillas/` y `docs/modelo/` (`docs/templates/`, `docs/model/`) solo comprueba qué ficheros hay, no su contenido: en la segunda están los proyectos rotos de los casos de conformidad. No usa la red, ni el reloj, ni variables de entorno, ni el orden en que el sistema de ficheros devuelve los nombres: recorre siempre las carpetas en orden alfabético por bytes. Solo lee; no escribe ningún fichero.

Sin `--tolerante`, la lectura es estricta: un alias es un error. Con `--tolerante` se aceptan exactamente los alias de `modelo.json` (`aliasDeRutas`, `aliasDeLectura`, `aliasDeClaves` y la cabecera en JSON), y cada uno da su aviso (`alias/ruta`, `alias/estado`, `alias/clave`, `alias/cabecera-json`); sirve para leer proyectos anteriores a la versión 2, nunca para dar por bueno un arranque nuevo.

## Qué comprueba

Cada regla tiene un código estable. Un error hace fallar la ejecución; un aviso, no.

| Código | Nivel | Falla cuando |
|---|---|---|
| `modelo/version` | error | `conocimiento-agentico.json` no declara `modelo`, o no es exactamente la versión del `modelo.json` del proyecto |
| `idioma/falta` | error | `conocimiento-agentico.json` no declara `idioma` o no es `es` ni `en`; es entonces el único hallazgo |
| `glosario/parrafo` | error | los dos párrafos fijos del glosario no están, literales, entre el título y el primer contexto |
| `idioma/mezcla` | error | existe un nombre de fichero, título de apartado o columna del otro idioma |
| `estructura/falta` | error | falta una ruta de `arranque.siempre` o de la columna de la herramienta presente (`.claude/` o `.codex/`) |
| `estructura/alias` | error | en modo estricto, existe una ruta de `aliasDeRutas` |
| `alias/ruta`, `alias/clave`, `alias/estado`, `alias/cabecera-json` | aviso | en modo tolerante, se ha leído algo por su alias |
| `alias/colision` | error | dos claves de una cabecera dan el mismo destino al traducir sus alias |
| `estructura/fuera-de-sitio` | error | un fichero con nombre de requisito, de casos o de decisión está fuera de su carpeta |
| `estructura/sobra` | error | hay un fichero que no es del modelo en una carpeta cerrada |
| `estructura/copia-distinta` | error | con las dos herramientas, una skill de `.agents/skills/` y la de `.claude/skills/` no son iguales byte a byte, o `CLAUDE.md` no es exactamente `@AGENTS.md` |
| `estructura/pareja` | error | existe `arrancar` sin `parar`, o al revés |
| `estructura/herramienta` | error | no existe ni `.claude/` ni `.codex/` (ruta `-`) |
| `estructura/enlace` | error | un fichero o carpeta del modelo es un enlace simbólico |
| `orden/forma` | error | una orden de la raíz no es un fichero normal, no es ejecutable o su primera línea no empieza por `#!` |
| `estructura/doble` | error | conviven `cases/X.md` y `cases/X.json`, o un cambio abierto y uno archivado con el mismo nombre; en modo tolerante, también un nombre y su alias, o dos rutas que acaban en la misma al leer los alias |
| `ficha/cabecera` | error | una ficha no empieza por `---` o su cabecera no es YAML del subconjunto del modelo |
| `ficha/clave-falta` | error | falta una clave de la cabecera |
| `ficha/clave-desconocida` | error | hay una clave que el modelo no tiene para esa entidad |
| `ficha/orden` | error | las claves no están en el orden del modelo |
| `ficha/valor` | error | un valor no es de su tipo o no está en su lista, o está vacío donde el modelo no lo permite |
| `ficha/titulo` | error | el título `#` no tiene la forma de la entidad |
| `ficha/apartado` | error | falta un apartado fijo o están en otro orden |
| `id/formato` | error | un identificador no cumple su patrón |
| `id/fichero` | error | el identificador de la cabecera no coincide con el del nombre del fichero |
| `id/repetido` | error | dos entidades del mismo tipo tienen el mismo identificador |
| `id/agotado` | error | la cuenta de una secuencia llega a su máximo (999; 9999 en intenciones; 99 casos por requisito) y se pide el siguiente |
| `id/cuenta` | error | un identificador pasa de la cuenta de `ultimos` en `conocimiento-agentico.json`, o falta la cuenta de una secuencia que se usa |
| `experimento/incompleto` | error | un experimento `done` no tiene contenido en Resultados o en Límites, o le faltan `material` o `material_sha256` (2.10.0) |
| `experimento/huella` | aviso | la huella recalculada del material no es `material_sha256`, o el material no está en el árbol (2.10.0) |
| `entrega/control` | error | un control obligatorio de una entrega está en `fail`, o `omitido` sin motivo, o faltan controles de la verja (2.10.0) |
| `entrega/aprobacion` | error | un dueño de ficheros afectados no tiene aprobación, la aprobación es de otro commit que el comprobado, o no es de una persona (2.10.0) |
| `revision/pieza` | error | una revisión usa a la vez `piece` y `pieces`, ninguno, o `piece` sin `piece_version` o al revés (2.10.0) |
| `casos/divergencia` | error | el JSON de casos generado del Markdown no coincide con él: ruta, huella, versión, estado o casos (2.10.0) |
| `nombre/formato` | error | un nombre de cambio, capacidad o contexto no cumple el patrón, es reservado o pasa de 40 caracteres |
| `enlace/estado` | error | un requisito o una propuesta `ratified` cita una intención que no está `ratified` |
| `fichero/codificacion` | error | un fichero del modelo no está en UTF-8 sin BOM con saltos LF, tiene espacios al final de una línea o no termina en exactamente un salto de línea |
| `fichero/bloques` | error | entre dos bloques no hay exactamente una línea en blanco, o un grupo de líneas lleva líneas en blanco dentro |
| `nota/forma` | error | una nota de carpeta no empieza por `# ` y la ruta de su carpeta |
| `enlace/roto` | error | una relación apunta a algo que no existe (intención, decisión, término, fichero de código, caso) |
| `tabla/columnas` | error | la fila de títulos de una tabla no es exactamente la del modelo |
| `tabla/separador` | error | la fila separadora no es exactamente `|---|` repetido una vez por columna, o las celdas no llevan un espacio a cada lado |
| `json/forma` | error | un JSON del método no se puede leer; o `conocimiento-agentico.json` o un fichero de casos en JSON tienen una clave desconocida, repetida o ausente, o no siguen el orden del modelo |
| `tabla/celda` | error | una celda obligatoria está vacía o un valor no es de su tipo |
| `estado/firma` | error | los tres campos `ratified_*` no están todos llenos o todos vacíos; están vacíos en algo `ratified`, o llenos en algo `proposed` |
| `estado/retirada` | error | algo está `deprecated` sin `deprecated_by`, `deprecated_at` y `deprecation_reason`, o sin `replaced_by` cuando estuvo ratificado; o un término retirado no empieza su significado por «Retirado:». Solo requisitos y decisiones llevan campos de retirada |
| `estado/ciclo` | error | una cadena de `replaced_by` vuelve a su punto de partida |
| `requisito/regla` | error | el párrafo de la regla no contiene exactamente una vez `DEBERÁ` (`SHALL`) |
| `casos/orden` | error | un caso no lleva el prefijo de su requisito, o los casos no van en orden creciente |
| `requisito/sin-caso` | error | un requisito `ratified` no tiene fichero de casos o su fichero no tiene ninguna fila |
| `caso/sin-prueba` | error | un caso de un requisito `ratified` no tiene ninguna prueba que lo nombre y el requisito no tiene una `test_exemption` que dispense (el mensaje dice si la tiene pero no vale) |
| `casos/estado` | error | el `status` del fichero de casos no es el de su requisito |
| `requisito/exento` | aviso | un requisito tiene `test_exemption` con al menos una subclave con valor; el aviso dice quién, cuándo y por qué, y el estado de la exención (P-142 pide listarlo en cada ejecución) |
| `requisito/exencion-antigua` | error | una `test_exemption` de un requisito `ratified` tiene exactamente `by`, `at` y `reason`, con valor (la forma de la 2.7.x); no dispensa y hay que ratificarla de nuevo con `until` y `version` |
| `requisito/exencion-ajena` | error | la `version` de la exención no es la `version` del requisito; no dispensa |
| `requisito/exencion-vencida` | error | la fecha de `--fecha` está fuera de `[at, until]` (los dos extremos incluidos); no dispensa |
| `requisito/exencion-sin-comprobar` | aviso | la exención está bien formada y no es ajena, y no se ha dado `--fecha`; dispensa, con este aviso |
| `relevo/consumo` | error | el apartado «Encargo y consumo» del relevo no tiene sus cinco líneas con su etiqueta, en orden y con valores de su forma, o la unidad de `Consumido` no es la de `Límite` |
| `relevo/excedido` | aviso | `Consumido` es mayor que `Límite`, con las dos cantidades válidas y la misma unidad |
| `casos/version` | error | `requirement_version` de un fichero de casos no es la `version` de su requisito |
| `dientes/clave` | error | una entrada del inventario de pruebas protegidas no tiene las claves del modelo, en su orden |
| `dientes/caso` | error | el caso de una entrada no existe, o es de otro requisito |
| `dientes/version` | error | la `version` de una entrada no es la de su requisito en `specs/`, o ese requisito no está `ratified` |
| `dientes/valor` | error | el `valor` de una entrada no es igual, quitando espacios de los extremos, al resultado esperado de su caso |
| `dientes/prueba` | error | la prueba de una entrada no está en la carpeta de protegidas o no nombra su caso |
| `dientes/sin-inventario` | error | un fichero de la carpeta de protegidas con extensión de prueba, salvo su nota, no está en el inventario; una entrada no tiene fichero; o un caso tiene dos entradas |
| `requisito/clave-repetida` | error | un `key` de `watched_values` repetido, en cada aparición después de la primera; suprime el `ficha/valor` por duplicado |
| `requisito/valor-ausente` | error | el `value` de un valor vigilado no aparece en el cuerpo de la ficha |
| `requisito/codigo-ajeno` | error | la ruta de un `code` válido no está en `relations.implemented_by` |
| `tareas/linea` | error | una línea que empieza por `- [` en `tareas.md` no cumple el patrón, o los números no van seguidos desde 1 |
| `cambio/fichero` | error | a un cambio abierto le falta uno de sus cuatro ficheros, o a uno archivado su cierre |
| `cierre/resultados` | error | una fila de «Resultados por caso» es `failed` y `test_result` no |
| `cambio/archivo` | error | un cambio archivado con `outcome: integrated` tiene `test_result: failed`, tareas sin marcar o la propuesta sin ratificar |
| `delta/forma` | error | un apartado de `deltas.md` no tiene la forma del modelo; repite un requisito o un caso dentro de su tabla; o, en un cambio abierto, añade un requisito que ya está en `specs/` o modifica, elimina o renombra uno que no está |
| `glosario/repetido` | error | un identificador o un sinónimo se repite en el glosario (sin mayúsculas, tildes ni espacios a los lados) |
| `bitacora/entrada` | error | una entrada de la bitácora no tiene la forma del modelo o las fechas no van en orden |

No comprueba el contenido (si un requisito está bien redactado) ni la historia de Git: las transiciones prohibidas entre estados y que lo ratificado no cambie sin un cambio ratificado las vigila `comprobar`, que sí compara con el commit de la ratificación.

## Qué escribe

Una línea por hallazgo, en el orden y con la precedencia del apartado «Diagnóstico». Por ejemplo:

```
error FR-001 specs/juego/FR-001.md:3 ficha/clave-desconocida: la clave «estado» no está en el modelo de requirement
aviso FR-007 specs/juego/FR-007.md:12 requisito/exento: sin prueba por decisión de Ana el 2026-12-18: depende del hardware
```

Los campos van separados por un espacio: nivel (`error` o `aviso`), identificador de la entidad o `-`, ruta y línea (`:0` si el hallazgo es del fichero entero o de una carpeta), código seguido de `:` y un mensaje en el idioma del proyecto. Los casos de conformidad solo comparan los cuatro primeros campos y el código; el mensaje puede variar.

Al final, una línea de resumen, `resultado: N errores, M avisos` (en inglés, `result: N errors, M warnings`), siempre en plural. Los casos de conformidad no la comparan.

Con `--json`, escribe un solo objeto: `{"modelo": "<versión del modelo>", "errores": N, "avisos": N, "hallazgos": [{"nivel", "id", "ruta", "linea", "codigo", "mensaje"}]}`, en el mismo orden.

## Diagnóstico: dónde se informa cada hallazgo

Estas reglas hacen que dos comprobadores escritos por agentes distintos den las mismas líneas. Se sacaron de comparar los dos primeros que se escribieron a ciegas (`conformidad/comprobadores-1.md`).

**Ruta.** Relativa a la raíz, con `/`; una carpeta, con barra final. Cuando el hallazgo es de un fichero que falta, la ruta es la del que falta. Casos concretos:

- `estructura/pareja`: la orden que falta.
- `estructura/doble`: entre `cases/X.md` y `cases/X.json`, la del `.json`; entre un cambio abierto y uno archivado, la carpeta abierta; entre un nombre y su alias, el alias.
- `estructura/herramienta`: ruta `-`, línea 0.
- `cambio/fichero`: el fichero que falta, línea 0.
- `cambio/archivo`: `cierre.md`, en la línea de `outcome`. Varios defectos se funden en uno.
- `requisito/sin-caso`: la ficha del requisito, en la línea de `status`.
- `caso/sin-prueba`: el fichero de casos, en la fila del caso.
- `id/cuenta`: `conocimiento-agentico.json`, en la línea de la cuenta de su secuencia (la de `C` para los casos), una vez por cada identificador que la pasa.
- Un fichero fuera de su sitio da solo `estructura/fuera-de-sitio`, no además `estructura/sobra`. Un fichero de una carpeta cerrada cuyo nombre empieza como el de una entidad (`FR-`, `INT-`, tres cifras en `adr/`) pero está mal formado da `id/formato`, no `estructura/sobra`. Una carpeta de capacidad vacía es `estructura/sobra`.

**Línea.**

- Es la de la clave, fila o título afectado.
- Si falta una clave de cabecera, es la línea `---` de cierre. Si falta una subclave de un mapa (`relations`, `test_exemption`), la de la clave del mapa. Si falta una clave en una entrada del inventario de pruebas protegidas, la del `-` que abre la entrada.
- En `ficha/orden` es la de la primera clave que no está en su sitio.
- En `estado/firma` es la de la primera de las tres claves `ratified_*` cuyo estado, llena o vacía, no es el que pide `status`.
- En `glosario/parrafo` es la primera línea de los párrafos fijos que no coincide.
- En `fichero/codificacion` es la primera línea con el problema; un BOM o un UTF-8 no válido van a la línea 0.
- Un apartado que falta, un JSON que no se lee y un fichero o carpeta entero (falta, sobra, doble) van a la línea 0. También va a la 0 una clave que falta en un JSON.
- Un apartado fuera de orden va a la línea de su título.

**Identificador.**

- Es el de la entidad afectada: `FR-001`, `FR-001-C02`, `ADR-003`, el identificador del término, el nombre del cambio.
- Una entrada del inventario de pruebas protegidas es de su caso; si su caso no se puede leer, se pone `-`.
- Se pone `-` cuando el hallazgo no es de ninguna entidad con identificador: el propósito, el glosario como fichero, el relevo, la bitácora, las notas de carpeta, `conocimiento-agentico.json`, una carpeta, una orden o el proyecto.
- En `id/cuenta` es el identificador que pasa de la cuenta.

**Orden.** Por ruta (orden de bytes), después línea, después código, después identificador. Dos hallazgos iguales en esos cuatro campos son uno.

**Precedencia.**

1. Si `conocimiento-agentico.json` falta o no se puede leer, el único hallazgo es `json/forma` en la línea 0 y sale con 1. Si se lee pero no declara un idioma válido, el único hallazgo es `idioma/falta` en la línea 0.
2. Un fichero que falta, o que no se puede leer, no da ningún hallazgo sobre su contenido. No se puede leer cuando tiene `ficha/cabecera`, `tabla/columnas` o `json/forma`. Incumplir el subconjunto de YAML es `ficha/cabecera`: comillas que faltan o que sobran (también `""`), comentarios, líneas en blanco o tabuladores dentro de la cabecera, claves repetidas o sangrías distintas. En el inventario de pruebas protegidas, la misma falta es `dientes/clave` en la línea donde ocurre.
3. Lo que depende de un fichero ilegible, de una línea ilegible (una tarea con `tareas/linea`, por ejemplo) o de una entidad cuyo `status` no es válido no se evalúa en ningún otro sitio. Por ejemplo:
   - los casos de un fichero ilegible no dan `dientes/caso` ni `requisito/sin-caso`;
   - un requisito con `status: vigente` no da `casos/estado` ni `dientes/version`;
   - una tarea ilegible no cuenta como tarea sin marcar en `cambio/archivo`.
4. `fichero/codificacion` no impide leer el fichero. Las demás reglas se aplican al texto después de quitar el BOM, pasar CRLF a LF y quitar los espacios del final de cada línea, así que un espacio al final de un título da solo `fichero/codificacion`.
5. `ficha/clave-falta` y `ficha/clave-desconocida` suprimen `ficha/orden` en esa cabecera.
6. Lo específico suprime lo genérico. `id/formato`, `estado/firma` y `estado/retirada` suprimen `ficha/valor` sobre esas claves. `idioma/mezcla` suprime `ficha/apartado`, `tabla/columnas` y `dientes/clave` sobre el mismo título, fila o clave.
7. Un enlace roto se informa solo en el fichero que enlaza, una vez por destino. Un enlace con `id/formato` o `enlace/roto` no da `enlace/estado`.

**Precisiones de la 2.6.0** (sacadas de cruzar los dos comprobadores sobre 600 roturas al azar, `conformidad/comprobadores-2.md`):

- **Identificador `-` por familia.** Los códigos que empiezan por `fichero/`, `estructura/`, `nota/`, `orden/`, `json/`, `idioma/` y `modelo/` llevan siempre `-`, aunque el fichero sea de una entidad. El resto lleva el de la entidad.
- **Una nota de carpeta tiene exactamente tres líneas:** su título, una línea en blanco y una línea de texto no vacía. Si no es así, da `nota/forma` en la línea 1, una sola vez. Solo se comprueban las notas de las carpetas que se leen; la de `desechables/` solo tiene que existir.
- **Qué es un «fichero del modelo» para `fichero/codificacion`.** Exactamente estos: (1) las rutas de `arranque.siempre` del idioma y las de la herramienta presente (`arranque.segunHerramienta`) que son ficheros, salvo las órdenes ejecutables (`comprobar`, `aprobar`…, `arranque.ordenes`) y lo que está bajo `docs/plantillas/` o `docs/templates/`, `docs/modelo/` o `docs/model/` y `desechables/` o `throwaway/`; (2) todo fichero `.md`, `.json`, `.yaml` o `.yml`, a cualquier profundidad, bajo `intentions/`, `specs/`, `cases/`, `adr/` y `changes/` (incluidos los cambios archivados, sus `observado.md` y `ejecucion.json`); (3) los `.md`, `.json`, `.yaml` y `.yml` directos de `tests/dientes/` (en: `tests/teeth/`); y, en un proyecto con el modelo 2.9.0 o posterior, (4) `docs/correspondencias.md` (en: `docs/correspondences.md`), los `.md` y `.json` directos de `docs/revisiones/` (en: `docs/reviews/`) y de `contracts/piezas/` (en: `contracts/pieces/`). Un fichero de la lista que no existe no da nada aquí.
- **Línea de `fichero/codificacion`.**
  - Un espacio al final de una línea se señala en esa línea.
  - Si falta el salto final, en la última línea.
  - Si sobran saltos al final, en la primera línea vacía de más.
  - Se señala solo el primer problema del fichero.
  - Un JSON con espacios al final de una línea da `fichero/codificacion`, no `json/forma`.
- **`json/forma` siempre en la línea 0.**
- **Título y bloques.** Si la primera línea de un documento, o la primera después de la cabecera y su línea en blanco, no es su título, el hallazgo es `ficha/titulo` en esa línea y no se da `fichero/bloques` en ella. `fichero/bloques` se señala en la línea del bloque que no está separado del anterior, o en la primera línea en blanco de más. Suprime los hallazgos de forma del bloque afectado (`ficha/titulo`, `ficha/apartado`, `bitacora/entrada`).
- **Un apartado fijo repetido** da `ficha/apartado` en la línea de la repetición.
- **`bitacora/entrada`** se señala en la línea `##` de la entrada defectuosa. Si dentro de una entrada (desde su línea `##` hasta la línea anterior a la siguiente `##`) hay un `fichero/bloques`, esa entrada no da `bitacora/entrada`: `fichero/bloques` lo suprime. Las demás entradas se comprueban igual.
- **`ficha/cabecera`** se señala en la primera línea que rompe el subconjunto de YAML, o en la 1 si no empieza por `---`.
- **Una entrada del inventario de pruebas protegidas** lleva el identificador de su caso siempre que la clave del caso se pueda leer, aunque otra clave de la entrada esté mal.
- **`estructura/doble`:** solo se lee la ruta publicada, que es el `.md` de los casos o el cambio archivado. La otra no da ningún hallazgo más.

**Precisiones de la 2.7.0** (dictamen de Codex sobre las diferencias de la tercera ronda, `conformidad/comprobadores-3.md`):

- **Pruebas protegidas.** `dientes/sin-inventario` solo mira los ficheros de la carpeta con una extensión de `entidades.prueba`; los demás dan `estructura/sobra`. Si falta el inventario o no se puede leer como lista, no se comprueba la cobertura de los ficheros protegidos.
- **Glosario y referencias.** Un identificador de término legible sigue resolviendo referencias aunque su fila tenga otros errores o esté repetido. Si la fila o la tabla no se pueden leer, se omiten los enlaces que dependen de ella. **Glosario ilegible (diagnóstico derivado).** Si el glosario no se puede leer (falta el fichero, o tiene `ficha/cabecera`, `tabla/columnas` o falta la tabla de un contexto), no se comprueban las referencias a términos: ni `uses_terms` ni, en las parejas de una revisión o de `docs/correspondencias.md`, `Término A`, `Término B` y las claves de `Entradas` (sin `enlace/roto` en ninguna), y la pareja no produce ningún `semantica/*`. Los demás códigos de la fila (`tabla/celda`, `id/formato`) se siguen dando.
- **Párrafos del glosario.** Se compara la secuencia completa de los dos párrafos fijos, con su única línea en blanco intermedia, desde la posición prevista tras el título, y se señala solo la primera diferencia. Los contextos (`##`) del glosario no son apartados fijos.
- **Orden de validación.** Primero la sintaxis YAML, después el tipo declarado de cada valor y por último las relaciones entre valores válidos. No se evalúa nada que dependa de un valor inválido. Una firma que falta es `estado/firma`; una firma llena pero mal formada, `ficha/valor`.
- **Tabla de casos.** La segunda fila física se valida solo como separador, con el identificador del requisito. Una fila posterior con identificador ilegible lleva `-` y no se usa para ninguna comprobación que dependa de su identidad.
- **Título tras la cabecera.** Después de la cabecera se reserva exactamente una línea en blanco y el título se busca en la línea siguiente, sin desplazar el resto de bloques para encontrarlo.
- **Deltas.** Cada delta mal formado da un único `delta/forma` en su primera línea incorrecta, con el identificador del requisito si se reconoce su encabezado o el del cambio si no, y la lectura sigue en el siguiente encabezado válido. Los errores de tabla y de regla dentro de un delta conservan sus códigos.
- **Listas.** Un elemento repetido de una lista da `ficha/valor` en cada aparición después de la primera.
- **Valores vigilados.** Una subclave que falta en un mapa de `watched_values` se señala en la línea del `-` de ese mapa. `requisito/clave-repetida`, `requisito/valor-ausente` y `requisito/codigo-ajeno` se señalan en la línea de la subclave afectada (`key`, `value` o `code`).

**Precisiones de la 2.7.1** (casos sacados de las diferencias entre dos comprobadores, decididos por Codex y revisados por un revisor independiente; `revisiones/09-*`):

- **P1. Título y separación entre bloques.** En un documento sin cabecera, el título se busca en la primera línea. En una ficha, se reserva una línea en blanco tras el `---` de cierre y el título se busca en la siguiente, aunque la reservada esté ocupada. Si el título falta en la posición prevista, en esa línea se señala `ficha/titulo` y se omite `fichero/bloques`. Para comprobar la separación se cuentan solo los bloques presentes. Un título desplazado cuenta como bloque donde está escrito, tanto para la separación con el bloque anterior como con el siguiente.
- **P2. Cabecera vacía.** Si al `---` inicial le sigue inmediatamente otro `---`, la cabecera se considera ilegible. Se señala `ficha/cabecera` en la segunda línea y se omiten `ficha/clave-falta`, `ficha/titulo` y cualquier otro hallazgo sobre el contenido del fichero.
- **P3. Lista vacía en una firma.** En los campos `ratified_*`, `[]` cuenta como un valor presente de tipo incorrecto. Se señala `ficha/valor` en la clave afectada y se omite `estado/firma` por ese valor.
- **P4. Identificador de término inválido.** Si el texto de la celda de identificador se puede leer pero incumple el patrón, se señala `id/formato` en la fila con ese texto como identificador. Esa fila no define ningún término. Si el glosario se puede leer y ninguna fila define el término citado, se señala `enlace/roto` en el fichero que lo cita.
- **P5. Tabla del glosario sin contexto.** Si tras los dos párrafos fijos aparece una tabla con las columnas del modelo, se leen sus filas aunque falte el título de contexto (`##`). Se comprueba la separación entre los bloques presentes. La ausencia del título de contexto por sí sola no da `ficha/apartado`, `glosario/parrafo` ni `enlace/roto`.
- **P6. Clave de caso repetida.** Si una entrada del inventario repite la clave `caso` (`case`) con el mismo identificador válido, se señala `dientes/clave` con ese identificador en cada aparición posterior a la primera. Se cuenta una sola entrada para ese caso.
- **P7. Orden de las claves del inventario.** Si una entrada tiene todas las claves del modelo una sola vez pero en otro orden, se informa de un único `dientes/clave` en la primera clave que no está en su sitio.
- **P8. Identificador de caso inválido en el inventario.** Si el texto de la clave `caso` (`case`) se puede leer pero incumple el patrón, se señala `id/formato` en la línea de la clave con ese texto como identificador. Se omiten `dientes/caso`, la comparación de `dientes/valor` y la comprobación de `dientes/prueba` que exige que la prueba nombre al caso.
- **Separador de la tabla de casos.** La segunda fila física solo se valida como separador, aunque contenga los datos de un caso. Si la tabla se puede leer y ninguna fila de datos define ese caso, se señala `dientes/caso` en la clave del inventario que lo cita.
- **P9. Bloque ausente en un delta.** Al buscar la primera línea incorrecta del delta se saltan las líneas en blanco de más, que se señalan aparte con `fichero/bloques`. Si falta un bloque obligatorio y en su lugar empieza otro, se señala `delta/forma` en la primera línea de ese otro bloque. El blanco de más no suprime este hallazgo por ausencia. `delta/forma` lleva el identificador del requisito si se reconoce su encabezado y el del cambio en caso contrario.
- **P10. Fila suelta tras la tabla de un delta.** El modelo distingue las tablas de los grupos de líneas. Una línea en blanco cierra la tabla de casos del delta y por sí sola no da `fichero/bloques`. Si antes del siguiente encabezado aparece una fila suelta, se señala `delta/forma` en esa fila con el identificador del requisito. También se comprueba la separación entre la fila suelta y el bloque siguiente.

**Precisiones de la 2.7.2** (casos sacados de las diferencias entre dos comprobadores, decididos por Codex y revisados por un revisor independiente; `revisiones/10-*`):

- **A. Orden de validación.** Primero se comprueba la sintaxis YAML, después el tipo de cada valor y por último las relaciones entre valores válidos. Si falta una clave de cabecera, por esa ausencia solo se señala `ficha/clave-falta`. Se omiten las comprobaciones que dependen de un valor ausente o inválido, como `estado/firma` si falta una clave `ratified_*`, o `dientes/version` y `casos/version` si falta la `version` del requisito. Una clave presente con el valor vacío sí se evalúa. Si el estado exige una firma, un campo de firma vacío da `estado/firma`. Un campo de firma con un valor mal formado da `ficha/valor`.

- **B. Cuenta de casos.** Si en `ultimos.C` falta la entrada de un requisito con casos, su cuenta es cero. Se señala `id/cuenta` en la línea de `C` por cada caso, sin `json/forma` por esa ausencia.

- **C. Identidad de un cambio.** El nombre de la carpeta identifica al cambio y fija el nombre que debe aparecer en sus títulos. Si el `id` de la cabecera es distinto, se señala `id/fichero` en esa clave con el nombre de la carpeta.

- **D. Numeración de tareas.** La primera tarea lleva el número 1. Para cada tarea siguiente se suma uno al número que se lee en la anterior, aunque ese número sea incorrecto.

- **E. Apartados sin contenido.** Si un apartado fijo conserva su título pero no tiene contenido y el modelo no admite que quede vacío, se señala `ficha/apartado` en el título. Los blancos de más se comprueban por separado.

- **G. Párrafos del glosario.** Los dos párrafos fijos del glosario se comparan dos y cuatro líneas después de la posición prevista del título, aunque el título o algún párrafo se hayan desplazado. La comparación incluye la línea en blanco intermedia. Solo se señala `glosario/parrafo` en la primera línea que difiera.

- **I. Filas de tabla.** Los hallazgos de una fila de datos llevan el identificador de la fila, incluido `tabla/separador` por espacios mal puestos en las celdas. En las tablas de casos, de deltas y de resultados del cierre, si el identificador de caso incumple el patrón, se usa `-`.

- **J. Fin de tabla.** Una línea en blanco cierra la tabla. Si ocupa el lugar del separador, se señala `tabla/separador` en esa línea con el identificador de la entidad que contiene la tabla. En los ficheros de casos y de cierre, las filas sueltas que siguen al blanco quedan fuera de la tabla y no dan lugar a hallazgos.

- **K. Inventario de pruebas protegidas.** Si la primera línea de contenido del inventario no abre una entrada ni es la lista vacía, se señala `dientes/clave` con `-` en esa línea y se deja de leer el inventario. En una entrada que empieza por `- `, se conserva el identificador de caso legible aunque la primera clave falte o esté mal escrita. Un valor de un tipo distinto del que exige la clave (por ejemplo, una lista donde se espera una persona) da `dientes/clave` en la línea de esa clave.

- **L. Blanco dentro de un grupo.** Si hay una línea en blanco dentro de un grupo de líneas, se señala `fichero/bloques` en la propia línea en blanco.

**Precisiones de la 2.8.0** (D-29; diseño en `revisiones/13-diseno-2.8.0-1a.md`, precisiones de Codex en `revisiones/13-diseno-codex.md`):

- **Forma de `test_exemption`.** Es un mapa con exactamente cinco subclaves, en este orden: `by` (persona), `at` (fecha), `until` (fecha), `version` (entero ≥ 1) y `reason` (texto), todas con valor.
  - `test_exemption:` sin valor es válido y significa que no hay exención. Si falta la clave entera, es `ficha/clave-falta` en la línea `---` de cierre, como cualquier clave de cabecera.
  - Una subclave desconocida da `ficha/clave-desconocida` en su línea. Con el orden cambiado, `ficha/orden` va en la primera subclave fuera de sitio, con la supresión de la regla 5. Varias subclaves ausentes en el mismo mapa dan un único `ficha/clave-falta`, en la línea de la clave del mapa.
  - La forma antigua (exactamente `by`, `at` y `reason`, con valor) da `requisito/exencion-antigua` en la línea de `test_exemption` y suprime ese `ficha/clave-falta`.
  - Una subclave vacía o con un valor del tipo equivocado da `ficha/valor` en su línea. Un `until` anterior a `at` (las dos fechas válidas) da `ficha/valor` en `until`.
- **Vigencia, alcance y aviso.** Ningún defecto de forma dispensa.
  - `requisito/exencion-ajena` va en la línea de `version` y se evalúa solo si las dos versiones, la de la exención y la del requisito, son válidas.
  - `requisito/exencion-vencida` va en la línea de `until` y se evalúa solo si `--fecha`, `at` y `until` son válidas y `at ≤ until`. La exención vale en los dos extremos.
  - `requisito/exencion-sin-comprobar` va en la línea de `until` y sale solo si la exención está bien formada, la versión del requisito es legible, no es ajena y falta `--fecha`.
  - `requisito/exencion-ajena` y `requisito/exencion-vencida` pueden salir juntas.
  - Si la `version` del requisito no se puede leer, la exención no dispensa (ningún defecto de forma dispensa), aunque no salga `requisito/exencion-ajena`.
  - `requisito/exento` sale en la línea de `test_exemption` cuando al menos una subclave tiene valor. El estado que dice su mensaje es el primero de esta lista: sin evaluar (en inglés «not evaluated», para los requisitos `proposed` y `deprecated`, donde no se evalúa nada), mal formada (también si la versión del requisito es ilegible), antigua, ajena, vencida, sin comprobar, vigente. El estado solo cambia el mensaje, no el código.
  - Cuando la exención no dispensa, cada caso del requisito sin prueba da `caso/sin-prueba`, y su mensaje dice que la exención no vale.
- **Estados del requisito.** En un requisito `proposed`, una `test_exemption` rellena sigue dando `ficha/valor` en el mapa y no se evalúa nada más. En uno `deprecated` no se evalúan la vigencia ni la cobertura. `caso/sin-prueba` se limita a requisitos `ratified` con casos legibles, con las supresiones actuales. La regla se aplica a todos los requisitos de `specs/`, sin mirar cambios ni cierres.
- **Encargo y consumo en el relevo.** «Encargo y consumo» (`## Encargo y consumo`, en inglés `## Assignment and usage`) es un apartado opcional del relevo, declarado en `modelo.json` con `"opcional": true`: si no está, no hay hallazgo.
  - Va justo después de «Por dónde íbamos» y antes de los apartados libres. Fuera de sitio da `ficha/apartado` en su título. Repetido, solo se valida la primera aparición y cada repetición da `ficha/apartado`. Con el título en el otro idioma, `idioma/mezcla`. Vacío, solo da `ficha/apartado`.
  - Lleva cinco líneas, en este orden y sin líneas en blanco entre ellas, cada etiqueta seguida de dos puntos y un espacio: `Encargo:` (texto), `Límite:` (cantidad), `Consumido:` (cantidad, con la unidad de `Límite`), `Último efecto confirmado:` (texto, o `ninguno`) y `Efectos dudosos:` (`ninguno`, o entradas `operación — referencia — cómo comprobarla` separadas por ` ; `). En inglés: `Assignment:`, `Limit:`, `Used:`, `Last confirmed effect:` (o `none`) y `Uncertain effects:` (o `none`). Cada efecto dudoso tiene tres componentes no vacíos y esos dos separadores no pueden aparecer dentro de un componente.
  - Una cantidad cumple `^(0|[1-9][0-9]*)([,.][0-9]+)? [^\s]+$`, con coma decimal en castellano y punto en inglés. No hay signo, exponente, separador de miles, `NaN` ni `Infinity`. Se comparan como decimales exactos (se igualan los decimales y se comparan los enteros como cadenas de dígitos, nunca en coma flotante), y las unidades tal cual, sin pasar a mayúsculas o minúsculas.
  - `relevo/consumo` (error, identificador `-`) va: en el título del apartado si falta alguna de las cinco líneas o una etiqueta es de otro idioma (uno por apartado); en la repetición, si una etiqueta se repite (gana a la ausente); en la primera línea fuera de sitio, si el orden no es el debido; en su línea, si una etiqueta es desconocida (también si falta `: `) o sobra una línea, si un valor está vacío o incumple su forma (un hallazgo por línea) o, en la línea de `Consumido`, si su unidad no es la de `Límite`.
  - `relevo/excedido` (aviso) va en la línea de `Consumido` cuando `Límite` y `Consumido` son válidos y de la misma unidad y el consumo es mayor, aunque falle otra línea.
  - Un blanco entre las cinco líneas da `fichero/bloques` (regla L) en el blanco, y nada derivado de `relevo/consumo`.
- **Argumentos.** `--fecha` se admite en `comprobar-modelo` y en el lector (`leer`). Darlo dos veces, sin valor o con `siguiente` sale con 2.

**Casos que antes no tenían código.**

- Campos de retirada llenos en algo que no está `deprecated`, o `replaced_by` lleno sin haber estado ratificado: `estado/retirada`.
- `replaced_by` que apunta a algo que no existe: `enlace/roto`.
- `test_exemption` en un requisito `proposed`, o una subclave suya vacía o con un valor del tipo equivocado: `ficha/valor` (en el mapa, o en la subclave).
- Una fila de tabla con otro número de celdas: `tabla/celda`.
- La tabla de un fichero de casos que falta: `tabla/columnas` en la línea 0.
- Espacios mal puestos en las celdas, también en la fila de títulos: `tabla/separador`.
- Una fila de títulos en el otro idioma: `idioma/mezcla`, sin `tabla/columnas`.
- En la tabla de casos de un delta se aplican `id/formato`, `casos/orden`, `tabla/*` y `requisito/regla` a su párrafo, con sus códigos y no con `delta/forma`.
- Las intenciones que cita la propuesta de un cambio archivado se comprueban como las de uno abierto, porque las intenciones no se borran.

**Alcance de dos reglas.**

- `fichero/codificacion` mira todo fichero de texto que lee el comprobador: fichas, tablas, documentos del modelo, los JSON del método y las notas de carpeta. No mira las órdenes ni `docs/plantillas/` ni `docs/modelo/`. Da uno por fichero.
- `fichero/bloques` mira las fichas y los documentos del modelo con estructura fija (deltas, plan, tareas, relevo y bitácora), no las notas ni los documentos libres. Los grupos de líneas se vigilan en `deltas.md`, en la bitácora y en el apartado «Encargo y consumo» del relevo. En la bitácora, `Petición:` admite `INT-NNNN`, un identificador de pieza (`P-NNN`, `H-NN`, `S-nombre`) o `ninguna` (en inglés, `none`).

**Modo tolerante.** Con alias de claves no se comprueba el orden de la cabecera. Un alias con valor vacío se ignora con el aviso `alias/clave`. En el glosario también se leen los alias de estado.

**`siguiente`.**

- Con un tipo que no es FR, NFR, SEC, INT, ADR ni un requisito bien formado, sale con 2.
- Si falta la cuenta de una secuencia, la toma como 0.
- Si la cuenta está en el máximo, escribe solo la línea del hallazgo `id/agotado`, con el último identificador de la secuencia, y sale con 1.

## Integrar un cambio y acreditar lo integrado (2.8.0, unidad 1b)

Decisión D-30 (HING-026; el diseño está en `revisiones/16-diseno-2.8.0-1b.md` y sus cuatro deltas, `17` a `20`, con los dictámenes de Codex). Prevalece el último documento que toca cada punto.

```
comprobar-modelo --integrar CAMBIO --fecha AAAA-MM-DD [--desde COMMIT] [RAIZ]
comprobar-modelo --desde COMMIT [--fecha AAAA-MM-DD] [RAIZ]
```

Con `--integrar` el comprobador hace la comprobación normal completa y, además, comprueba que el cambio abierto `CAMBIO` se puede integrar: que cumple el **contrato de integración** (CI) sobre el árbol tal como está tras aplicar los deltas, ratificar las versiones de destino, actualizar el inventario y ejecutar las pruebas. Con `--desde COMMIT` (la última integración que quien lo ejecuta considera de confianza), también en modo normal, comprueba que todo requisito que ha cambiado desde ese commit tiene un cambio archivado que lo acredita. Con ambos argumentos a la vez se comparan las dos bases (la de `ratified_commit` y la de `--desde`, la más débil de cada obligación) y se exige que `--desde` sea ascendiente del `ratified_commit`; no se hace la búsqueda de archivados de `--desde` por sí solo. Usa Git **solo en lectura** (`git cat-file`, `merge-base --is-ancestor`, `show`, `ls-tree`, `ls-files`); el reloj no se lee nunca. Quién ejecuta `--desde` y con qué referencia lo decide la integración continua o el hook.

**Argumentos (salida 2, sin hallazgos).** Falta `--fecha` con `--integrar`, o no es una fecha del calendario; `--integrar` o `--desde` repetidos o sin valor; `--integrar` sin nombre o junto con `siguiente`; `--desde` que no es un commit completo (40 hexadecimales) que exista; el cambio no existe en `changes/` («el cambio no existe») o solo existe en `changes/archivo/` (`changes/archive/`), «el cambio está archivado».

### Contrato de integración (CI)

| Regla | Qué exige | Códigos |
|---|---|---|
| CI-1 Ratificación inmutable | La propuesta, descontando `status`, `ratified_*`, `deprecated_*`, `replaced_by`, `deprecation_reason` e `implemented_by`, y el delta, literalmente, son iguales a los de su `ratified_commit` | `integracion/propuesta-cambiada`, `integracion/delta-cambiado` |
| CI-2 Versión y estado | Añadidos: no existe en la base, el delta lo da en la **versión inicial 1** y el destino es `ratified` en esa versión. Modificados: `Versión anterior` igual a la de la base y destino `ratified` en la base más 1. Renombrados: destino en la base más 1 y `ratified`. Eliminados: `Versión anterior` igual a la base y destino `deprecated` con la misma versión. Lo `deprecated` en la base no vuelve (reactivarlo desde Modificados, Renombrados o Eliminados es `integracion/version`) | `integracion/version` |
| CI-3 Contenido | El destino es igual al delta (título, regla, capacidad y conjunto exacto de casos) y, donde el delta no dice nada, a la base. Renombrados: título anterior igual al de la base, título nuevo igual al del destino; regla, capacidad y casos idénticos a la base. Eliminados: `deprecation_reason` y `replaced_by` iguales a `Motivo:` y `Sustituido por:`, y se conserva todo lo retirado (la ficha entera salvo `status`, `deprecated_*`, `replaced_by`, `deprecation_reason`, las firmas `ratified_*` e `implemented_by`; los casos salvo `status` y firmas) | `integracion/contenido` |
| CI-4 Exención ratificada | Una exención solo dispensa si es válida según la 1a y la ficha y el fichero de casos, descontando los campos de CI-1, son iguales a los de su propio `ratified_commit`. Toda retirada de una obligación (pareja o caso) exige una exención válida y ratificada en la ficha de la **línea base**, evaluada a la fecha de referencia; una exención que solo está en la versión de destino no basta | `integracion/exencion-sin-ratificar` |
| CI-5 Cobertura y conservación | Todo caso del destino de un requisito del cambio tiene entrada en el inventario o exención; ninguna pareja `(caso, prueba)` de la base se pierde sin exención | `integracion/cobertura`, `integracion/obligacion`, `integracion/obligacion-exenta` |
| CI-6a Evidencia global | `ejecucion.json` de forma válida, `commit` igual al del cierre y `arbol_integrado` presente; cada pareja del `plan` pertenece a un requisito del delta que admite pruebas previstas (Añadidos, Modificados o Renombrados); toda pareja con resultado válido en cualquier ejecución, de cualquier requisito, tiene su fila en «Resultados por caso» y la fila coincide con su resultado final; ninguna pareja ejecutada tiene resultado final `failed`; las ejecuciones fuera del plan son legítimas si tienen fila; la correspondencia fila-resultado es bidireccional también para las parejas exentas (una fila sin ejecución es `cierre/discrepancia`); toda entrada de `integrado` es de un requisito del delta; las rutas de prueba son relativas al proyecto, sin `..`, `.` ni segmentos vacíos | `json/forma`, `integracion/ejecucion`, `cierre/discrepancia` |
| CI-6b Evidencia por requisito | Las parejas de R en el `plan` son iguales a las de R en el inventario, exentas incluidas; cada pareja prevista no exenta tiene resultado final `passed` en un intento válido; la `huella` de R en `integrado` es la actual | `integracion/ejecucion`, `cierre/falta-resultado`, `integracion/probado` |
| CI-7 Cierre satisfactorio | `outcome: integrated`, `test_result: passed`, propuesta ratificada y `tareas.md` con al menos una tarea y todas marcadas (sin `tareas.md` o sin tareas, un archivado no acredita) | `integracion/entrada`, `cambio/archivo` |

### `ejecucion.json`

Lo escribe el programa de pruebas del proyecto (`probar`), no el agente. Se llama `ejecucion.json` (en inglés `execution.json`) y está en la carpeta del cambio; no existe en cambios 2.7.x ni hace falta en modo normal. Claves, en este orden y sin repetir ninguna: `formato` (`ejecucion-sdd/1`), `commit` (40 hex, el del cierre), `arbol_integrado` (64 hex, el árbol que se integró), `plan` (lista de `{caso, prueba}`, las parejas previstas, ordenadas por `caso` y luego `prueba` en bytes UTF-8, sin repetidas), `integrado` (lista de `{requisito, huella}`, una por requisito del cambio, ordenada por identificador) y `ejecuciones` (lista; cada una lleva `n`, `arbol`, `orden`, `entorno`, `seleccion` y `pruebas`; cada prueba, `caso`, `prueba`, `resultado` —`passed`, `failed` o `skipped`—, `ejecutadas` y `total`). Reglas de forma, todas `json/forma` en la línea 0 con el nombre del fichero como identificador: clave repetida o ausente; textos vacíos; `n` desde 1, único y consecutivo; parejas repetidas en `plan`, en `integrado` o dentro de una ejecución; `passed` exige `ejecutadas` igual a `total`, `failed` exige `ejecutadas` ≥ 1, `skipped` exige `ejecutadas` menor que `total`, y `ejecutadas` nunca supera `total`. Con forma inválida no se evalúa nada derivado del fichero.

- **Pareja.** El identificador del caso y la ruta de la prueba, comparados como cadenas de bytes UTF-8 sin normalizar. Las **previstas** son las parejas del inventario de destino cuyo requisito está en Añadidos, Modificados o Renombrados.
- **`arbol`**: SHA-256 de las líneas `ruta`, un carácter nulo, SHA-256 del contenido del fichero y un salto de línea, ordenadas por ruta en bytes, para los ficheros versionables o no ignorados (los da Git) salvo `changes/` y `.git/`. Un intento es **válido** si su `arbol` es igual a `arbol_integrado`; los demás son obsoletos y no acreditan nada (aviso `integracion/intento-obsoleto`).
- **Cálculo exacto de `arbol`.** Se listan, con `git ls-files -z --cached --others --exclude-standard`, los ficheros versionados o no ignorados (sin repetidos); se descartan los de `changes/` y `.git/` y todo lo que no sea un fichero regular (directorios, enlaces rotos). Se ordenan por la ruta relativa a la raíz, con `/` como separador, comparada como bytes UTF-8. A un SHA-256 (en hexadecimal minúscula) se le van añadiendo, en ese orden y para cada fichero, los bytes de la ruta, un carácter nulo (`\0`), el SHA-256 hexadecimal del contenido del fichero tal cual está en disco (sin normalizar fines de línea) y un salto de línea (`\n`); el resultado es el SHA-256 hexadecimal de todo ello. Un árbol sin ficheros da el SHA-256 de la cadena vacía.
- **Cálculo exacto de la `huella` de un requisito.** Es el SHA-256 hexadecimal de `F + "\n\0\n" + K + "\n\0\n" + I`. `F` es la ficha del requisito (`specs/<capacidad>/<id>.md`); `K`, su fichero de casos (`cases/<id>.md`); `I`, sus entradas del inventario. Un fichero que no existe aporta la cadena vacía. De `F` y `K` se normalizan los fines de línea a `\n` (`\r\n` y `\r` pasan a `\n`), se descarta la línea vacía final del fichero y, en la cabecera YAML (entre la primera línea `---` y la siguiente), se eliminan las líneas de las claves excluidas y las líneas siguientes más sangradas que ellas; las demás líneas se unen con `\n`, sin salto final. Las claves excluidas de `F` son `ratified_by`, `ratified_at`, `ratified_commit` e `implemented_by`; las de `K`, `ratified_by`, `ratified_at` y `ratified_commit`. `I` es la unión con `\n` del texto literal de las líneas de cada entrada del inventario del requisito (la línea `- clave: valor` que abre la entrada y las líneas `  clave: valor` que la continúan), en el orden del fichero y sin salto final; sin entradas, la cadena vacía.
- **`huella` de un requisito**: SHA-256 de la ficha entera salvo `ratified_by`, `ratified_at`, `ratified_commit` e `implemented_by`, de su fichero de casos sin las tres firmas y de sus entradas del inventario, en ese orden, separados por un salto de línea, un carácter nulo y un salto de línea.
- **Resultado de una pareja**: el de su última ejecución válida con `passed` o `failed`; `skipped` equivale a no figurar. Una pareja con varias pruebas es `passed` solo si se ejecutaron todas (`ejecutadas` igual a `total`).

### Diagnósticos

| Código | Nivel | Ruta | Línea | Identificador |
|---|---|---|---|---|
| `integracion/entrada` | error | `cierre.md` | `outcome` | el cambio |
| `integracion/fecha` | error | `cierre.md` | `closed_at` | el cambio |
| `integracion/linea-base` | error | `propuesta.md` | `ratified_commit` | el cambio |
| `integracion/propuesta-cambiada` | error | `propuesta.md` | primera distinta | el cambio |
| `integracion/delta-cambiado` | error | `deltas.md` | primera distinta | el cambio |
| `integracion/version` | error | la ficha o `deltas.md` | `version` o encabezado | el requisito |
| `integracion/contenido` | error | la ficha o el fichero de casos | primera distinta | el requisito o el caso |
| `integracion/cobertura` | error | `tests/dientes.yaml` | 0 | el caso |
| `integracion/exencion-sin-ratificar` | error | la ficha o el fichero de casos | `test_exemption` o primera distinta | el requisito |
| `integracion/obligacion` | error | `tests/dientes.yaml` (pareja) o `deltas.md` (caso) | 0 o encabezado | el caso |
| `integracion/obligacion-exenta` | aviso | `tests/dientes.yaml` | 0 | el caso |
| `integracion/fuera-de-delta` | error | ficha, casos o inventario | primera distinta | el requisito |
| `integracion/sin-cambio` | error | la ficha | primera distinta (1 en las altas) | el requisito |
| `integracion/sin-evidencia` | error | la ficha | primera distinta | el requisito |
| `integracion/ejecucion` | error | `ejecucion.json` | 0, `commit`, `plan` o `integrado` | el cambio, el commit, la pareja o el requisito |
| `integracion/probado` | error | `ejecucion.json` | `arbol_integrado` | el cambio |
| `integracion/intento-obsoleto` | aviso | `ejecucion.json` | `n` | el `n` |
| `cierre/falta-resultado` | error | `ejecucion.json` | `plan` | el caso |
| `cierre/discrepancia` | error | `cierre.md` | la fila o la cabecera de la tabla | el caso |

Las coordenadas de `integracion/sin-evidencia` y `integracion/sin-cambio` son siempre las de la ficha del requisito, en la primera línea que difiere de `--desde` (1 para las altas) o, si solo cambian los casos o el inventario, el fichero afectado en su primera línea distinta; el mensaje de `sin-evidencia` nombra, por cada cambio candidato, la primera regla CI que incumple (por ejemplo, `alfa: CI-3 (integracion/contenido)`).

### Cómo se evalúa

1. **Ficheros.** Los cuatro ficheros de un cambio abierto dan `cambio/fichero` si faltan. En el cambio que se integra se exige además `cierre.md` (`cambio/fichero`, línea 0) y `ejecucion.json` (`integracion/ejecucion`, línea 0). Un fichero que falta suprime lo que depende de él.
2. **Entrada.** `outcome: abandoned` da solo `integracion/entrada`. `closed_at` distinto de `--fecha` da `integracion/fecha`. Tareas sin marcar, propuesta sin ratificar o `test_result: failed` dan un `cambio/archivo` en la línea de `outcome` (también en el cambio que se integra; en modo normal un cierre abierto no lo da). Con la propuesta sin ratificar no hay línea base: `cambio/archivo` va solo. Si `ratified_commit` falta, es ilegible o no es un commit del repositorio, o `--desde` no es su ascendiente, `integracion/linea-base` suprime las reglas que dependen de la base.
3. **Por requisito del cambio**, `version` y `contenido` se emiten por separado según el objeto que fallan. Esta es la regla única de precedencia por requisito (18 §4): (a) cada comprobación fallida da su propio hallazgo; (b) delta frente a base (título anterior, `Versión anterior`, existencia, reactivación, incremento de versión) **nunca se suprime**; (c) destino frente a delta y a base solo se evalúa si el destino es comparable, de modo que un fallo de versión del delta no oculta defectos independientes de contenido cuando el destino sí es comparable; (d) obligaciones y correspondencia de ejecución, solo si el destino es comparable y su exención, si la hay, está ratificada; (e) una pareja, un defecto (`caso/sin-prueba` suprime `cobertura`, `cobertura` suprime `obligacion`, `falta-resultado` suprime la `discrepancia` de su fila, `discrepancia` suprime `cierre/resultados`, `tabla/celda` suprime ambos); (f) `exencion-sin-ratificar` suprime `cobertura`, `obligacion` y `falta-resultado` de su requisito; (g) `entrada`, `linea-base`, `json/forma` e `integracion/ejecucion` suprimen lo que depende de ellos. Un destino **no comparable** (no existe, no está `ratified`, salvo Eliminados que debe estar `deprecated`, o su `version` no es la del delta) da solo `integracion/version` y se omite lo demás de ese requisito. `integracion/exencion-sin-ratificar` suprime `cobertura`, `obligacion` y `falta-resultado` de su requisito. Para una misma pareja, `caso/sin-prueba` suprime `cobertura`, y `cobertura` suprime `obligacion`.
4. **Pareja de la base que no está en el destino.** Si su caso sigue en el destino y el requisito está en el cambio, es `integracion/cobertura`; si el caso ya no existe, o el requisito es `deprecated`, o es ajeno al cambio, es `integracion/obligacion` (un caso desaparecido de un delta, en `deltas.md` en el encabezado del requisito). Con exención válida y ratificada en la ficha de la base se acepta con `integracion/obligacion-exenta`. Con `--desde` se contrasta además con el inventario de ese commit. Además, **todo caso de la base de un requisito Modificado** debe seguir en el destino o en el delta aunque nunca tuviera entrada en el inventario: si desaparece de ambos es `integracion/obligacion` (en `deltas.md`, encabezado del requisito) o, con exención de la base, `integracion/obligacion-exenta`.
5. **Fuera del delta.** Todo requisito ajeno al cambio cuya ficha (entera salvo las tres firmas e `implemented_by`), fichero de casos o entradas del inventario difieran de la base da `integracion/fuera-de-delta`; una pérdida pura de parejas se informa solo como `integracion/obligacion`.
6. **Correspondencia con el cierre.** Cada pareja prevista no exenta sin resultado válido da `cierre/falta-resultado` (línea de `plan`, el caso); una pareja con resultado válido sin fila, una fila sin resultado válido, repetida o de otro resultado, da `cierre/discrepancia`. Una fila con un valor fuera de `passed` y `failed` da solo `tabla/celda`. `test_result` correcto es `failed` si algún resultado final lo es; si hay `failed` y `test_result` no lo es, `cierre/resultados`. Con todo exento puede no haber ejecuciones ni filas. `integracion/probado` solo sale si `ejecuciones` no está vacía y ninguna tiene `arbol_integrado`, o si `arbol_integrado` no es el árbol actual recalculado.
7. **`--desde COMMIT`.** Para cada requisito cuya ficha, casos o inventario difieren de ese commit (las altas incluidas) se buscan los cambios **archivados** con `outcome: integrated`, `ratified_commit` descendiente de `--desde` y el requisito en su delta. Ninguno: `integracion/sin-cambio`. Alguno, pero ninguno que acredite: `integracion/sin-evidencia`. Un cambio acredita R si cumple CI contra su propia base y fecha (`closed_at`), con la `huella` de R en `integrado` igual a la actual; CI-6a lo descalifica entero y CI-6b solo a R. Basta uno; no se elige por fecha ni por nombre. Un cambio abierto nunca acredita.

### Límites declarados

La base de la historia admitida (que `ratified_commit` o `--desde` pertenezcan a una historia de confianza), la procedencia de `ejecucion.json` (un agente que escribe en el repositorio puede fabricar uno coherente; la firma del ejecutor queda con la firma del catálogo), el número real de pruebas de una pareja (`total` lo escribe `probar`), que `arbol_integrado` sea el árbol que de verdad se integró al comprobar solo con `--desde`, y los cambios archivados antes de la 2.8.0, que no tienen `ejecucion.json` y quedarían como `sin-evidencia`. Impedir archivar sin `--integrar` es del hook (H-02), no del comprobador.

## Ontología, vínculos con Git y contrato de pieza (2.9.0)

Esta sección fija lo que un comprobador independiente necesita para dar las mismas líneas que el de referencia. Lo que cambian la 2.9.1 y la 2.9.2 está marcado y reunido en los apartados «La 2.9.1» y «La 2.9.2» de más abajo; cada una solo rige para un proyecto cuyo `docs/modelo/modelo.json` declara `version` igual o posterior (se comparan los tres números como enteros). Con una versión anterior, el comprobador aplica este apartado tal como está escrito, sin las correcciones. Los códigos nuevos son 27: 15 del modo normal, 5 de `--vinculos`, 7 del contrato de pieza. Todos son errores salvo `semantica/sin-calculo`, `semantica/indeterminada`, `hallazgo/otro` y `evidencia/sin-reportero`, que son avisos. Todo lo de este apartado sigue el formato `nivel id ruta:línea código` y el orden global del diagnóstico.

### Entidades nuevas y su forma

`revisión` (`docs/revisiones/REV-NNNN.md`; en: `docs/reviews/`): cabecera `schema_version` 2, `artifact_type` `review`, `id`, `piece`, `piece_version` (texto libre), `base_commit` (40 hex), `change` (vacío o un cambio existente). Título `# Revisión REV-NNNN: asunto`. Apartados fijos en orden: Alcance, Hallazgos, Parejas (opcional), Preguntas, Sin hallazgos (en: Scope, Findings, Pairs, Questions, No findings); tras ellos se admiten apartados libres, que se ignoran. Alcance y Sin hallazgos son listas `- unidad`; Hallazgos, Parejas y Preguntas son tablas con las columnas de `modelo.json` (`entidades.revision`). Un apartado sin filas conserva la tabla con la cabecera. Hallazgos `REV-NNNN-Hnn`, parejas `REV-NNNN-Pnn`, preguntas `REV-NNNN-Qnn`.

`observación` (`changes/archivo/CAMBIO/observado.md` o `changes/CAMBIO/observado.md`; en: `observed.md`): cabecera con `artifact_type` `observed-spec`, `piece`, `piece_version`, `base_commit`, `change` (el cambio que la contiene, `id/fichero` si no) y `status` (solo `proposed`; `ratified` da `ficha/valor`). Apartados Comportamientos, Preguntas, Fuera de alcance. Filas `OBS-nnn`; preguntas `Qnn`. Reglas por fila: `Valores` son `NOMBRE=número` separados por `; ` (el número, en castellano con coma decimal y en inglés con punto; otra forma da `tabla/celda`); `Estado` `comprobado` exige `Evidencia` `prueba` o `ejecucion` y `Resultado` con código 0; `Evidencia` `prueba` o `ejecucion` exige `Orden` y `Resultado` con la forma `CODIGO: texto`; `codigo` y `documento` no llevan `Orden` (`tabla/coherencia`). Una pregunta lleva `?` y un `Motivo` no vacío.

Orden de una prueba: en modo normal debe ser el comando de pruebas del proyecto (clave `pruebas` de `.claude/hooks/proyecto.json`, en: `project.json`, o de `.codex/hooks/`), más opciones que empiecen por `-`, más exactamente un argumento fichero igual a la ruta de `Fuente`, con una extensión de `entidades.prueba.ficheros.extensiones`. Sin `; & | `` $( >` en la orden. Si no hay comando declarado, `tabla/coherencia`. Una `ejecucion` debe contener la ruta de la `Fuente`.

### Identidad

`ultimos` admite, tras `C`, las claves opcionales `REV` y `OBS` (ausentes cuentan 0). `id/cuenta` aplica a las dos con los mismos criterios que al resto. `id/salto`: en cada tabla de hallazgos (`REV-NNNN-Hnn`), parejas (`REV-NNNN-Pnn`) y preguntas de una revisión, y en las preguntas `Qnn` de una observación, los números, ordenados, deben ser 1, 2, 3…; en el primer identificador cuyo número no es el esperado se informa una vez por tabla (el orden de presentación es libre, solo cuenta el conjunto). Las filas `OBS-NNN` de las observaciones **no** tienen `id/salto`: su numeración es global a todo el proyecto, no se reinicia en cada tabla ni en cada cambio, la cuenta `ultimos.OBS` la controla con `id/cuenta` y un `OBS-NNN` repetido entre ficheros es `id/repetido`. Las parejas `Pnn` de `docs/correspondencias.md` son locales a ese fichero y llevan `id/salto` como las de una revisión.

### Glosario 3

`schema_version: 3` tiene 11 columnas; con 2 son 8, y las tres nuevas con la versión 2 dan `tabla/columnas`. `Más amplio` es un término existente (`id/formato` si no es identificador, `enlace/roto` si no existe); `glosario/ciclo` si sigue la cadena y vuelve (se informa en la fila de menor identificador del ciclo). `Cálculo` es una expresión con términos, números, `+ - * /`, paréntesis, menos unario y `min`, `max`, `round(x, n)` con `n` literal 0 a 9; una forma inválida da `glosario/calculo-forma`, un término inexistente `enlace/roto`, un ciclo de dependencias `glosario/ciclo`. Unidades: `+`, `-`, `min`, `max` y `round` (solo su primer argumento) exigen todos los operandos con la misma unidad (también «sin unidad» frente a una unidad); un número literal no tiene unidad; un producto conserva la unidad de su único factor con unidad (multiplicar por escalares la conserva) y es error si dos factores la tienen; una división conserva la unidad del dividendo si el divisor no tiene unidad, da «sin unidad» si ambas son iguales y es error si son distintas; la unidad del cálculo debe ser igual a la columna `Unidad` (vacía = sin unidad). Cualquier error es `glosario/unidad`. Un término sin cálculo ni unidad es un dato. Las citas `contexto:termino` solo valen para términos; `contexto` debe estar en `vocabularios` (`vocabulario/sin-declarar`); el nombre fijo del término citado cuenta para `glosario/repetido`. `vocabularios` es una lista opcional de objetos `{contexto, origen, revision}` (`revision` es un commit de 40 hex), ordenados por `contexto` en bytes, sin repetidos (`vocabulario/forma`, `vocabulario/repetido`).

### Parejas

Una fila (en una revisión o en `docs/correspondencias.md`; en: `docs/correspondences.md`) tiene `Hallazgo` (identificador o `-`), `Término A`, `Término B`, `Relación` (`exacta`, `distinta`, `mas-amplia`, `mas-estrecha`, `relacionada`; en: `exact`, `distinct`, `broader`, `narrower`, `related`), `Entradas` (`término=número; …` o `-`), `Valor A`, `Valor B`, `Margen`, `Ejemplo`. Los números se leen exactamente como racionales (BigInt); no se admiten `NaN`, `Infinity`, exponentes ni separadores de millares. Se redondea mitad lejos de cero. Todo diagnóstico `semantica/*` lleva el identificador de la pareja y la línea de su fila.

**Paso 1, celdas.** `tabla/celda` en `Valor A`, `Valor B`, `Margen` o `Entradas` mal formados, `enlace/roto` en un término o en una clave de `Entradas`, o `id/formato` en un término, suprimen todo `semantica/*` de esa fila. También se omite la pareja si el glosario marca inválido o roto el cálculo de alguno de sus términos, **o el de cualquier término del que dependa** (el defecto se propaga a los dependientes sin diagnósticos derivados).

**Paso 2, qué se puede calcular.** Cada lado se clasifica por separado. Un lado es *calculable* si su término tiene `Cálculo` y todos los términos de la fórmula, de forma transitiva, tienen valor, o si el término no tiene `Cálculo` y es un dato presente en `Entradas` (un dato raíz de `Entradas` sin fórmula cuenta expresamente como lado calculable, con ese valor; un término sin cálculo es un dato y su valor es el de `Entradas`; un valor de `Entradas` para un término con cálculo prevalece sobre su fórmula salvo en el propio término raíz del lado). Si falta algún dato, el lado no es calculable. Una división por cero hace el lado indefinido. El valor declarado de un lado calculable se compara con el recalculado con el margen (vacío = 0; la diferencia absoluta debe ser menor o igual que el margen); si no coincide, o si el lado es indefinido, `semantica/recalculo`, que **termina la fila**. Un lado no calculable no se compara.

**Paso 3, qué relación se comprueba.** Hay dos tablas de verdad. Con `Relación` `mas-amplia` o `mas-estrecha` no se miran valores: solo la ascendencia declarada en `Más amplio`, a cualquier distancia, y `semantica/direccion` si no hay (`mas-amplia`: `Término A` es ascendiente de `Término B`; `mas-estrecha`: lo contrario). `relacionada` no produce nada.

*Tabla numérica* (los dos lados calculables y no cualitativa). Con *coinciden* = la diferencia absoluta de los dos valores recalculados es menor o igual que el margen:

| Relación | coinciden | no coinciden |
|---|---|---|
| `exacta` | las formas normales son iguales: nada (demostrada); distintas: `semantica/indeterminada` (aviso) | `semantica/exacta-refutada` |
| `distinta` | `semantica/no-distingue` (con cualquier forma) | nada |

*Tabla sin números* (algún lado no calculable, o no hay entradas ni valores y sí `Ejemplo`):

| Relación | formas normales iguales | formas distintas o desconocidas |
|---|---|---|
| `exacta` | nada | `semantica/indeterminada` (aviso) |
| `distinta` | `semantica/no-distingue` | nada |

La forma es «desconocida» si algún lado no tiene `Cálculo`. La *forma normal* aplana `+` y `*`, ordena los operandos, pliega constantes, quita `+0` y `*1`, reescribe `a - b` como `a + (-1 * b)` y no distribuye; dos cálculos tienen la misma forma si sus formas normales son idénticas.

**Fila cualitativa.** `Entradas` es `-`, no hay `Valor A` ni `Valor B` y hay `Ejemplo`: se aplica la tabla sin números y, si no ha salido ningún error ni `semantica/indeterminada`, el aviso `semantica/indeterminada`. Sin `Ejemplo`, `tabla/celda`.

**Paso 4, `semantica/sin-calculo`.** Es un aviso y solo sale si la fila no es cualitativa, algún lado no es calculable por falta de datos (no por división por cero) y la fila no tiene **ningún error** (regla A): un `no-distingue`, `exacta-refutada` o `direccion` lo anulan; un aviso `indeterminada` no.

### Contrato de pieza

`contracts/piezas/PIEZA.json` (en: `contracts/pieces/`), `formato` `contrato-pieza/1`. Las claves de la **raíz** son `formato`, `pieza`, `versionPieza`, `version`, `amplia`, `papel`, `lee`, `salida`, `noCambia`, `reglas`, `ejemplo`; `noCambia` va en la raíz, no dentro de `salida`. `salida` declara `entidad`, `canal`, `ruta`, `tiposDeHallazgo`, `columnasExtra`, `unidad`, `ordenPor`, `coherencias`, `fuente` y `cobertura`. Un contrato que no es JSON o no es `contrato-pieza/1` da `json/forma` y se ignora.

- `tiposDeHallazgo`: lista `{codigo, es, en, cuando}`. La celda `Tipo` lleva el nombre del idioma del proyecto; el `codigo` es el que usan `coherencias` y `cobertura`.
- `columnasExtra`: lista `{ancla, es, en, tipo, obligatoria}`; sus columnas van entre `Propuesta` y `Estado`.
- `coherencias`: lista `{si, entonces}`, cada una `<columna> <op> <valor>` con `op` en `=`, `!=`, `en [a, b]`, `vacia`, `no-vacia`, `empieza-por`, `termina-en`. La columna puede nombrarse por su título en cualquiera de los dos idiomas o por su ancla; `Tipo` se compara por nombre o por código. Si `si` se cumple y `entonces` no, `tabla/coherencia` en la fila.
- `unidad`: cómo se obtiene la unidad de un hallazgo para `alcance/cobertura`: por defecto la ruta de la celda `Dónde` (sin línea ni nombre); `{ "deColumna": "<columna>" }` toma el texto de esa celda; `{ "como": "ubicacion" }` toma `Dónde` entera.
- `ordenPor`: lista `{columna, como, sentido}`. Los **cinco comparadores** (`como`): `bytes` (orden por bytes UTF-8 del texto), `numero` (valor racional; si algún lado no es número, por bytes), `enum` (posición del tipo en `tiposDeHallazgo`; un tipo desconocido va tras todos), `ubicacion` (ruta por bytes, después línea numérica con «sin línea» primero, después nombre por bytes) y `ratificado` (las referencias cuyo primer elemento es un FR, INT o ADR ratificado van antes que las demás). `sentido` es `asc` (por defecto) o `desc`. Una celda vacía va la última en cualquier sentido. Tras todas las claves, desempate por `Id` ascendente en bytes. `tabla/orden` se informa una vez, en la primera fila que va antes que su predecesora; las filas cuyo tipo no está declarado no cuentan.
- `fuente`: `{ruta, formato, elementos, id, filtro}` o `{ruta, formato: "lineas", patron}`. Con `formato` `lineas` los elementos se extraen línea a línea: se aplica la expresión regular `patron` a cada línea del fichero (sin ancla implícita, una sola coincidencia por línea) y, si coincide y el grupo de captura 1 existe, ese grupo es el identificador del elemento; las líneas que no coinciden se ignoran y los repetidos cuentan una vez. Con `formato` `json`, `elementos` es una ruta con puntos hasta una lista de objetos, `id` la clave de su identificador y `filtro` un mapa clave-valor que deben cumplir. Falta el informe: `salida/falta` (`-`, ruta del informe, línea 0).
- `cobertura`: lista `{columna, contra: "fuente", cardinalidad, tipos}`. Solo cuentan las filas cuyo tipo está en `tipos`. Cada celda de esa columna debe ser un elemento de la fuente; si no, o si la fila es de otro tipo pero tiene la columna informada, `salida/cobertura` en esa fila. Las **tres cardinalidades**: `1` (cada elemento aparece exactamente una vez: omitido o repetido es error), `1..n` (al menos una vez; repetir es válido) y `0..1` (como mucho una vez; omitir es válido). Un elemento omitido se informa con el identificador del elemento, en la línea de la cabecera de la tabla de `Hallazgos`; un repetido o ajeno, con el identificador de la fila y su línea.
- `canal` (`conversacion`, `fichero` o `ambos`) y `ruta` (`{REV}` es `REV-NNNN`): `salida/ruta` si la revisión de la pieza no está en esa ruta (`-`, ruta de la revisión, línea 0). Con canal `fichero` o `ambos`, si el informe fuente existe (la pieza trabajó) y no hay ninguna revisión de esa pieza (con `{REV}`) o no existe el fichero (ruta concreta), `salida/falta` (`-`, la ruta del contrato tal cual, línea 0). Sin `fuente`, solo una ruta concreta ausente cuenta.
- `hallazgo/otro` (aviso) en toda fila de tipo `otro`.

La presencia de contrato activa, para las revisiones de su pieza, `tabla/celda` (tipo no declarado), `tabla/coherencia`, `tabla/orden`, `hallazgo/otro` y los `salida/*`. Sin contrato, `Tipo` es un identificador libre `^[a-z][a-z0-9-]*$` y no hay `tabla/orden` ni `hallazgo/otro`.

### La 2.9.1

**Cómo se preparan las bases para los casos.** Cada variante de `conformidad/variantes.json` parte de `base-es` o `base-en` **sin el ejemplo de la ontología**: antes de aplicar sus `cambios`, el ejecutor borra de la copia `docs/revisiones/` (en: `docs/reviews/`), `contracts/piezas/` (en: `contracts/pieces/`), `docs/correspondencias.md` (en: `docs/correspondences.md`) y `changes/archivo/conversion-basica/observado.md` (en: `changes/archive/basic-conversion/observed.md`); y, desde la 2.10.0, `docs/experimentos/` (en: `docs/experiments/`), `adr/excepciones/` (en: `adr/exceptions/`) y `docs/entregas/` (en: `docs/deliveries/`), pues el ejemplo de esas tres entidades tampoco forma parte de la base de los casos; deja `.claude/hooks/proyecto.json` (en: `project.json`) en `{}`; quita `"REV": 1` y `"OBS": 2` de `ultimos` en `conocimiento-agentico.json`; y devuelve el glosario al `schema_version: 2` de ocho columnas, sin las filas `temperaturaCelsius` y `temperaturaFahrenheit` (en: `temperatureCelsius`, `temperatureFahrenheit`). El resultado es la base de la 2.9.0 salvo el `modelo` 2.9.1. Las variantes con `"conEjemplos": true` parten de la base completa, tal cual está en el repositorio. Quien implemente su propio ejecutor debe hacer lo mismo: con la base completa, una variante que escribe su propia revisión o su propio glosario daría `tabla/columnas`.

Cinco correcciones de la 2.9.0, sin entidades ni códigos nuevos. Todas se aplican solo si el `modelo.json` del proyecto es 2.9.1 o posterior; en un proyecto 2.9.0 rige el texto anterior de este capítulo. Salvo `--pieza`, no cambia ninguna orden ni ningún formato de salida.

**Nombre de fichero de un contrato.** Un contrato es cualquier `.json` directo de `contracts/piezas/` (en: `contracts/pieces/`); su pieza es la clave `pieza` y el nombre del fichero debe ser exactamente `<pieza>.json`. Si no lo es (`x-P-014.json` con `"pieza": "P-014"`, o una `pieza` ausente o distinta), `json/forma` en el contrato, línea 0, y se ignora: así no puede haber dos contratos para una misma pieza. Los contratos se buscan siempre por su nombre de fichero.

**1. Contratos de canal `fichero` o `ambos`: `fuente` obligatoria.** Al cargar un contrato (en cuanto una revisión, una observación o la comprobación de salidas necesita el de una pieza), además de ser JSON `contrato-pieza/1` con `salida` objeto, debe cumplir: `canal`, si está, es `conversacion`, `fichero` o `ambos`; con `canal` `fichero`, `ambos` o ausente, `ruta` es un texto no vacío y `fuente` es un objeto con `ruta` texto no vacío y, según `formato`, `lineas` con `patron` texto que es una expresión regular válida, o `json` con `elementos` e `id` textos y `filtro`, si está, un objeto. Cualquier otro caso (sin `fuente`, `formato` desconocido, `patron` inválido…) da `json/forma` en el contrato, línea 0, y el contrato se ignora como si no estuviera instalado. Con `canal` `conversacion` no se exige `ruta` ni `fuente`.

**Cuándo se exige la salida.** La señal de que una pieza trabajó es que existe su informe fuente (`fuente.ruta`). Con el informe presente, el contrato exige: si `ruta` lleva `{REV}`, al menos una revisión con `piece` igual a la pieza (no hace falta que esté en la ruta: eso es `salida/ruta`); si `ruta` es concreta, que exista ese fichero. Si falta, `salida/falta` (`-`, la `ruta` del contrato tal cual, línea 0). Con el informe ausente no hay obligación y no se informa nada; la única excepción es la revisión de esa pieza que ya existe y cuyo informe falta, que da `salida/falta` (`-`, `fuente.ruta`, línea 0), tenga o no `cobertura`. Las cuatro combinaciones de informe y salida (ambos, solo informe, solo salida, ninguno) dan, en ese orden: nada, `salida/falta` sobre la salida, nada y nada; en «solo salida» el fichero de la salida es un fichero cualquiera. Distinto es que la salida sea una revisión propia (con `piece` igual a la pieza del contrato, esté en la ruta que esté): si su informe falta, da `salida/falta` sobre el informe. Dos contratos instalados no se afectan entre sí: cada uno se activa por su propio informe. Límite declarado: una revisión antigua puede satisfacer una ejecución nueva; la regla acredita presencia, no correspondencia entre ejecuciones.

**2. Resumen de cambios con `--respuesta`.** Un contrato con `salida.entidad` `resumenDeCambios` solo admite el canal `conversacion`; con `fichero`, `ambos` o sin canal da `json/forma` (regla 1) y se ignora. Con `--vinculos --respuesta`, el contrato que rige es el único de canal `conversacion` instalado, o el que nombra `--pieza ID` (el identificador es el nombre del fichero del contrato sin `.json`). Si hay más de un contrato de conversación y no se da `--pieza`, el comprobador sale con 2 sin diagnósticos y un mensaje en la salida de errores. `--pieza` aísla la respuesta: solo rige el contrato elegido, que puede ser de canal `conversacion` o `ambos`; si es `ambos`, los recuentos `salida/conversacion` se exigen solo para las revisiones de esa pieza, y si es de conversación no se exige ningún recuento de una revisión de otra pieza con canal `ambos`. Sin `--pieza` rigen a la vez el único contrato de conversación y los de canal `ambos`, como en la 2.9.0. Si `--pieza` nombra una pieza sin contrato de conversación ni de canal `ambos` válido, también 2. En un proyecto anterior a la 2.9.1, `--pieza` es un error de uso (2); también en el subcomando `base`. `--pieza` sin `--respuesta`, repetido o sin valor es un error de uso (2). Si el contrato que rige tiene `entidad` `resumenDeCambios`, los tres encabezados (`## Preparados`, `## Sin preparar`, `## Sin seguimiento`; en: `Staged`, `Not staged`, `Untracked`) son obligatorios aunque Git esté limpio y aunque la respuesta no tenga ninguno (prosa): cada uno que falta da `git/grupo` (`-`, `respuesta`, línea 0; como varios ausentes tienen las mismas coordenadas, el diagnóstico los funde en una sola línea); los presentes se comparan con `git status --porcelain=v2 --untracked-files=all` como hasta ahora (un grupo con rutas de más o de menos da `git/grupo` en la línea de su encabezado). Un grupo presente y vacío (solo la cabecera de tabla) es válido si Git no tiene rutas en él. Sin contrato de resumen (o con un contrato de conversación de otra entidad) se mantiene la regla de la 2.9.0: solo se comprueba si hay al menos un encabezado. Con `entidad` distinta, `--pieza` solo selecciona.

**3. `salida/falta` con ruta concreta.** Es la misma regla de la 1: ya no hay una segunda regla de obligatoriedad. Un contrato de ruta concreta cuyo informe no existe no da error aunque falte su salida.

**4. `noCambia` con observaciones.** Con `--vinculos`, cada revisión y cada observación (`changes/archivo/CAMBIO/observado.md` o `changes/CAMBIO/observado.md`) cuya `piece` tiene contrato válido con `noCambia` no vacío y cuyo `base_commit` es un commit existente (si no, `ubicacion/base` como siempre y no se comprueba) se compara con su propio `base_commit`. Los documentos con la misma pieza, el mismo cambio (`change` de la revisión; el nombre de la carpeta de la observación) y la misma base forman un grupo y se comprueban juntos: el diff (`git diff --no-renames --name-only` contra la base más los ficheros sin seguimiento no ignorados) se calcula una vez y se exceptúan como salida propia los ficheros de todos los documentos del grupo, `docs/correspondencias.md` y el `observado.md` de cualquier cambio que nombre algún documento del grupo. Cualquier otra revisión u observación bajo una ruta protegida cuenta como tocada. Dos grupos con bases distintas se comprueban cada uno con la suya; una ruta tocada se informa una sola vez aunque varios grupos la detecten (`nocambia/tocado`, `-`, la ruta, línea 0). Un fichero renombrado cuenta con sus dos rutas (se usa `--no-renames`).

**5. El margen lo declara el término.** En el glosario 3 la celda `Unidad` admite `unidad ±margen`: un texto no vacío que empieza por un carácter que no es espacio, un espacio, `±` y un número decimal exacto sin signo (castellano `0,5`, inglés `0.5`; sin ceros a la izquierda salvo el propio `0`). El margen se separa antes de comprobar `glosario/unidad`: la unidad del término es el texto anterior al margen. Sin `±`, el término es exacto (margen 0). Una celda que contiene `±` y no tiene esa forma (sin unidad, signo negativo, separador del otro idioma, texto detrás…) da `tabla/celda` en la fila del término, y el cálculo del término queda inválido, con la misma propagación a los términos que dependen de él que un `glosario/calculo-forma`. En las dos tablas de parejas, la celda `Margen` debe estar vacía: cualquier contenido, incluido `0`, es `tabla/celda` y suprime todo `semantica/*` de la fila (paso 1). El valor declarado de cada lado se compara con su recálculo usando el margen de su término (`semantica/recalculo` si la diferencia absoluta lo supera). Entre los dos lados, *coinciden* = `|A − B| ≤ min(mA, mB)`, con el margen efectivo de cada término (0 si no declara). Si las unidades de los dos términos (ya sin margen) son distintas, no se comparan números: se conservan los recálculos de cada lado y la relación se decide con la tabla sin números, y sale `semantica/sin-calculo` salvo que la fila sea cualitativa o ya tenga un error.

### La 2.9.2

Cuatro afinados de los contratos, salidos de la prueba de convivencia de cinco contratos reales. Sin entidades ni códigos nuevos. Solo rigen si la `version` del `modelo.json` del proyecto es 2.9.2 o posterior; con la 2.9.1 se aplica la 2.9.1 tal cual (el mensaje, el `-` como identificador y la selección de contrato sin `--pieza` incluidos).

**1. `salida/falta` lleva la pieza.** Todo `salida/falta`, sea de la salida o del informe fuente, lleva en el identificador la pieza del contrato (en vez de `-`); la ruta, la línea 0 y el resto de lo dicho en «Cuándo se exige la salida» no cambian. Se conserva la eliminación global de duplicados por ruta, línea, código e identificador. Así, dos informes fuente presentes sin sus revisiones dan dos errores (uno por pieza) aunque sus rutas de salida coincidan, y dos revisiones de la misma pieza sin su informe dan un único error.

**2. `salida.activacion`.** Clave opcional de `salida`, solo con canal `fichero` o `ambos`. Un contrato sin `canal` equivale a `fichero` (como ya decidió la 2.9.1) y por tanto admite `activacion`. Valores: `fuente` (el predeterminado, la regla de siempre) o `pieza`. Otro valor, cualquier valor con canal `conversacion`, o un valor que no es un texto, da `json/forma` (`-`, el contrato, línea 0) al cargar el contrato, que se ignora. Con `pieza`, que exista el informe fuente no activa nada: solo activa la obligación `--pieza ID` con el identificador de esa pieza (sin selección, o con otra pieza, no se exige nada por este contrato). Activada, se exigen las dos cosas: si el informe fuente no existe, `salida/falta` (pieza, `fuente.ruta`, línea 0), y si no hay salida (revisión de esa pieza con `{REV}`, o fichero de la ruta concreta), `salida/falta` (pieza, `ruta` del contrato, línea 0); sin ninguna de las dos, los dos errores. Las revisiones que existen se siguen comprobando siempre (forma, `salida/ruta`, cobertura contra su informe, y el `salida/falta` de su informe ausente), con o sin selección. Un contrato sin `activacion` conserva la regla anterior aunque se seleccione su pieza.

**3. `--respuesta` no elige contrato.** Sin `--pieza` no se selecciona ningún contrato de conversación, aunque solo haya uno, y no se produce ambigüedad por haber varios: no se exige el resumen de cambios (`git/grupo` sigue dándose, como antes de la 2.9.1, solo si la respuesta trae algún encabezado reconocido) y no se comprueban los recuentos de los contratos `ambos` (no hay `salida/conversacion`). Con `--pieza ID` rige la selección exclusiva de la 2.9.1: el resumen de cambios de esa pieza exige los tres encabezados aunque Git esté limpio, y un contrato `ambos` seleccionado comprueba solo sus recuentos; con otra pieza seleccionada no se exige el resumen. Una pieza sin contrato válido instalado da salida 2; también un contrato de canal `conversacion` sin `--respuesta`, y un contrato de canal `fichero` (o sin `canal`) con `--respuesta`: una respuesta en prosa no se comprueba contra él y admitirla ocultaría un error de configuración del hook, que debe pasar `--respuesta` solo para piezas de canal `conversacion` o `ambos`.

**4. `--pieza` sin `--respuesta`.** Se admite (con `--vinculos`): sirve para activar los contratos de `activacion` `pieza`. En un proyecto anterior a la 2.9.2 sigue siendo salida 2.

**5. El mensaje.** Cuando falta la salida (revisión o fichero de la ruta concreta) el mensaje es «Falta la salida que exige el contrato de P-001» (en: «The output required by the contract of P-001 is missing»). Para la ausencia del informe fuente se conserva «falta el informe fuente RUTA» (en: «the source report RUTA is missing»).

### La 2.10.0

Sale de escribir el catálogo con su propio modelo, de una revisión independiente y de los 53 casos de conformidad que se escribieron antes de tocar el modelo (`conformidad/generar-variantes-2-10.mjs`, unidad `2.10.0`). Solo rige para un proyecto cuyo `modelo.json` es 2.10.0 o posterior: con uno anterior el comprobador se comporta como antes. Un proyecto de la 2.9 sigue siendo válido en la 2.10, porque todas las claves de cabecera nuevas son opcionales.

**1. Experimento.** `docs/experimentos/EXP-NNNN/ficha.md` (en: `docs/experiments/EXP-NNNN/sheet.md`) es la ficha de un experimento, en una carpeta abierta que guarda además su material. Cabecera: `schema_version`, `artifact_type: experiment`, `id`, `status` (`planned`, `done` o `abandoned`), `owner`, `reviewed_by`, `hypothesis_for`, `base_commit`, `material` y `material_sha256`; apartados Hipótesis, Variantes, Banco, Condiciones, Reproducción, Resultados, Límites y, opcional, Huella. `owner` y `reviewed_by` son texto libre porque un experimento lo ejecuta y lo revisa también un agente. La carpeta `EXP-*` sin su ficha es `estructura/falta`; una con nombre mal formado, `id/formato`. Con `status: done`, Resultados y Límites tienen contenido y `material` y `material_sha256` no están vacíos (`experimento/incompleto`, en la línea del apartado o de la clave). La huella es el SHA-256 de las líneas `<sha256>  <ruta relativa>` de todos los ficheros del material (relativas a la carpeta del material, sin `.git` ni `node_modules`), ordenadas por ruta en orden de bytes y con un salto de línea tras cada una; si no coincide con `material_sha256`, o el material no está en el árbol, el comprobador avisa con `experimento/huella` en la línea de `material_sha256` (o de `material` si falta). No pasan por el comprobador las citas de un experimento desde una decisión o un cambio: todavía no existe el campo que las lleve.

**2. Excepción a una decisión.** `adr/excepciones/EXC-NNNN.md` (en: `adr/exceptions/EXC-NNNN.md`) es la única subcarpeta que admite `adr/`; en ella solo caben ficheros `EXC-*.md` y la nota (`estructura/sobra` en el resto). Cabecera: `schema_version`, `artifact_type: exception`, `id`, `decision`, `scope`, `scope_id`, `status` (`proposed`, `ratified` o `expired`), `ratified_by`, `ratified_at`, `ratified_commit` y `expires_at`; apartado Justificación. La firma sigue la regla de las demás fichas (`estado/firma`). En la 2.10.0 solo se comprueba su forma.

**3. Entrega.** `docs/entregas/ID.json` (en: `docs/deliveries/ID.json`) es opcional y lo escribe el programa de integración. Claves, en este orden y en castellano en las dos lenguas: `formato` (`entrega-sdd/1`), `id` (el identificador del pull request; igual al nombre del fichero, `id/fichero`), `origen`, `destino` y `comprobado` (commits de 40 hexadecimales), `cambios` (nombres de cambios que existen, `enlace/roto`), `ficheros` (`ruta` y `dueno`), `controles` (`control`, `obligatorio`, `resultado` —`pass`, `fail` u `omitido`— y `motivo`) y `aprobaciones` (`dueno`, `persona`, `fecha`, `commit`). Un fallo de forma es `json/forma`. `entrega/control` se da (en la línea del resultado) por cada control obligatorio en `fail` o `omitido` con el motivo vacío, y una vez por la lista (en la línea de `controles`) si faltan controles de la verja entre dependencias, pruebas, desaparecidas, protegidas y codigo-sin-especificacion. `entrega/aprobacion` se da por cada dueño de `ficheros` sin ninguna aprobación (en la línea de su primer fichero), por cada aprobación cuyo `commit` no es `comprobado` y por cada aprobación cuya `persona` es un agente o un modelo. Quién es el dueño de un fichero lo escribe el programa de integración a partir de `.github/CODEOWNERS`; el comprobador no lo recalcula.

**4. Decisión con jerarquía.** Ocho claves nuevas y opcionales de la cabecera: `scope` (`corporate`, `profile` o `project`), `scope_id`, `applies_when`, `authority`, `obligation` (`mandatory` o `recommended`), `refines`, `depends_on` y `deviates_from`, en ese orden y después de `deprecation_reason`. Las tres últimas son listas de citas (`ADR-001`, `project:ADR-001`, `corporate:ADR-0003`, `profile/frontend:ADR-0012`); una cita con otra forma es `id/formato`, y una cita al propio proyecto a una decisión que no existe es `enlace/roto`. **Reservado:** las citas a otros ámbitos no se resuelven, porque la propuesta no fija dónde lee un proyecto las decisiones corporativas o de perfil; por eso no se dan `decision/jerarquia`, `excepcion/autoridad` ni `decision/aplicabilidad`, y `applies_when` y `authority` solo se validan como listas.

**5. Casos con su JSON generado.** `cases/FR-001.json` puede convivir con `cases/FR-001.md` si su primera clave es `generated_from`, un objeto con `ruta` (la del Markdown) y `huella` (`sha256:` y el SHA-256 del Markdown con saltos LF y un solo salto final). El resto del JSON es la alternativa de siempre. El JSON no es fuente de nada y los casos se cuentan una vez. Si la ruta no es la del Markdown, si la huella no es la vigente, o si difieren la versión del requisito, el estado o alguno de los casos, es `casos/divergencia`. Un JSON sin `generated_from` junto al Markdown sigue siendo `estructura/doble` (la propuesta lo llamaba `casos/doble`; el código existente ya cubría ese caso). El oráculo es otro nombre de la tabla de casos, y el inventario, de `tests/dientes.yaml`: el modelo los recoge en `tambienLlamado` para que se encuentren por el nombre del libro.

**6. Revisión de varios elementos.** La clave opcional `pieces` es una lista de mapas `type` (`pieza`, `capacidad`, `decision`, `cambio` o `modelo`), `id` y `version`, los tres con valor. Una revisión usa `piece` y `piece_version` o `pieces`, nunca los dos ni ninguno (`revision/pieza`, en la línea de `pieces` si hay conflicto, en la de `piece` si no hay nada o en la de la clave que falta); con `pieces`, `piece` y `piece_version` van vacías. Un tipo desconocido o un valor vacío es `ficha/valor`. Con `pieces` no hay contrato de pieza.

**7. Deltas de elementos que no son requisitos.** Un encabezado `### nombre.nombre — título` seguido, tras sus líneas de versión, de `Elemento: tipo` (en: `Element:`; tipos `pieza`, `capacidad`, `contrato`, `regla` o `entidad`; en inglés `piece`, `capability`, `contract`, `rule`, `entity`) es un delta de un elemento. Solo en Añadidos y Modificados. La regla no necesita DEBERÁ; los casos usan tres letras mayúsculas, `-C` y dos cifras (`EXP-C01`), en orden creciente. Un identificador que no es de requisito y no lleva `Elemento:` es `id/formato`, como antes; un tipo desconocido o un elemento repetido, `delta/forma`. Al integrar un cambio (`--integrar`) estos deltas no se comprueban todavía.

**8. Origen de un cambio.** La clave opcional `origin` de la propuesta es una lista de `REV-NNNN`; una que no existe es `enlace/roto`.

**9. Intención inicial de un proyecto que ya existía.** Sin regla nueva: `INT-0001` puede ser la petición que abre la adopción del método y entonces su apartado Aclaraciones lo dice y la descripción de la aplicación está en `intentions/proposito.md`. Va como caso para que quede fijado.

**Reservado en la 2.10.0 (sin comprobación).** El trinquete (la comparación de las pruebas protegidas con la rama base y la línea `Diente-corregido: FR-018 motivo`; hace falta decidir cómo recibe el comprobador la rama base y cómo se concilia con la huella del inventario de la integración), la jerarquía entre ámbitos, la exigencia de `reviewed_by` cuando se cita un experimento, la columna Evidencia de los hallazgos y la comprobación de los deltas de elementos al integrar. Sus casos de conformidad ya están escritos y se ejecutarán cuando se decidan.

### `--vinculos`

Exige que `RAIZ` sea la raíz de un repositorio Git; si no, sale con 2 sin escribir diagnósticos. Resuelve contra `base_commit`, nunca contra el árbol actual (lo posterior a la base no existe; lo borrado después sí). `ubicacion/base`: el commit no existe (id de la entidad, línea de `base_commit`), o una ubicación `ruta[:línea|#nombre]` o referencia (`FR-`, `NFR-`, `SEC-`, `ADR-`, `INT-`, término del glosario) no se resuelve en él (id de la fila, línea de la fila). Un término se busca solo en la columna `Identificador` del glosario de ese commit. `valores/nombre`: cada nombre de `Valores` aparece como palabra en el código del commit base (fuera de `docs/` y `changes/`) o como `Nombre en el código` del glosario (id de la fila, su línea).

`nocambia/tocado` (`-`, la ruta tocada, línea 0): un fichero protegido por `noCambia` (raíz del contrato) cambió respecto a la base (diff más ficheros sin seguimiento). Solo se exceptúan las salidas concretas: **el fichero de la propia revisión que se comprueba**, `docs/correspondencias.md` y el `observado.md` del cambio que nombra la revisión en su cabecera `change`. Cualquier otra revisión u observación bajo una ruta protegida cuenta como tocada.

`--respuesta FICHERO|-` lee la respuesta del agente (con `--pieza ID` en la 2.9.1 y sin elegir contrato por sí sola en la 2.9.2, ver «La 2.9.1» y «La 2.9.2»). `git/grupo` compara los grupos `## Preparados`, `## Sin preparar`, `## Sin seguimiento` (en: `Staged`, `Not staged`, `Untracked`) con `git status --porcelain=v2 --untracked-files=all`; se informa en la ruta `respuesta`, con la línea del encabezado del grupo (0 si falta el grupo) y solo si hay al menos un encabezado. `salida/conversacion` (canal `ambos`): la línea 1 es la ruta de la revisión y siguen líneas `tipo: número` en el orden de `tiposDeHallazgo`, solo de los tipos con hallazgos; un orden, repetición o número distinto se informa en su línea y un tipo omitido con hallazgos en la línea 0.

### `--ejecutar`

Con `--vinculos`. Ejecuta las órdenes de las filas de observación con evidencia `prueba` o `ejecucion`, `Resultado` con código y **sin ningún `tabla/coherencia` en la fila**: una orden que el modo normal rechazó no se ejecuta nunca. Cada orden corre en una **copia limpia nueva** del commit base (`git archive` a un directorio temporal que se borra al terminar), con `sh -c Orden`, `CI=1`, `NO_COLOR=1` y 120 s; nada de lo que deje una ejecución puede verlo la siguiente. El código distinto del de `Resultado` da `evidencia/falla`. Para `prueba`, la salida debe acreditarse con la regla TAP:

- una línea válida es `[sangría]ok N - nombre` o `[sangría]not ok N - nombre` (con guion y nombre); cualquier otra línea que empiece por `ok` o `not ok` (`ok 1`, `ok 1 prueba`) es `evidencia/falla`;
- acredita si hay al menos una línea `ok` válida, en cualquier sangría, cuyo nombre no sea la ruta de la `Fuente` ni la de otro fichero y que no lleve `# SKIP` ni `# TODO`;
- no puede haber `not ok` ni un plan `1..0`, en ninguna sangría;
- si la `Fuente` lleva `#nombre`, esa misma línea válida debe existir con ese nombre exacto, una sola vez (dos dan «nombre repetido»); si el nombre es una ruta de fichero o la línea lleva directiva, no acredita;
- resumen global: si están `# tests`, `# pass`, `# fail`, `# cancelled`, `# skipped`, `# todo`, `fail`, `cancelled`, `skipped` y `todo` deben ser 0 y `tests` y `pass` no pueden ser 0;
- si no hay ninguna línea TAP, `evidencia/sin-reportero` (aviso) si el `Estado` es `deducido` y `evidencia/falla` si es `comprobado`.

Con `--ejecutar` el `#nombre` de una prueba lo resuelve la lectura TAP: `ubicacion/base` solo exige que exista la ruta. Es una modificación deliberada de la regla de la 23 §4, que lo resolvía además en el árbol del commit.

### `base`

`comprobar-modelo base [RAIZ]` escribe el commit `HEAD` y sale con 0 si el árbol está limpio, con 1 si está sucio y con 2 si no es un repositorio. Una revisión debe escribir ese valor en `base_commit`.

### Coordenadas de los diagnósticos nuevos

Salvo lo ya dicho en cada apartado: `id/salto`, `id/repetido`, `tabla/celda`, `tabla/coherencia`, `hallazgo/otro` y `semantica/*` llevan el identificador de la fila y la línea de la fila; `alcance/cobertura` lleva el identificador de la revisión y la línea de la unidad en `Alcance` (unidad sin destino) o en `Sin hallazgos` (unidad repetida, o a la vez en hallazgos, o ajena al alcance), o el identificador del hallazgo y su línea si su unidad no está en `Alcance`; `glosario/ciclo` lleva el menor identificador del ciclo en bytes y la línea de esa fila, y `glosario/calculo-forma` y `glosario/unidad` el término y su fila; `vocabulario/forma` y `vocabulario/repetido` llevan `-`, `conocimiento-agentico.json` y la línea de la entrada (la de la clave `vocabularios` si falla la lista); `vocabulario/sin-declarar` lleva el identificador citado y la línea de su fila. Los códigos de `--vinculos` y de contrato llevan lo indicado arriba. El identificador de `id/repetido` en una observación es el de la fila (`OBS-NNN` es único en todo el proyecto, no solo en su fichero).

### Excepciones aceptadas

- `idioma/mezcla` lleva siempre `-` como identificador, por la regla general de la familia `idioma/` (la 22 decía el de la revisión).
- Una fila de hallazgos con identificador mal formado se informa con `id/formato` y su unidad **sí** cuenta para `alcance/cobertura`, para no producir diagnósticos derivados; para el resto de comprobaciones esa fila no existe.
- Un proyecto cuyo modelo propio (`docs/modelo/modelo.json`) es anterior a la 2.9.0 se lee con ese modelo, sin entidades de ontología: no hay revisiones, observaciones ni parejas que comprobar.

### Precedencias añadidas

Una cabecera ilegible suprime los códigos de tabla de la revisión. Un fallo de columnas (`tabla/columnas`, `idioma/mezcla`) en una tabla suprime sus filas y los enlaces a ella. Un identificador de fila mal formado se informa como `id/formato` y la fila sigue contando para `alcance/cobertura` pero no para el resto.

## Con qué código sale

0 si no hay errores, 1 si hay alguno, 2 si no puede empezar (no encuentra el modelo, la raíz no existe o los argumentos están mal). Los avisos no cambian el código.

## El siguiente identificador

`comprobar-modelo siguiente FR` escribe solo el identificador (`FR-019`) y sale con 0. Los tipos son FR, NFR, SEC, INT, ADR, REV y OBS (`REV-0001`, `OBS-001`; un `ultimos` sin la clave `REV` u `OBS` cuenta 0); no reserva el número; para un caso, `siguiente FR-018` da el siguiente caso de ese requisito (`FR-018-C04`). Responde la cuenta de `ultimos` en `conocimiento-agentico.json` más uno; no mira el árbol, para que un número no se reutilice aunque su ficha o su fila desaparezcan. Quien crea la entidad sube la cuenta en el mismo commit. Si la cuenta ya está en el máximo, sale con 1 y el hallazgo `id/agotado`.

## Cómo se usa en el proyecto

`comprobar` lo ejecuta antes de las pruebas. El hook que se ejecuta tras cada edición (H-03) lo lanza cuando el fichero tocado está en una carpeta del modelo, y el que se ejecuta al terminar la sesión impide terminar si sale con 1. El arranque no está terminado hasta que el comprobador pasa todos los casos de conformidad y sale con 0 sobre el propio proyecto.
