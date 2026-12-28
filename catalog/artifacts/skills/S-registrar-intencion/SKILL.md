---
name: registrar-intencion
description: Dejar escrito quién pide un cambio, con qué palabras, de dónde sale la petición y qué problema quiere resolver, antes de proponer nada. Usar cuando llegue una petición nueva, una incidencia, una queja de soporte o un dato de uso que pueda acabar en un cambio.
---

Versión: 1.1

No usar cuando: la petición ya tiene su fichero en intentions/ (se sigue con proponer-cambio), aclara un cambio que ya está abierto (se anota en el apartado «Aclaraciones» de su proposal.md) o es una pregunta que no va a cambiar el producto.

Lee: la petición tal como llegó (el mensaje, la incidencia, la queja de soporte o la medida de uso), intentions/ y los cambios abiertos en changes/.

Proceso:
1. Copiar la petición con las palabras de quien la hizo, quitar antes las claves y los datos que identifiquen a alguien, y señalar dónde se ha recortado. Anotar qué papel o departamento la pide, cuándo y por dónde llegó. Si sale de lo que se observa en el uso real (un fallo en producción, una métrica, una petición de soporte), anotar el dato, su fecha y dónde se puede consultar.
2. Escribir en una o dos frases qué problema quiere resolver la persona y cómo sabría ella que está resuelto. Si no se deduce de sus palabras, preguntarlo en vez de suponerlo.
3. Buscar en intentions/ y en changes/ si ya se pidió algo parecido y enlazarlo.
4. Decir por qué puerta entra: proponer-cambio si es un comportamiento nuevo, cambiar-regla si toca una regla ya ratificada o corregir-fallo si el programa incumple una regla escrita.
5. ESPERA: la persona confirma que el texto dice lo que quería pedir.
6. Guardar el fichero en intentions/ con el identificador que le toque.

Escribe: intentions/INT-<número>.md.

Límites: no propone soluciones ni redacta requisitos. No corrige las palabras de quien pide. No decide si el cambio se hace.

Casos de prueba:
- “El departamento de riesgos pide un límite diario para las transferencias.” Debe preguntar quién lo pide y qué problema quiere resolver, y no describir cómo funcionará el límite.
- “Hay tres quejas de que se aceptaron transferencias por encima del límite diario.” Debe anotar las tres quejas con su fecha y enviar el caso a corregir-fallo si alguna regla ya fijaba ese límite, o a proponer-cambio si no existe.