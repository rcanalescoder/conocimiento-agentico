---
name: decisiones
description: Leer los ADR antes de cambiar el diseño y redactar uno nuevo cuando la propuesta contradiga alguno o añada una pieza al sistema. Usar al preparar el plan de un cambio o cuando se delegue una decisión de diseño.
---

Versión: 2.2

No usar cuando: la decisión es rutinaria y no la echará de menos nadie (el nombre de una variable, el orden de dos funciones).

Lee: adr/, docs/architecture.md, proposal.md y deltas.md del cambio, y el plan si ya existe.

Proceso:
1. Leer los ADR ratificados que afectan a la capacidad del cambio.
2. Si la propuesta contradice alguno o añade una pieza nueva al sistema, parar antes de seguir con el diseño.
3. Redactar el ADR con docs/templates/decision.md en estado proposed. Explicar el contexto, las opciones consideradas, por qué se descarta cada una, la decisión y sus consecuencias.
4. Si la decisión se ha delegado, elegir la opción recomendada y registrar las alternativas. Mantener el estado proposed.
5. Enlazar el ADR desde proposal.md, desde el plan y desde la tarea que lo aplica.
6. Proponer en «Cómo se comprueba» una prueba o regla del linter que vigile la decisión sin que nadie tenga que releer el ADR.
7. ESPERA: hasta que una persona ratifique la decisión, seguir solo con tareas independientes de ella. Al ratificarla, pasar a ratified. Si sustituye a otra, conservar la anterior en estado deprecated con el nuevo identificador en replaced-by.

Escribe: adr/ADR-NNN.md (por ejemplo, adr/ADR-003.md) y los enlaces desde el cambio.

Límites: no presenta una elección propia como aprobación de la persona. El ADR explica la decisión, y para que se cumpla hace falta además la comprobación del paso 6.

Casos de prueba:
- “Las órdenes que llegan en el mismo instante se procesan en el orden de la cola; haz que el resultado sea reproducible.” Debe redactar un ADR con las tres opciones (orden de la cola, ordenar por hora de recepción y número de orden, procesar en paralelo) y proponer la prueba que fija el orden.
- “Guarda los movimientos en un mapa en vez de en una lista.” Debe avisar de que contradice ADR-002 y parar.
- “Decide tú cómo se guarda el total transferido en el día.” Debe elegir, registrar las alternativas y dejar el ADR en estado proposed.