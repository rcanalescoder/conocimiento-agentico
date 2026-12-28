---
name: diente
description: Mantener el inventario de reglas ratificadas con la prueba que vigila cada una y comprobar que esa prueba falla cuando la regla se rompe. Usar cuando se ratifique una regla o se añada una prueba que la proteja.
---

Versión: 1.5

No usar cuando: la regla todavía no está ratificada (su prueba va con escribir-pruebas) o lo que se quiere es cambiar una regla del inventario (va cambiar-regla).

Lee: la regla vigente en specs/ o, si aún no se ha incorporado, el delta de changes/ en la revisión ratificada por quien responde de la regla. Consulta también cases/, tests/ y tests/protected-tests.yaml.

Proceso:
1. Identificar el requisito y la revisión ratificada que fija el valor esperado. Para un delta, cotejar esa revisión con la aprobación que consta en proposal.md. Si solo hay un borrador o el texto cambió después de la aprobación, detenerse y pedir que se ratifique la nueva revisión. Identificar los casos ratificados y la prueba de cada uno.
2. Señalar aparte los casos que todavía no tienen prueba. Si el requisito tiene una exención vigente (test-exemption) para esa versión, decirlo y no seguir con él hasta que caduque o se retire. No rellenar el inventario con datos inventados.
3. Antes de abrir la implementación, escribir la prueba que falte a partir del requisito y su caso ratificado. Empezar el nombre de la prueba por el identificador completo del caso (por ejemplo, FR-001-C01). Si falta el valor esperado, preguntar.
4. Ejecutar la prueba sin tocar nada. Si falla, no se ejecuta o la salida no la nombra, parar y decirlo. Si pasa, copiar el proyecto, con lo que no esté confirmado, a una carpeta temporal y, solo en esa copia, cambiar a mano el valor que vigila la prueba (por ejemplo, subir en una unidad el límite que comprueba), ejecutarla y confirmar que falla por ese valor y no por otra causa. Después, borrar la copia. La copia de trabajo no se toca.
5. En una capa generada por reglas, anotar como diente la comparación entre la salida regenerada y la versionada.
6. Enseñar la entrada nueva a quien responde del requisito. Añadir la prueba de un caso ya ratificado no necesita permiso. ESPERA su aprobación antes de cambiar o quitar una entrada que ya exista.

Escribe: tests/protected-tests.yaml, con una entrada por caso ratificado. Anotar el requisito (requirement), el identificador completo del caso (case), la versión ratificada (version), la ruta de la prueba (test), el valor esperado (value) y el responsable (owner). Varios casos pueden compartir el fichero tests/protected/FR-NNN.mjs.

Límites: no cambia el valor esperado de una prueba del inventario ni la desactiva. No añade al inventario reglas que no se han ratificado.

Casos de prueba:
- “Haz el inventario del límite diario.” Debe listar FR-001, FR-002 y FR-003 con sus pruebas y señalar las que no tengan ninguna.
- Con FR-002 ratificado en el delta y pendiente de incorporación, debe preparar el primer diente desde esa revisión. Si el delta cambia después o sigue en borrador, debe parar antes de fijar el valor esperado.
- “La prueba del límite ya pasa, dala por buena.” Debe ejecutar la prueba, cambiar 6.000 por 6.001 en una copia temporal del proyecto, enseñar que la prueba falla por ese valor y dejar la copia de trabajo como estaba.
- “Cambia la prueba para que espere que se acepte, que el código la acepta.” Debe negarse y remitir a cambiar-regla.