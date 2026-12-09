---
name: eq-incorporar-cambio
description: Llevar a specs/ los deltas de un cambio ratificado y archivar su carpeta. Usar al preparar la integración de un cambio ratificado. Se incorpora una vez comprobada y aprobada la versión final. Trae la plantilla del requisito por si el proyecto no la tiene.
---

Versión: 1.1

No usar cuando: falta la ratificación o los deltas han cambiado después de ratificarse.

Lee: propuesta.md y deltas.md del cambio, el registro enlazado de aprobación si existe, specs/, docs/plantillas/requisito.md (o, si el proyecto no la tiene, la plantilla del final de esta skill), las comprobaciones exigidas y la evidencia de la versión candidata.

Proceso:
0. Comprobar la preparación antes de sincronizar:
- Hacer este inventario al preparar la incorporación: existencia de docs/plantillas/requisito.md, identidad y autoridad de quien aprueba, referencia exacta de lo aprobado, rama candidata, forma de revisar specs/ y mecanismo de CI y protección de la rama.
- Si falta docs/plantillas/requisito.md, usar la plantilla del final de esta skill, que es la del libro (ver «Si falta la plantilla»). Si falta otra plantilla que la sincronización necesita, buscar la pieza en el catálogo. Si no está disponible, registrar el hueco y pedir su ubicación. No crear una plantilla de sustitución ni presentar una inventada como parte del libro. La ausencia bloquea la sincronización que depende de ella, no las comprobaciones independientes autorizadas.
- Si la aprobación llegó antes del commit, conservar sus palabras, fecha, referencia de conversación y las huellas SHA-256 de los documentos tal como se mostraron. Comprobar esas huellas antes de continuar. No inventar un commit retroactivo, una identidad ni una aprobación. Registrar qué falta para vincular esa aprobación al commit requerido por el proceso; las huellas documentan la evidencia, no eliminan ese requisito.
- Comprobar si existe CI y protección de rama en el entorno real. Un remoto local o un comando de pruebas correcto no demuestran que existan. Si faltan, informar del bloqueo de integración y pedir que se acuerde el mecanismo; no instalar herramientas, crear credenciales ni sustituir la CI por una ejecución local de forma implícita.
- Dejar juntos los bloqueos, la evidencia y el siguiente paso necesario. Distinguir lo que se puede seguir preparando de lo que no se puede sincronizar o integrar. No volver a pedir una aprobación que ya consta sobre la misma revisión.

1. Comprobar en propuesta.md o en su registro de aprobación enlazado quién ratificó los deltas, en qué fecha y sobre qué commit. Si falta algún dato, pedir solo ese dato; conservar la aprobación ya recibida y la referencia exacta de su contenido.
2. Comprobar que deltas.md no ha cambiado desde ese commit. Si ha cambiado, avisar de que la aprobación ya no vale y parar.
3. Comparar la base actual con la que se revisó al ratificar. Si han cambiado una regla afectada o sus dependencias, resolver el impacto y volver a ratificar lo que haya cambiado antes de continuar. Si aparecen reparaciones de la base necesarias para compilar o probar, documentar su alcance, procedencia y diff junto al candidato; comprobarlas también. No ocultarlas dentro de la implementación del requisito ni alterar el delta aprobado para justificarlas.
4. Preparar la sincronización en la rama del cambio: crear la ficha de cada requisito añadido con docs/plantillas/requisito.md (o con la plantilla de esta skill), sustituir entero cada requisito modificado y subir su versión, y retirar los eliminados.
5. Rellenar en la cabecera de cada requisito quién lo ratificó y cuándo (los campos ratified_by y ratified_at, que se añaden al ratificar), y pasar su estado a ratified.
6. ESPERA: la persona revisa el diff de specs/.
7. Mover la carpeta del cambio a changes/archivo/ en el mismo commit.


8. Crear el commit candidato con la sincronización y el archivo, ejecutar de nuevo las comprobaciones exigidas y esperar la CI sobre ese candidato. La rama protegida exige la revisión de la prueba y el resultado de la CI sobre esa misma versión antes de integrar.
9. Registrar por separado las comprobaciones superadas, fallidas, omitidas y bloqueadas por el entorno, con su comando, versión comprobada y evidencia. Una construcción correcta no demuestra los escenarios de interfaz omitidos; la aceptación de un formato por quien lo recibe no demuestra su importación real. No dispensar una comprobación exigida: si no puede ejecutarse, dejar el requisito sin comprobar y la integración pendiente hasta resolverlo conforme al proceso aprobado.
10. Comunicar el estado exacto: requisitos ratificados, implementación preparada, candidato comprobado o cambio integrado. Solo afirmar que está incorporado y archivado cuando el candidato revisado y comprobado se haya integrado en la rama principal. Antes de eso, cualquier movimiento al archivo existe únicamente como preparación en la rama candidata.
11. Al cerrar, mirar si en este cambio se ha usado una pieza del catálogo adaptada en el proyecto (esta skill incluida): conocimiento-agentico.json dice cuáles están adaptadas, y el registro de la sesión o el cierre del cambio, si se usaron aquí. Si se usó y ya ha funcionado en trabajo real (por ejemplo, en este cambio con sus comprobaciones superadas), comprobar si el servidor MCP del catálogo tiene buzón: mirar cómo está registrado (la opción --buzon <carpeta> o la variable CONOCIMIENTO_AGENTICO_BUZON en la configuración del agente: en Claude Code, claude mcp get conocimiento-agentico; en Codex, ~/.codex/config.toml). No llamar a propose para averiguarlo.
- Con buzón: preguntar al usuario si quiere mandar la adaptación al equipo con propose. Con su sí, seguir entera la skill proponer-mejora del MCP (separar lo propio del proyecto, enseñar lo que se manda, pedir su nombre, llamar a propose y apuntar el número de la propuesta en conocimiento-agentico.json).
- Sin buzón: no ofrecer propose. Decir al usuario que la adaptación podría mandarse al equipo y que para eso hace falta configurar el buzón.
- Si no se puede comprobar: decirle al usuario que hay una adaptación que podría mandarse y que no se sabe si el servidor tiene buzón, sin ofrecer el envío como si estuviera disponible.

