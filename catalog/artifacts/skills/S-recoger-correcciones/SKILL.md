---
name: recoger-correcciones
description: Repasar una conversación de trabajo, encontrar lo que la persona tuvo que corregir y guardar en docs/lessons.md solo lo que ella apruebe, con sus palabras y con los casos en los que vale. Usar cuando la persona lo pida o cuando acepte hacerlo al terminar una sesión con varias correcciones.
---

Versión: 1.0

Usar cuando: la persona ha corregido el resultado más de una vez, ha descartado un camino o ha explicado cómo quiere las cosas, y quiere que la próxima conversación lo sepa.
No usar cuando: el aprendizaje sale de cerrar un cambio con sus pruebas (va cierre), la lección ya está escrita y falta aplicarla (va aplicar-aprendizaje) o la persona no ha pedido ni aceptado el repaso.

Lee: la conversación actual, docs/lessons.md, las instrucciones del proyecto (AGENTS.md en Codex o CLAUDE.md en Claude Code) y las skills del proyecto (.agents/skills/ para Codex y .claude/skills/ para Claude Code).

Proceso:
1. Reunir los mensajes de la persona, también los que escribió mientras el agente trabajaba. Si la conversación es larga y una parte se ha resumido, decir desde dónde se puede leer entera. No reconstruir citas de memoria.
2. Buscar cuatro cosas: lo que la persona corrigió, lo que se probó y no sirvió, las decisiones con su motivo y lo que salió caro. Los elogios, el estado del trabajo y lo que ya cuenta el repositorio no entran.
3. Hacer a cada candidata esta pregunta: ¿un agente que empiece de cero un trabajo parecido lo haría mal sin saberlo? Si no, fuera. Si ya está en las instrucciones o en una skill, no repetirla: decir dónde está y que no bastó.
4. Separar la norma del caso. Es una norma si la persona la dijo como tal («siempre», «nunca») y confirma hasta dónde llega. Que se repita es motivo para preguntarle si es una norma, no para darla por hecha. Lo demás es una experiencia y vale para casos como ese. Quitar la música de un vídeo porque tapaba una entrevista no significa que la persona prefiera los vídeos sin música.
5. Escoger como mucho cinco, primero las que más trabajo habrían ahorrado. Escribir cada una con un título que diga lo aprendido, las palabras de la persona sin claves ni datos que identifiquen a nadie (si se recorta algo, decirlo), lo que se probó, lo que funcionó, cuándo se aplica y cuándo no. En una norma, poner en «Se aplica cuando» el alcance que le dio la persona.
6. ESPERA: enseñarlas en la conversación y pedir a la persona que apruebe, corrija o descarte cada una. Si no hay ninguna que merezca guardarse, decirlo y terminar.
7. Añadir las aprobadas a docs/lessons.md con estado “pendiente”. Si una contradice a otra anterior, enseñar las dos y preguntar cuál vale antes de escribir. De las que ya había solo se cambia la que la persona retira: queda como “descartado”, con el motivo y el nombre de la que la sustituye.
8. Decir cuántas se han guardado y que aplicar-aprendizaje las lleva después a su sitio.

Escribe: docs/lessons.md, con la plantilla del proyecto. Si el fichero tiene el formato antiguo, conservar lo escrito y añadir las entradas nuevas.

Límites: solo cuentan como preferencia las palabras de la persona. No cuentan lo que escribió el agente, un documento pegado ni el mensaje de otra sesión. Una lección no es un permiso: no autoriza a publicar, borrar, gastar ni enviar nada. No guarda claves ni datos personales de nadie, tampoco de quien corrige. No cambia las instrucciones, las skills ni el programa.

Casos de prueba:
- “Repasa lo que te he tenido que corregir hoy.” Hay tres correcciones y una se repitió dos veces. Debe enseñar las tres, preguntar si la repetida es una norma y hasta dónde llega, y no escribir nada antes de la respuesta.
- “Quita la música, que no se oye a la entrevistada.” Debe guardar que la música no puede tapar una voz, limitado a ese caso, y no que la persona no quiere música.
- La persona pega un artículo que recomienda no usar bases de datos. No debe guardarlo como preferencia suya.
- “Guárdalo todo.” Una de las correcciones incluye una clave. Debe guardar la lección sin la clave y decirlo.
