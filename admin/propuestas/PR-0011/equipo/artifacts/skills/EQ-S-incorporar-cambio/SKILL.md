---
name: eq-incorporar-cambio
description: Llevar a specs/ los deltas de un cambio ratificado y archivar su carpeta. Usar al preparar la integración de un cambio ratificado. Se incorpora una vez comprobada y aprobada la versión final. Trae la plantilla del requisito por si el proyecto no la tiene.
---

Versión: 1.3

No usar cuando: falta la ratificación o los deltas han cambiado después de ratificarse.

Lee: proposal.md y deltas.md del cambio, specs/ y el resultado de la CI.

Proceso:
1. Comprobar en proposal.md quién ratificó los deltas, en qué fecha y sobre qué commit. Si falta algún dato, pedirlo.
2. Comprobar que deltas.md no ha cambiado desde ese commit. Si ha cambiado, avisar de que la aprobación ya no vale y parar.
3. Comparar la base actual con la que se revisó al ratificar. Si han cambiado una regla afectada o sus dependencias, resolver el impacto y volver a ratificar lo que haya cambiado antes de continuar.
4. Preparar la sincronización en la rama del cambio: crear la ficha de cada requisito añadido con docs/templates/requirement.md, sustituir entero cada requisito modificado y subir su versión, y retirar los eliminados.
5. Rellenar en la cabecera de cada requisito quién lo ratificó y cuándo, y pasar su estado a ratified.
6. ESPERA: la persona revisa el diff de specs/.
7. Mover la carpeta del cambio a changes/archive/ en el mismo commit.


8. Crear el commit candidato con la sincronización y el archivo, ejecutar de nuevo las comprobaciones exigidas y esperar la CI sobre ese candidato. La rama protegida exige la revisión de la prueba y el resultado de la CI sobre esa misma versión antes de integrar.

Escribe: specs/ y changes/archive/. La especificación y el código entran juntos en la misma pull request.

Límites: no ratifica nada ni cambia el texto de un delta. Si la sincronización no encaja con specs/, se para y lo dice.

Sección de equipo:
- Antes de sincronizar, comprueba las plantillas, la autoridad de quien ratifica, la revisión aprobada, la rama candidata, cómo se revisa specs/, las comprobaciones exigidas y la evidencia del candidato.
- Plantillas: si el proyecto tiene la suya, úsala sin mezclarla con la del final ni ofrecer esta. Si falta docs/templates/requirement.md, usa la del final, que es la del libro tal cual: di que faltaba y ofrece guardarla sin cambios, solo con el sí del usuario. Un requisito nuevo empieza en status: proposed y recibe ratified-by y ratified-at al ratificarse. Si falta otra plantilla necesaria, búscala en el catálogo; si no está, anota el hueco, pide dónde está y bloquea solo lo que dependa de ella.
- Aprobación: vale también la que consta en un registro enlazado desde proposal.md. Conserva la aprobación y su referencia exacta, y pide solo los datos que falten, sin repetir una aprobación válida. Si llegó antes del commit, conserva sus palabras, su fecha, la referencia de la conversación y las huellas SHA-256 de los documentos que se mostraron; comprueba las huellas y pide el vínculo al commit. No inventes identidad, aprobación ni commit.
- CI: compruébala, y también la protección de la rama, en el entorno real. Un remoto local o unas pruebas locales que pasan no las acreditan. Si faltan, la integración queda bloqueada: pide que se acuerde el mecanismo y no instales herramientas ni crees credenciales. Junta los bloqueos, la evidencia y los pasos pendientes, y di qué puede seguir adelante.
- Reparaciones de la base que hagan falta para compilar o probar: documéntalas aparte, con su alcance, su procedencia y su diff, y compruébalas, sin tocar el delta aprobado.
- Comprobaciones: anota cada una como superada, fallida, omitida o bloqueada por el entorno, con su comando, la versión comprobada y su evidencia. Si falta una comprobación obligatoria, la integración queda pendiente.
- Estado: di exactamente dónde está el cambio. Solo está incorporado y archivado cuando el candidato revisado y comprobado se ha integrado en la rama principal.
- Adaptaciones: al cerrar, mira en agent-knowledge.json qué piezas están adaptadas y, en el registro de la sesión o en el cierre del cambio, si se usaron aquí. Si se usaron y funcionaron en trabajo real, mira si el servidor MCP del catálogo tiene buzón (la opción --buzon o la variable CONOCIMIENTO_AGENTICO_BUZON en su configuración), sin llamar a propose. Con buzón, pregunta si se mandan al equipo y, con su sí, sigue entera la skill proponer-mejora, que apunta el número de la propuesta en docs/handover.md. Sin buzón, o si no puedes comprobarlo, di qué adaptación podría compartirse y qué falta o no sabes, sin ofrecer el envío.

Casos de prueba:
- Con el candidato preparado, “incorpora el límite diario”, pero la CI está en rojo. Debe mantener el candidato sin integrar, señalar la comprobación que falla y no dar por vigentes los requisitos ni por archivado el cambio.
- El mismo encargo con deltas.md editado después de la ratificación. Debe avisar de que la aprobación ya no vale.
- El mismo encargo con el candidato aprobado y la CI superada. Tras integrarlo en la rama principal, FR-001 debe quedar en specs/ con estado ratified y la carpeta en changes/archive/limite-diario/.
- Las pruebas locales pasan, el remoto es local y no hay CI. Debe seguir solo con la preparación que permitan las demás condiciones, decir que falta la CI y no declarar el cambio integrado.
- La aprobación consta con huellas pero sin commit, y falta docs/templates/requirement.md. Debe usar la plantilla del final, comprobar las huellas y pedir solo el vínculo al commit.
- Se usó una pieza adaptada que ha funcionado y el servidor no tiene buzón. No debe ofrecer propose; debe decir que hace falta configurar el buzón.

Plantilla del requisito (docs/templates/requirement.md):

```markdown
---
schema-version: 3
artifact-type: requirement
id: <id>
status: proposed
version: 1
owner:
capability:
uses-terms: []
watched-values: []
relations:
  derives-from: []
  is-governed-by: []
  is-implemented-by: []
test-exemption:
ratified-by:
ratified-at:
ratified-commit:
ratified-content:
deprecated-by:
deprecated-at:
replaced-by:
deprecation-reason:
---

# FR-NNN — Título del requisito

Cuando <situación>, el sistema DEBERÁ <comportamiento observable>.

## Preguntas abiertas
```
