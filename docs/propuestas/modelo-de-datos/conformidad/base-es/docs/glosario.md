---
schema_version: 3
artifact_type: glossary
owner: Ana Pérez
ratified_by: Ana Pérez
ratified_at: 2026-12-18
ratified_commit: a1b2c3d4e5a1b2c3d4e5a1b2c3d4e5a1b2c3d4e5
---

# Glosario

Palabras del negocio de esta aplicación, una fila por término. Los requisitos, los casos, las pruebas y el código usan estos mismos nombres. Si aparece un sinónimo, una palabra de «No usar» o un término sin definir, el agente avisa y pregunta; no elige. Las palabras del método (requisito, caso, ratificar…) están en docs/metodo.md, no aquí.

Cada sección es un contexto. Un proyecto pequeño tiene uno solo. Un término que viene del vocabulario compartido de la organización lleva en «Identificador» su cita, `contexto:nombreFijo`, y en «Significado» la revisión de ese vocabulario, sin copiar la definición.

## general

| Término | Identificador | Significado | Nombre en el código | Sinónimos | No usar | Estado | Responsable | Más amplio | Cálculo | Unidad |
|---|---|---|---|---|---|---|---|---|---|---|
| grado Celsius | gradoCelsius | Unidad de temperatura en la que el agua se congela a 0 y hierve a 100. | | | | ratified | Ana Pérez | | | |
| temperatura en Celsius | temperaturaCelsius | Número que mide una temperatura en grados Celsius. | | | | ratified | Ana Pérez | | | |
| temperatura en Fahrenheit | temperaturaFahrenheit | Número que mide la misma temperatura en grados Fahrenheit. | | | | ratified | Ana Pérez | | temperaturaCelsius * 9 / 5 + 32 | |
