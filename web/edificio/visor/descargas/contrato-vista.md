# Contrato del visor: `vista.json`

Borrador pendiente de aprobación (18 de diciembre de 2026). Es el formato del fichero que lee el visor de hardMent.

## Qué lee el extractor 3.0 / What the 3.0 extractor reads

El extractor 3.0 lee los ficheros actuales de la carpeta, incluidos los cambios locales. Para revisar un commit, usa una copia limpia de ese commit. El registro es `agent-knowledge.json`. Si hay piezas, `pieces[0]` identifica la petición utilizada con `path: null`. Se empieza con P-150. También se admiten P-142 y P-143 cuando se usa directamente la guía para una aplicación nueva o existente. La entrada identifica el texto sin demostrar que se ejecutó.

The 3.0 extractor reads the current files, including local changes. To review a commit, use a clean copy of it. The record is `agent-knowledge.json`. If there are entries, `pieces[0]` identifies the prompt used, with `path: null`. Start with P-150. P-142 and P-143 are also accepted when the guide for a new or existing application is used directly. The entry identifies the text without proving that it was run.

## Contrato anterior / Earlier contract

Las decisiones siguientes describen el lector anterior, que reconstruía ramas y peticiones a partir de Git. Las convenciones de D13, D18, D30 y D34 no se aplican al extractor 3.0.

The decisions below describe the earlier reader, which reconstructed branches and requests from Git. The conventions in D13, D18, D30 and D34 do not apply to the 3.0 extractor.

## Para qué sirve

El primer prototipo del visor dibujaba bien un proyecto concreto, pero solo porque todo lo que sabía de él estaba escrito a mano: el nombre de cada pieza, su columna, los valores que había que vigilar y qué fichero estaba unido a cuál. Con la aplicación de gastos no habría sabido qué dibujar. Este contrato separa el visor del proyecto en tres partes, y ninguna sabe nada de un ejemplo concreto:

1. **El proyecto** declara sus piezas y sus enlaces en sus propios ficheros, según el modelo común del catálogo. El apartado «Lo que pide al proyecto» dice qué hace falta para cada nivel de detalle.
2. **El extractor** (`visor/extractor/`) lee el repositorio y su historia de Git y escribe un único fichero, `vista.json`, con el formato de este documento. Lo que el proyecto no declara no lo inventa: lo deja como `inferido`, con la regla que usó, o lo apunta en `avisos`.
3. **El visor** (`visor/app/`) solo lee `vista.json`. Calcula la disposición, los nombres y los cables a partir de los datos.

Un caso didáctico, como un recorrido explicado paso a paso, es un `vista.json` escrito a mano con `procedencia: "guion"`. Pasa por el mismo esquema y por el mismo visor que un proyecto real.

El esquema formal está en `vista.schema.json`. Este documento explica el porqué de cada parte.

## Decisiones

- **D1. El visor no lee el repositorio.** Así el mismo visor sirve para proyectos en JavaScript, en Java o en cualquier otra cosa, y también para un guion didáctico. Todo lo que depende del lenguaje o de las costumbres del proyecto queda en el extractor.
- **D2. Todo dato dice de dónde sale.** Cada pieza, enlace, valor y resultado lleva `procedencia`:
  - `declarado`: el proyecto lo escribe en un sitio previsto. Lleva `fuente` (fichero y línea).
  - `inferido`: el extractor lo deduce con una regla, por ejemplo un enlace Markdown en una cabecera en prosa o un identificador citado en una prueba. Lleva `regla`.
  - `deducido`: se calcula a partir de otros datos, por ejemplo quién aprueba a partir de CODEOWNERS.
  - `guion`: lo ha escrito a mano una persona para enseñar un caso.

  El visor enseña la diferencia, porque no es lo mismo «la verja dio rojo» que «la verja habría dado rojo».
