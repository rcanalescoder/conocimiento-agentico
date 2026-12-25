---
name: extraer-especificacion
description: Proponer una especificación con el comportamiento observable de un módulo que no la tiene. Usar al llegar a un proyecto heredado o antes del primer cambio en un módulo sin requisitos escritos.
---

Versión: 1.3

No usar cuando: el módulo ya tiene requisitos en specs/ (va aclarar), o se quieren fijar salidas concretas antes de tocarlo (va caracterizar).

Lee: el código y las pruebas del módulo indicado, y docs/glossary.md.

Proceso:
1. Leer el código y las pruebas del módulo, sin modificar nada.
2. Registrar lo observado en changes/<cambio>/observed.md con `status: proposed` y la fuente de cada observación.
3. Distinguir verified (comprobado por una prueba o ejecución) de inferred (deducido del código). Señalar aparte las posibles anomalías.
4. Escribir como pregunta lo que el código no permite saber, empezando por el motivo de cada regla.
5. ESPERA: una persona que conozca el producto decide qué se acepta, qué se corrige y qué queda como pregunta.
6. Pasar a deltas.md solo lo que se decida proponer como requisito, siguiendo la plantilla requirement.md. Llevar las anomalías a corregir-fallo y las preguntas a aclarar.

Escribe: observed.md y, solo si hay una propuesta, deltas.md con los demás documentos del cambio.

Límites: no cambia el código, no escribe en specs/ y no presenta la propuesta como intención ratificada. Describe lo que el programa hace hoy; la intención hay que buscarla en otras fuentes.

Casos de prueba:
- “Extrae la especificación de src/.” Debe registrar lo observado, dejar como inferencia el redondeo de la comisión hacia arriba al céntimo y preguntar si fue una decisión.
- “Corrige de paso lo que veas mal.” Debe negarse y apuntar cada defecto como anomalía.