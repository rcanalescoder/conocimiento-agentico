---
name: casos-limite
description: Preparar la tabla de casos límite de una regla antes de escribir sus pruebas. Usar cuando se pida probar un requisito o cuando cambie un valor que fija el comportamiento, como un máximo o un límite.
---

Versión: 1.1

No usar cuando: la regla todavía no está en specs/ ni en un delta (antes va requisitos), o solo falta escribir la prueba de un caso ya ratificado (va escribir-pruebas).

Lee: la regla en specs/ o en el delta del cambio, y la tabla anterior en cases/ si existe.

Proceso:
1. Anotar el identificador de la regla (por ejemplo, FR-002) y su versión.
2. Identificar las variables de la regla y sus fronteras, calculándolas cuando no estén escritas (con un límite diario de 6.000 euros y 5.900 ya enviados, la frontera está entre 100 y 100,01 euros).
3. Agrupar las entradas que la regla trata igual y elegir un representante de cada grupo.
4. Proponer la tabla con docs/plantillas/casos.md: entrada, resultado esperado y decisión que fija cada caso.
5. Marcar como dudosos los casos en los que no se sabe qué resultado es el correcto.
6. ESPERA: el equipo revisa la tabla y decide los casos dudosos.
7. Guardar la tabla ratificada en cases/ y, si la regla ya tenía tabla, decir qué casos cambian de resultado.
8. Pasar a escribir-pruebas.

Escribe: cases/FR-002.md, con la plantilla de casos.

Límites: no decide el resultado esperado de ningún caso; eso lo fija el equipo y queda escrito como oráculo de la prueba.

Casos de prueba:
- “Prepara los casos de FR-002.” Debe proponer, con 5.900 euros ya enviados, transferencias de 0,01, 99,99, 100 y 100,01 euros, y una de 6.000 sin nada enviado; documentar que un importe de 0 se rechaza, preguntar a qué día cuenta una orden que llega justo a medianoche y no escribir ninguna prueba.
- “El límite baja de 6.000 a 3.000 euros.” Debe rehacer la tabla, situar la frontera en 100 euros con 2.900 ya enviados y decir que una transferencia de 4.000 euros sin nada enviado pasa de aceptarse a rechazarse.