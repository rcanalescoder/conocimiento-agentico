---
name: datos-sensibles
description: Marcar en el modelo y en el glosario qué datos son sensibles y comprobar que lo que se genera o se escribe (código, registros, trazas, datos de prueba y lo que queda escrito para el agente) respeta esa marca. Usar cuando un cambio añada o toque datos de personas, secretos o datos que la organización considere reservados, y después de cada regeneración.
---

Versión: 1.0

No usar cuando: el cambio no añade, lee, guarda ni muestra ningún dato de personas, ningún secreto ni ningún dato ya marcado como sensible; se dice en una línea y se termina.

Lee: docs/glosario.md, docs/modelo-dominio.md (o el modelo del que se genera el código), docs/seguridad.md y el diff del cambio.

Proceso:
1. Listar los datos que el cambio añade o toca y decir de cada uno si es sensible: datos de personas, secretos (claves, contraseñas, tokens) y lo que docs/seguridad.md declare reservado. Si hay duda con alguno, se anota como duda y se pregunta en el paso 7; no se da por no sensible.
2. Comprobar que cada dato sensible lleva su marca donde se define: en el modelo o, si no hay modelo, en el glosario, con el motivo y con lo que se permite hacer con él (mostrarlo entero, enmascarado o nunca).
3. Seguir cada dato sensible desde donde entra hasta donde se guarda, se muestra o sale del sistema, y anotar por dónde pasa: pantallas, API, base de datos, registros, trazas, exportaciones y llamadas a servicios de fuera.
4. Comprobar en cada uno de esos puntos que se respeta la marca: el dato no aparece en registros ni en trazas, o aparece enmascarado; no viaja a un servicio de fuera que no lo necesite; no está en los datos de prueba con valores reales; y no figura en los ficheros de contexto, en las notas ni en la bitácora del repositorio.
5. Si el código sale de un generador, comprobar que la salida regenerada aplica la marca del modelo y que nadie la ha sustituido por un arreglo a mano en lo generado.
6. Dejar cada incumplimiento convertido en un requisito con su caso y su prueba: una prueba que falla si el dato aparece donde no debe.
7. ESPERA: la persona decide qué se considera sensible cuando hay duda y qué excepciones acepta, con su motivo y su fecha. El agente no quita ni rebaja ninguna marca por su cuenta.

Escribe: las marcas en el modelo o en docs/glosario.md; el recorrido de cada dato sensible y las excepciones aceptadas en docs/seguridad.md; los requisitos en deltas.md y sus casos en cases/.

Límites: no decide qué datos son sensibles para la organización ni qué norma tiene que cumplir. No sustituye a una evaluación de protección de datos ni a una auditoría. No usa datos reales de personas para probar. No da un dato por protegido sin una prueba que lo compruebe.

Casos de prueba:
- “Añade el NIF del titular a la ficha de la cuenta.” Debe marcar el NIF como sensible en el modelo, seguir por dónde pasa y exigir una prueba de que no aparece entero en los registros.
- “Regenera el código después de cambiar el modelo.” Debe comprobar que la salida regenerada sigue enmascarando los campos marcados y avisar si algún campo ha perdido la marca.
