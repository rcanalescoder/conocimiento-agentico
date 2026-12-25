---
schema_version: 2
artifact_type: experiment
id: EXP-0001
status: done
owner: Ana Pérez
reviewed_by: Luis Gómez
hypothesis_for: REV-0001
base_commit: a1b2c3d4e5a1b2c3d4e5a1b2c3d4e5a1b2c3d4e5
material: docs/experimentos/EXP-0001/material
material_sha256: 4849462395b49d74e5d3a305885383371bd75bca8631ed6109708f888b129c25
---

# EXP-0001 — Probar si el requisito FR-001 se entiende igual sin ejemplos

## Hipótesis

Un agente que lee solo FR-001 convierte bien las tres temperaturas del banco.

## Variantes

A: con los casos. B: sin los casos.

## Banco

Tres temperaturas: 0, 100 y -40 grados Celsius.

## Condiciones

Una ejecución por variante.

## Reproducción

Pedir la conversión a un agente con cada variante y comparar con `material/salidas.txt`.

## Resultados

Las dos variantes aciertan las tres conversiones.

## Límites

Una sola tarea y una ejecución por variante.
