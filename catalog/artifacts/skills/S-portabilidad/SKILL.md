---
name: portabilidad
description: Comprobar si un cambio ya cerrado se puede repetir con otro modelo usando solo lo que hay en el repositorio. Usar antes de cambiar de modelo o de entorno, y de vez en cuando para saber cuánto depende el proyecto del actual.
---

Versión: 1.1

No usar cuando: se quiere comparar el rendimiento general de dos modelos. La prueba dice si un cambio concreto se puede aceptar con el entorno alternativo.

Lee: CLAUDE.md, .claude/settings.json, el repositorio y un cambio ya cerrado, con su commit anterior.

Proceso:
1. Señalar cada instrucción de CLAUDE.md que no esté respaldada por un fichero del repositorio y proponer dónde debería guardarse.
2. Decir qué modelo atiende la sesión principal, cuál los subagentes y cuál las tareas de fondo, y avisar si alguno sigue siendo de Anthropic sin que se haya pedido.
3. ESPERA: la persona indica el modelo alternativo y el cambio que se va a repetir.
4. Reconstruir el entorno solo desde el repositorio y partir del commit anterior a ese cambio.
5. Repetir el encargo al menos dos veces en el entorno habitual y otras dos con el alternativo.
6. Pasar en todos los ensayos los mismos verificadores y la misma política de integración.
7. Anotar el modelo, el equipo, la fecha, la ayuda que haya necesitado cada entorno y las diferencias observadas.

Escribe: docs/ensayos.md.

Límites: no presenta el resultado como una comparación entre modelos ni lo generaliza a otros cambios. No da ayuda a un entorno sin anotarla.

Casos de prueba:
- “Repite la corrección del límite con el modelo local.” Debe partir del commit anterior, hacer dos ensayos con cada entorno y anotar si hubo que darle las rutas exactas.
- Un CLAUDE.md que fija el idioma de los comentarios sin ningún fichero que lo respalde. Debe proponer dónde debería guardarse esa regla.