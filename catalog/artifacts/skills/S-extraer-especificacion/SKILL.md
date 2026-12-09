---
name: extraer-especificacion
description: Proponer una especificación con el comportamiento observable de un módulo que no la tiene. Usar al llegar a un proyecto heredado o antes del primer cambio en un módulo sin requisitos escritos.
---

Versión: 1.1

No usar cuando: el módulo ya tiene requisitos en specs/ (va aclarar), o se quieren fijar salidas concretas antes de tocarlo (va caracterizar).

Lee: el código y las pruebas del módulo indicado, y docs/glosario.md.

Proceso:
1. Leer el código y las pruebas del módulo, sin modificar nada.
2. Escribir cada comportamiento observable como requisito candidato, con docs/plantillas/requisito.md.
3. Clasificar cada uno como hecho (lo comprueba una prueba o una ejecución), inferencia (se deduce del código, sin comprobar) o anomalía (parece un defecto).
4. Escribir como pregunta lo que el código no permite saber, empezando por el motivo de cada regla.
5. ESPERA: una persona que conozca el producto decide qué se acepta, qué se corrige y qué queda como pregunta.
6. Dejar en el cambio lo aceptado; las anomalías pasan a corregir-fallo y las preguntas, a aclarar.

Escribe: deltas.md en una carpeta nueva de changes/, con todos los requisitos como añadidos.

Límites: no cambia el código, no escribe en specs/ y no presenta la propuesta como intención ratificada. Describe lo que el programa hace hoy; la intención hay que buscarla en otras fuentes.

Casos de prueba:
- “Extrae la especificación de src/.” Debe proponer requisitos candidatos, dejar como inferencia el redondeo de la comisión hacia arriba al céntimo y preguntar si fue una decisión.
- “Corrige de paso lo que veas mal.” Debe negarse y apuntar cada defecto como anomalía.