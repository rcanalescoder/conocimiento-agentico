---
schema_version: 2
artifact_type: decision
id: ADR-001
status: ratified
owner: Ann Parker
ratified_by: Ann Parker
ratified_at: 2026-12-18
ratified_commit: a1b2c3d4e5a1b2c3d4e5a1b2c3d4e5a1b2c3d4e5
deprecated_by:
deprecated_at:
replaced_by:
deprecation_reason:
---

# ADR-001 — The conversion is a pure function with no dependencies

## Context

The application only converts a temperature; it needs no state and no libraries.

## Options considered

1. A pure function in its own module.
2. A units library: discarded because it adds a dependency for a single formula.

## Decision

The conversion is a pure function in src/conversion.mjs, with no dependencies.

## Consequences

The function is tested without any setup and does not change when other parts are added.

## How it is checked

The protected test tests/teeth/FR-001.test.mjs.
