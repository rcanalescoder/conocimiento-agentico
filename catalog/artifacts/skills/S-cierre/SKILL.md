---
name: cierre
description: Dejar la nota de cierre de un cambio con la salida literal de las pruebas, la parte para quien revisa y los aprendizajes. Usar cuando contrastar no encuentre huecos y documentar haya terminado, antes de pedir la integración.
---

Versión: 2.0

No usar cuando: quedan tareas abiertas o pruebas en rojo.

Lee: el diff del cambio, plan.md, tareas.md, la salida de las pruebas, docs/manual/ y docs/aprendizajes.md.

Proceso:
1. Comparar el diff con plan.md y decir qué se ha hecho que no estaba en el plan y qué ha quedado sin hacer.
2. Rellenar cierre.md con docs/plantillas/cierre.md: lo que se leyó, lo que se tocó y lo que se ejecutó, con la salida de las pruebas pegada tal como salió.
3. Enumerar lo que el cambio afecta y ninguna prueba comprueba, como el aspecto de la pantalla o la respuesta del control, y adjuntar una captura o una grabación corta.
4. Escribir la parte para quien revisa: qué comportamiento cambió, en qué requisito y en qué parte del código, y dos o tres preguntas que esa persona tenga que saber responder.
5. Comprobar que documentar ha dejado al día docs/manual/ o que el commit lleva una línea Sin-documentación con su motivo, y citar en la nota qué documentos han cambiado.
6. Apuntar cada hallazgo en docs/aprendizajes.md con lo que cambia en la especificación, en el código o en una regla, y decir qué debería ser un script o una regla. Si el hallazgo puede servir en otro proyecto, darle un título que se pueda buscar. Enlazar la fuente con su versión, explicar el motivo y las condiciones de uso, y citar la prueba y su resultado si existen. Si falta evidencia, indicarlo. Guardar la referencia en el proyecto de origen y dejar la entrada en estado “pendiente” hasta que aplicar-aprendizaje la lleve a su destino.
7. ESPERA: quien revisa contesta las preguntas. Hasta entonces el cambio no se da por cerrado.
8. Solo al cerrar una tanda, rellenar el bloque P-066 de la plantilla con los datos de Git y de la CI. Separar refactorizaciones y cambios que mantienen el acuerdo. Anotar periodo, población, denominadores, método y datos que falten. Indicar también qué parte del contexto sobró.

Escribe: cierre.md en la carpeta del cambio y docs/aprendizajes.md.

Límites: no resume la salida de las pruebas ni la sustituye por una frase. No escribe la documentación; eso lo hace documentar.

Casos de prueba:
- “Cierra el límite diario.” Debe pegar la salida de npm test, adjuntar una captura con el aviso de límite superado y proponer preguntas como qué ocurre con una transferencia de 100,01 euros cuando ya se han enviado 5.900.
- “Ya está revisado, ciérralo”, sin respuestas a las preguntas. Debe decir cuáles faltan.
- “Esto nos servirá en el próximo proyecto del banco.” La entrada de aprendizaje debe permitir abrir la decisión y su prueba en la versión revisada y explicar en qué condiciones sirvió.