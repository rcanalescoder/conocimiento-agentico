---
name: versiones-coordinadas
description: Úsala cada vez que construyas un paquete, cambies el esquema de datos o modifiques el contrato de un servicio. Mantiene coordinadas las versiones del programa, de la base de datos y de los servicios; los números los asignas tú.
---
# Versiones coordinadas
## En cada cambio
1. Antes de dar por terminado un cambio, compara el comportamiento y la interfaz pública declarados con la versión anterior, incluidos datos, servicios y formatos. Si corrige un defecto conservando la compatibilidad, sube PARCHE; si añade funcionalidad pública compatible, sube MENOR; si rompe la compatibilidad, sube MAYOR. Si no afecta al producto publicado, aplica la política de versiones del proyecto.
2. Comprueba la compatibilidad con lectores y escritores existentes. Añadir una columna con valor por defecto, un campo opcional o un parámetro opcional puede conservarla, pero no la garantiza si cambia el significado o un consumidor rechaza elementos desconocidos. Quitar, renombrar, cambiar el tipo o el significado, o hacer obligatorio lo que era opcional exige revisar si se rompe el contrato publicado.
3. Aplica el incremento decidido con los criterios del paso 1. Si cambia el esquema, revisa además el intervalo de versiones de datos que el código admite y conserva la compatibilidad anterior cuando corresponda. Si el cambio rompe un contrato publicado, usa MAYOR y aplica las reglas de servicios de abajo.
4. Escribe en el mensaje del commit qué has cambiado, qué número has elegido y por qué. Si no estás seguro de si un cambio rompe algo, pregúntame antes de elegir el número.

## Programa
1. Cada paquete que construyas lleva su número MAYOR.MENOR.PARCHE y el commit del que sale. El número lo pones tú con las reglas anteriores, en el mismo commit; no lo dejes para después ni esperes a que te lo pida.
2. Haz que la aplicación muestre esa versión al arrancar y en sus registros. La etiqueta de Git no se crea aquí: se pone al entregar, cuando la versión se ha construido y comprobado desde una copia limpia y yo decido publicarla.

## Esquema de datos
1. Cuando cambies el esquema, escribe la migración como un fichero versionado en el repositorio y añade una fila a esquema_version con el número siguiente, una descripción y la fecha. No modifiques una migración ya aplicada; escribe otra.
2. El código declara la versión mínima y la máxima del esquema que admite. Actualiza esa declaración en el mismo commit que la migración. Al arrancar, el programa lee esquema_version y, si el número no está en ese intervalo, se detiene con un mensaje que diga la versión del programa, la del esquema y qué hacer.
3. Una migración añade sin quitar. El código nuevo tiene que funcionar con el esquema anterior y con el nuevo. La migración que retira lo viejo va en una versión posterior, cuando me hayas enseñado que nadie lo usa y yo lo apruebe.
4. Si las dos versiones pueden estar abiertas a la vez, por ejemplo en una pestaña que nadie ha recargado, guarda con la antigua, con la nueva y otra vez con la antigua. No puede perderse nada de lo guardado y, si la antigua ya no puede guardar bien, tiene que avisar y no escribir.

## Servicios
- Si el cambio en un contrato es incompatible, publícalo como versión nueva y deja la anterior en marcha. La anterior responde con las cabeceras Deprecation (con la fecha de deprecación acordada y la sintaxis del RFC 9745) y Sunset, y un Link a la explicación del cambio, y anota en el registro cada llamada que recibe y su origen. La fecha de Sunset la propones tú y la confirmo yo.

## Vuelta atrás
1. Antes de desplegar, escribe en `changes/<cambio>/plan.md`, o en el plan de despliegue que ya use el proyecto, los pasos para volver a la versión anterior y ensáyalos en el entorno de pruebas: despliega la versión nueva, vuelve a la versión publicada anterior y comprueba que arranca con los datos ya migrados.
2. Haz una copia de los datos antes de aplicar una migración, anota cuánto se tarda en restaurarla y dímelo.
3. Si una migración destruye información y no se puede deshacer, dímelo antes de aplicarla y espera mi aprobación.

## Antes de retirar algo
- No retires una versión de servicio ni una columna antigua sin enseñarme el registro de quién la sigue usando y esperar mi aprobación.