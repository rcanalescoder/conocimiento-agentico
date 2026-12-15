---
name: seguridad
description: Repasar un cambio con el catálogo de riesgos de seguridad que ha elegido el proyecto y dejar cada riesgo que aplique convertido en un requisito con su prueba. Usar cuando los requisitos del cambio estén redactados y siempre que el cambio toque datos de personas, entradas que llegan de fuera, permisos o dependencias.
---

Versión: 1.1

No usar cuando: el proyecto todavía no ha elegido catálogo (primero se decide y se anota en docs/seguridad.md) o el cambio no toca el comportamiento ni las dependencias.

Lee: deltas.md del cambio, docs/seguridad.md, docs/constitucion.md y el código de la capacidad afectada.

Proceso:
1. Abrir docs/seguridad.md y comprobar qué catálogo sigue el proyecto: OWASP Top 10 o un nivel de ASVS, con su edición.
2. Recorrer las categorías una a una y comprobar cuáles aplican al cambio. Anotar el motivo concreto de cada descarte. Si falta información para decidir sobre una categoría, dejarla pendiente e indicar qué falta comprobar.
3. Para cada categoría que aplica, describir un caso de abuso: qué intentaría alguien que quiere hacer daño, con qué entrada y qué debería ocurrir.
4. Convertir cada caso de abuso en un requisito con identificador y en un caso con su resultado esperado, igual que los demás requisitos del cambio.
5. Comprobar que la CI ejecuta el análisis estático con reglas de seguridad, la revisión de dependencias y la búsqueda de secretos. Si falta alguno, anotarlo como tarea del cambio.
6. Revisar los hallazgos abiertos de esas herramientas con la política de docs/seguridad.md: cuáles bloquean, cuáles se aceptan como excepción, con fecha y responsable, y cuáles son falsos positivos ya revisados.
7. ESPERA: la persona decide qué excepciones acepta. El agente no acepta ninguna por su cuenta.

Escribe: los requisitos de seguridad en deltas.md, sus casos en cases/ y la fila del cambio en docs/seguridad.md.

Límites: no sustituye a una auditoría ni a una prueba de intrusión. No da una categoría por cubierta sin un requisito y una prueba. No cambia la política de gravedad.

Casos de prueba:
- “El formulario de transferencias guarda el concepto que escribe el cliente.” Debe proponer el caso de un concepto que contiene marcas de HTML y exigir que se muestre como texto.
- “El cálculo del límite diario no lee datos de fuera ni añade dependencias.” Debe revisar el catálogo categoría por categoría y justificar cada descarte. Si detecta un riesgo aplicable, debe convertirlo en un requisito con su prueba. Si le faltan datos para decidir, debe indicar qué queda por comprobar.