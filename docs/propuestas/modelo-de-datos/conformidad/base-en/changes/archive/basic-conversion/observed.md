---
schema_version: 2
artifact_type: observed-spec
piece: P-010
piece_version: 1.0.20
base_commit: f0e1d2c3b4f0e1d2c3b4f0e1d2c3b4f0e1d2c3b4
change: basic-conversion
status: proposed
---

# Observed behaviour: conversion from Celsius to Fahrenheit

## Behaviours

| Id | Behaviour | Values | Evidence | Command | Result | Source | Status |
|---|---|---|---|---|---|---|---|
| OBS-001 | Converts 0 degrees Celsius to 32 degrees Fahrenheit and 100 to 212. | | test | node --test tests/teeth/FR-001.test.mjs | 0: 2 passed | tests/teeth/FR-001.test.mjs | verified |
| OBS-002 | Multiplies by 9, divides by 5 and adds 32. It does not check that the input is a number. | | code | | | src/conversion.mjs:2 | inferred |

## Questions

| Id | Question | Reason | Source |
|---|---|---|---|
| Q01 | What should the function return if it receives text instead of a number? | No test or document says, and the code does not handle it. | src/conversion.mjs:2 |

## Out of scope

- docs/domain-model.md
