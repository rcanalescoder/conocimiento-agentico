---
name: entregar
description: Preparar la publicación de una versión y dejar escrito qué commit se publica, qué cambios lleva, con qué artefacto y cómo se vuelve a la anterior, después de comprobar que ese commit se construye y pasa las pruebas en una copia limpia. Usar cuando los cambios estén integrados en la rama principal y alguien quiera publicar una versión.
---

Versión: 1.4

No usar cuando: el cambio sigue en su rama (antes va incorporar-cambio) o la CI no ha pasado sobre el commit que se quiere publicar.

Lee: la rama principal, changes/archive/, docs/releases/, el resultado de la CI sobre el commit elegido y, si hay cambios de datos, lo que dejó versiones-coordinadas.

Proceso:
1. Identificar el commit que se va a publicar (si no está dicho, preguntarlo) y comprobar que la CI (integración continua) pasó sobre ese commit exacto, no sobre uno anterior.
2. Listar los cambios que entran desde la última entrega, tomándolos de changes/archive/, con los requisitos que añade o modifica cada uno.
3. Comprobar que el artefacto lo construyó la CI a partir de ese commit y anotar su hash. Si el proyecto genera un SBOM (la lista de componentes que lleva dentro), guardarlo junto al artefacto.
4. Clonar el repositorio en una carpeta nueva, fuera de la carpeta de trabajo, situarse en ese commit exacto, instalar solo las dependencias que declara el repositorio y construir allí el artefacto y ejecutar las pruebas. Comparar el hash del artefacto construido en la copia limpia con el anotado en el paso 3.
5. Si la copia limpia no se construye, si sus pruebas fallan o si los dos hashes no coinciden, no publicar. Decir qué lo explica (un fichero que solo existe en la carpeta de trabajo, un cambio sin confirmar, un paso que solo se hizo en local) y devolver la entrega a quien la preparó. Arreglarlo no es tarea de esta skill: va por incorporar-cambio.
6. Decir cómo se vuelve atrás: qué versión es la anterior, con qué orden se restaura y qué pasa con los datos. Si versiones-coordinadas ya dejó escritos y ensayados esos pasos, enlazarlos sin copiarlos. Si hay migraciones y todavía no existen, seguirla antes de publicar.
7. ESPERA: la persona decide si se publica y cuándo.
8. Guardar el registro, con el hash comprobado en la copia limpia, y después etiquetar la versión en Git.

Escribe: docs/releases/<versión>.md y la etiqueta de la versión. Si la entrega se devuelve, docs/releases/<versión>.md dice por qué y la etiqueta no se crea.

Límites: no despliega ni comprueba el entorno donde se instala. No publica nada sin la decisión de la persona. La copia limpia se hace en la misma máquina, así que no descubre diferencias con la máquina de destino (sistema operativo, versiones instaladas, permisos).

Casos de prueba:
- “Publica la versión con el límite diario.” Debe preguntar qué commit se publica, comprobar la CI sobre él, construir en una copia limpia y escribir el registro antes de etiquetar.
- “Publica lo que hay en mi rama.” Debe negarse y remitir a incorporar-cambio.
- “Publica la 2.4.” El proyecto usa una biblioteca que alguien instaló a mano en node_modules y que no figura en package.json; la CI pasó porque reutiliza esa carpeta. Debe descubrir en la copia limpia que la construcción falla, nombrar la biblioteca y no publicar.
