---
name: documentar
description: Poner al día la documentación del proyecto para tres lectores (quien usa el programa, quien lo mantiene y quien decide sin entrar en el detalle técnico) a partir de lo que el cambio ha hecho de verdad. Usar cuando contrastar no encuentre huecos y antes de escribir la nota de cierre.
---

Versión: 1.0

No usar cuando: quedan tareas abiertas o pruebas en rojo, o el cambio no altera nada que vea un usuario ni nada que necesite saber quien mantiene el sistema; en ese caso el motivo va en una línea Sin-documentación del commit.

Lee: el diff del cambio, propuesta.md y deltas.md, la salida de las pruebas y docs/manual/.

Proceso:
1. Decir a cuál de los tres lectores afecta el cambio y qué necesita saber cada uno.
2. Actualizar docs/manual/guia-de-uso.md para quien usa el programa: qué puede hacer ahora y cómo, con un ejemplo que se pueda repetir.
3. Actualizar docs/manual/mantenimiento.md para quien mantiene el sistema: qué módulos toca el cambio, cómo se configura, cómo se prueba y qué mirar si falla.
4. Actualizar docs/manual/resumen.md para quien decide: qué ofrece ahora el producto, a quién le sirve y qué límites tiene, sin identificadores ni nombres de fichero.
5. Comprobar cada afirmación con el programa o con una prueba. Lo que no se pueda comprobar no se escribe.
6. ESPERA: una persona lee la parte de usuario como si no conociera el cambio y dice qué no ha entendido.

Escribe: docs/manual/, en el mismo commit o en la misma rama que el código.

Límites: no copia la especificación ni las notas de trabajo. No documenta lo que el cambio no ha construido. No decide que un cambio no necesita documentación; lo propone con su motivo y lo acepta quien revisa.

Casos de prueba:
- “Documenta el límite diario.” Debe explicar en la guía de uso qué pasa cuando una transferencia supera el límite, con un ejemplo de un día de operaciones, y dejar para mantenimiento dónde se cambia el límite.
- “Documenta un refactor que no cambia nada visible.” Debe proponer la línea Sin-documentación con su motivo y no tocar la guía de uso.
