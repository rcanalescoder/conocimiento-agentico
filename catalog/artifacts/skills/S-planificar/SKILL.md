---
name: planificar
description: Escribir el plan de un cambio, contrastarlo con la constitución y dividirlo en tareas pequeñas que anotan los requisitos que cubren. Usar cuando los deltas del cambio estén ratificados y antes de la primera edición de código.
---

Versión: 1.1

No usar cuando: los deltas no están ratificados (antes va proponer-cambio) o el cambio no toca el comportamiento.

Lee: deltas.md y propuesta.md del cambio, docs/constitucion.md, adr/, las entradas de docs/aprendizajes.md sobre la capacidad afectada y su código.

Proceso:
1. Escribir plan.md con los componentes y los datos que cambian, el tratamiento de errores y la estrategia de pruebas.
2. Si al diseñar falta un requisito o hace falta cambiar uno ratificado, parar y volver a proponer-cambio. Retomar el plan cuando la persona con autoridad ratifique los deltas revisados.
3. Repasar cada principio de docs/constitucion.md y decir si el plan lo cumple. Si alguno se incumple, explicar por qué hace falta y qué alternativa más sencilla se ha descartado.
4. Enlazar los ADR que el plan aplica; si hace falta uno nuevo, usar decisiones.
5. Dividir el plan en tareas.md como una lista de casillas. De cada tarea se anota qué se verá cuando esté hecha, qué requisitos cubre, qué ficheros toca y cómo se comprueba.
6. Dejar fuera de la lista lo que no consista en escribir o probar código.
7. ESPERA: una persona aprueba el plan y, si lo hay, el incumplimiento de un principio.
8. Durante la implementación, hacer las tareas por orden y marcar cada una al terminarla. Si una obliga a cambiar un requisito, parar y seguir el paso 2. Con el delta ratificado de nuevo, actualizar el plan y las tareas y presentar el plan a revisión antes de seguir.
9. Si una tarea se delega a un subagente, darle esos mismos datos, lo que queda fuera y un tope de llamadas.

Escribe: plan.md y tareas.md en la carpeta del cambio. No se borran al terminar.

Límites: un plan aprobado no es una especificación ratificada. Para cambiar un delta ratificado se vuelve a proponer-cambio. Si hace falta modificar docs/constitucion.md, se para y lo decide una persona.

Casos de prueba:
- “Planifica el límite diario.” Debe proponer tareas como “calcular lo que queda disponible en el día (FR-001, FR-002)” y “contar una sola vez una orden repetida (FR-003)”, cada una con su prueba.
- Un plan que añade una biblioteca. Debe avisar de que el proyecto no admite dependencias nuevas sin un ADR y esperar.
- Una tarea que exige cambiar el límite de 6.000 euros. Debe parar, volver a proponer-cambio y esperar una nueva ratificación del delta antes de retomar el plan.