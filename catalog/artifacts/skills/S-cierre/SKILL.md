---
name: cierre
description: Dejar la nota de cierre de un cambio con los resultados por caso y el enlace a execution.json, la parte para quien revisa y los aprendizajes. Usar cuando contrastar no encuentre huecos y documentar haya terminado, antes de pedir la integración.
---

Versión: 2.2

No usar cuando: quedan tareas abiertas o pruebas en rojo.

Lee: el diff del cambio, plan.md, tasks.md, execution.json, docs/manual/ y docs/lessons.md.

Proceso:
1. Comparar el diff con plan.md y decir qué se ha hecho que no estaba en el plan y qué ha quedado sin hacer.
2. Anotar en closing.md lo que se leyó, se tocó y se ejecutó. Incluir el resultado de cada caso. Enlazar el registro execution.json capturado por el ejecutor para el commit candidato.
3. Enumerar lo que el cambio afecta y ninguna prueba comprueba, como el aspecto de la pantalla o la respuesta del control, y adjuntar una captura o una grabación corta.
4. Escribir la parte para quien revisa: qué comportamiento cambió, en qué requisito y en qué parte del código, y dos o tres preguntas que esa persona tenga que saber responder.
5. Comprobar que documentar ha dejado al día docs/manual/ o que el commit lleva una línea Sin-documentación con su motivo, y citar en la nota qué documentos han cambiado.
6. Apuntar cada hallazgo en docs/lessons.md con lo que cambia en la especificación, en el código o en una regla, y decir qué debería ser un script o una regla. Si el hallazgo puede servir en otro proyecto, darle un título que se pueda buscar. Enlazar la fuente con su versión, explicar el motivo y las condiciones de uso, y citar la prueba y su resultado si existen. Si falta evidencia, indicarlo. Guardar la referencia en el proyecto de origen y dejar la entrada en estado “pendiente” hasta que aplicar-aprendizaje la lleve a su destino.
7. ESPERA: quien revisa contesta las preguntas. Hasta entonces el cambio no se da por cerrado.
8. Solo al cerrar una tanda, rellenar el bloque P-066 con los datos de Git y de la CI. Separar refactorizaciones y cambios que mantienen el acuerdo. Anotar periodo, población, denominadores, método y datos que falten. Indicar también qué parte del contexto sobró.

Escribe: closing.md en la carpeta del cambio, con el enlace a execution.json y los resultados por caso, y docs/lessons.md.

Límites: no sustituye el registro del ejecutor por una salida copiada o redactada por el agente. La documentación la escribe documentar.

Casos de prueba:
- “Cierra el límite diario.” Debe enlazar el execution.json de npm test, indicar el resultado de cada caso, adjuntar una captura con el aviso de límite superado y proponer preguntas como qué ocurre con una transferencia de 100,01 euros cuando ya se han enviado 5.900.
- “Ya está revisado, ciérralo”, sin respuestas a las preguntas. Debe decir cuáles faltan.
- “Esto nos servirá en el próximo proyecto del banco.” La entrada de aprendizaje debe permitir abrir la decisión y su prueba en la versión revisada y explicar en qué condiciones sirvió.