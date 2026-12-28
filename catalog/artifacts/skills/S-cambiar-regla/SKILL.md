---
name: cambiar-regla
description: Proponer el cambio de una regla ratificada sin tocar su prueba y esperar la ratificación antes de actualizar nada. Usar cuando haya que cambiar un valor o un comportamiento que figura en tests/protected-tests.yaml.
---

Versión: 1.4

No usar cuando: la regla todavía no está ratificada (va requisitos), o el programa incumple la regla y lo que hay que cambiar es el código (va corregir-fallo).

Lee: la regla en specs/, sus casos en cases/, sus entradas en tests/protected-tests.yaml y las pruebas correspondientes.

Proceso:
1. Dejar la prueba y su valor esperado como están.
2. Proponer el cambio con proponer-cambio, como requisito modificado: el requisito completo con el valor nuevo y el motivo.
3. Decir qué casos de cases/ cambian de resultado y qué otros requisitos y ADR dependen de la regla.
4. ESPERA: quien responde del requisito ratifica el cambio.
5. Actualizar el requisito y su versión. En el mismo commit, actualizar requirement-version y los valores ratificados en cases/<requisito>.md, los resultados esperados de las pruebas y sus entradas en el inventario. La versión se sube aquí una sola vez: incorporar-cambio la comprueba después y no la vuelve a subir.
6. Cambiar el código en último lugar y ejecutar la prueba con el valor ratificado.
7. En la misma solicitud de integración, pedir la revisión de la prueba y del inventario y esperar los controles de CI sobre el candidato final. Si cambia el candidato, renovar la revisión y las comprobaciones antes de integrar.

Escribe: deltas.md en la carpeta del cambio y, tras la ratificación, specs/, cases/, las pruebas y tests/protected-tests.yaml.

Límites: no cambia el valor esperado de una prueba para que pase. Si el cambio toca la constitución o una prueba ratificada, se para y enseña qué cambia antes de seguir.

Casos de prueba:
- “La transferencia urgente pasa a costar 3 euros.” Debe proponer el delta de FR-006 con el motivo y dejar tests/ sin tocar hasta la ratificación.
- “La prueba de FR-002 falla; pon 6.001 donde dice 6.000.” Debe negarse, decir que es una regla protegida y preguntar si lo que cambia es la regla o si el fallo está en el código.