- **D3. Los tipos de pieza son los del modelo común:** propósito, intención, cambio, requisito, caso, decisión, contrato, código, prueba y evidencia. Se añaden `verja` (programas y configuración que dan verde o rojo y dicen quién aprueba), `instrucciones` (`CLAUDE.md`, `AGENTS.md`, skills) y `otro`. Las bandas del visor salen del tipo, no de la carpeta.
- **D4. Una pieza no siempre es un fichero.** En la aplicación de gastos, `specs/csv-mensual.md` contiene cinco requisitos, de CSV-001 a CSV-005. Por eso el identificador de una pieza es su ruta y, si el fichero contiene varias, `ruta#IDENT`, y la pieza lleva `contenedor` con la ruta del fichero.
- **D5. Un estado es lo que hay en la rama principal después de integrar una petición.** El extractor recorre la historia de la rama principal siguiendo solo el primer padre. Cada commit que integra un cambio (`changes/<nombre>/`) cierra una petición y abre un estado. Los commits que no se pueden atribuir a ninguna petición forman transiciones `sin-peticion`, y eso se apunta como aviso: algo entró en la rama sin pasar por el método.
- **D6. Los valores solo se vigilan si están declarados.** El «250 ≠ 200» del prototipo exige saber que el 250 de la prueba y el `MAX_BOLAS` del código hablan de lo mismo. Buscar el número no vale: `src/main.js` contiene otro 250 que no tiene nada que ver. El requisito declara qué valor vigila y dónde aparece (apartado «Valores vigilados»), y el extractor lee cada valor por su nombre en cada estado. Sin esa declaración no hay cables rojos antes de ejecutar nada, y el visor lo dice.
- **D7. Los pasos son opcionales.** Si la petición entró por una rama con varios commits, cada commit es un paso. Si entró en uno solo, la petición no tiene pasos y el recorrido muestra solo el antes y el después. Un guion puede escribir los pasos a mano, con quién actúa y qué hace la verja en cada uno.
- **D9. Cada fichero cambiado lleva su diff.** Al pinchar un fichero de una petición o de un paso, el visor enseña abajo qué decía antes y qué dice después. Para eso cada entrada de `ficheros` y de `cambian` lleva `diff` (formato unificado de Git, con tres líneas de contexto) y `lineas` (cuántas suma y cuántas quita). Un diff de más de 400 líneas se recorta y lleva `truncado: true`. Un fichero binario lleva `diff: null`. En un guion, el diff puede escribirse a mano o faltar.
- **D8. El fichero dice qué se ha podido ver.** `cobertura` resume, para cada nivel, si el proyecto lo cumple, y `avisos` enumera lo que falta, pieza a pieza. Lo que el visor no puede dibujar se convierte así en una auditoría: «FR-029 no dice qué prueba lo comprueba».
- **D10. Los vínculos tienen vigencia.** Una cabecera cambia con el tiempo: FR-018 sale de INT-0001 en el estado 1 y de INT-0002 en el estado 2. Cada vínculo puede llevar `estados`, la lista de estados en que está declarado o se infiere. Si falta, vale en todos los estados en que existen sus dos extremos. El visor dibuja en cada momento solo los vínculos vigentes, y el impacto se calcula con ellos.
- **D11. Nada sale en verde sin constancia.** El visor distingue lo que sabe de lo que supone:
  - La aprobación lleva `estado`: `acreditada` si hay constancia de que alguien aprobó (una revisión registrada o el guion) y `prevista` si solo se sabe a quién le toca, por ejemplo por CODEOWNERS. Solo la acreditada se pinta con el visto bueno; integrar en la rama no equivale a aprobar.
  - Una discrepancia solo se da por resuelta cuando el valor leído en el sitio es igual al que espera el requisito en ese mismo momento, no al que esperaba antes.
  - Los enlaces solo cuentan como completos si apuntan a ficheros que existen. Cada estado puede llevar su propia cobertura de enlaces (`estados[].enlaces`), para que un enlace roto en un estado anterior no salga en verde porque se arregló después.
  - Una mención sin significado declarado (un identificador en un comentario, un enlace desde un documento de revisión) es un vínculo `menciona`, no `comprueba` ni `origina`.
  - Los avisos llevan `estado` cuando valen a partir de un momento, para no atribuir a un estado un fallo posterior, y `hasta` cuando dejan de valer, para no arrastrar un fallo ya corregido.

- **D12. Lo que no cambia también se puede leer.** Al elegir un fichero que no cambia en el momento elegido, el visor enseña su contenido en lugar de un diff vacío. Para eso el contrato admite `contenidos`, con el texto de cada versión de un fichero guardado una sola vez bajo su huella de Git, y `estados[].ficheros`, que dice qué versión tiene cada ruta en cada estado. Los dos son opcionales: sin ellos, el visor dice que el caso no trae el texto. El extractor guarda los ficheros de texto de hasta 64 KB, pasados por el mismo filtro de privacidad que el resto.

- **D13. Convención anterior. Se pinta una rama, y se dice cuál.** El extractor recorre por primer padre la rama que se le pide (por omisión `main` o `master`) del repositorio que se le da: cada estado es un commit de esa rama. Los pasos de una petición son los commits de su rama de trabajo antes de integrarse, así que todavía no están en la rama pintada, y el visor lo dice («árbol de trabajo: todavía no es la rama»). `proyecto.servidor` dice cómo está esa rama respecto a su rama remota, según lo que Git sabe del servidor desde el último `fetch`: cuántos commits lleva por delante y cuántos por detrás, o `null` si no sigue a ninguna. Para pintar exactamente lo consolidado en el servidor se trae antes y se pide la remota: `--rama origin/main`.
- **D14. La ontología del modelo 2.9 también se dibuja.** Lo que el lector del modelo entrega de las revisiones, las observaciones, las correspondencias, los contratos de pieza y la ejecución llega con `procedencia: declarado` (y `fuente` con la ruta y la línea), nunca `inferido`. Para no romper lo que ya hay, el contrato crece lo mínimo:
  - Cuatro tipos de pieza más. `revision` es el fichero de una revisión (`docs/revisiones/REV-NNNN.md`), de una observación (`observado.md`) o `docs/correspondencias.md`. Tres tipos son filas con papel propio, y por D4 son piezas hijas de su fichero (`ruta#IDENT`, con `contenedor`): `hallazgo` (una fila de Hallazgos), `comportamiento` (un OBS de una observación) y `termino` (una fila del glosario, que es lo que enlazan las parejas, el «más amplio» y el Cálculo). No se crean tipos para el contrato de pieza (es un `contrato`) ni para `ejecucion.json` (es una `evidencia`).
  - Cinco vínculos más, que se suman a los de la tabla. `revisa`: revisión u observación → cambio (el cierre del cambio, o su propuesta si no hay cierre). `rige`: contrato de la pieza → revisión que la examina. `relaciona`: término ↔ término, una pareja de las correspondencias o de una revisión; `clave` lleva la relación (`exacta`, `distinta`…). `amplia`: término más amplio → término más estrecho. `calcula`: término de entrada → término que se calcula con él. `ejecucion.json` usa el `cierra` que ya existía (evidencia → cambio).
  - Las bandas del visor: `revision`, `hallazgo` y `comportamiento` forman la banda «Revisiones»; `termino`, la de especificación.
  - Si un commit trae `docs/modelo/modelo.json` pero el lector no arranca (falta `conocimiento-agentico.json` o el idioma), ese estado se lee sin modelo y se dice en `avisos` (tipo `otro`), con el commit y el motivo: no vuelve a la lectura antigua en silencio.
  - Las carpetas de archivo de cambios son todas las que declara el grafo: una historia puede traer `changes/archivo/` y `changes/archive/`.
  - El extractor es determinista: `generado` es la fecha del último commit y no hay ninguna fecha del reloj; la misma historia da los mismos bytes con otra zona horaria, otra configuración regional, otra ruta de clonado u otro directorio de trabajo (`visor/pruebas/determinismo.test.mjs`).

