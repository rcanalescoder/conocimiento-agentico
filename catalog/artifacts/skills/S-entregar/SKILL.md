---
name: entregar
description: Preparar la publicación de una versión y dejar escrito qué commit se publica, qué cambios lleva, con qué artefacto y cómo se vuelve a la anterior. Usar cuando los cambios estén integrados en la rama principal y alguien quiera publicar una versión.
---

Versión: 1.0

No usar cuando: el cambio sigue en su rama (antes va incorporar-cambio) o la CI no ha pasado sobre el commit que se quiere publicar.

Lee: la rama principal, changes/archivo/, entregas/, el resultado de la CI sobre el commit elegido y, si hay cambios de datos, lo que dejó versiones-coordinadas.

Proceso:
1. Identificar el commit que se va a publicar y comprobar que la CI pasó sobre ese commit exacto, no sobre uno anterior.
2. Listar los cambios que entran desde la última entrega, tomándolos de changes/archivo/, con los requisitos que añade o modifica cada uno.
3. Comprobar que el artefacto lo construyó la CI a partir de ese commit y anotar su hash. Si el proyecto genera un SBOM (la lista de componentes que lleva dentro), guardarlo junto al artefacto.
4. Escribir cómo se vuelve atrás: qué versión es la anterior, con qué orden se restaura y qué pasa con los datos. Si hay migraciones, seguir versiones-coordinadas.
5. ESPERA: la persona decide si se publica y cuándo.
6. Etiquetar la versión en Git y guardar el registro.

Escribe: entregas/<versión>.md y la etiqueta de la versión.

Límites: no despliega ni comprueba el entorno donde se instala. No publica nada sin la decisión de la persona. No reconstruye el artefacto en otra máquina.

Casos de prueba:
- “Publica la versión con el límite diario.” Debe preguntar qué commit se publica, comprobar la CI sobre él y escribir el registro antes de etiquetar.
- “Publica lo que hay en mi rama.” Debe negarse y remitir a incorporar-cambio.