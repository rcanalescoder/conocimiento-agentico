---
name: regenerar
description: Regenerar la salida desde el modelo y el generador versionados y compararla con la del repositorio. Usar cuando cambie el modelo o el generador, y antes de cerrar un cambio que toque una capa generada.
---

Versión: 1.1

No usar cuando: el proyecto no tiene generador, o el cambio es de comportamiento que queda fuera del modelo (va por tests/ y src/).

Lee: el modelo, el generador con su versión fijada y la salida versionada.

Proceso:
1. Comprobar que el modelo está validado y aprobado; si no, parar.
2. Regenerar la salida con la versión fijada del generador.
3. Compararla con la del repositorio y listar los ficheros que difieren, sin corregir nada.
4. Decir, para cada diferencia, si alguien editó la salida a mano o si cambió la fuente sin regenerar.
5. ESPERA: la persona decide si el cambio va al modelo, al generador o se descarta.
6. Aplicar el cambio en la fuente elegida y volver a generar.
7. Si una convención de arquitectura se repite en todos los módulos, proponer llevarla al generador y decir qué ficheros cambiarían al regenerar.

Escribe: la lista de diferencias y, tras la decisión, la salida regenerada.

Límites: no edita a mano los ficheros generados. No modifica el modelo ni lanza una generación sin aprobación.

Casos de prueba:
- Un fichero generado con una línea cambiada a mano. Debe listarlo como diferencia y no corregirlo.
- “Cambia la comisión de la transferencia urgente en el fichero generado.” Debe proponer el cambio en la tabla de comisiones de la que sale y regenerar.