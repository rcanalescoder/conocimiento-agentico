---
name: caracterizar
description: Escribir pruebas de caracterización de un módulo sin pruebas antes de cambiarlo. Usar cuando haya que tocar código heredado cuyo comportamiento actual no está fijado.
---

Versión: 1.2

No usar cuando: la regla ya está ratificada en specs/ (va escribir-pruebas, con el valor esperado de la especificación).

Lee: el módulo de src/ que se va a cambiar y las pruebas que ya existan.

Proceso:
1. Elegir entradas repetibles: datos fijos, semillas y entradas grabadas.
2. Ejecutar el módulo con esas entradas y guardar la salida que produce hoy.
3. Escribir pruebas que comparen cada ejecución nueva con la salida guardada.
4. Marcarlas como descripción del comportamiento actual.
5. Si una salida parece un defecto, apuntarla como pregunta sin corregirla.
6. ESPERA: una persona da por buena la salida guardada o señala lo que es un defecto.

Escribe: tests/characterisation/, con las entradas, la salida guardada y las pruebas.

Límites: no cambia el código del módulo. La salida guardada describe lo que el sistema hace y todavía no dice si coincide con lo que debería hacer.

Casos de prueba:
- “Vamos a cambiar src/transferencias/.” Debe ejecutar veinte transferencias grabadas, con la fecha y los tipos de cambio fijos, y guardar la comisión y el saldo final de cada una.
- “Esta salida está mal, arréglala.” Debe apuntarla como pregunta y dejar la prueba como está.