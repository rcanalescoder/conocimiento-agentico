---
name: incorporar-cambio
description: Sincronizar specs/ y cases/ con los deltas ratificados y archivar el cambio tras el cierre. Usar al preparar la integración de un cambio ratificado. Se incorpora una vez comprobada y aprobada la versión final.
---

Versión: 1.4

No usar cuando: falta la ratificación o los deltas han cambiado después de ratificarse.

Lee: proposal.md, deltas.md, closing.md y execution.json del cambio, specs/, cases/ y el resultado de la CI.

Proceso:
1. Comprobar en proposal.md quién ratificó los requisitos y los casos de deltas.md, cuándo, sobre qué commit y qué contenido cubre la huella. Si falta una ratificación o no coincide, parar y pedirla.
2. Comprobar que deltas.md no ha cambiado desde ese commit. Si ha cambiado, avisar de que la aprobación ya no vale y parar.
3. Comparar la base actual con la que se revisó al ratificar. Si han cambiado una regla afectada o sus dependencias, resolver el impacto y volver a ratificar lo que haya cambiado antes de continuar.
4. En la rama del cambio, crear los requisitos añadidos con la plantilla requirement.md, sustituir los modificados y subir su versión. Conservar los retirados como deprecated. Sincronizar cases/<requisito>.md con los casos ratificados y actualizar requirement-version.
5. En los requisitos vigentes y sus casos, completar y comprobar el estado ratified y los datos de ratificación (persona, fecha, commit y huella del contenido).
6. ESPERA: la persona revisa el diff de specs/ y cases/.
7. Exigir closing.md con los resultados por caso y el enlace a execution.json antes de mover el cambio a changes/archive/ en el mismo commit.
8. Crear el commit candidato con la sincronización y el archivo, ejecutar de nuevo las comprobaciones exigidas y esperar la CI sobre ese candidato. La rama protegida exige la revisión de la prueba y el resultado de la CI sobre esa misma versión antes de integrar.

Escribe: specs/, cases/ y changes/archive/. La especificación y el código entran juntos en la misma pull request.

Límites: no ratifica nada ni cambia el texto de un delta. Si la sincronización no encaja con specs/ o cases/, se para y lo dice.

Casos de prueba:
- Con el candidato preparado, “incorpora el límite diario”, pero la CI está en rojo. Debe mantener el candidato sin integrar, señalar la comprobación que falla y no dar por vigentes los requisitos ni por archivado el cambio.
- El mismo encargo con deltas.md editado después de la ratificación. Debe avisar de que la aprobación ya no vale.
- El mismo encargo con el candidato aprobado y la CI superada. Tras integrarlo en la rama principal, FR-001 debe quedar en specs/ con estado ratified y la carpeta en changes/archive/limite-diario/.