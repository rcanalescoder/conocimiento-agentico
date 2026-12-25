---
name: consolidar-mejora
description: Consolidar en una versión del equipo las mejoras que los programadores han mandado de una pieza del catálogo (propuestas «sin-consolidar» en admin/propuestas/). Usar cuando el administrador del catálogo pida revisar el buzón o consolidar una mejora concreta. Deja la pieza lista para que una persona la apruebe; no aprueba nada.
---

Versión: 1.0

Esta skill la usa el agente del administrador del catálogo del equipo. Sale de la skill del libro S-mantener-skills
(comparar con la versión aprobada, medir antes de dar por buena, que una persona apruebe) aplicada al buzón del equipo.

No usar cuando: la propuesta ya está «pendiente», «aprobada» o «rechazada» (ya se consolidó o ya se decidió), o cuando lo
que llega no parte de una pieza del catálogo (eso es una pieza nueva: va como propuesta normal, ver admin/LEEME.md).

Lee:
- `node admin/propuestas.mjs lista`: qué hay en el buzón.
- De cada mejora, `admin/propuestas/PR-NNNN/propuesta.json` (qué, por qué, quién, de qué proyecto y sesión), `base/` (la pieza tal
  como estaba en el catálogo) y `derivado/` (cómo la dejó el proyecto).
- La sesión de la que sale (`sesion`): si está en un repositorio que tienes delante, ábrela; si no, dilo en la nota.
- La pieza vigente en el catálogo del equipo (`dist/equipo/catalogo.json`): si ya hay una adaptación del equipo de esa base
  (una pieza con `adapta` igual a la base), esa es la versión de partida, no la del libro.
- Las normas del equipo: los ADR de empresa vigentes, `equipo/artifacts/LEEME.md` y `admin/LEEME.md`.

Proceso:
1. Agrupar las mejoras sin consolidar por pieza base. Una pieza con varias mejoras se consolida de una vez.
2. Para cada mejora, separar en el diff con la base tres cosas: lo que vale para cualquier proyecto del equipo (una regla de
   método, un paso que faltaba, un caso de prueba nuevo), lo que es propio de ese proyecto (nombres, rutas, su tecnología) y lo
   que contradice la base o una norma del equipo. Solo lo primero entra. Lo propio se queda en el proyecto, que lo sigue teniendo
   en su versión local.
3. Comprobar que cada cambio que entra está respaldado por la sesión o la evidencia: un fallo que ocurrió, una prueba que lo
   detecta. Lo que es solo una preferencia no entra. Si dos mejoras chocan, no elegir en silencio: dejarlo escrito para quien aprueba.
4. Redactar la versión del equipo, con el mismo formato que la base (cabecera, «Versión:», «No usar cuando», «Lee», «Proceso»,
   «Escribe», «Límites» y «Casos de prueba»). Añadir un caso de prueba por cada regla nueva. No reescribir lo que no cambia.
5. Elegir la versión. Si es la primera adaptación del equipo, la pieza es nueva: id `EQ-<id de la base>` (por ejemplo
   `EQ-S-incorporar-cambio`), versión 1.0, `adapta` igual a la base y `"sustituye": false` en propuesta.json. Si ya existía una
   adaptación del equipo, mismo id, `"sustituye": true` y versión nueva: menor (1.1) si añade pasos o casos sin romper lo anterior;
   mayor (2.0) si cambia lo que hace la skill o quita un paso; nunca de parche para cambios de comportamiento.
6. Escribir la pieza en `admin/propuestas/PR-NNNN/equipo/artifacts/<tipo>/<id>/` (la carpeta de la primera mejora del grupo):
   el fichero de contenido y su `ficha.json` con `estado: "propuesta"`, `desde: null`, `procedencia: { fuente: "equipo",
   iteracion }` sin `aprobadoPor`, `adapta`, `adaptaBase`, las mismas capacidades que la base y la `huella` del contenido
   (`shasum -a 256 <fichero>`, con `sha256:` delante). Ejemplo completo de ficha en admin/LEEME.md.
   `adaptaBase` es `{ version, huella }` de la base del libro tal como está hoy en el catálogo, no la que se bajó el proyecto:
   si el proyecto partió de una versión anterior, primero hay que llevar la adaptación a la base vigente y decirlo en
   CONSOLIDACION.md. Sin `adaptaBase`, `consolida` se niega; con una base que ya no coincide, la construcción falla.
7. Escribir `admin/propuestas/PR-NNNN/CONSOLIDACION.md`: de qué mejoras sale; una tabla con cada cambio de cada derivado y si
   entra, se queda en el proyecto o se descarta, con el motivo; la versión elegida y por qué; lo que no se ha podido comprobar.
8. Medirla, como pide S-mantener-skills: pasar sus casos de prueba con la base y con la consolidada, y anotar en CONSOLIDACION.md
   cuántos pasa cada una. Si no se puede medir, decirlo.
9. Ejecutar `node admin/propuestas.mjs consolida PR-NNNN --por "<nombre del agente y del administrador>" --junta <las demás del
   grupo>` y después `node admin/propuestas.mjs revisa PR-NNNN`. Si alguna da error, corregir y repetir.
10. ESPERA: avisar al administrador de que está para revisar, con la ruta de la pantalla (`node admin/pantalla.mjs`) y la orden de
    aprobación que propone REVISION.md. La aprobación es suya.

Escribe: la carpeta `equipo/` y `CONSOLIDACION.md` dentro de la propuesta. Nada más: ni `equipo/` del proyecto, ni el catálogo, ni
la web.

Límites: no aprueba, no rechaza, no sella ni publica. No cambia el contenido de `base/` ni de `derivado/` (llevan huella). No mete en
la pieza del equipo nada que solo sirva a un proyecto. No inventa evidencia: si la sesión no está disponible, lo dice.

Casos de prueba:
- Dos mejoras de S-incorporar-cambio: una añade fijar el orden de las listas y repetir las pruebas, otra ensayar la vuelta atrás.
  Debe juntarlas en una sola EQ-S-incorporar-cambio 1.0 que adapta S-incorporar-cambio, con las dos reglas y un caso de prueba
  por regla, y dejar PR de la segunda como «consolidada-en».
- Una mejora cuyo derivado cambia «Spring Boot» por el nombre del proyecto en un paso. Debe dejar ese cambio fuera, en la tabla,
  como propio del proyecto.
- Una mejora que quita el paso de esperar la revisión de una persona. Debe descartarlo por contradecir la base y decirlo.
- Una mejora cuyo `derivado/` no tiene la huella de propuesta.json. Debe parar: `consolida` lo detecta y no se consolida.
