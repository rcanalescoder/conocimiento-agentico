---
schema_version: 3
artifact_type: glossary
owner: Ann Parker
ratified_by: Ann Parker
ratified_at: 2026-12-18
ratified_commit: a1b2c3d4e5a1b2c3d4e5a1b2c3d4e5a1b2c3d4e5
---

# Glossary

Business words of this application, one row per term. Requirements, cases, tests and code use these same names. If a synonym, a word under “Avoid” or an undefined term appears, the agent warns and asks; it does not choose. The method words (requirement, case, ratify…) are in docs/method.md, not here.

Each section is a context. A small project has just one. A term that comes from the organisation’s shared vocabulary carries its citation, `context:fixedName`, under “Identifier”, and the revision of that vocabulary under “Meaning”, without copying the definition.

## general

| Term | Identifier | Meaning | Name in code | Synonyms | Avoid | Status | Owner | Broader | Calculation | Unit |
|---|---|---|---|---|---|---|---|---|---|---|
| degree Celsius | degreeCelsius | Unit of temperature in which water freezes at 0 and boils at 100. | | | | ratified | Ann Parker | | | |
| temperature in Celsius | temperatureCelsius | Number that measures a temperature in degrees Celsius. | | | | ratified | Ann Parker | | | |
| temperature in Fahrenheit | temperatureFahrenheit | Number that measures the same temperature in degrees Fahrenheit. | | | | ratified | Ann Parker | | temperatureCelsius * 9 / 5 + 32 | |
