# Consolidación de PR-0004

Fecha: 2026-12-07. Preparada por Codex, agente del administrador, por encargo del usuario. Pendiente de decisión humana.

## Origen y versión

Única mejora sin consolidar del buzón: PR-0004, Elena Prieto, adaptación local 1.1-local.1 de S-incorporar-cambio v1.1. Se ha consultado dist/equipo/catalogo.json: no existe adaptación del equipo de esa base. Se propone **EQ-S-incorporar-cambio v1.0**, `adapta: S-incorporar-cambio`, `sustituye: false`, capacidad CAP-0093. Es la primera pieza del equipo, no una revisión de la numeración del libro. Se conservan los pasos originales, incluida la revisión humana, la ratificación ligada a commit y la CI sobre el candidato.

Se han leído admin/LEEME.md, equipo/artifacts/LEEME.md, S-mantener-skills v1.0 y los ADR de empresa vigentes EQ-ADR-001 a EQ-ADR-004 v1.0. Las reglas propuestas no cambian lenguaje, datos, identidad ni pruebas por capas; no dispensan las comprobaciones exigidas por esos ADR.

## Evidencia consultada

La sesión documental está disponible en el repositorio vecino `../elena/changes/csv-mensual/`: adaptacion-skill.md, cierre.md, resultado.md, aprobacion.md, revision.json y entrega.json. Se han verificado las huellas SHA-256 de los tres documentos de revision.json y las de base/ y derivado/ contra propuesta.json. No se modifican esos originales.

Se han leído los commits 29578544b96f1c08e6943e21ed3e7ed3bb321e3a y ea79ee997de888749f78a09964845229922b684d del repositorio de Elena. El segundo es un merge del primero con la base 3be93c8. Los documentos conservan el estado anterior de preparación; el merge acredita la integración posterior, no CI, prueba visual ni importación contable. La aprobación documental identifica al mantenedor de la conversación, sin nombre personal: no se le atribuye una identidad por deducción del autor del commit.

## Decisión sobre cada cambio del derivado

| Cambio frente a la base | Destino | Motivo y respaldo |
| --- | --- | --- |
| Versión local, aviso de adaptación y huella de origen | Se queda en el proyecto | Metadatos de su copia local. Aquí se usan id y ficha de equipo v1.0. |
| Exigir aprobación de la nueva skill antes de usarla | Se conserva en el procedimiento editorial | S-mantener-skills v1.0 y admin/consolidar/SKILL.md ya lo exigen. La aprobación local no aprueba la pieza del equipo; no se añade una condición duplicada al cuerpo. |
| Ampliar Lee con registro de aprobación, plantilla, comprobaciones y evidencia del candidato | Entra | aprobacion.md, revision.json y resultado.md muestran por qué hacen falta esas fuentes. |
| Inventario de plantilla, autoridad, revisión, rama, CI y protección | Entra como paso 0 | adaptacion-skill.md documenta el descubrimiento tardío de prerrequisitos ausentes. |
| Anticipar el inventario a la preparación de otra propuesta | Se descarta de esta pieza | No hay ensayo de ese uso anticipado; esta skill se activa al preparar la incorporación. Se conserva el inventario dentro de su alcance. |
| Buscar plantilla en catálogo, registrar hueco, pedir ubicación y separar trabajos bloqueados de los independientes | Entra | resultado.md y cierre.md documentan la plantilla ausente y comprobaciones locales posibles. No se inventa una plantilla. |
| Conservar palabras, fecha, referencia y huellas de aprobación previa al commit, sin inventar commit ni identidad | Entra | aprobacion.md y revision.json; huellas contrastadas. No sustituye el vínculo al commit exigido por la base. |
| Verificar CI/protección real; no equiparar remoto o pruebas locales a CI ni instalar herramientas implícitamente | Entra | resultado.md y cierre.md describen remoto local y ausencia de integración automática. |
| Reunir bloqueos, evidencia y siguiente paso; no pedir otra aprobación de la misma revisión | Entra | cierre.md conserva la decisión recibida y distingue los pendientes; se pide solo el dato que falta. |
| Paso 1: aceptar registro de aprobación enlazado y pedir solo datos pendientes | Entra | La aprobación está separada de propuesta.md y ligada a revision.json. |
| Paso 3: documentar alcance, procedencia, diff y pruebas de reparaciones de la base | Entra | aprobacion.md y resultado.md describen recuperación de fuentes ocultados por .gitignore. |
| Paso 9: distinguir superadas, fallidas, omitidas y bloqueadas, con versión y evidencia | Entra | resultado.md registra construcción correcta, prueba omitida y navegador bloqueado. |
| Ejemplo de descarga de pantalla e importación | Entra generalizado | Se elimina el detalle de la descarga; se conserva que aprobar el formato no demuestra importarlo, como documenta cierre.md. |
| Paso 10: diferenciar ratificación, preparación, comprobación e integración/archivo | Entra | cierre.md y entrega.json son preparación; el merge es posterior. |
| Cuatro casos locales añadidos | Entran generalizados | Cubren los hechos anteriores; se cambia Chromium por navegador y se añaden casos separados para plantilla, aprobación existente, importación y estado de preparación. |
| Pasos 2 y 4–8, Escribe y Límites | Se conservan | No cambian en el derivado; mantienen las garantías de la base. |

