---
schema_version: 2
artifact_type: requirement
id: <FR-NNN | NFR-NNN | SEC-NNN>
status: <proposed | ratified | deprecated>
version: <número>
owner: <persona>
capability: <texto>
uses_terms:
  - <identificador de término>
watched_values:
  - <mapa>
relations:
  derives_from:
    - <INT-NNNN>
  decided_by:
    - <ADR-NNN>
  implemented_by:
    - <ruta>
test_exemption:
ratified_by: <persona, o vacío>
ratified_at: <AAAA-MM-DD, o vacío>
ratified_commit: <hash de commit de 40 caracteres, o vacío>
deprecated_by: <persona, o vacío>
deprecated_at: <AAAA-MM-DD, o vacío>
replaced_by: <FR-NNN | NFR-NNN | SEC-NNN | none, o vacío>
deprecation_reason: <texto, o vacío>
---

# <id> — <título>

Cuando <disparador>, el sistema DEBERÁ <respuesta observable>.

## Preguntas abiertas

<contenido, o déjalo vacío>
