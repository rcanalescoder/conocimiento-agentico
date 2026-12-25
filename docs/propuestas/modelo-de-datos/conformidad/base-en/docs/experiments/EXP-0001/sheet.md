---
schema_version: 2
artifact_type: experiment
id: EXP-0001
status: done
owner: Ana Pérez
reviewed_by: Luis Gómez
hypothesis_for: REV-0001
base_commit: a1b2c3d4e5a1b2c3d4e5a1b2c3d4e5a1b2c3d4e5
material: docs/experiments/EXP-0001/material
material_sha256: bf5f817a97053e231442ed9f5f3639a19d780572ff834e729221d1ccaa9ea3a1
---

# EXP-0001 — Test whether requirement FR-001 reads the same without examples

## Hypothesis

An agent that reads only FR-001 converts the three bench temperatures correctly.

## Variants

A: with the cases. B: without the cases.

## Bench

Three temperatures: 0, 100 and -40 degrees Celsius.

## Conditions

One run per variant.

## Reproduction

Ask an agent for the conversion with each variant and compare with `material/outputs.txt`.

## Results

Both variants get the three conversions right.

## Limits

A single task and one run per variant.
