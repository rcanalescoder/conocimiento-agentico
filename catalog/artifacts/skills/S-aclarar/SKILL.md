---
name: aclarar
description: Encontrar lo que una petición o una especificación deja sin decidir, preguntarlo todo junto con una recomendación y anotar lo que se decida, antes de planificar. Usar cuando llegue una funcionalidad nueva o cuando un requisito lleve la marca [NECESITA ACLARACIÓN].
---

Versión: 1.5

No usar cuando: la duda es el resultado esperado de un caso concreto (va casos-limite) o la regla ya está ratificada y se quiere cambiar (va cambiar-regla).

Lee: la petición o la intención del cambio, specs/ y el código de la capacidad afectada.

Proceso:
Antes de preguntar: conserva la petición original y su procedencia. Identifica a quien usa el resultado y a quien puede ratificar la regla. Si desconoces el trabajo real, pide un ejemplo reciente o que te enseñen qué ocurre hoy. Si dos fuentes discrepan, registra ambas y lleva la decisión a quien corresponda.
1. Decir qué reglas existen ya sobre esa capacidad, con su identificador.
2. Enumerar las decisiones que la especificación no resuelve al combinar lo nuevo con esas reglas: los límites, los casos que ocurren a la vez y el orden en que se aplican.
3. Para cada una, decir qué haría el código si no se decide nada y qué alternativas hay.
4. Ordenar las preguntas por lo que cambian el resultado esperado o el alcance, con las que más pesan delante, y numerarlas. Con cada una, recomendar la opción más razonable y explicar por qué, salvo que la persona haya pedido las preguntas sin sugerencias; si hay varias respuestas plausibles, mostrar con un ejemplo qué cambia al elegir cada una.
5. Hacer todas las preguntas juntas, en un solo mensaje. Decir también a quién corresponde contestar las que la persona no pueda resolver.
6. Mientras llega la respuesta, avanzar solo en lo que no dependa de ninguna pregunta y decir qué queda parado por cada una.
7. ESPERA: la persona contesta al conjunto, a todas o a una parte. La recomendación no cuenta como respuesta.
8. Anotar cada respuesta, con su fecha, en el apartado «Aclaraciones» de changes/<cambio>/proposal.md, y junto al requisito al que afecta si ya existe. Si el proyecto guarda las aclaraciones en otro sitio, usar ese.
9. Dejar las que sigan abiertas con la marca [NECESITA ACLARACIÓN] y la pregunta concreta.

Escribe: el apartado de aclaraciones del cambio y las marcas de lo que sigue abierto. No crea ni modifica ningún otro fichero.

Límites: recomienda, pero no decide por la persona ni escribe código que dependa de una pregunta abierta. Una respuesta anotada todavía no es un requisito ratificado.

Casos de prueba:
- “Añade un límite diario a las transferencias.” Debe preguntar en un solo mensaje si la comisión cuenta para el límite, qué pasa con una transferencia programada que lo supera y cuántas veces cuenta una orden que llega dos veces por un reintento, con una recomendación en cada una y sin tocar src/.
- “Lee el módulo de transferencias y dime qué opciones ves para el cambio.” Debe responder en la conversación, sin crear ni modificar ficheros.