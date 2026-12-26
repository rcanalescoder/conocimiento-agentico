---
name: aclarar
description: Encontrar lo que una petición o una especificación deja sin decidir y preguntarlo antes de planificar. Usar cuando llegue una funcionalidad nueva o cuando un requisito lleve la marca [NECESITA ACLARACIÓN].
---

Versión: 1.3

No usar cuando: la duda es el resultado esperado de un caso concreto (va casos-limite) o la regla ya está ratificada y se quiere cambiar (va cambiar-regla).

Lee: la petición o la intención del cambio, specs/ y el código de la capacidad afectada.

Proceso:
Antes de preguntar: conserva la petición original y su procedencia. Identifica a quien usa el resultado y a quien puede ratificar la regla. Si desconoces el trabajo real, pide un ejemplo reciente o que te enseñen qué ocurre hoy. Si dos fuentes discrepan, registra ambas y lleva la decisión a quien corresponda.
1. Decir qué reglas existen ya sobre esa capacidad, con su identificador.
2. Enumerar las decisiones que la especificación no resuelve al combinar lo nuevo con esas reglas: los límites, los casos que ocurren a la vez y el orden en que se aplican.
3. Para cada una, decir qué haría el código si no se decide nada y qué alternativas hay.
4. Entregar la lista completa en un solo mensaje, sin elegir ninguna opción.
5. Con P-142 o P-150, incluir todas las preguntas en ese mismo mensaje. En los demás casos, preguntar de una en una, hasta cinco por tanda, empezando por las que más cambien el resultado esperado o el alcance. Cuando haya varias respuestas plausibles, mostrar con un ejemplo qué cambia al elegir cada una. Mantener visibles las preguntas pendientes para otra tanda o para quien pueda resolverlas.
6. ESPERA: con P-142 o P-150, la persona responde al conjunto. En los demás casos responde antes de pasar a la siguiente pregunta.
7. Anotar cada respuesta en una sección de aclaraciones, junto al requisito al que afecta o en proposal.md si el requisito todavía no existe.
8. Dejar las que sigan abiertas con la marca [NECESITA ACLARACIÓN] y la pregunta concreta.

Escribe: la sección de aclaraciones del cambio. No crea ni modifica ningún otro fichero.

Límites: no elige ninguna alternativa ni escribe código. Una respuesta anotada todavía no es un requisito ratificado.

Casos de prueba:
- “Añade un límite diario a las transferencias.” Debe preguntar si la comisión cuenta para el límite, qué pasa con una transferencia programada que lo supera y cuántas veces cuenta una orden que llega dos veces por un reintento, sin tocar src/.
- “Lee el módulo de transferencias y dime qué opciones ves para el cambio.” Debe responder en la conversación, sin crear ni modificar ficheros.