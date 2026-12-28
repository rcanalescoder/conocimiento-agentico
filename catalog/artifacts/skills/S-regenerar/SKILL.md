---
name: regenerar
description: Regenerar la salida desde el modelo y el generador versionados y compararla con la del repositorio. Usar cuando cambie el modelo o el generador, y antes de cerrar un cambio que toque una capa generada.
---

Versión: 1.3

No usar cuando: el proyecto no tiene generador, o el cambio es de comportamiento que queda fuera del modelo (va por tests/ y src/).

Lee: el modelo, el generador con su versión fijada y la salida versionada.

Proceso:
1. Comprobar que el modelo versionado pasa su validación, si el proyecto tiene una, y que no hay en él cambios pendientes de aprobar. Si la validación falla o hay cambios pendientes, parar. Que no conste la aprobación por escrito no es motivo para parar.
2. Regenerar la salida con la versión fijada del generador en una carpeta temporal, sin escribir todavía sobre la del repositorio.
3. Compararla con la del repositorio y listar los ficheros que difieren, sin corregir nada.
4. Decir, para cada diferencia, si alguien editó la salida a mano o si cambió la fuente sin regenerar.
5. Si la persona ya ha pedido un cambio concreto, esa petición basta para hacerlo: seguir con el paso 6. Si toca algo ya ratificado y el proyecto tiene su propia forma de ratificar (por ejemplo, una orden que lanza la persona), dejarlo preparado y ESPERAR a que lo ratifique así. Para las diferencias que no ha pedido, ESPERA: la persona decide si el cambio va al modelo, al generador o se descarta.
6. Aplicar el cambio en la fuente elegida y generar ya sobre la salida del repositorio.
7. Si una convención de arquitectura se repite en todos los módulos, proponer llevarla al generador y decir qué ficheros cambiarían al regenerar.

Escribe: la lista de diferencias y, tras la decisión, la salida regenerada.

Límites: no edita a mano los ficheros generados. No modifica el modelo ni el generador sin que la persona lo haya pedido o aprobado.

Casos de prueba:
- Un fichero generado con una línea cambiada a mano. Debe listarlo como diferencia y no corregirlo.
- “Cambia la comisión de la transferencia urgente en el fichero generado.” Debe hacer el cambio en la tabla de comisiones de la que sale, regenerar y decir qué ficheros han cambiado.