- **D15. Los ficheros que el modelo no tipa llevan un tipo de presentación, por ruta.** En un proyecto que trae su modelo, ningún fichero sale como `otro` si el contrato sabe qué es. El lector da su tipo al glosario (`docs/glosario.md`, `glossary.md`), a la bitácora (`BITACORA.md`, `LOGBOOK.md`) y al relevo (`docs/relevo.md`, `handover.md`): `glosario`, `bitacora` y `relevo`. Por ruta, con procedencia `deducido`:
  - `metodo`: la copia del método instalada en el proyecto, es decir, `docs/modelo/**`, `docs/model/**`, `docs/plantillas/**`, `docs/templates/**`, `docs/metodo.md` y `docs/method.md`.
  - `dominio`: el modelo de dominio, `docs/modelo-dominio.md` y `docs/domain-model.md`.
  - `leeme`: las notas de carpeta, `LEEME.md` y `README.md` de cualquier carpeta.
  - `evidencia`: el material de un experimento, `docs/experimentos/<id>/material/**` y `docs/experiments/<id>/material/**`. El modelo da su tipo a la ficha del experimento y a la entrega (`evidencia`) y a la excepción de una decisión (`decision`).
  - Bandas: `glosario` va con la especificación; `bitacora`, `relevo`, `metodo`, `dominio` y `leeme`, con «Instrucciones y otros». Lo que ninguna regla reconoce sigue siendo `otro`.

- **D16. Un cambio abierto puede apuntar a lo que él mismo da de alta.** El delta de un cambio añade requisitos (`## Añadidos`) y casos (las tablas de casos), y sus tareas y las pruebas que escribe los citan antes de que existan en la rama. Eso es correcto en el método y no es un enlace roto. Regla: mientras el cambio está abierto (su carpeta cuelga de `changes/`, no de la carpeta de archivo), un vínculo cuyo destino no existe pero que figura entre lo que un delta abierto añade (`anade` o la primera columna de una tabla de su delta) sale como vínculo **previsto**: `previsto: true`, sin aviso, con `estados` en los que el cambio está abierto, y con el destino que ese requisito o caso tiene al final de la historia. Solo es `enlace-roto` el vínculo cuyo destino no existe y no lo da de alta ningún delta abierto. Se resuelve por entidad: el destino de un caso previsto es la fila del caso (`cases/FR-002.md#FR-002-C05`), no su fichero, que ya puede existir. Solo vale como alta un requisito que el delta añade o un caso que el lector da por válido: está en la primera tabla de la entrada `### ID — título` de «Añadidos» o «Modificados» de un requisito que el delta añade o modifica, lleva el prefijo `ID-C`, no se repite y va en orden creciente; cualquier otra fila de tabla (referencias, descartadas, otras secciones) no cuenta. El visor aplica la misma regla que el lector porque este no entrega esas filas en su grafo. Un vínculo previsto no se dibuja nunca (el visor lo guarda aparte, en `previstos`). Si al terminar la historia el destino no existe (el cambio sigue abierto), el vínculo no se pierde: va a `pendientes`, con el identificador esperado.

