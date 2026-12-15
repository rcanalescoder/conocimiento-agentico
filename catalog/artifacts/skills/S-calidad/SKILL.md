---
name: calidad
description: Revisar qué requisitos de calidad necesita una funcionalidad con el vocabulario de ISO/IEC 25010 y marcar los que no apliquen. Usar cuando los requisitos funcionales del cambio estén redactados.
---

Versión: 2.0

No usar cuando: los requisitos funcionales tienen dudas abiertas (antes va aclarar).

Lee: deltas.md del cambio y los requisitos de calidad que ya haya en specs/.

Proceso:
1. Recorrer las nueve características de ISO/IEC 25010 y decir, para cada una, si algún requisito la cubre, si está marcada como “no aplica” o si no se ha pensado en ella.
2. Hacer la pregunta concreta de las que no se han pensado (por ejemplo, si se puede jugar sin distinguir colores).
3. ESPERA: la persona decide cuáles aplican.
4. Redactar cada requisito de calidad con su medida, su umbral y la prueba que lo vigila. Si falta alguna de las tres, proponerla antes de seguir.
5. En los de rendimiento, fijar además la carga y el entorno, y avisar si la máquina de la CI no sirve como referencia.
6. Anotar expresamente “no aplica” en las que se descarten.

Escribe: los requisitos de calidad en deltas.md y la lista de las nueve características con su estado.

Límites: no decide qué característica importa en el proyecto. No da por cubierto un requisito sin número ni prueba. No recorre el catálogo de riesgos de seguridad; cuando la característica de seguridad aplica, sigue la skill seguridad.

Casos de prueba:
- “Revisa la calidad del límite diario.” Debe avisar de que no se ha dicho nada de accesibilidad ni de qué pasa con una transferencia a medio confirmar si el navegador se cierra.
- “Que vaya rápido.” Debe proponer algo como “la consulta de movimientos responde en menos de un segundo con 10.000 movimientos” y la prueba que lo mide.