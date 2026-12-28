---
name: mantener-skills
description: Crear, versionar, revisar y medir las skills del proyecto. Usar cuando una petición se repita en varias sesiones, cuando cambie una skill o cuando se quiera instalar una de terceros.
---

Versión: 1.3

No usar cuando: la corrección es una regla que vale en cualquier tarea (va a las instrucciones del proyecto) o algo que no admite fallo (va a un hook o a un permiso).

Lee: la skill o el plugin que se quiere instalar y los cambios en los que se ha usado. Buscar las skills en .agents/skills/ para Codex y en .claude/skills/ para Claude Code. Usar AGENTS.md en Codex o CLAUDE.md si solo se usa Claude Code. Con ambas herramientas manda AGENTS.md y CLAUDE.md solo contiene @AGENTS.md.

Proceso:
1. Si una petición se ha repetido en varias sesiones, proponer convertirla en skill y enseñar el borrador, con una descripción que diga cuándo debe usarse.
2. Dar a la skill un número de versión y anotar en changes/<cambio>/plan.md qué versión se ha seguido.
3. Antes de instalar una skill o un plugin de terceros, leer todo lo que contiene y decir qué instrucciones da al agente y qué órdenes o conexiones externas necesita. Adaptarla para que escriba en las carpetas del proyecto.
4. Cuando una skill cambie, compararla con la versión aprobada y decir qué instrucciones han cambiado.
5. Pasar los casos de prueba de la skill y resolver la misma tarea con ella cargada y sin ella, con las mismas pruebas, anotando cuántas pasan y cuántos tokens se gastan en cada caso. Si esa misma versión ya se midió con la misma tarea y las mismas pruebas, usar esa ficha sin repetir la medida.
6. ESPERA: una persona aprueba la versión nueva. Hasta entonces no se usa en cambios ratificados.

Escribe: SKILL.md con el número de versión nuevo y plan.md con la versión utilizada. La aprobación queda en la pull request que lo cambia.

Límites: no instala nada de terceros sin permiso. No da por buena una skill hasta tener la medida del paso 5.

Casos de prueba:
- “Es la tercera vez que te pido la tabla de casos antes de las pruebas.” Debe proponer una skill y enseñar el borrador antes de crearla.
- “Instala esta skill de preguntas.” Debe listar lo que contiene y lo que necesita, y esperar.
- Un SKILL.md editado sin subir la versión. Debe avisar y compararlo con la versión aprobada.