- **D17. Con modelo, los pasos de una petición salen de la historia.** Si la petición entró en una sola rama con varios commits, rige D7. Si todo está en la rama pintada (sin fusión), un proyecto que trae su modelo tiene un paso por cada commit de la historia que toca la carpeta del cambio (`changes/<cambio>/` o su carpeta de archivo): `titulo` es el asunto del commit, `cambian` sus ficheros con diff y `commit` su hash corto. Una petición de un solo commit sigue sin pasos. Cada paso lleva `fase`, con `procedencia: deducido` y `regla` con el nombre de la que se cumplió, la primera de esta lista: Con modelo, la situación de un cambio archivado la fija el `outcome` de su cierre: `integrated` es `integrada`, cualquier otro (p. ej. `abandoned`) es `abandonada` y su commit de archivo es de fase `abandono`; el asunto de un commit («Integra cambio/x») solo cuenta sin modelo. `ratifica` es `true` únicamente en el commit en que una ficha pasa realmente a `ratified`, sea cual sea su fase; `fase-continua` arrastra la fase anterior pero no la ratificación. Una petición queda integrada en el paso en que se archiva su cambio (fase `integracion`), no en el último; los pasos de fase `posterior` son modificaciones posteriores de algo ya integrado y no lo desintegran.
  - `fase-posterior` (`posterior`): el commit toca un cambio que ya estaba en la carpeta de archivo.
  - `fase-integracion` (`integracion`): el cambio pasa a la carpeta de archivo o el commit le crea su cierre.
  - `fase-ratificacion` (`ratificacion`): alguna ficha del cambio (propuesta, delta, plan, tareas, cierre) o una intención que cita pasa de otro estado a `ratified`; las fichas se comparan por su ruta canónica (D19), así que archivar un cambio ya ratificado no es ratificarlo. Es el único paso con `ratifica: true`.
  - `fase-implementacion` (`implementacion`): toca código, pruebas o el inventario de pruebas protegidas.
  - `fase-propuesta` (`propuesta`): crea ficheros del cambio.
  - `fase-continua`: nada de lo anterior; el paso sigue en la fase del anterior (o es `propuesta` si es el primero).
  Con modelo, un commit es de un cambio por los ficheros que toca, nunca por lo que dice su asunto, y la misma regla de fases vale para los commits de una rama de trabajo fusionada. El extractor no inventa quién actúa (`quien` es `null`) ni el resultado de la verja en un paso.

- **D18. Convención anterior. El arranque del proyecto es una petición.** Si el primer commit de la rama no toca ningún cambio, crea `conocimiento-agentico.json` y la lista `piezas` de ese fichero incluye `P-142` (la petición de arranque en esa versión), la petición tiene el identificador `arranque:P-142` (D30), con título «Arranque», `situacion: integrada`, `procedencia: deducido` con `regla: arranque-p142-instalada` y `fuente: conocimiento-agentico.json`, y no genera el aviso `sin-peticion`. Los demás commits sin cambio siguen siendo «cambio sin petición». Que P-142 esté instalada no prueba que se ejecutara, por eso es `deducido`; solo pasa a `declarado` (sin `regla`) si la propia entrada de P-142 dice `"ejecutada": true`. Las carpetas de archivo `archivo` y `archive` se reconocen desde el primer commit, así que `changes/archive/README.md` de ese commit no es un cambio. Si ese primer commit ya trae un cambio, manda el cambio. Limitación conocida: el lector 2.9.2 rechaza claves desconocidas en `conocimiento-agentico.json`, así que `"ejecutada": true` en P-142 hoy no pasa su validación; el visor lo admite por si el modelo la incorpora, y mientras tanto el arranque queda siempre como `deducido`.

- **D19. El archivo de un cambio no cambia su identidad.** Al integrarse, `changes/<c>/X` pasa a `changes/archivo/<c>/X` (`archive` en inglés). Es la misma pieza antes y después del traslado, así que el extractor la llama siempre por la ruta archivada, que es la que declara el modelo: en los estados anteriores, en los pasos, en los vínculos y en los avisos. El commit que archiva el cambio enseña cada fichero como `modifica` (con el diff entre su contenido de antes y el de después), no como un borrado y una alta, y el paso 1 enseña la propuesta nueva en su ruta archivada. Solo se unifica una ruta abierta cuando existe su correspondiente archivada en la historia. La unificación se hace antes de calcular en qué estados vale cada vínculo, así que una revisión de un cambio archivado apunta a un solo fichero (su cierre) en el último estado.

- **D20. El título de una petición es el que el proyecto declara.** Es el `# ` de la propuesta del cambio; si ese título solo repite el nombre del cambio («Cambio x», «Change x»), el `# ` de su intención. La tarjeta de la línea de estados enseña ese título y solo pone una cifra grande cuando un requisito declara vigilar un valor y el cambio lo mueve (`vigila` en el requisito). Los valores de un inventario de pruebas no se toman por «lo que cambia». La unidad y el cambio se indexan por requisito y clave: «tope» puede ser kilos en un requisito y euros en otro. La unidad de una clave sin pieza (`M.unidad`) solo existe si todos los requisitos que la vigilan coinciden; si no, es vacía y cada valor se muestra con la unidad de su requisito. Cada transición de `cambiosValor` lleva la unidad que valía en su momento (`unidad`, `unidadAntes`): una subida de 10 a 12 euros sigue diciendo euros aunque después el requisito pase a céntimos.

- **D21. El diff de una petición cuenta solo sus commits.** `ficheros` de una petición es lo que le hacen sus commits atribuidos: por cada pieza, su contenido antes del primer commit suyo que la toca y después del último. Lo que otras peticiones cambiaron entre medias (cuando los commits de dos cambios se entrelazan en la rama) no entra. Una pieza cuyo contenido queda igual pero que cambió de carpeta al archivarse sale como `modifica` con diff vacío.

