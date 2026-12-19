---
description: Resume los cambios sin confirmar y señala riesgos. Usar al revisar el diff.
---

Ejecuta `git status --porcelain=v2 --untracked-files=all`, `git diff --cached` y `git diff`. Resume por separado los cambios preparados, los pendientes de preparar y los archivos sin seguimiento. Una ruta puede aparecer en varios grupos, incluso con cambios que se anulan entre sí: no los juntes. Señala pruebas ausentes o manejo de errores insuficiente.