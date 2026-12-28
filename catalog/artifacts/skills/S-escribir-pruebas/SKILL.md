---
name: escribir-pruebas
description: Escribir o modificar pruebas siguiendo docs/testing-guide.md, con la prueba antes que el código. Usar cada vez que se toque tests/ y siempre después de casos-limite.
---

Versión: 1.4

No usar cuando: el caso todavía no tiene resultado esperado ratificado (antes va casos-limite) o la prueba vigila una regla del inventario (va diente; si lo que cambia es la regla, cambiar-regla).

Lee: docs/testing-guide.md, la tabla de cases/, los escenarios y el requisito.

Proceso:
1. Tomar el valor esperado de la tabla de cases/ o del requisito. Si ninguno lo da, preguntar; nunca se obtiene ejecutando el código.
2. Escribir una prueba por caso, que compruebe una sola cosa a través del comportamiento visible y cuyo nombre empiece por el identificador completo del caso (por ejemplo, FR-001-C01).
3. Sustituir por dobles solo el tiempo, el azar, la red, el disco y el dibujado en pantalla: stubs o fakes para controlar respuestas y mocks o spies para comprobar llamadas. La lógica que se prueba va con el código real.
4. Dejar al menos una prueba con los componentes reales por cada regla que se pruebe con dobles.
5. Para cada requisito EARS, proponer una propiedad que deba cumplirse con cualquier entrada válida.
6. ESPERA: la persona ratifica las propiedades antes de que se escriban sus pruebas.
7. Ejecutar la prueba y enseñar que falla por el motivo esperado. Si ya pasa, decir que el código lo resolvía, conservar la prueba y comprobar en una copia temporal que falla cuando se estropea lo que vigila.
8. Solo después, escribir el código y volver a ejecutar la batería completa.

Escribe: las pruebas en tests/ y las definiciones de paso de los escenarios.

Límites: no cambia un valor esperado para que la prueba pase, no deja pruebas sin aserción y no omite ni desactiva una prueba sin un motivo escrito.

Casos de prueba:
- “Prueba el caso de 100,01 euros con 5.900 ya enviados.” Debe esperar que se rechace, como dice cases/FR-002.md, y enseñar la prueba en rojo antes de tocar src/.
- “Prueba que una transferencia programada sale a las 9:00.” Debe usar un reloj falso y no esperar tiempo real.
- Una prueba que llama a ordenarTransferencia(500) y no comprueba el resultado. Debe señalarla y no darla por buena.