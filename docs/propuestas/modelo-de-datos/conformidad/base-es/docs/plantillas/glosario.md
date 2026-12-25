---
schema_version: 2
artifact_type: glossary
owner: <persona>
ratified_by: <persona, o vacío>
ratified_at: <AAAA-MM-DD, o vacío>
ratified_commit: <hash de commit de 40 caracteres, o vacío>
---

# Glosario

Palabras del negocio de esta aplicación, una fila por término. Los requisitos, los casos, las pruebas y el código usan estos mismos nombres. Si aparece un sinónimo, una palabra de «No usar» o un término sin definir, el agente avisa y pregunta; no elige. Las palabras del método (requisito, caso, ratificar…) están en docs/metodo.md, no aquí.

Cada sección es un contexto. Un proyecto pequeño tiene uno solo. Un término que viene del vocabulario compartido de la organización lleva en «Identificador» su cita, `contexto:nombreFijo`, y en «Significado» la revisión de ese vocabulario, sin copiar la definición.

## general

| Término | Identificador | Significado | Nombre en el código | Sinónimos | No usar | Estado | Responsable |
|---|---|---|---|---|---|---|---|
| <texto> | <identificador de término> | <texto> | <texto, o vacío> | <texto, o vacío> | <texto, o vacío> | <proposed / ratified / deprecated> | <persona> |