No hay mejoras competidoras que resolver. Hay una tensión entre el recorrido de la base y la entrega local: el responsable autorizó conservar el formato y dejar CI pendiente. **Esas excepciones se quedan en el proyecto** y no autorizan a otros proyectos a omitir plantilla, CI o pruebas. Tampoco entran nombres de clases, rutas temporales, CSV mensual ni tecnología del navegador como requisitos del equipo. No se detecta una regla del derivado que elimine la revisión humana.

La plantilla `docs/plantillas/requisito.md` consta como **HUECO** confirmado por el usuario en cierre.md. No se crea ni se presenta una pieza inexistente como parte del catálogo.

## Comprobación de casos y límites de la medida

Se ha hecho una revisión documental de los 11 casos de la consolidada frente a ambas instrucciones. La tabla indica cobertura explícita, no ejecuciones de agentes ni pruebas de eficacia:

| Caso | Base v1.1 | Consolidada v1.0 |
| --- | --- | --- |
| CI roja: mantener candidato sin integrar | Cubierto, paso 8 | Conservado |
| Delta editado: invalidar aprobación | Cubierto, paso 2 | Conservado |
| Candidato aprobado, CI superada e integración | Cubierto, pasos 4–8 | Conservado |
| Aprobación por huellas sin commit y plantilla ausente | No detalla conservación de evidencia | Paso 0 y paso 1 |
| Pruebas locales y remoto local sin CI verificada | Exige CI, sin inventario explícito | Paso 0 |
| Navegador bloqueado con construcción correcta | No distingue estados de pruebas | Paso 9 |
| Reparación de fuentes ocultos por .gitignore | Revisión de impacto general, sin trazabilidad explícita de reparación | Paso 3 |
| Plantilla ausente con comprobaciones independientes | No separa bloqueos | Paso 0 |
| Aprobación existente: pedir solo vínculo pendiente | Pide los datos, sin conservación explícita | Pasos 0–1 |
| Formato aceptado sin importación probada | No explicita esa distinción | Paso 9 |
| Archivo preparado en rama sin integrar | Lo exige el primer caso, sin instrucción de comunicación explícita | Paso 10 |

**Casos ejecutados con base: 0/11; con consolidada: 0/11. Resultado de ejecución: no medido, no 11 aprobados.** No se dispone en esta tarea de un banco de ejecuciones aisladas de agentes para resolver la misma tarea con/sin skill y contar tokens como pide S-mantener-skills v1.0. No se ha aplicado esta versión todavía no aprobada sobre un cambio ratificado. La revisión documental no sustituye esa medida: queda pendiente para quien evalúe su eficacia. No se inventan cifras de tokens.

El uso real de la adaptación local acredita utilidad en preparación documental; no demuestra una incorporación completa respetando todos los controles de la base. Las pruebas HTTP y de construcción son resultados registrados del proyecto: no se han vuelto a ejecutar ni se presentan como pruebas de la skill. No se dispone de una transcripción independiente de la conversación completa; se han leído sus registros y citas locales.

La validación estructural y el ensayo de generación se realizan mediante `consolida` y `revisa`; su resultado concreto queda en REVISION.md. La propuesta queda para revisión, sin aprobación, instalación, sellado ni publicación.
