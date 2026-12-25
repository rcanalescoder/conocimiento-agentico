---
schema_version: 2
artifact_type: requirement
id: <FR-NNN | NFR-NNN | SEC-NNN>
status: <proposed | ratified | deprecated>
version: <number>
owner: <person>
capability: <text>
uses_terms:
  - <term identifier>
watched_values:
  - <mapa>
relations:
  derives_from:
    - <INT-NNNN>
  decided_by:
    - <ADR-NNN>
  implemented_by:
    - <path>
test_exemption:
ratified_by: <person, or empty>
ratified_at: <YYYY-MM-DD, or empty>
ratified_commit: <40-character commit hash, or empty>
deprecated_by: <person, or empty>
deprecated_at: <YYYY-MM-DD, or empty>
replaced_by: <FR-NNN | NFR-NNN | SEC-NNN | none, or empty>
deprecation_reason: <text, or empty>
---

# <id> — <title>

When <trigger>, the system SHALL <observable response>.

## Open questions

<content, or leave empty>
