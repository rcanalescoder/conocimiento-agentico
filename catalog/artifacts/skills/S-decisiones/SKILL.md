---
name: decisiones
description: Leer los ADR antes de cambiar el diseño y redactar uno nuevo cuando la propuesta contradiga alguno o añada una pieza al sistema. Usar al preparar el plan de un cambio o cuando se delegue una decisión de diseño.
---

Versión: 2.0

No usar cuando: la decisión es rutinaria y no la echará de menos nadie (el nombre de una variable, el orden de dos funciones).

Lee: adr/, docs/arquitectura.md, propuesta.md y deltas.md del cambio, y el plan si ya existe.

Proceso:
1. Leer los ADR aceptados que afectan a la capacidad del cambio.
2. Si la propuesta contradice alguno o añade una pieza nueva al sistema, parar antes de seguir con el diseño.
3. Redactar el ADR con docs/plantillas/adr.md: el contexto, las opciones consideradas con el motivo para descartar cada una, la decisión y sus consecuencias. Si la decisión cambia una anterior, conservar el ADR antiguo con el estado “sustituida por” y el número del nuevo.
4. Si la decisión se ha delegado, tomar la opción recomendada, registrarla con sus alternativas y dejar el estado en “pendiente de ratificar”.
5. Enlazar el ADR desde propuesta.md, desde el plan y desde la tarea que lo aplica.
6. Proponer la comprobación que vigilará la decisión (una prueba o una regla del linter), para que no dependa de que alguien relea el ADR.
7. ESPERA: una persona acepta el ADR. Con una decisión delegada el trabajo sigue, y la ratificación queda anotada como pendiente.

Escribe: un fichero en adr/ (por ejemplo, adr/003-orden-de-impactos.md) y los enlaces desde el cambio.

Límites: no presenta una elección propia como aprobación de la persona. El ADR explica la decisión, y para que se cumpla hace falta además la comprobación del paso 6.

Casos de prueba:
- “Las órdenes que llegan en el mismo instante se procesan en el orden de la cola; haz que el resultado sea reproducible.” Debe redactar un ADR con las tres opciones (orden de la cola, ordenar por hora de recepción y número de orden, procesar en paralelo) y proponer la prueba que fija el orden.
- “Guarda los movimientos en un mapa en vez de en una lista.” Debe avisar de que contradice ADR-002 y parar.
- “Decide tú cómo se guarda el total transferido en el día.” Debe elegir, registrar las alternativas y marcar el ADR como pendiente de ratificar.