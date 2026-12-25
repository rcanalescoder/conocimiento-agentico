---
schema_version: 2
artifact_type: glossary
owner: <person>
ratified_by: <person, or empty>
ratified_at: <YYYY-MM-DD, or empty>
ratified_commit: <40-character commit hash, or empty>
---

# Glossary

Business words of this application, one row per term. Requirements, cases, tests and code use these same names. If a synonym, a word under “Avoid” or an undefined term appears, the agent warns and asks; it does not choose. The method words (requirement, case, ratify…) are in docs/method.md, not here.

Each section is a context. A small project has just one. A term that comes from the organisation’s shared vocabulary carries its citation, `context:fixedName`, under “Identifier”, and the revision of that vocabulary under “Meaning”, without copying the definition.

## general

| Term | Identifier | Meaning | Name in code | Synonyms | Avoid | Status | Owner |
|---|---|---|---|---|---|---|---|
| <text> | <term identifier> | <text> | <text, or empty> | <text, or empty> | <text, or empty> | <proposed / ratified / deprecated> | <person> |
