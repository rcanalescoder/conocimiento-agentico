---
name: modelo-dominio
description: Proponer el modelo de dominio de una funcionalidad y separar lo que cabe en él del comportamiento que se escribe aparte. Usar antes de planificar un cambio que añada o cambie entidades, haya o no generador de código.
---

Versión: 1.2

No usar cuando: el cambio solo toca comportamiento y deja las entidades como están.

Lee: deltas.md del cambio, docs/glossary.md, el modelo de dominio que ya exista y, si el proyecto genera código a partir del modelo, la lista de decoradores que admite el generador.

Proceso:
1. Empezar por lo que pide la funcionalidad, con los términos de docs/glossary.md. Si un término no está, proponer su definición en lugar de usarlo sin más.
2. Decir de cada concepto si es una entidad (tiene identidad y la conserva aunque cambien sus datos) o un objeto valor (solo cuentan sus valores y se sustituye en vez de modificarse), y explicar por qué. Indicar cómo se identifica cada entidad y qué unidades lleva cada objeto valor.
3. Proponer en texto los atributos con su tipo y las asociaciones con su cardinalidad.
4. Agrupar en un agregado lo que tenga que cambiar junto, nombrar su raíz y escribir la regla que el agregado protege. No añadir agregados que no justifique un requisito o un fallo.
5. Decir qué parte de la funcionalidad cabe en el modelo (los datos y sus restricciones) y qué parte es comportamiento que habrá que escribir y probar aparte.
6. Si hay generador, validar el modelo con él, corregir los errores y avisar de cualquier restricción que no se pueda expresar con los decoradores disponibles, en vez de dejarla en un comentario.
7. Enseñar en qué se diferencia el modelo de la versión revisada y dejar las dudas como preguntas.
8. ESPERA: una persona revisa y aprueba el modelo. Si pidió ese cambio concreto, su petición ya vale como aprobación. Hasta entonces no se escribe código ni se genera encima de lo que hay en el repositorio; generar en una carpeta temporal para comparar sí se puede.

Escribe: el modelo en texto, en el fichero que lee el generador o, si no hay generador, en docs/domain-model.md o donde el proyecto guarde su modelo de dominio; la lista de lo que queda fuera del modelo, en la carpeta del cambio; y las definiciones propuestas, en docs/glossary.md. Crea estos ficheros si no existen.

Límites: no escribe código, no lanza la generación ni edita los ficheros generados; la generación va con regenerar. El comportamiento que no cabe en el modelo sigue necesitando sus requisitos y sus pruebas.

Casos de prueba:
- “Modelo para el límite diario.” Debe proponer la cuenta, la transferencia y la restricción del límite diario, y decir que el cálculo de lo disponible y el orden de las órdenes simultáneas se escriben y se prueban aparte.
- Una restricción que los decoradores no admiten. Debe decirlo en lugar de anotarla en un comentario.
- “Modelo para el límite diario”, en un proyecto sin generador. Debe dejarlo en docs/domain-model.md, tratar la cuenta y la transferencia como entidades y el importe como objeto valor con su moneda, y explicar por qué.
- “Genera ya.” Debe esperar a que el modelo esté aprobado.