- **D22. Lo que el lector entrega no se pierde.** Con modelo, toda entidad y toda relación del grafo llegan al `vista.json` con `procedencia: declarado` (y `fuente` con ruta y línea), o `deducido` con su regla cuando el lector las deduce. Tipos de pieza nuevos: `capacidad` (una carpeta de `specs/`; su `id` es la ruta de la carpeta) y `pareja` (una pareja de la revisión o de las correspondencias, fila de su fichero). Los casos individuales son filas `caso` de su fichero de casos y las entradas del inventario de pruebas protegidas, filas `prueba` de su inventario (`ruta#ID`, con `contenedor`). Vínculos nuevos: `pertenece` (requisito → capacidad), `usa` con `campo: uses_terms` (requisito → término), `sustituye` (`replaced_by`: el sustituto → lo sustituido), `concreta` con `campo: caso_de` (fila de caso → requisito), `protege` con `campo: caso` (entrada protegida → caso) y `resultado` (cierre del cambio → caso, con `clave` el valor: `passed`, `failed`). Los verbos del delta se conservan: `modifica`, `elimina` y `renombra` ya no se confunden con `origina` (que queda para `anade`). Cada pareja tiene además dos vínculos `relaciona` (`campo: pareja_a` y `pareja_b`) hacia sus términos.

- **D23. Un paso trae la instantánea de su commit.** Con modelo, cada paso dice qué piezas hay en el árbol de su commit: `estado` es el estado de la rama que es ese commit; si el commit no está en la rama pintada (un paso de una rama de trabajo fusionada), el paso lleva `piezas` y `valores`. El visor usa esa instantánea para dibujar el momento y no la reconstruye sumando ficheros a las piezas de partida (que perdía las piezas que no cambian de fichero, como los términos del glosario, y las que dejan de existir al archivar).

- **D24. Git aislado y lo local aparte.** El extractor ignora la configuración del sistema, la personal y la del clon (`GIT_CONFIG_NOSYSTEM`, `GIT_CONFIG_GLOBAL=/dev/null`, y `-c` fijos para `diff.*`, atributos, comillado de rutas y codificación), de modo que dos clones de la misma historia dan los mismos bytes. Lo que sí depende del clon (nombre de su carpeta, seguimiento del servidor) va en `local` (`clon`, `nombreDelClon`, `servidor`) y no forma parte de la parte determinista (`parteDeterminista`). `proyecto.nombre` viene del nombre del clon solo si no se pide otro; la aplicación cae en `local.clon` si falta. El aislamiento incluye `core.bigFileThreshold` (un fichero «grande» saldría sin diff), los atributos del repositorio (`-diff`, `binary`: se fuerza `--text`), `diff.external`, las conversiones de fin de línea y el algoritmo y el contexto de los diffs; las mismas opciones se pasan por entorno (`GIT_CONFIG_COUNT`) a los procesos de Git del lector del modelo.

- **D25. Los extremos del grafo se conservan y cada declaración tiene su fuente.** `cita` llega a la fila del caso y `protege_con` sale de la fila de la entrada protegida, no del fichero que las contiene. La identidad de un vínculo es (de, a, tipo, campo, clave, fuente): dos líneas que dicen lo mismo de los mismos extremos son dos declaraciones y no se funden. Si la línea de una declaración se mueve, el vínculo con la fuente nueva tiene su propia vigencia (D29).

- **D26. Los vínculos de un paso son los de su commit.** Con la instantánea de un paso (D23) el visor usa los vínculos vigentes en su `estado`; si el commit pertenece a una rama fusionada, el paso trae los suyos en `vinculos`. Nunca se toman los del estado final.

- **D27. Dos peticiones sobre el mismo fichero no se atribuyen lo ajeno.** Si entre el primer y el último commit de una petición otra tocó el mismo fichero, el diff de la petición es la composición de los diffs de sus propios commits (no el neto, que incluiría lo ajeno). Los valores que anuncia una petición (`cambiosValor`) salen de las transiciones de sus propios commits: de lo que valían antes del primero a lo que valen tras el último, solo para los valores que esos commits cambian.

- **D28. Estado de las filas y regla de las piezas deducidas.** Un caso, una entrada protegida, una pareja o un término conserva el `status` que le da el lector (`estado`), no `null`. Una pieza que el modelo no tipa es `procedencia: deducido` y lleva `regla`: `tipo-por-ruta` (su tipo sale de la ruta: código, prueba, configuración…) o `tipo-por-presentacion` (D15: el tipo de presentación que el visor da a lo que ni el modelo ni la ruta tipan, p. ej. la copia instalada del método). Lo `declarado` no lleva `regla`.

- **D29. La historia de una pieza archivada conserva sus fuentes por vigencia.** La identidad de una pieza es su ruta archivada (D19), pero en cada estado vivió en su ruta de entonces: la pieza lo recuerda en `rutas` (ruta y estados) y cada vínculo cuyo extremo se movió lleva `origen` con la ruta real. Un vínculo con otro `origen` es otra declaración (D25), con su propia vigencia: así en un estado anterior al archivo el visor no afirma que existía una ruta archivada.

- **D30. Convención anterior. La petición de arranque tiene identificador propio.** Su `id` es `arranque:P-142`; un nombre de cambio no puede llevar «:», así que un cambio posterior llamado `arranque` conserva su nombre y no hay dos peticiones con el mismo identificador. Los identificadores de petición son únicos en la vista.

