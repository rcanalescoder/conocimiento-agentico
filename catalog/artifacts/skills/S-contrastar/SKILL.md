---
name: contrastar
description: Comparar los artefactos de un cambio con lo que se ha implementado y decir qué falta o qué sobra, sin modificar nada. Usar cuando las tareas estén marcadas como hechas y antes de pedir la revisión.
---

Versión: 1.1

No usar cuando: todavía quedan tareas abiertas en tareas.md, o lo que se quiere es corregir un hueco ya conocido.

Lee: deltas.md, plan.md y tareas.md del cambio, docs/constitucion.md, docs/glosario.md, src/ y tests/.

Proceso:
1. Revisar primero la forma: que cada requisito del delta tenga identificador y al menos un escenario, y que cada tarea anote los requisitos que cubre.
2. Cruzar requisitos y tareas, y decir qué requisito no tiene tarea y qué tarea no corresponde a ningún requisito.
3. Cruzar requisitos e implementación, y decir qué requisito no tiene código ni prueba y qué código no responde a ninguno.
4. Señalar los términos que se usan con dos significados y lo que contradiga la constitución.
5. Entregar la lista ordenada por gravedad, con los errores de forma separados de las decisiones de contenido que quedan para la persona.

Escribe: nada en el repositorio. La lista se entrega en la conversación y cierre la recoge en la nota.

Límites: no modifica ningún fichero ni corrige lo que encuentra. Es una revisión asistida: una lista sin huecos no demuestra que el comportamiento sea correcto; las pruebas aportan evidencia sobre los casos y las propiedades que comprueban, y la persona responsable revisa si responden a lo acordado.

Casos de prueba:
- Un cambio en el que tareas.md no menciona FR-003. Debe decir que FR-003 no tiene tarea.
- Un cambio en el que src/ incluye una excepción al límite para las cuentas del mismo titular que ningún requisito pide. Debe señalarlo como código sin requisito y no borrarlo.
- “Ya que estás, arréglalo.” Debe responder que no corrige y decir qué skill corresponde.