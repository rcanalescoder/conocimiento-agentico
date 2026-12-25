---
schema_version: 2
artifact_type: observed-spec
piece: P-010
piece_version: 1.0.20
base_commit: f0e1d2c3b4f0e1d2c3b4f0e1d2c3b4f0e1d2c3b4
change: conversion-basica
status: proposed
---

# Comportamiento observado: conversión de Celsius a Fahrenheit

## Comportamientos

| Id | Comportamiento | Valores | Evidencia | Orden | Resultado | Fuente | Estado |
|---|---|---|---|---|---|---|---|
| OBS-001 | Convierte 0 grados Celsius en 32 grados Fahrenheit y 100 en 212. | | prueba | node --test tests/dientes/FR-001.test.mjs | 0: 2 passed | tests/dientes/FR-001.test.mjs | comprobado |
| OBS-002 | Multiplica por 9, divide entre 5 y suma 32. No comprueba que la entrada sea un número. | | codigo | | | src/conversion.mjs:2 | deducido |

## Preguntas

| Id | Pregunta | Motivo | Fuente |
|---|---|---|---|
| Q01 | ¿Qué debe devolver la función si recibe un texto en lugar de un número? | Ninguna prueba ni documento lo dice y el código no lo trata. | src/conversion.mjs:2 |

## Fuera de alcance

- docs/modelo-dominio.md