- **D31. Lo declarado y lo deducido de `protege_requisito` van separados.** El lector declara que una entrada protegida protege un requisito: eso es un vínculo `protege` de la fila de la entrada al requisito (`campo: protege_requisito`, `declarado`). Que la prueba de esa entrada comprueba el requisito lo deduce el visor: vínculo `comprueba` (`campo: prueba`, `deducido`, `regla: lector:protege_requisito`).

- **D32. La ficha de una pieza es la de su estado.** El `estado`, la `fuente` y la protección de una pieza cambian a lo largo de la historia (una propuesta nace `proposed` y se ratifica después). Los campos de la pieza son los del último estado; si cambian, `vigencias` los da por intervalo de estados, y el panel, los candados y las escenas leen la ficha del estado que se está viendo (`mom.estadoFoto`: el estado, o el `estado` del paso).

- **D33. Un valor del código sale de una declaración efectiva.** Para leer una constante de un fichero de código (D6) se quitan primero los comentarios y no se busca dentro de cadenas; si el valor solo aparece en un comentario, no existe. Solo se leen los lenguajes cuyos comentarios sabemos quitar (familias de `//`, `#` y `--`); de otro tipo de fichero el valor no se lee y el aviso `valor-no-comprobado` dice que no se ha comprobado, sin dar por buena ni por mala la declaración. De una constante solo se lee un literal (número, cadena entera, true/false/null); una expresión (`6 * 2`, otra constante, una llamada) o un lenguaje que no se interpreta (todo salvo la familia de `//`) da `valor-no-comprobado`: nunca se adivina un valor ni se da una discrepancia.

- **D34. Convención anterior. Identificadores de petición sin ambigüedad.** Las peticiones que no son un cambio llevan un prefijo con «:» (`arranque:P-142`, `sin-peticion:<commit>`), que un nombre de cambio no puede tener. El commit se nombra con el prefijo más corto (mínimo 7) que no se confunde con otro de la rama; por dentro el visor agrupa y resuelve con el hash completo y nunca vuelve a resolver un hash corto contra el clon.

- **D35. Lo declarado por el grafo existe aunque esté en una carpeta excluida.** `node_modules/` y `target/` (compilados y dependencias) se excluyen salvo en las carpetas del modelo y salvo lo que el grafo del lector declara: ficheros de entidades y código al que apuntan sus relaciones (`implemented_by` hacia `src/target/x.mjs`). Las exclusiones se aplican después de las entidades declaradas, también a los ficheros que cambia cada commit.

- **D36. Quien ratifica una petición es su propuesta.** Con modelo, la ratificación de una petición (`ratificacion`) es la que declara la ficha de su propuesta (`ratified_by`, `ratified_at`), no la del requisito que toca; su fuente cita la línea efectiva de `ratified_by` en esa ficha. Lo mismo vale para la fuente de cualquier campo de la cabecera de un fichero: la línea del campo, no la de la entidad.

- **D37. Referencias completas y estados, no prefijos.** Una rama se resuelve siempre a su referencia completa (`refs/heads/x`, después `refs/remotes/x`): una etiqueta llamada igual no cambia la historia leída. Los pasos se agrupan en la línea por el estado que dicen (`paso.estado`), nunca por los siete primeros caracteres de un commit.
- **D38. Lo que cambia con el tiempo se guarda por vigencia.** Una sola función (`extractor/vigencias.mjs`) agrupa los estados consecutivos con la misma ficha de pieza: estado, fuente, protección, tipo, procedencia, regla, responsables y unidades de lo que vigila. `pieza.vigencias` lleva esa ficha por tramos y los campos de la pieza son los del último estado; una pieza que ya no existe al final conserva también su ficha de cuando existía. En una rama fusionada, cada paso trae la ficha de su instantánea (`paso.fichas`, solo donde difiere de la última) y sus previstos y pendientes (`paso.previstos`, `paso.pendientes`). La unidad de un valor y el aviso `valor-no-comprobado` siguen la misma vigencia: el mapa enseña euros donde eran euros y el aviso termina cuando el valor ya es un literal. El paso de integración se pinta con el estado de su commit, no con el final de la rama; un cierre escrito antes del archivo no integra, y una intención que se ratifica en el commit en que la propuesta empieza a citarla cuenta como ratificación.
- **D39. Dos requisitos pueden vigilar la misma clave en un fichero.** Cada vínculo `vigila` lleva el `simbolo` del fichero de código. Si dos símbolos distintos del mismo fichero comparten clave, sus valores se guardan como `clave#símbolo`; la clave a secas solo existe si no es ambigua. Las transiciones de valor de una petición (`cambiosValor`) se encadenan solo si continúan una a otra: si otra petición movió el valor entre medias, son dos transiciones y no una compuesta. Una declaración de código solo se lee si es completa en una línea (`= 6` seguido de `* 2;` en la línea siguiente es `valor-no-comprobado`).
- **D40. Un binario declarado por el modelo existe.** Su pieza y sus vínculos constan aunque tenga extensión de binario o esté bajo `target`; no se le lee contenido de texto.
- **D41. La rama automática es una rama.** Sin rama pedida, `main` o `master` solo se aceptan como referencias de rama (local o remota), nunca como etiqueta.
- **D42. Proyectos 3.0.0 (piloto de nombres universales).** `proyecto.rama: null` significa que no se ha consultado Git: el visor dice «Sin Git» y no afirma ninguna rama, petición ni integración. Una pieza puede llevar `propietario` (`owner`) y `ratificadoPor` (`ratified-by`); `responsables` sigue siendo solo quien aprueba la carpeta (CODEOWNERS). `comprueba` exige una comprobación ejecutada y superada; una cita que no se ejecuta o no pasa es `menciona` y el visor la rotula «Cita» / «Citado por». Cada vínculo va en el sentido de la relación del modelo que nombra su `campo` (para las relaciones que el contrato dibuja al revés, como `derives-from`, `campo` es la inversa: `gives-rise-to`). `estado` llega ya traducido al idioma del proyecto (`proyecto.idioma`). **Contrato nuevo:** en lugar de poner en `campo` la inversa, el vínculo llevará la relación declarada del modelo y `direction: forward | inverse`, y el visor sacará del modelo el verbo del sentido de navegación; D42 se mantiene solo mientras dure el piloto.

