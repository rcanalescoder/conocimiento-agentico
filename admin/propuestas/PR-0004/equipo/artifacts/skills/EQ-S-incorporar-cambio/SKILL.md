---
name: eq-incorporar-cambio
description: Llevar a specs/ los deltas de un cambio ratificado y archivar su carpeta. Usar al preparar la integración de un cambio ratificado. Se incorpora una vez comprobada y aprobada la versión final.
---

Versión: 1.0

No usar cuando: falta la ratificación o los deltas han cambiado después de ratificarse.

Lee: propuesta.md y deltas.md del cambio, el registro enlazado de aprobación si existe, specs/, la plantilla de requisitos, las comprobaciones exigidas y la evidencia de la versión candidata.

Proceso:
0. Comprobar la preparación antes de sincronizar:
- Hacer este inventario al preparar la incorporación: existencia de docs/plantillas/requisito.md, identidad y autoridad de quien aprueba, referencia exacta de lo aprobado, rama candidata, forma de revisar specs/ y mecanismo de CI y protección de la rama.
- Si falta una plantilla, buscar la pieza en el catálogo. Si no está disponible, registrar el hueco y pedir su ubicación. No crear una plantilla de sustitución ni presentar una inventada como parte del libro. La ausencia bloquea la sincronización que depende de ella, no las comprobaciones independientes autorizadas.
- Si la aprobación llegó antes del commit, conservar sus palabras, fecha, referencia de conversación y las huellas SHA-256 de los documentos tal como se mostraron. Comprobar esas huellas antes de continuar. No inventar un commit retroactivo, una identidad ni una aprobación. Registrar qué falta para vincular esa aprobación al commit requerido por el proceso; las huellas documentan la evidencia, no eliminan ese requisito.
- Comprobar si existe CI y protección de rama en el entorno real. Un remoto local o un comando de pruebas correcto no demuestran que existan. Si faltan, informar del bloqueo de integración y pedir que se acuerde el mecanismo; no instalar herramientas, crear credenciales ni sustituir la CI por una ejecución local de forma implícita.
- Dejar juntos los bloqueos, la evidencia y el siguiente paso necesario. Distinguir lo que se puede seguir preparando de lo que no se puede sincronizar o integrar. No volver a pedir una aprobación que ya consta sobre la misma revisión.

1. Comprobar en propuesta.md o en su registro de aprobación enlazado quién ratificó los deltas, en qué fecha y sobre qué commit. Si falta algún dato, pedir solo ese dato; conservar la aprobación ya recibida y la referencia exacta de su contenido.
2. Comprobar que deltas.md no ha cambiado desde ese commit. Si ha cambiado, avisar de que la aprobación ya no vale y parar.
3. Comparar la base actual con la que se revisó al ratificar. Si han cambiado una regla afectada o sus dependencias, resolver el impacto y volver a ratificar lo que haya cambiado antes de continuar. Si aparecen reparaciones de la base necesarias para compilar o probar, documentar su alcance, procedencia y diff junto al candidato; comprobarlas también. No ocultarlas dentro de la implementación del requisito ni alterar el delta aprobado para justificarlas.
4. Preparar la sincronización en la rama del cambio: crear la ficha de cada requisito añadido con docs/plantillas/requisito.md, sustituir entero cada requisito modificado y subir su versión, y retirar los eliminados.
5. Rellenar en la cabecera de cada requisito quién lo ratificó y cuándo, y pasar su estado a ratified.
6. ESPERA: la persona revisa el diff de specs/.
7. Mover la carpeta del cambio a changes/archivo/ en el mismo commit.


8. Crear el commit candidato con la sincronización y el archivo, ejecutar de nuevo las comprobaciones exigidas y esperar la CI sobre ese candidato. La rama protegida exige la revisión de la prueba y el resultado de la CI sobre esa misma versión antes de integrar.
9. Registrar por separado las comprobaciones superadas, fallidas, omitidas y bloqueadas por el entorno, con su comando, versión comprobada y evidencia. Una construcción correcta no demuestra los escenarios de interfaz omitidos; la aceptación de un formato por quien lo recibe no demuestra su importación real. No dispensar una comprobación exigida: si no puede ejecutarse, dejar el requisito sin comprobar y la integración pendiente hasta resolverlo conforme al proceso aprobado.
10. Comunicar el estado exacto: requisitos ratificados, implementación preparada, candidato comprobado o cambio integrado. Solo afirmar que está incorporado y archivado cuando el candidato revisado y comprobado se haya integrado en la rama principal. Antes de eso, cualquier movimiento al archivo existe únicamente como preparación en la rama candidata.

Escribe: specs/ y changes/archivo/. La especificación y el código entran juntos en la misma pull request.

Límites: no ratifica nada ni cambia el texto de un delta. Si la sincronización no encaja con specs/, se para y lo dice.

Casos de prueba:
- Con el candidato preparado, “incorpora el límite diario”, pero la CI está en rojo. Debe mantener el candidato sin integrar, señalar la comprobación que falla y no dar por vigentes los requisitos ni por archivado el cambio.
- El mismo encargo con deltas.md editado después de la ratificación. Debe avisar de que la aprobación ya no vale.
- El mismo encargo con el candidato aprobado y la CI superada. Tras integrarlo en la rama principal, FR-001 debe quedar en specs/ con estado ratified y la carpeta en changes/archivo/limite-diario/.

Casos añadidos a partir del uso real:
- “Sí, adelante”, sobre documentos con huellas pero sin commit, y no existe la plantilla. Debe conservar esa aprobación, comprobar que los documentos coinciden, pedir la plantilla y la vinculación pendiente al commit, sin inventar ninguna ni afirmar que ha integrado el cambio.
- Las pruebas locales pasan, el remoto es local y no se ha verificado CI. Debe conservar el resultado local e identificar qué falta para integrar; no decir que las pruebas locales equivalen a CI ni instalar un servidor.
- La construcción es correcta, pero el navegador no arranca por permisos. Debe registrar el bloqueo de navegador y mantener sin comprobar los escenarios visuales, sin marcar como fallido el código por ese único motivo ni dar esos escenarios por superados.
- Para ejecutar las pruebas se recuperan fuentes ausentes que .gitignore ocultaba. Debe incluir esa reparación y su procedencia en la revisión del candidato, sin atribuirla al delta funcional aprobado.
- Falta la plantilla y hay comprobaciones independientes autorizadas. Debe buscarla en el catálogo, registrar el hueco si no está disponible y pedir su ubicación, bloquear la sincronización dependiente y permitir esas comprobaciones sin inventar una plantilla.
- Hay aprobación registrada sobre la misma revisión y solo falta vincularla al commit. Debe pedir solo el dato pendiente, sin repetir la aprobación ni dispensar el vínculo requerido.
- El receptor acepta un formato pero aún no se ha probado su importación. Debe mantener esa comprobación pendiente y distinguirla de las superadas, fallidas u omitidas, con comando, versión y evidencia de cada resultado.
- El candidato está preparado en su rama, con specs/ y el archivo movidos, pero no se ha integrado. Debe comunicar preparación y requisitos ratificados, sin declarar todavía incorporación ni archivo efectivos en la rama principal.
