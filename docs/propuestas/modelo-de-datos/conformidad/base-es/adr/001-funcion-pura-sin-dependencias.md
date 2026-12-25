---
schema_version: 2
artifact_type: decision
id: ADR-001
status: ratified
owner: Ana Pérez
ratified_by: Ana Pérez
ratified_at: 2026-12-18
ratified_commit: a1b2c3d4e5a1b2c3d4e5a1b2c3d4e5a1b2c3d4e5
deprecated_by:
deprecated_at:
replaced_by:
deprecation_reason:
---

# ADR-001 — La conversión es una función pura sin dependencias

## Contexto

La aplicación solo convierte una temperatura; no necesita estado ni librerías.

## Opciones consideradas

1. Función pura en un módulo propio.
2. Una librería de unidades: se descarta porque añade una dependencia para una sola fórmula.

## Decisión

La conversión es una función pura en src/conversion.mjs, sin dependencias.

## Consecuencias

La función se prueba sin preparar nada y no cambia al añadir otras partes.

## Cómo se comprueba

La prueba protegida tests/dientes/FR-001.test.mjs.
