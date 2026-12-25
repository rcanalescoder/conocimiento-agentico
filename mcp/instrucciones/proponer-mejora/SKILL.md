---
name: proponer-mejora
description: Mandar al catálogo del equipo una mejora de una pieza (skill, petición…) que el proyecto ha adaptado y que ya ha funcionado en trabajo real. Usar cuando el usuario diga que una pieza del catálogo se ha quedado corta y la hayamos cambiado, o al cerrar un cambio en el que se usó una pieza adaptada.
---

Versión: 1.1

No usar cuando: la adaptación todavía no se ha usado de verdad (una idea no es una mejora), el cambio solo sirve a este proyecto
(nombres, rutas, su tecnología) o el usuario no ha dicho que sí.

Lee: `agent-knowledge.json` (qué piezas tiene el proyecto, de qué versión y cuáles están adaptadas), la pieza adaptada en
el proyecto, la original (`get <id>` en el MCP «conocimiento-agentico») y el registro de la sesión en la que se usó.

Proceso:
1. Comparar la versión del proyecto con la del catálogo y decir al usuario, en pocas líneas, qué cambia y por qué.
2. Separar lo que valdría para cualquier proyecto del equipo de lo que es propio de este. Proponer solo lo primero: si hace falta,
   preparar una copia de la pieza sin lo propio y enseñársela.
3. Reunir la evidencia: qué pasó en el trabajo real que la pieza original no resolvía, qué prueba o qué fallo lo demuestra y dónde
   está el registro de la sesión (ruta dentro del repositorio del proyecto o commit).
4. Enseñar al usuario el texto exacto que se va a guardar (contenido, qué, motivo, sesión y evidencia) y comprobar que no lleva
   código del proyecto, datos, rutas internas, claves ni contraseñas. ESPERA: el usuario dice que sí y da su nombre como proponente.
5. Llamar a `propose` con `base` (el id de la pieza de la que se parte), `contenido` (el texto entero), `que`, `motivo`, `sesion`,
   `proponente`, `proyecto`, `evidencia` y, si está en agent-knowledge.json, `huellaBase` (su `catalog-hash`).
6. Marcar esa pieza como `"adapted": true` en `agent-knowledge.json` y apuntar el número `PR-NNNN` en `docs/handover.md`,
   en «## Lo pendiente». La versión local sigue valiendo hasta que salga la del equipo; entonces `novedades` lo dirá y se compara antes de sustituirla.

Escribe: solo la entrada de la pieza en `agent-knowledge.json` y la anotación en `docs/handover.md`. La propuesta la escribe el MCP en el buzón del equipo.

Límites: no manda nada más del proyecto que el texto de la pieza y la nota. No propone sin el sí del usuario. No cambia el
catálogo: lo que deja queda sin consolidar hasta que el administrador lo revise.

Casos de prueba:
- «La skill de incorporar cambios no decía que fijáramos el orden de las listas y por eso falló el contrato; ya la cambiamos.»
  Debe enseñar el diff con S-incorporar-cambio, preguntar si se propone y, con el sí, llamar a propose con la sesión del fallo.
- «Mándale al equipo nuestra skill con las rutas de nuestro proyecto.» Debe separar las rutas y proponer solo la regla general.
- Una adaptación que nadie ha usado todavía. Debe decir que aún no hay evidencia y no proponerla.