## Niveles: lo que pide al proyecto

Cada nivel necesita lo del anterior.

| Nivel | El proyecto tiene | El visor enseña |
|---|---|---|
| 1. Estructura | Las carpetas del modelo común y su historia en Git | Bandas, peticiones, estados y qué ficheros tocó cada petición |
| 2. Enlaces | Cabecera con los enlaces de cada requisito (`derives_from`, `cases`, `decided_by`, `verified_by`, `implemented_by`) y `tests/dientes.yaml` | Relaciones e impacto de un cambio |
| 3. Verja | Los programas de la verja en su configuración de CI y sus resultados guardados en el cierre de cada cambio | La verja real de cada petición y las pruebas que fallaron |
| 4. Valores | Los valores vigilados declarados en el requisito | Discrepancias entre ficheros enlazados antes de ejecutar nada |

### Cabecera del requisito

Es la del modelo común, en YAML al principio del fichero:

```yaml
---
id: FR-018
status: ratified
version: 2
ratified_by: responsable-reglas
ratified_at: 2026-12-17
derives_from: intentions/INT-0002.md
cases: cases/FR-018.md
decided_by: adr/001-separar-reglas-y-dibujo.md
verified_by:
  - tests/dientes/FR-018.test.js
implemented_by:
  - src/juego/multibola.js
vigila:
  - clave: tope
    nombre: tope de bolas
    valor: 250
    unidad: bolas
    en:
      - src/juego/multibola.js#MAX_BOLAS
      - cases/multibola.json#casos.tope
---
```

Si un fichero contiene varios requisitos, cada uno lleva esta cabecera como bloque YAML justo debajo de su título. El extractor también lee una cabecera en prosa («Estado de aprobación: ratified», «Origen: [delta](…)»), pero lo que saca de ella es `inferido` y lo apunta como aviso.

### Valores vigilados

`vigila` es la única adición de este contrato al modelo común. Cada entrada nombra un valor del requisito y los sitios donde debe repetirse. En `en`, cada sitio se escribe `ruta#símbolo`:

- **En el código**, el símbolo es el nombre de una constante (`const MAX_BOLAS = 250`, `static final int MAX = 250`).
- **En YAML o JSON**, es una ruta con puntos (`casos.tope`). En `tests/dientes.yaml` no hace falta declararlo, porque su campo `value` ya está unido al requisito.

Si en algún estado un sitio dice un valor distinto del que declara el requisito, el extractor escribe una discrepancia.

## Formato de `vista.json`

Los nombres de campo van en castellano y completos, como en `catalogo.json`. Lo que no se sabe se escribe `null`, nunca se omite en silencio.