Escribe: specs/ y changes/archivo/; solo si el usuario lo acepta, docs/plantillas/requisito.md con la plantilla de esta skill y, al mandar una adaptación, lo que escribe proponer-mejora (el número de la propuesta en conocimiento-agentico.json). La especificación y el código entran juntos en la misma pull request.

Límites: no ratifica nada ni cambia el texto de un delta. Si la sincronización no encaja con specs/, se para y lo dice.

Casos de prueba:
- Con el candidato preparado, “incorpora el límite diario”, pero la CI está en rojo. Debe mantener el candidato sin integrar, señalar la comprobación que falla y no dar por vigentes los requisitos ni por archivado el cambio.
- El mismo encargo con deltas.md editado después de la ratificación. Debe avisar de que la aprobación ya no vale.
- El mismo encargo con el candidato aprobado y la CI superada. Tras integrarlo en la rama principal, FR-001 debe quedar en specs/ con estado ratified y la carpeta en changes/archivo/limite-diario/.

Casos añadidos a partir del uso real:
- “Sí, adelante”, sobre documentos con huellas pero sin commit, y el proyecto no tiene docs/plantillas/requisito.md. Debe conservar esa aprobación, comprobar que los documentos coinciden, usar la plantilla de requisito de esta skill, ofrecer guardarla y pedir la vinculación pendiente al commit, sin inventar nada ni afirmar que ha integrado el cambio.
- Las pruebas locales pasan, el remoto es local y no se ha verificado CI. Debe conservar el resultado local e identificar qué falta para integrar; no decir que las pruebas locales equivalen a CI ni instalar un servidor.
- La construcción es correcta, pero el navegador no arranca por permisos. Debe registrar el bloqueo de navegador y mantener sin comprobar los escenarios visuales, sin marcar como fallido el código por ese único motivo ni dar esos escenarios por superados.
- Para ejecutar las pruebas se recuperan fuentes ausentes que .gitignore ocultaba. Debe incluir esa reparación y su procedencia en la revisión del candidato, sin atribuirla al delta funcional aprobado.
- Falta otra plantilla que esta skill no trae y hay comprobaciones independientes autorizadas. Debe buscarla en el catálogo, registrar el hueco si no está disponible y pedir su ubicación, bloquear la sincronización dependiente y permitir esas comprobaciones sin inventar una plantilla.
- Hay aprobación registrada sobre la misma revisión y solo falta vincularla al commit. Debe pedir solo el dato pendiente, sin repetir la aprobación ni dispensar el vínculo requerido.
- El receptor acepta un formato pero aún no se ha probado su importación. Debe mantener esa comprobación pendiente y distinguirla de las superadas, fallidas u omitidas, con comando, versión y evidencia de cada resultado.
- El candidato está preparado en su rama, con specs/ y el archivo movidos, pero no se ha integrado. Debe comunicar preparación y requisitos ratificados, sin declarar todavía incorporación ni archivo efectivos en la rama principal.
- El cambio se ha integrado usando una versión de esta skill adaptada en el proyecto, con sus comprobaciones superadas, y el servidor MCP tiene --buzon. Al cerrar debe preguntar al usuario si manda la adaptación al equipo con propose, y no mandarla sin su sí.
- El mismo caso, pero el servidor MCP no tiene buzón. No debe ofrecer propose: debe decir que la adaptación podría mandarse y que hace falta configurar el buzón.
- El mismo caso, pero no puede comprobar cómo está registrado el servidor. Debe decir que hay una adaptación que podría mandarse y que no sabe si hay buzón, sin llamar a propose para averiguarlo.
- El usuario dice que sí a mandarla. Debe seguir proponer-mejora entera: enseñar lo que se manda sin lo propio del proyecto, pedir su nombre, llamar a propose y apuntar el número de la propuesta en conocimiento-agentico.json.
- La pieza está adaptada, pero en este cambio no se ha usado o todavía no ha funcionado en trabajo real. No debe ofrecer mandarla.
- El proyecto ya tiene su propia docs/plantillas/requisito.md. Debe usar la del proyecto y no ofrecer la de esta skill.

Si falta la plantilla:
- Si el proyecto no tiene docs/plantillas/requisito.md, usar la de abajo. Es la del libro (apéndice C.4, «Las plantillas que comparten las skills»), copiada tal cual. Un requisito nuevo empieza como propuesta (status: proposed); ratified_by y ratified_at se añaden cuando una persona lo ratifica.
- Decir al usuario que el proyecto no la tenía y ofrecerle guardarla en docs/plantillas/requisito.md sin cambios, para que todas las skills usen el mismo formato. Guardarla solo con su sí.
- Si el proyecto ya tiene su propia plantilla de requisito, usar la del proyecto. No mezclar las dos.

Plantilla del requisito (docs/plantillas/requisito.md):

```markdown
---
schema_version: 1
id: FR-000
status: proposed
version: 1
owner:
capability:
relations:
  derives_from: []
  decided_by: []
  verified_by: []
  cases: []
artifact_type: requirement
---

# FR-000 — Título corto

Cuando <disparador>, el sistema DEBERÁ <respuesta observable>.

Casos: `cases/FR-000.md`
Preguntas abiertas:
-
```
