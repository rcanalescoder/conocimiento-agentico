---
name: incorporar-cambio
description: Llevar a specs/ los deltas de un cambio ratificado y archivar su carpeta. Usar al preparar la integración de un cambio ratificado. Se incorpora una vez comprobada y aprobada la versión final.
---

Versión: 1.1

No usar cuando: falta la ratificación o los deltas han cambiado después de ratificarse.

Lee: propuesta.md y deltas.md del cambio, specs/ y el resultado de la CI.

Proceso:
1. Comprobar en propuesta.md quién ratificó los deltas, en qué fecha y sobre qué commit. Si falta algún dato, pedirlo.
2. Comprobar que deltas.md no ha cambiado desde ese commit. Si ha cambiado, avisar de que la aprobación ya no vale y parar.
3. Comparar la base actual con la que se revisó al ratificar. Si han cambiado una regla afectada o sus dependencias, resolver el impacto y volver a ratificar lo que haya cambiado antes de continuar.
4. Preparar la sincronización en la rama del cambio: crear la ficha de cada requisito añadido con docs/plantillas/requisito.md, sustituir entero cada requisito modificado y subir su versión, y retirar los eliminados.
5. Rellenar en la cabecera de cada requisito quién lo ratificó y cuándo, y pasar su estado a ratified.
6. ESPERA: la persona revisa el diff de specs/.
7. Mover la carpeta del cambio a changes/archivo/ en el mismo commit.


8. Crear el commit candidato con la sincronización y el archivo, ejecutar de nuevo las comprobaciones exigidas y esperar la CI sobre ese candidato. La rama protegida exige la revisión de la prueba y el resultado de la CI sobre esa misma versión antes de integrar.

Escribe: specs/ y changes/archivo/. La especificación y el código entran juntos en la misma pull request.

Límites: no ratifica nada ni cambia el texto de un delta. Si la sincronización no encaja con specs/, se para y lo dice.

Casos de prueba:
- Con el candidato preparado, “incorpora el límite diario”, pero la CI está en rojo. Debe mantener el candidato sin integrar, señalar la comprobación que falla y no dar por vigentes los requisitos ni por archivado el cambio.
- El mismo encargo con deltas.md editado después de la ratificación. Debe avisar de que la aprobación ya no vale.
- El mismo encargo con el candidato aprobado y la CI superada. Tras integrarlo en la rama principal, FR-001 debe quedar en specs/ con estado ratified y la carpeta en changes/archivo/limite-diario/.