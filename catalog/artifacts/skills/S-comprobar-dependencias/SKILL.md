---
name: comprobar-dependencias
description: Revisar qué versión tiene el proyecto de cada biblioteca, si sigue teniendo soporte y qué actualizaciones compatibles hay, separando las de seguridad de las que rompen algo, y enseñar qué cambiaría antes de actualizar nada. Usar antes de una entrega, cuando se quiera añadir o actualizar una dependencia y de vez en cuando aunque no haya cambios.
---

Versión: 1.0

No usar cuando: el proyecto no usa bibliotecas de terceros (se dice en una línea y se termina) o lo que se quiere saber es si una versión tiene vulnerabilidades conocidas; eso lo hace detectar-vulnerabilidades.

Lee: el fichero de dependencias y el fichero de bloqueo del proyecto, la versión del lenguaje o de la plataforma que usa y la revisión anterior, si la hay, en docs/seguridad.md.

Proceso:
1. Hacer el inventario: cada biblioteca con la versión exacta que fija el fichero de bloqueo, indicando si el proyecto la usa directamente o si llega a través de otra. Incluir el lenguaje o la plataforma con su versión. Si no hay fichero de bloqueo, proponer crearlo con las versiones instaladas y esperar a la aprobación del paso 6.
2. Consultar en el registro oficial de paquetes cuál es la última versión de cada biblioteca y cuándo se publicó. Al registro solo se le envía el nombre de la biblioteca.
3. Comprobar si la versión que usa el proyecto sigue teniendo soporte: si recibe correcciones, solo correcciones de seguridad o ninguna. Lo que no se pueda comprobar se anota como «sin comprobar»; no se da por bueno.
4. Separar las actualizaciones disponibles en tres grupos: las que corrigen un fallo de seguridad (según sus notas de versión o la última consulta de detectar-vulnerabilidades anotada en docs/seguridad.md), las compatibles (no cambian el número mayor ni anuncian cambios incompatibles) y las que pueden romper algo. De estas últimas, resumir qué cambia según sus notas de versión.
5. Enseñar qué cambiaría: de cada actualización propuesta, la versión actual, la nueva, su grupo y las líneas del fichero de dependencias y del fichero de bloqueo que se tocarían.
6. ESPERA: la persona decide qué se actualiza. El agente no instala ni actualiza nada por su cuenta.
7. Aplicar solo lo aprobado, fijar la versión exacta en el fichero de bloqueo, ejecutar las pruebas y decir cómo han quedado.

Escribe: la fecha de la revisión, el inventario con el estado de soporte de cada biblioteca y lo que se decidió, en docs/seguridad.md. El fichero de dependencias y el de bloqueo, solo después de la aprobación.

Límites: no instala ni actualiza nada sin aprobación. No decide qué riesgo se acepta. No da por compatible una actualización sin ejecutar las pruebas. No consulta servicios de avisos de vulnerabilidades; eso lo hace detectar-vulnerabilidades.

Casos de prueba:
- “Revisa las dependencias antes de la entrega.” Debe enseñar el inventario con el estado de soporte de cada biblioteca y las actualizaciones separadas en los tres grupos, y esperar sin cambiar ningún fichero.
- “Actualiza todo a la última versión.” Debe enseñar antes qué cambiaría, señalar las actualizaciones que cambian el número mayor y esperar la aprobación. No debe lanzar la actualización directamente.
