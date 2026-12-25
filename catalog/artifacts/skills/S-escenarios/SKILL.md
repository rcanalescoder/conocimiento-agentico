---
name: escenarios
description: Proponer escenarios con Dado, Cuando y Entonces para cada regla de un cambio y apuntar las preguntas que la especificación no responde. Usar cuando los requisitos estén redactados y antes de preparar los casos límite.
---

Versión: 1.4

No usar cuando: la regla todavía no tiene identificador (antes va requisitos) o lo que hace falta es la tabla de valores de frontera (va casos-limite).

Lee: deltas.md del cambio, docs/glossary.md, los casos de cases/ y los escenarios que ya haya en tests/.

Proceso:
1. Partir del escenario que acompaña a cada requisito en el delta y escribirlo como escenario de referencia: Dado prepara el estado, Cuando provoca el evento y Entonces describe el resultado observable.
2. Declarar el estado inicial completo (los datos de partida y los límites que se aplican).
3. Comprobar una sola cosa por escenario y escribir el resultado como lo ve el usuario, sin nombres del código.
4. Usar los términos del glosario y reutilizar los pasos que ya existan antes de crear otro que diga lo mismo.
5. Redactar los pasos sin depender de la pantalla (“Cuando se confirma la operación” en vez de “Cuando pulso Aceptar en la ventana de confirmación”).
6. Anotar junto al escenario las dudas abiertas, como “pendiente: ¿qué ocurre si llegan dos operaciones iguales seguidas?”.
7. ESPERA: las personas responsables revisan los escenarios, resuelven las dudas de significado y ratifican los que quieren conservar.

Escribe: si se usan escenarios, un fichero por capacidad en tests/*.feature. El modelo los conserva sin transformar. Empezar cada nombre de escenario por el identificador completo del caso (por ejemplo, FR-001-C01), que debe existir en cases/<requisito>.md.

Límites: no decide qué necesita el negocio. Las definiciones de paso son código de pruebas y se escriben con escribir-pruebas.

Casos de prueba:
- “Escenarios para FR-001.” Debe proponer “Dado que el cliente ha transferido hoy 1.000 euros y el límite diario es 6.000, Cuando ordena una transferencia de 500 euros, Entonces la transferencia se acepta y le quedan 4.500 euros disponibles para hoy”.
- Un borrador con “Entonces la lista pendingTransfers tiene longitud 1”. Debe reescribirlo como resultado observable.
- Un borrador con “Entonces la transferencia funciona bien”. Debe pedir el resultado concreto.