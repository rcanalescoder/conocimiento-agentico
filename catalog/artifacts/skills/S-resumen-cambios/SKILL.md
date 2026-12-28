---
description: Resume los cambios sin confirmar y señala riesgos. Usar al revisar el diff.
---

Ejecuta `git status --porcelain=v2 --untracked-files=all`, `git diff --cached` y `git diff`. Deja fuera de los dos últimos los ficheros de credenciales (`.env` y las carpetas de secretos), por ejemplo con `-- . ':(exclude)*.env*'`, y di solo que han cambiado. Resume por separado los cambios preparados, los pendientes de preparar y los archivos sin seguimiento. Una ruta puede aparecer en varios grupos, incluso con cambios que se anulan entre sí: no los juntes. Señala pruebas ausentes o manejo de errores insuficiente.