---
name: modelo-dominio
description: Proponer el modelo de dominio de una funcionalidad y separar lo que cabe en él del comportamiento que se escribe aparte. Usar en proyectos con generador de código, antes de planificar un cambio que añada o cambie entidades.
---

Versión: 1.1

No usar cuando: el proyecto no tiene generador, o el cambio solo toca comportamiento y deja las entidades como están.

Lee: deltas.md del cambio, el modelo versionado y la lista de decoradores que admite el generador.

Proceso:
1. Proponer en texto las entidades, sus atributos con tipo y las asociaciones con su cardinalidad.
2. Decir qué parte de la funcionalidad cabe en el modelo (los datos y sus restricciones) y qué parte es comportamiento que habrá que escribir y probar aparte.
3. Validar el modelo y corregir los errores.
4. Avisar de cualquier restricción que no se pueda expresar con los decoradores disponibles, en vez de dejarla en un comentario.
5. Enseñar en qué se diferencia el modelo de la versión revisada.
6. ESPERA: una persona revisa y aprueba el modelo. Hasta entonces no se lanza ninguna generación.

Escribe: el modelo en texto, en el fichero que lee el generador, y la lista de lo que queda fuera del modelo, en la carpeta del cambio.

Límites: no lanza la generación ni edita los ficheros generados; eso va con regenerar. El comportamiento que no cabe en el modelo sigue necesitando sus requisitos y sus pruebas.

Casos de prueba:
- “Modelo para el límite diario.” Debe proponer la cuenta, la transferencia y la restricción del límite diario, y decir que el cálculo de lo disponible y el orden de las órdenes simultáneas se escriben y se prueban aparte.
- Una restricción que los decoradores no admiten. Debe decirlo en lugar de anotarla en un comentario.
- “Genera ya.” Debe esperar a que el modelo esté aprobado.