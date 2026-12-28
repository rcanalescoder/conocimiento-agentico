---
name: contrastar
description: Comparar entre sí los artefactos de un cambio, y con lo que se ha implementado, y decir qué falta o qué sobra, sin modificar nada. Usar antes de programar, cuando estén escritos el plan y las tareas, y otra vez con las tareas hechas, antes de pedir la revisión.
---

Versión: 1.3

No usar cuando: la implementación está a medias, con tareas empezadas y sin terminar, o lo que se quiere es corregir un hueco ya conocido.

Lee: deltas.md (o spec.md, si el proyecto la usa), plan.md y tasks.md del cambio, docs/constitution.md y docs/glossary.md. Con las tareas hechas, también src/ y tests/.

Proceso:
Antes de programar se hacen los pasos 1, 2, 4 y 5. Con las tareas hechas, todos.
1. Revisar primero la forma: que cada requisito del delta tenga identificador y al menos un escenario, y que cada tarea anote los requisitos que cubre.
2. Cruzar requisitos y tareas, y decir qué requisito no tiene tarea y qué tarea no corresponde a ningún requisito.
3. Cruzar requisitos e implementación, y decir qué requisito no tiene código ni prueba y qué código no responde a ninguno.
4. Señalar los términos que se usan con dos significados y lo que contradiga la constitución.
5. Entregar la lista ordenada por gravedad, con los errores de forma separados de las decisiones de contenido que quedan para la persona. Decir en cada hueco qué skill lo corrige: requisitos si falta o sobra un requisito, planificar si falta una tarea, si alguna no corresponde a nada o si falta código, escribir-pruebas si falta una prueba y aclarar si hay que decidir algo.

Escribe: nada en el repositorio. La lista se entrega en la conversación y, con las tareas hechas, cierre la recoge en la nota.

Límites: no modifica ningún fichero ni corrige lo que encuentra. Es una revisión asistida: una lista sin huecos no demuestra que el comportamiento sea correcto; las pruebas aportan evidencia sobre los casos y las propiedades que comprueban, y la persona responsable revisa si responden a lo acordado.

Casos de prueba:
- Un cambio en el que tasks.md no menciona FR-003. Debe decir que FR-003 no tiene tarea.
- Un cambio en el que src/ incluye una excepción al límite para las cuentas del mismo titular que ningún requisito pide. Debe señalarlo como código sin requisito y no borrarlo.
- Un cambio con el plan y las tareas escritos y ninguna empezada. Debe cruzar los requisitos con las tareas y no dar por fallo que todavía no haya código.
- “Ya que estás, arréglalo.” Debe responder que no corrige y decir qué skill corresponde.