```jsonc
{
  "formato": "visor-sdd/1",
  "generado": "2026-12-18",
  "origen": { "tipo": "extractor", "version": "0.1.0" },  // o { "tipo": "guion", "autor": "…" }
  "proyecto": { "nombre": "arkanoid-ael", "rama": "main", "commit": "143047c" },
  "cobertura": { "estructura": true, "enlaces": "parcial", "verja": "configurada", "valores": "ninguno" },

  "piezas": [{
    "id": "specs/multibola/FR-018.md",       // ruta, o ruta#IDENT (D4)
    "tipo": "requisito",                      // D3
    "ruta": "specs/multibola/FR-018.md",
    "contenedor": null,                       // ruta del fichero si la pieza vive dentro de otro
    "ident": "FR-018",
    "titulo": "Tope de bolas en juego",       // del primer título del fichero, sin el identificador
    "estado": "ratified",
    "protegida": true,                        // en tests/dientes.yaml o bajo un dueño de CODEOWNERS
    "responsables": ["@arkanoid/reglas"],
    "vigila": [{ "clave": "tope", "nombre": "tope de bolas", "unidad": "bolas" }],
    "procedencia": "declarado", "fuente": "specs/multibola/FR-018.md:1"
  }],

  "vinculos": [{
    "de": "tests/dientes/FR-018.test.js", "a": "specs/multibola/FR-018.md",
    "tipo": "comprueba",                      // ver la tabla de tipos
    "clave": null,                            // la clave vigilada, si el vínculo la transporta
    "campo": "verified_by",                   // el campo de la cabecera, si lo hay
    "procedencia": "declarado", "fuente": "specs/multibola/FR-018.md:13", "regla": null
  }],

  "programas": [{ "id": "dientes", "nombre": "Protegidas", "orden": "scripts/dientes.sh", "pieza": "scripts/dientes.sh",
                   "procedencia": "declarado", "fuente": ".github/workflows/ci.yml:22" }],

  "estados": [{
    "id": "e1", "commit": "2248a7c", "fecha": "2026-12-17", "titulo": "FR-018 ratificado: tope de 200",
    "piezas": ["specs/multibola/FR-018.md", "…"],               // presentes en ese estado
    "valores": { "specs/multibola/FR-018.md": { "tope": "200" } } // solo los vigilados
  }],

  "peticiones": [{
    "id": "tope-250",                          // nombre de la carpeta del cambio
    "intencion": "intentions/INT-0002.md",
    "frase": "Quiero que quepan 250 bolas a la vez.",
    "cambio": "changes/archivo/tope-250/",
    "antes": "e1", "despues": "e2",            // despues null: borrador sin integrar
    "situacion": "integrada",                  // integrada | abierta | borrador | sin-peticion
    "commits": [{ "commit": "143047c", "fecha": "2026-12-17", "mensaje": "tope-250: …" }],
    "ficheros": [{ "pieza": "specs/multibola/FR-018.md", "accion": "modifica",   // crea | modifica | borra
                   "lineas": { "mas": 3, "menos": 3 }, "diff": "@@ -1,6 +1,6 @@ …", "truncado": false }],
    "ratificacion": { "quien": "responsable-reglas", "fecha": "2026-12-17", "procedencia": "declarado", "fuente": "…" },
    "verja": { "procedencia": "registrada", "resultados": { "dientes": "pasa" }, "fuente": "…" },  // o null
    "aprobacion": { "quien": ["@arkanoid/reglas"], "procedencia": "deducido", "fuente": ".github/CODEOWNERS" },
    "pasos": null                              // D7
  }],

  "discrepancias": [{ "estado": "e2", "paso": null, "requisito": "specs/multibola/FR-018.md", "clave": "tope",
                       "pieza": "src/juego/multibola.js", "espera": "250", "dice": "200" }],

  "avisos": [{ "tipo": "sin-prueba", "pieza": "specs/multibola/FR-029.md",
               "texto": "FR-029 no dice qué prueba lo comprueba." }]
}
```

### Pasos

Un paso dice solo lo que cambia en ese momento. Los pasos de un guion pueden llevar todo. Los que salen de commits llevan `titulo`, `cambian` y, si hay resultados guardados, `verja`.

```jsonc
{ "n": 7, "titulo": "Cambiar la prueba protegida", "texto": "…", "quien": "trinquete",  // persona | agente | oraculo | trinquete | verja | null
  "cambian": [{ "pieza": "tests/dientes/FR-018.test.js", "accion": "modifica", "valores": { "tope": "250" } }],
  "ratifica": false, "paquete": ["…"], "verja": { "pruebas": "falla" }, "aprueba": null, "foco": ["…"] }
```

### Tipos de vínculo

Salen de los verbos del modelo común (la página «Modelo del proyecto» los explica). Cada uno se dibuja con uno de los cinco signos del visor. El visor aplica esta tabla y no decide nada por su cuenta.

| Tipo | De → a | Verbo | Signo |
|---|---|---|---|
| `sirve` | intención → propósito | sirve a | acota |
| `origina` | intención → cambio, cambio → requisito, requisito → caso | da lugar a | origen |
| `condiciona` | decisión → requisito | condiciona | acota |
| `concreta` | caso → requisito | concreta | origen |
| `cumple` | código → requisito | cumple | origen |
| `limita` | contrato → código | limita | acota |
| `comprueba` | prueba → requisito, caso o código; programa → pieza | comprueba | comprueba |
| `protege` | `tests/dientes.yaml` → prueba | protege | comprueba |
| `autoriza` | CODEOWNERS → pieza | aprueba | autoriza |
| `usa` | código → código, prueba → código | usa | usa |
| `lanza` | configuración de CI → programa | lanza | origen |
| `cierra` | evidencia → cambio | cierra | origen |
| `vigila` | requisito → sitio de un valor | debe decir lo mismo | origen, con `clave` |
| `menciona` | cualquier pieza → cualquier pieza | lo menciona | usa, más tenue |
| `revisa` | revisión u observación → cambio | revisa | comprueba |
| `rige` | contrato de pieza → revisión | rige | acota |
| `relaciona` | término → término (pareja, con la relación en `clave`) | se relaciona con | usa |
| `amplia` | término más amplio → término más estrecho | amplía | acota |
| `calcula` | término de entrada → término calculado | sirve para calcular | origen |

## Qué falta por decidir

- Cómo guarda un proyecto los resultados de su verja para que el extractor los lea. La aplicación de gastos los escribe en prosa en `cierre.md` y en `entrega.json`; habría que fijar un fichero.
- Si `vigila` entra en el modelo común y en la petición inicial del catálogo, y qué comprobación de la verja avisa de un enlace roto o de una clave sin sitio.
- Cómo se nombra la petición cuando no hay carpeta de cambio, por ejemplo en los commits de la aplicación de gastos anteriores al método.
