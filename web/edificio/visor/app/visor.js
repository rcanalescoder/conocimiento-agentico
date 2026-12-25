window.CASOS_VISOR = {"converter-v3-es":{"formato":"visor-sdd/1","generado":"2026-12-22","origen":{"tipo":"extractor","version":"3.0.0-pilot","nota":"Lee el árbol de trabajo del proyecto. El extractor ejecutó 2 comprobaciones con node --test."},"proyecto":{"nombre":"Conversor de temperatura (ejemplo 3.0.0)","descripcion":null,"rama":null,"commit":null,"idioma":"es"},"cobertura":{"estructura":true,"enlaces":"completos","verja":"ninguna","valores":"ninguno"},"piezas":[{"contenedor":null,"ident":"INT-0001","descripcion":"Quiero convertir grados Celsius a Fahrenheit","estado":"Ratificado","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"intentions/INT-0001.md","tipo":"intencion","ruta":"intentions/INT-0001.md","titulo":"INT-0001 — Convertir Celsius a Fahrenheit","propietario":null,"ratificadoPor":"Ana Pérez"},{"contenedor":null,"ident":"FR-001","descripcion":"Cuando la persona da una temperatura en grados Celsius, el sistema DEBERÁ devolver la temperatura equivalente en grados Fahrenheit.","estado":"Ratificado","protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"specs/conversion/FR-001.md","tipo":"requisito","ruta":"specs/conversion/FR-001.md","titulo":"FR-001 — Convertir Celsius a Fahrenheit","propietario":"Ana Pérez","ratificadoPor":"Ana Pérez"},{"contenedor":null,"ident":"ADR-001","descripcion":"La aplicación solo convierte una temperatura; no necesita estado ni librerías.","estado":"Ratificado","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"adr/ADR-001.md","tipo":"decision","ruta":"adr/ADR-001.md","titulo":"ADR-001 — La conversión es una función pura sin dependencias","propietario":"Ana Pérez","ratificadoPor":"Ana Pérez"},{"contenedor":null,"ident":null,"descripcion":"Una aplicación diminuta que convierte temperaturas de grados Celsius a Fahrenheit.","estado":"Ratificado","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"intentions/purpose.md","tipo":"proposito","ruta":"intentions/purpose.md","titulo":"Propósito","propietario":"Ana Pérez","ratificadoPor":"Ana Pérez"},{"contenedor":null,"ident":"conversion-basica","descripcion":"La persona quiere convertir grados Celsius a Fahrenheit (INT-0001).","estado":"Ratificado","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"changes/archive/conversion-basica/proposal.md","tipo":"cambio","ruta":"changes/archive/conversion-basica/proposal.md","titulo":"Cambio conversion-basica","propietario":null,"ratificadoPor":"Ana Pérez"},{"contenedor":null,"ident":null,"descripcion":null,"estado":null,"protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"changes/archive/conversion-basica/deltas.md","tipo":"cambio","ruta":"changes/archive/conversion-basica/deltas.md","titulo":"Deltas del cambio conversion-basica"},{"contenedor":null,"ident":null,"descripcion":"Escribir el requisito FR-001 y sus dos casos, proteger los casos con una prueba y añadir src/conversion.mjs con una función pura.","estado":null,"protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"changes/archive/conversion-basica/plan.md","tipo":"cambio","ruta":"changes/archive/conversion-basica/plan.md","titulo":"Plan del cambio conversion-basica"},{"contenedor":null,"ident":null,"descripcion":null,"estado":null,"protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"changes/archive/conversion-basica/tasks.md","tipo":"cambio","ruta":"changes/archive/conversion-basica/tasks.md","titulo":"Tareas del cambio conversion-basica"},{"contenedor":null,"ident":null,"descripcion":"Cómo terminó: Integrado · Resultado de las pruebas: Pasa","estado":"Integrado","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"changes/archive/conversion-basica/closing.md","tipo":"cambio","ruta":"changes/archive/conversion-basica/closing.md","titulo":"Cierre del cambio conversion-basica"},{"contenedor":null,"ident":"FR-001","descripcion":null,"estado":"Ratificado","protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"cases/FR-001.md","tipo":"caso","ruta":"cases/FR-001.md","titulo":"Casos de FR-001","propietario":null,"ratificadoPor":"Ana Pérez"},{"contenedor":"cases/FR-001.md","ident":"FR-001-C01","descripcion":"FR-001-C01: Entrada 0 → Resultado esperado 32","estado":"Ratificado","protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":"cases/FR-001.md:19","id":"cases/FR-001.md#FR-001-C01","tipo":"caso","ruta":"cases/FR-001.md","titulo":"C01 · 0 → 32","propietario":null,"ratificadoPor":"Ana Pérez"},{"contenedor":"cases/FR-001.md","ident":"FR-001-C02","descripcion":"FR-001-C02: Entrada 100 → Resultado esperado 212","estado":"Ratificado","protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":"cases/FR-001.md:20","id":"cases/FR-001.md#FR-001-C02","tipo":"caso","ruta":"cases/FR-001.md","titulo":"C02 · 100 → 212","propietario":null,"ratificadoPor":"Ana Pérez"},{"contenedor":null,"ident":null,"descripcion":null,"estado":null,"protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"docs/glossary.md","tipo":"glosario","ruta":"docs/glossary.md","titulo":"Glosario","propietario":"Ana Pérez","ratificadoPor":"Ana Pérez"},{"contenedor":"docs/glossary.md","ident":"celsius-degree","descripcion":"Unidad de temperatura en la que el agua se congela a 0 y hierve a 100.","estado":"Ratificado","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":"docs/glossary.md:23","id":"docs/glossary.md#celsius-degree","tipo":"termino","ruta":"docs/glossary.md","titulo":"grado Celsius","propietario":"Ana Pérez"},{"contenedor":"docs/glossary.md","ident":"celsius-temperature","descripcion":"Número que mide una temperatura en grados Celsius.","estado":"Ratificado","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":"docs/glossary.md:24","id":"docs/glossary.md#celsius-temperature","tipo":"termino","ruta":"docs/glossary.md","titulo":"temperatura en Celsius","propietario":"Ana Pérez"},{"contenedor":"docs/glossary.md","ident":"fahrenheit-temperature","descripcion":"Número que mide la misma temperatura en grados Fahrenheit.","estado":"Ratificado","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":"docs/glossary.md:25","id":"docs/glossary.md#fahrenheit-temperature","tipo":"termino","ruta":"docs/glossary.md","titulo":"temperatura en Fahrenheit","propietario":"Ana Pérez"},{"contenedor":null,"ident":null,"descripcion":"Inventario de pruebas protegidas: una entrada por caso, con su prueba y el valor que se vigila.","estado":null,"protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"tests/protected-tests.yaml","tipo":"prueba","ruta":"tests/protected-tests.yaml","titulo":"tests/protected-tests.yaml"},{"contenedor":"tests/protected-tests.yaml","ident":"FR-001-C01","descripcion":"Entrada del inventario de pruebas protegidas: FR-001-C01 · Valor 32 · Prueba tests/protected/FR-001.mjs","estado":null,"protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":"tests/protected-tests.yaml:2","id":"tests/protected-tests.yaml#FR-001-C01","tipo":"prueba","ruta":"tests/protected-tests.yaml","titulo":"Entrada C01","propietario":"Ana Pérez"},{"contenedor":"tests/protected-tests.yaml","ident":"FR-001-C02","descripcion":"Entrada del inventario de pruebas protegidas: FR-001-C02 · Valor 212 · Prueba tests/protected/FR-001.mjs","estado":null,"protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":"tests/protected-tests.yaml:8","id":"tests/protected-tests.yaml#FR-001-C02","tipo":"prueba","ruta":"tests/protected-tests.yaml","titulo":"Entrada C02","propietario":"Ana Pérez"},{"contenedor":null,"ident":"FR-001","descripcion":"Fichero de pruebas ejecutable: ejecutadas 2, pasan 2, fallan 0","estado":null,"protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"tests/protected/FR-001.mjs","tipo":"prueba","ruta":"tests/protected/FR-001.mjs","titulo":"FR-001.mjs"},{"contenedor":null,"ident":null,"descripcion":null,"estado":null,"protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"src/conversion.mjs","tipo":"codigo","ruta":"src/conversion.mjs","titulo":"src/conversion.mjs"},{"contenedor":null,"ident":null,"descripcion":null,"estado":null,"protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"README.md","tipo":"leeme","ruta":"README.md","titulo":"Conversor de temperatura (ejemplo 3.0.0)"}],"vinculos":[{"de":"intentions/INT-0001.md","a":"changes/archive/conversion-basica/proposal.md","tipo":"origina","clave":null,"campo":"motivates","procedencia":"declarado","fuente":"changes/archive/conversion-basica/proposal.md:6","regla":null},{"de":"intentions/INT-0001.md","a":"specs/conversion/FR-001.md","tipo":"origina","clave":null,"campo":"gives-rise-to","procedencia":"declarado","fuente":"specs/conversion/FR-001.md:13","regla":null},{"de":"adr/ADR-001.md","a":"specs/conversion/FR-001.md","tipo":"condiciona","clave":null,"campo":"governs","procedencia":"declarado","fuente":"specs/conversion/FR-001.md:15","regla":null},{"de":"src/conversion.mjs","a":"specs/conversion/FR-001.md","tipo":"cumple","clave":null,"campo":"implements","procedencia":"declarado","fuente":"specs/conversion/FR-001.md:17","regla":null},{"de":"specs/conversion/FR-001.md","a":"docs/glossary.md#celsius-degree","tipo":"usa","clave":null,"campo":"uses-terms","procedencia":"declarado","fuente":"specs/conversion/FR-001.md:9","regla":null},{"de":"cases/FR-001.md#FR-001-C01","a":"specs/conversion/FR-001.md","tipo":"concreta","clave":null,"campo":"is-case-of","procedencia":"declarado","fuente":"cases/FR-001.md:19","regla":null},{"de":"cases/FR-001.md#FR-001-C02","a":"specs/conversion/FR-001.md","tipo":"concreta","clave":null,"campo":"is-case-of","procedencia":"declarado","fuente":"cases/FR-001.md:20","regla":null},{"de":"docs/glossary.md#celsius-temperature","a":"docs/glossary.md#fahrenheit-temperature","tipo":"calcula","clave":null,"campo":"contributes-to","procedencia":"declarado","fuente":"docs/glossary.md:25","regla":null},{"de":"tests/protected-tests.yaml#FR-001-C01","a":"specs/conversion/FR-001.md","tipo":"protege","clave":null,"campo":"protects-requirement","procedencia":"declarado","fuente":"tests/protected-tests.yaml:1","regla":null},{"de":"tests/protected-tests.yaml#FR-001-C01","a":"cases/FR-001.md#FR-001-C01","tipo":"protege","clave":null,"campo":"protects-case","procedencia":"declarado","fuente":"tests/protected-tests.yaml:2","regla":null},{"de":"tests/protected-tests.yaml#FR-001-C01","a":"tests/protected/FR-001.mjs","tipo":"usa","clave":null,"campo":"uses-test","procedencia":"declarado","fuente":"tests/protected-tests.yaml:4","regla":null},{"de":"tests/protected-tests.yaml#FR-001-C02","a":"specs/conversion/FR-001.md","tipo":"protege","clave":null,"campo":"protects-requirement","procedencia":"declarado","fuente":"tests/protected-tests.yaml:7","regla":null},{"de":"tests/protected-tests.yaml#FR-001-C02","a":"cases/FR-001.md#FR-001-C02","tipo":"protege","clave":null,"campo":"protects-case","procedencia":"declarado","fuente":"tests/protected-tests.yaml:8","regla":null},{"de":"tests/protected-tests.yaml#FR-001-C02","a":"tests/protected/FR-001.mjs","tipo":"usa","clave":null,"campo":"uses-test","procedencia":"declarado","fuente":"tests/protected-tests.yaml:10","regla":null},{"de":"tests/protected/FR-001.mjs","a":"cases/FR-001.md#FR-001-C01","tipo":"comprueba","clave":null,"campo":"cites-case","procedencia":"inferido","fuente":"tests/protected/FR-001.mjs:5","regla":"executed-test-title-cites-case"},{"de":"tests/protected/FR-001.mjs","a":"cases/FR-001.md#FR-001-C02","tipo":"comprueba","clave":null,"campo":"cites-case","procedencia":"inferido","fuente":"tests/protected/FR-001.mjs:9","regla":"executed-test-title-cites-case"}],"programas":[],"estados":[{"id":"e1","commit":null,"fecha":null,"titulo":"Árbol de trabajo","piezas":["intentions/INT-0001.md","specs/conversion/FR-001.md","adr/ADR-001.md","intentions/purpose.md","changes/archive/conversion-basica/proposal.md","changes/archive/conversion-basica/deltas.md","changes/archive/conversion-basica/plan.md","changes/archive/conversion-basica/tasks.md","changes/archive/conversion-basica/closing.md","cases/FR-001.md","cases/FR-001.md#FR-001-C01","cases/FR-001.md#FR-001-C02","docs/glossary.md","docs/glossary.md#celsius-degree","docs/glossary.md#celsius-temperature","docs/glossary.md#fahrenheit-temperature","tests/protected-tests.yaml","tests/protected-tests.yaml#FR-001-C01","tests/protected-tests.yaml#FR-001-C02","tests/protected/FR-001.mjs","src/conversion.mjs","README.md"],"valores":{}}],"peticiones":[],"discrepancias":[],"avisos":[{"tipo":"otro","pieza":"docs/glossary.md","texto":"docs/glossary.md, línea 13: el texto cita docs/metodo.md, un nombre antiguo."},{"tipo":"verja-sin-resultados","pieza":null,"texto":"El visor no dispone de resultados de ejecución: lo que muestra de las pruebas sale de lo que el extractor ejecutó al leer el proyecto, no de un registro de la verja."}]},"converter-v3-en":{"formato":"visor-sdd/1","generado":"2026-12-22","origen":{"tipo":"extractor","version":"3.0.0-pilot","nota":"Reads the project working tree. The extractor ran 2 checks with node --test."},"proyecto":{"nombre":"Temperature converter (3.0.0 example)","descripcion":null,"rama":null,"commit":null,"idioma":"en"},"cobertura":{"estructura":true,"enlaces":"completos","verja":"ninguna","valores":"ninguno"},"piezas":[{"contenedor":null,"ident":"INT-0001","descripcion":"I want to convert degrees Celsius to Fahrenheit","estado":"Ratified","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"intentions/INT-0001.md","tipo":"intencion","ruta":"intentions/INT-0001.md","titulo":"INT-0001 — Convert Celsius to Fahrenheit","propietario":null,"ratificadoPor":"Ann Parker"},{"contenedor":null,"ident":"FR-001","descripcion":"When the person gives a temperature in degrees Celsius, the system SHALL return the equivalent temperature in degrees Fahrenheit.","estado":"Ratified","protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"specs/conversion/FR-001.md","tipo":"requisito","ruta":"specs/conversion/FR-001.md","titulo":"FR-001 — Convert Celsius to Fahrenheit","propietario":"Ann Parker","ratificadoPor":"Ann Parker"},{"contenedor":null,"ident":"ADR-001","descripcion":"The application only converts a temperature; it needs no state and no libraries.","estado":"Ratified","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"adr/ADR-001.md","tipo":"decision","ruta":"adr/ADR-001.md","titulo":"ADR-001 — The conversion is a pure function with no dependencies","propietario":"Ann Parker","ratificadoPor":"Ann Parker"},{"contenedor":null,"ident":null,"descripcion":"A tiny application that converts temperatures from degrees Celsius to Fahrenheit.","estado":"Ratified","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"intentions/purpose.md","tipo":"proposito","ruta":"intentions/purpose.md","titulo":"Purpose","propietario":"Ann Parker","ratificadoPor":"Ann Parker"},{"contenedor":null,"ident":"basic-conversion","descripcion":"The person wants to convert degrees Celsius to Fahrenheit (INT-0001).","estado":"Ratified","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"changes/archive/basic-conversion/proposal.md","tipo":"cambio","ruta":"changes/archive/basic-conversion/proposal.md","titulo":"Change basic-conversion","propietario":null,"ratificadoPor":"Ann Parker"},{"contenedor":null,"ident":null,"descripcion":null,"estado":null,"protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"changes/archive/basic-conversion/deltas.md","tipo":"cambio","ruta":"changes/archive/basic-conversion/deltas.md","titulo":"Deltas of change basic-conversion"},{"contenedor":null,"ident":null,"descripcion":"Write requirement FR-001 and its two cases, protect the cases with a test and add src/conversion.mjs with a pure function.","estado":null,"protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"changes/archive/basic-conversion/plan.md","tipo":"cambio","ruta":"changes/archive/basic-conversion/plan.md","titulo":"Plan of change basic-conversion"},{"contenedor":null,"ident":null,"descripcion":null,"estado":null,"protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"changes/archive/basic-conversion/tasks.md","tipo":"cambio","ruta":"changes/archive/basic-conversion/tasks.md","titulo":"Tasks of change basic-conversion"},{"contenedor":null,"ident":null,"descripcion":"How it ended: Integrated · Test result: Passes","estado":"Integrated","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"changes/archive/basic-conversion/closing.md","tipo":"cambio","ruta":"changes/archive/basic-conversion/closing.md","titulo":"Closing of change basic-conversion"},{"contenedor":null,"ident":"FR-001","descripcion":null,"estado":"Ratified","protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"cases/FR-001.md","tipo":"caso","ruta":"cases/FR-001.md","titulo":"Cases for FR-001","propietario":null,"ratificadoPor":"Ann Parker"},{"contenedor":"cases/FR-001.md","ident":"FR-001-C01","descripcion":"FR-001-C01: Input 0 → Expected result 32","estado":"Ratified","protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":"cases/FR-001.md:19","id":"cases/FR-001.md#FR-001-C01","tipo":"caso","ruta":"cases/FR-001.md","titulo":"C01 · 0 → 32","propietario":null,"ratificadoPor":"Ann Parker"},{"contenedor":"cases/FR-001.md","ident":"FR-001-C02","descripcion":"FR-001-C02: Input 100 → Expected result 212","estado":"Ratified","protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":"cases/FR-001.md:20","id":"cases/FR-001.md#FR-001-C02","tipo":"caso","ruta":"cases/FR-001.md","titulo":"C02 · 100 → 212","propietario":null,"ratificadoPor":"Ann Parker"},{"contenedor":null,"ident":null,"descripcion":null,"estado":null,"protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"docs/glossary.md","tipo":"glosario","ruta":"docs/glossary.md","titulo":"Glossary","propietario":"Ann Parker","ratificadoPor":"Ann Parker"},{"contenedor":"docs/glossary.md","ident":"celsius-degree","descripcion":"Unit of temperature in which water freezes at 0 and boils at 100.","estado":"Ratified","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":"docs/glossary.md:23","id":"docs/glossary.md#celsius-degree","tipo":"termino","ruta":"docs/glossary.md","titulo":"degree Celsius","propietario":"Ann Parker"},{"contenedor":"docs/glossary.md","ident":"celsius-temperature","descripcion":"Number that measures a temperature in degrees Celsius.","estado":"Ratified","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":"docs/glossary.md:24","id":"docs/glossary.md#celsius-temperature","tipo":"termino","ruta":"docs/glossary.md","titulo":"temperature in Celsius","propietario":"Ann Parker"},{"contenedor":"docs/glossary.md","ident":"fahrenheit-temperature","descripcion":"Number that measures the same temperature in degrees Fahrenheit.","estado":"Ratified","protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":"docs/glossary.md:25","id":"docs/glossary.md#fahrenheit-temperature","tipo":"termino","ruta":"docs/glossary.md","titulo":"temperature in Fahrenheit","propietario":"Ann Parker"},{"contenedor":null,"ident":null,"descripcion":"Protected test inventory: one entry per case, with its test and the value being watched.","estado":null,"protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"tests/protected-tests.yaml","tipo":"prueba","ruta":"tests/protected-tests.yaml","titulo":"tests/protected-tests.yaml"},{"contenedor":"tests/protected-tests.yaml","ident":"FR-001-C01","descripcion":"Protected test entry: FR-001-C01 · Value 32 · Test tests/protected/FR-001.mjs","estado":null,"protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":"tests/protected-tests.yaml:2","id":"tests/protected-tests.yaml#FR-001-C01","tipo":"prueba","ruta":"tests/protected-tests.yaml","titulo":"Entry C01","propietario":"Ann Parker"},{"contenedor":"tests/protected-tests.yaml","ident":"FR-001-C02","descripcion":"Protected test entry: FR-001-C02 · Value 212 · Test tests/protected/FR-001.mjs","estado":null,"protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":"tests/protected-tests.yaml:8","id":"tests/protected-tests.yaml#FR-001-C02","tipo":"prueba","ruta":"tests/protected-tests.yaml","titulo":"Entry C02","propietario":"Ann Parker"},{"contenedor":null,"ident":"FR-001","descripcion":"Executable test file: run 2, passing 2, failing 0","estado":null,"protegida":true,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"tests/protected/FR-001.mjs","tipo":"prueba","ruta":"tests/protected/FR-001.mjs","titulo":"FR-001.mjs"},{"contenedor":null,"ident":null,"descripcion":null,"estado":null,"protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"src/conversion.mjs","tipo":"codigo","ruta":"src/conversion.mjs","titulo":"src/conversion.mjs"},{"contenedor":null,"ident":null,"descripcion":null,"estado":null,"protegida":false,"responsables":[],"vigila":[],"procedencia":"declarado","fuente":null,"id":"README.md","tipo":"leeme","ruta":"README.md","titulo":"Temperature converter (3.0.0 example)"}],"vinculos":[{"de":"intentions/INT-0001.md","a":"changes/archive/basic-conversion/proposal.md","tipo":"origina","clave":null,"campo":"motivates","procedencia":"declarado","fuente":"changes/archive/basic-conversion/proposal.md:6","regla":null},{"de":"intentions/INT-0001.md","a":"specs/conversion/FR-001.md","tipo":"origina","clave":null,"campo":"gives-rise-to","procedencia":"declarado","fuente":"specs/conversion/FR-001.md:13","regla":null},{"de":"adr/ADR-001.md","a":"specs/conversion/FR-001.md","tipo":"condiciona","clave":null,"campo":"governs","procedencia":"declarado","fuente":"specs/conversion/FR-001.md:15","regla":null},{"de":"src/conversion.mjs","a":"specs/conversion/FR-001.md","tipo":"cumple","clave":null,"campo":"implements","procedencia":"declarado","fuente":"specs/conversion/FR-001.md:17","regla":null},{"de":"specs/conversion/FR-001.md","a":"docs/glossary.md#celsius-degree","tipo":"usa","clave":null,"campo":"uses-terms","procedencia":"declarado","fuente":"specs/conversion/FR-001.md:9","regla":null},{"de":"cases/FR-001.md#FR-001-C01","a":"specs/conversion/FR-001.md","tipo":"concreta","clave":null,"campo":"is-case-of","procedencia":"declarado","fuente":"cases/FR-001.md:19","regla":null},{"de":"cases/FR-001.md#FR-001-C02","a":"specs/conversion/FR-001.md","tipo":"concreta","clave":null,"campo":"is-case-of","procedencia":"declarado","fuente":"cases/FR-001.md:20","regla":null},{"de":"docs/glossary.md#celsius-temperature","a":"docs/glossary.md#fahrenheit-temperature","tipo":"calcula","clave":null,"campo":"contributes-to","procedencia":"declarado","fuente":"docs/glossary.md:25","regla":null},{"de":"tests/protected-tests.yaml#FR-001-C01","a":"specs/conversion/FR-001.md","tipo":"protege","clave":null,"campo":"protects-requirement","procedencia":"declarado","fuente":"tests/protected-tests.yaml:1","regla":null},{"de":"tests/protected-tests.yaml#FR-001-C01","a":"cases/FR-001.md#FR-001-C01","tipo":"protege","clave":null,"campo":"protects-case","procedencia":"declarado","fuente":"tests/protected-tests.yaml:2","regla":null},{"de":"tests/protected-tests.yaml#FR-001-C01","a":"tests/protected/FR-001.mjs","tipo":"usa","clave":null,"campo":"uses-test","procedencia":"declarado","fuente":"tests/protected-tests.yaml:4","regla":null},{"de":"tests/protected-tests.yaml#FR-001-C02","a":"specs/conversion/FR-001.md","tipo":"protege","clave":null,"campo":"protects-requirement","procedencia":"declarado","fuente":"tests/protected-tests.yaml:7","regla":null},{"de":"tests/protected-tests.yaml#FR-001-C02","a":"cases/FR-001.md#FR-001-C02","tipo":"protege","clave":null,"campo":"protects-case","procedencia":"declarado","fuente":"tests/protected-tests.yaml:8","regla":null},{"de":"tests/protected-tests.yaml#FR-001-C02","a":"tests/protected/FR-001.mjs","tipo":"usa","clave":null,"campo":"uses-test","procedencia":"declarado","fuente":"tests/protected-tests.yaml:10","regla":null},{"de":"tests/protected/FR-001.mjs","a":"cases/FR-001.md#FR-001-C01","tipo":"comprueba","clave":null,"campo":"cites-case","procedencia":"inferido","fuente":"tests/protected/FR-001.mjs:5","regla":"executed-test-title-cites-case"},{"de":"tests/protected/FR-001.mjs","a":"cases/FR-001.md#FR-001-C02","tipo":"comprueba","clave":null,"campo":"cites-case","procedencia":"inferido","fuente":"tests/protected/FR-001.mjs:9","regla":"executed-test-title-cites-case"}],"programas":[],"estados":[{"id":"e1","commit":null,"fecha":null,"titulo":"Working tree","piezas":["intentions/INT-0001.md","specs/conversion/FR-001.md","adr/ADR-001.md","intentions/purpose.md","changes/archive/basic-conversion/proposal.md","changes/archive/basic-conversion/deltas.md","changes/archive/basic-conversion/plan.md","changes/archive/basic-conversion/tasks.md","changes/archive/basic-conversion/closing.md","cases/FR-001.md","cases/FR-001.md#FR-001-C01","cases/FR-001.md#FR-001-C02","docs/glossary.md","docs/glossary.md#celsius-degree","docs/glossary.md#celsius-temperature","docs/glossary.md#fahrenheit-temperature","tests/protected-tests.yaml","tests/protected-tests.yaml#FR-001-C01","tests/protected-tests.yaml#FR-001-C02","tests/protected/FR-001.mjs","src/conversion.mjs","README.md"],"valores":{}}],"peticiones":[],"discrepancias":[],"avisos":[{"tipo":"verja-sin-resultados","pieza":null,"texto":"The viewer has no execution results: what it shows about tests comes from what the extractor ran while reading the project, not from a gate record."}]}};
window.ESQUEMA_VISOR = {"$schema":"https://json-schema.org/draft/2020-12/schema","$id":"visor-sdd/1","title":"vista.json: lo que el visor sabe de un proyecto","type":"object","additionalProperties":false,"required":["formato","generado","origen","proyecto","cobertura","piezas","vinculos","programas","estados","peticiones","discrepancias","avisos"],"properties":{"formato":{"const":"visor-sdd/1"},"generado":{"type":"string","pattern":"^\\d{4}-\\d{2}-\\d{2}$"},"origen":{"type":"object","additionalProperties":false,"required":["tipo"],"properties":{"tipo":{"enum":["extractor","guion"]},"version":{"type":"string"},"autor":{"type":"string"},"nota":{"type":"string"}}},"proyecto":{"type":"object","additionalProperties":false,"required":["nombre","rama","commit"],"properties":{"nombre":{"type":"string","minLength":1},"descripcion":{"type":["string","null"]},"rama":{"type":["string","null"]},"commit":{"type":["string","null"]},"servidor":{"description":"Obsoleto desde D24: ahora va en `local.servidor`. Los casos antiguos lo traen aquí.","type":["object","null"],"additionalProperties":false,"required":["rama","commit","delante","detras"],"properties":{"rama":{"type":"string"},"commit":{"type":"string"},"delante":{"type":"integer","minimum":0,"description":"Commits de la rama que el servidor no tiene."},"detras":{"type":"integer","minimum":0,"description":"Commits del servidor que la rama no tiene."}}},"idioma":{"enum":["es","en"],"description":"Idioma de la interfaz del visor para este caso. Si falta, castellano."}}},"cobertura":{"type":"object","additionalProperties":false,"required":["estructura","enlaces","verja","valores"],"properties":{"estructura":{"type":"boolean"},"enlaces":{"enum":["completos","parcial","ninguno"]},"verja":{"enum":["registrada","configurada","ninguna"]},"valores":{"enum":["declarados","parcial","ninguno"]}}},"piezas":{"type":"array","items":{"$ref":"#/$defs/pieza"}},"vinculos":{"type":"array","items":{"$ref":"#/$defs/vinculo"}},"programas":{"type":"array","items":{"$ref":"#/$defs/programa"}},"estados":{"type":"array","minItems":1,"items":{"$ref":"#/$defs/estado"}},"peticiones":{"type":"array","items":{"$ref":"#/$defs/peticion"}},"discrepancias":{"type":"array","items":{"$ref":"#/$defs/discrepancia"}},"avisos":{"type":"array","items":{"$ref":"#/$defs/aviso"}},"contenidos":{"type":"object","description":"Texto de los ficheros, una vez por versión (D12): clave = huella del blob en Git (12 caracteres). Opcional.","additionalProperties":{"type":"string"}},"pendientes":{"type":"array","description":"Vínculos previstos (D16) cuyo destino no existe al terminar la historia: el cambio que los escribe sigue abierto o nunca llegó a dar de alta lo que anunciaba.","items":{"type":"object","additionalProperties":false,"required":["pieza","destino","tipo","procedencia"],"properties":{"pieza":{"type":"string"},"destino":{"type":"string","description":"identificador del requisito o del caso que debería existir"},"entidad":{"enum":["requisito","caso",null]},"sentido":{"enum":["saliente","entrante"]},"tipo":{"$ref":"#/$defs/vinculo/properties/tipo"},"campo":{"type":["string","null"]},"procedencia":{"$ref":"#/$defs/procedencia"},"fuente":{"$ref":"#/$defs/fuente"},"regla":{"type":["string","null"]},"estados":{"type":"array","items":{"type":"string"}}}}},"local":{"type":"object","additionalProperties":false,"required":["clon"],"description":"Metadatos de este clon (D24): no forman parte de la parte determinista de la vista.","properties":{"clon":{"type":"string","description":"nombre de la carpeta del clon"},"nombreDelClon":{"type":"boolean","description":"true si proyecto.nombre salió del nombre del clon porque no se pidió otro"},"servidor":{"description":"Obsoleto desde D24: ahora va en `local.servidor`. Los casos antiguos lo traen aquí.","type":["object","null"],"additionalProperties":false,"required":["rama","commit","delante","detras"],"properties":{"rama":{"type":"string"},"commit":{"type":"string"},"delante":{"type":"integer","minimum":0,"description":"Commits de la rama que el servidor no tiene."},"detras":{"type":"integer","minimum":0,"description":"Commits del servidor que la rama no tiene."}}}}}},"$defs":{"procedencia":{"enum":["declarado","inferido","deducido","guion"]},"fuente":{"type":["string","null"],"description":"ruta o ruta:línea donde consta"},"tipoPieza":{"enum":["proposito","intencion","cambio","requisito","caso","decision","contrato","codigo","prueba","evidencia","verja","instrucciones","revision","hallazgo","comportamiento","termino","otro","glosario","bitacora","relevo","metodo","dominio","leeme","capacidad","pareja"]},"valor":{"type":["string","null"]},"pieza":{"type":"object","additionalProperties":false,"required":["id","tipo","ruta","titulo","procedencia"],"properties":{"id":{"type":"string","minLength":1},"tipo":{"$ref":"#/$defs/tipoPieza"},"ruta":{"type":"string"},"contenedor":{"type":["string","null"]},"ident":{"type":["string","null"]},"titulo":{"type":"string"},"descripcion":{"type":["string","null"]},"estado":{"type":["string","null"]},"protegida":{"type":"boolean"},"responsables":{"type":"array","items":{"type":"string"}},"vigila":{"type":"array","items":{"type":"object","additionalProperties":false,"required":["clave"],"properties":{"clave":{"type":"string"},"nombre":{"type":["string","null"]},"unidad":{"type":["string","null"]}}}},"procedencia":{"$ref":"#/$defs/procedencia"},"fuente":{"$ref":"#/$defs/fuente"},"regla":{"type":["string","null"],"description":"Con `procedencia: deducido`, la regla con la que el visor dedujo el tipo de la pieza (D28): `tipo-por-ruta` o `tipo-por-presentacion`."},"rutas":{"type":"array","description":"Historial de rutas de una pieza que cambia de carpeta al archivarse (D29), con los estados en que vivió en cada una.","items":{"type":"object","additionalProperties":false,"required":["ruta","estados"],"properties":{"ruta":{"type":"string"},"estados":{"type":"array","items":{"type":"string"}}}}},"vigencias":{"type":"array","description":"La ficha de la pieza por vigencia (D32, D38): estado, fuente, protección, tipo, procedencia, regla, responsables y unidades, por tramos de estados. Los campos de la pieza son los del último estado.","items":{"allOf":[{"$ref":"#/$defs/ficha"}],"type":"object","required":["estados"],"properties":{"estados":{"type":"array","items":{"type":"string"}}},"unevaluatedProperties":false}},"propietario":{"type":["string","null"],"description":"Persona que responde del documento (`owner`). No es quien lo aprueba: eso es `responsables` (CODEOWNERS)."},"ratificadoPor":{"type":["string","null"],"description":"Persona que ratificó el documento (`ratified-by`)."}}},"vinculo":{"type":"object","additionalProperties":false,"required":["de","a","tipo","procedencia"],"properties":{"de":{"type":"string"},"a":{"type":"string"},"tipo":{"enum":["sirve","origina","condiciona","concreta","cumple","limita","comprueba","protege","autoriza","usa","lanza","cierra","vigila","menciona","revisa","rige","relaciona","amplia","calcula","pertenece","sustituye","resultado","modifica","elimina","renombra"]},"clave":{"type":["string","null"]},"campo":{"type":["string","null"]},"procedencia":{"$ref":"#/$defs/procedencia"},"fuente":{"$ref":"#/$defs/fuente"},"regla":{"type":["string","null"]},"estados":{"type":"array","items":{"type":"string"},"description":"Estados en que el vínculo está declarado o se infiere. Si falta, vale en todos los estados en que existen sus dos extremos."},"previsto":{"type":"boolean","description":"Vínculo previsto (D16): lo escribe un cambio abierto hacia algo que ese mismo cambio da de alta (un requisito o un caso que su delta añade) y que todavía no existe en la rama. Vale solo en los estados que dice `estados`; no es un enlace roto."},"origen":{"type":"object","additionalProperties":false,"description":"Rutas reales de los extremos cuando difieren de su identidad archivada (D29): lo que el vínculo decía mientras el cambio estaba abierto.","properties":{"de":{"type":"string"},"a":{"type":"string"}}},"simbolo":{"type":"string","description":"En un vínculo `vigila`, el símbolo del fichero de código que lleva el valor (D39): dos requisitos pueden vigilar la misma clave en un mismo fichero por constantes distintas."}}},"programa":{"type":"object","additionalProperties":false,"required":["id","nombre","orden","procedencia"],"properties":{"id":{"type":"string"},"nombre":{"type":"string"},"orden":{"type":"string"},"pieza":{"type":["string","null"]},"procedencia":{"$ref":"#/$defs/procedencia"},"fuente":{"$ref":"#/$defs/fuente"}}},"estado":{"type":"object","additionalProperties":false,"required":["id","titulo","piezas","valores"],"properties":{"id":{"type":"string"},"commit":{"type":["string","null"]},"fecha":{"type":["string","null"]},"titulo":{"type":"string"},"piezas":{"type":"array","items":{"type":"string"}},"valores":{"type":"object","additionalProperties":{"type":"object","additionalProperties":{"$ref":"#/$defs/valor"}}},"enlaces":{"enum":["completos","parcial","ninguno"],"description":"Cobertura de enlaces en este estado (D11). Si falta, se usa la del proyecto."},"ficheros":{"type":"object","description":"Ruta → huella en «contenidos» de cada fichero de texto de este estado (D12). Opcional.","additionalProperties":{"type":"string"}}}},"resultado":{"enum":["pasa","falla","no-ejecutado"]},"verja":{"type":["object","null"],"additionalProperties":false,"required":["procedencia","resultados"],"properties":{"procedencia":{"enum":["registrada","deducido","guion"]},"resultados":{"type":"object","additionalProperties":{"$ref":"#/$defs/resultado"}},"fuente":{"$ref":"#/$defs/fuente"},"nota":{"type":["string","null"]}}},"cambioPaso":{"type":"object","additionalProperties":false,"required":["pieza","accion"],"properties":{"pieza":{"type":"string"},"accion":{"enum":["crea","modifica","borra"]},"valores":{"type":"object","additionalProperties":{"$ref":"#/$defs/valor"}},"diff":{"type":["string","null"],"description":"diff unificado del fichero (git diff -U3), recortado; null si es binario o no consta"},"truncado":{"type":"boolean"},"lineas":{"type":["object","null"],"additionalProperties":false,"properties":{"mas":{"type":"integer"},"menos":{"type":"integer"}}}}},"paso":{"type":"object","additionalProperties":false,"required":["n","titulo","cambian"],"properties":{"n":{"type":"integer","minimum":1},"titulo":{"type":"string"},"texto":{"type":["string","null"]},"quien":{"enum":["persona","agente","oraculo","trinquete","verja",null]},"commit":{"type":["string","null"]},"cambian":{"type":"array","items":{"$ref":"#/$defs/cambioPaso"}},"ratifica":{"type":"boolean"},"paquete":{"type":["array","null"],"items":{"type":"string"}},"verja":{"type":["object","null"],"additionalProperties":{"$ref":"#/$defs/resultado"}},"aprueba":{"enum":["espera","aprobada",null]},"foco":{"type":"array","items":{"type":"string"}},"enlaces":{"enum":["completos","parcial","ninguno"],"description":"Cobertura de enlaces en este paso (D11). Si falta, la del estado de partida."},"fase":{"enum":["propuesta","ratificacion","implementacion","integracion","abandono","posterior"],"description":"Fase del paso, deducida de datos declarados del commit (D17). Con `procedencia: deducido`, `regla` dice cuál."},"procedencia":{"$ref":"#/$defs/procedencia"},"regla":{"type":["string","null"]},"estado":{"type":["string","null"],"description":"El estado de la rama que es la instantánea de este paso (D23), cuando el commit del paso está en la rama pintada. Con él el visor no reconstruye las piezas: usa las del estado."},"piezas":{"type":"array","items":{"type":"string"},"description":"Las piezas de la instantánea del commit del paso, cuando ese commit no está en la rama pintada (un paso de una rama de trabajo fusionada) (D23)."},"valores":{"type":"object","additionalProperties":{"type":"object","additionalProperties":{"$ref":"#/$defs/valor"}}},"vinculos":{"type":"array","items":{"$ref":"#/$defs/vinculo"},"description":"Los vínculos de la instantánea de este commit cuando no está en la rama pintada (un paso de una rama fusionada) (D26). Si el paso tiene `estado`, valen los vínculos de ese estado."},"fichas":{"type":"object","description":"Ficha de las piezas en la instantánea de un paso de rama fusionada (D32, D38), solo donde difiere de la del último estado.","additionalProperties":{"$ref":"#/$defs/ficha"}},"previstos":{"type":"array","description":"Vínculos previstos (D16, D38) de la instantánea de este commit de una rama fusionada, resueltos contra la rama al terminar.","items":{"$ref":"#/$defs/vinculo"}},"pendientes":{"type":"array","description":"Previstos de la instantánea de este commit cuyo destino no existe al terminar (D16, D38).","items":{"type":"object","additionalProperties":false,"required":["pieza","destino","tipo","procedencia"],"properties":{"pieza":{"type":"string"},"destino":{"type":"string","description":"identificador del requisito o del caso que debería existir"},"entidad":{"enum":["requisito","caso",null]},"sentido":{"enum":["saliente","entrante"]},"tipo":{"$ref":"#/$defs/vinculo/properties/tipo"},"campo":{"type":["string","null"]},"procedencia":{"$ref":"#/$defs/procedencia"},"fuente":{"$ref":"#/$defs/fuente"},"regla":{"type":["string","null"]},"estados":{"type":"array","items":{"type":"string"}}}}}}},"peticion":{"type":"object","additionalProperties":false,"required":["id","antes","despues","situacion","ficheros","commits"],"properties":{"id":{"type":"string"},"titulo":{"type":["string","null"]},"intencion":{"type":["string","null"]},"frase":{"type":["string","null"]},"cambio":{"type":["string","null"]},"antes":{"type":"string"},"despues":{"type":["string","null"]},"situacion":{"enum":["integrada","abandonada","abierta","borrador","sin-peticion"]},"commits":{"type":"array","items":{"type":"object","additionalProperties":false,"required":["commit"],"properties":{"commit":{"type":"string"},"fecha":{"type":["string","null"]},"mensaje":{"type":["string","null"]}}}},"ficheros":{"type":"array","items":{"type":"object","additionalProperties":false,"required":["pieza","accion"],"properties":{"pieza":{"type":"string"},"accion":{"enum":["crea","modifica","borra"]},"diff":{"type":["string","null"],"description":"diff unificado del fichero (git diff -U3), recortado; null si es binario o no consta"},"truncado":{"type":"boolean"},"lineas":{"type":["object","null"],"additionalProperties":false,"properties":{"mas":{"type":"integer"},"menos":{"type":"integer"}}}}}},"ratificacion":{"type":["object","null"],"additionalProperties":false,"required":["procedencia"],"properties":{"quien":{"type":["string","null"]},"fecha":{"type":["string","null"]},"procedencia":{"$ref":"#/$defs/procedencia"},"fuente":{"$ref":"#/$defs/fuente"}}},"verja":{"$ref":"#/$defs/verja"},"aprobacion":{"type":["object","null"],"additionalProperties":false,"required":["estado","procedencia","quien"],"properties":{"quien":{"type":"array","items":{"type":"string"}},"procedencia":{"$ref":"#/$defs/procedencia"},"fuente":{"$ref":"#/$defs/fuente"},"estado":{"enum":["acreditada","prevista"],"description":"acreditada: hay constancia de que aprobó (revisión registrada, guion). prevista: solo se sabe a quién le toca, por ejemplo por CODEOWNERS."}}},"pasos":{"type":["array","null"],"items":{"$ref":"#/$defs/paso"}},"nota":{"type":["string","null"],"description":"de dónde sale lo que cuenta esta petición, si no es del repositorio"},"procedencia":{"$ref":"#/$defs/procedencia","description":"Cómo se sabe que esta petición existe. La petición de arranque (D18) es `declarado`: conocimiento-agentico.json la nombra."},"fuente":{"$ref":"#/$defs/fuente"},"regla":{"type":["string","null"],"description":"Regla con la que se dedujo la procedencia, cuando es `deducido` (p. ej. arranque-p142-instalada)."},"cambiosValor":{"type":"array","description":"Valores vigilados que cambian por los commits de esta petición y solo por ellos (D27), de lo que valía antes del primero a lo que vale después del último.","items":{"type":"object","additionalProperties":false,"required":["pieza","clave","antes","despues"],"properties":{"pieza":{"type":"string"},"clave":{"type":"string"},"antes":{"type":["string","null"]},"despues":{"type":["string","null"]},"unidad":{"type":["string","null"],"description":"Unidad del valor después de los commits de la petición (D20)."},"unidadAntes":{"type":["string","null"],"description":"Unidad del valor antes de ellos, si cambió."}}}}}},"discrepancia":{"type":"object","additionalProperties":false,"required":["requisito","clave","pieza","espera","dice"],"properties":{"estado":{"type":["string","null"]},"peticion":{"type":["string","null"]},"paso":{"type":["integer","null"]},"requisito":{"type":"string"},"clave":{"type":"string"},"pieza":{"type":"string"},"espera":{"$ref":"#/$defs/valor"},"dice":{"$ref":"#/$defs/valor"}}},"aviso":{"type":"object","additionalProperties":false,"required":["tipo","texto"],"properties":{"tipo":{"enum":["sin-enlace","enlace-roto","sin-prueba","sin-caso","cabecera-en-prosa","sin-peticion","valor-sin-sitio","valor-no-comprobado","verja-sin-resultados","otro"]},"pieza":{"type":["string","null"]},"texto":{"type":"string"},"estado":{"type":["string","null"],"description":"Primer estado en que vale el aviso. Si falta, vale para todo el proyecto."},"hasta":{"type":["string","null"],"description":"Último estado en que vale el aviso (D10). Si falta o es null, sigue valiendo en el último estado."}}},"ficha":{"type":"object","additionalProperties":false,"required":["estado","fuente","protegida","tipo","procedencia","regla","responsables","vigila"],"properties":{"estado":{"type":["string","null"]},"fuente":{"type":["string","null"]},"protegida":{"type":"boolean"},"tipo":{"type":["string","null"]},"procedencia":{"type":["string","null"]},"regla":{"type":["string","null"]},"responsables":{"type":"array","items":{"type":"string"}},"vigila":{"type":"array","items":{"type":"object","additionalProperties":false,"properties":{"clave":{"type":"string"},"nombre":{"type":["string","null"]},"unidad":{"type":["string","null"]}}}}}}}};
(() => {
// ── modelo.js
// Lo que el visor sabe de un proyecto, calculado solo a partir de vista.json (contrato visor-sdd/1).
// Funciones puras: no tocan el DOM, para poder comprobarlas con node --test.

const BANDAS = [
  { id: 'int', n: 'Intenciones', tipos: ['proposito', 'intencion'], color: '#80619D', que: 'Lo que pide una persona, con sus palabras.' },
  { id: 'cam', n: 'Cambios', tipos: ['cambio', 'evidencia'], color: '#C5783E', que: 'Propuesta, delta y cierre de cada petición.' },
  { id: 'spec', n: 'Especificación', tipos: ['requisito', 'caso', 'decision', 'contrato', 'termino', 'glosario', 'capacidad'], color: '#3768A4', que: 'Requisitos, casos, decisiones y contratos vigentes.' },
  { id: 'rev', n: 'Revisiones', tipos: ['revision', 'hallazgo', 'comportamiento', 'pareja'], color: '#80619D', que: 'Revisiones, observaciones y correspondencias: lo que una pieza encontró al examinar el proyecto.' },
  { id: 'test', n: 'Pruebas', tipos: ['prueba'], color: '#4A825B', que: 'Lo que comprueba que el código cumple.' },
  { id: 'code', n: 'Código', tipos: ['codigo'], color: '#17365D', que: 'Lo que se ejecuta.' },
  { id: 'verja', n: 'Verja', tipos: ['verja'], color: '#5C6B7C', que: 'Programas que dan verde o rojo y quién aprueba cada carpeta.' },
  { id: 'otros', n: 'Instrucciones y otros', tipos: ['instrucciones', 'bitacora', 'relevo', 'metodo', 'dominio', 'leeme', 'otro'], color: '#8E9BAB', que: 'Instrucciones para el agente, bitácora y relevo, la copia instalada del método, el modelo de dominio, las notas de carpeta y los ficheros sin papel.' },
];
const BANDA_DE = Object.fromEntries(BANDAS.flatMap((b) => b.tipos.map((t) => [t, b.id])));

// Signo con el que se dibuja cada tipo de vínculo (tabla del contrato).
const SIGNO = {
  sirve: 'acota', origina: 'origen', condiciona: 'acota', concreta: 'origen', cumple: 'origen', limita: 'acota',
  comprueba: 'comprueba', protege: 'comprueba', autoriza: 'autoriza', usa: 'usa', lanza: 'origen', cierra: 'origen', vigila: 'origen', menciona: 'usa',
  revisa: 'comprueba', rige: 'acota', relaciona: 'usa', amplia: 'acota', calcula: 'origen',
  pertenece: 'acota', sustituye: 'origen', resultado: 'comprueba', modifica: 'origen', elimina: 'acota', renombra: 'origen',
};
const VERBO = {
  sirve: ['Sirve a', 'Le sirven'], origina: ['Da lugar a', 'Sale de'], condiciona: ['Condiciona', 'Lo condiciona'],
  concreta: ['Concreta', 'Lo concretan'], cumple: ['Cumple', 'Lo cumplen'], limita: ['Limita', 'Lo limitan'],
  comprueba: ['Comprueba', 'Lo comprueban'], protege: ['Protege', 'Lo protege'], autoriza: ['Aprueba', 'Lo aprueban'],
  usa: ['Usa', 'Lo usan'], lanza: ['Lanza', 'Lo lanza'], cierra: ['Cierra', 'Lo cierra'], vigila: ['Vigila un valor en', 'Repite un valor de'], menciona: ['Menciona', 'Lo mencionan'],
  revisa: ['Revisa', 'Lo revisan'], rige: ['Rige', 'Lo rige'], relaciona: ['Se relaciona con', 'Se relaciona con'], amplia: ['Amplía', 'Lo amplía'], calcula: ['Sirve para calcular', 'Se calcula con'],
  pertenece: ['Pertenece a', 'Agrupa a'], sustituye: ['Sustituye a', 'Lo sustituye'], resultado: ['Registra el resultado de', 'Su resultado lo registra'],
  modifica: ['Modifica', 'Lo modifica'], elimina: ['Elimina', 'Lo elimina'], renombra: ['Renombra', 'Lo renombra'],
};

const QUIEN = {
  persona: ['Lo hace una persona', '#80619D'], agente: ['Lo hace el agente', '#C5783E'], oraculo: ['Trabaja el oráculo', '#3768A4'],
  trinquete: ['Trabaja el trinquete', '#4A825B'], verja: ['Lo hace la verja', '#17365D'],
};
const SIN_QUIEN = ['No consta quién', '#8E9BAB'];

function construir(vista) {
  // Un vínculo previsto (D16) vale mientras su destino todavía no existe: no es un cable del mapa.
  if (vista.vinculos.some((v) => v.previsto)) vista = { ...vista, previstos: vista.vinculos.filter((v) => v.previsto), vinculos: vista.vinculos.filter((v) => !v.previsto) };
  const M = { vista, P: {}, E: {}, PET: {}, unidad: {}, unidadReq: {}, nombreClave: {}, hijos: {} };
  for (const p of vista.piezas) {
    M.P[p.id] = { ...p, banda: BANDA_DE[p.tipo] || 'otros' };
    // D4: los requisitos de un fichero comparten su historia y su diff.
    if (p.contenedor && p.contenedor !== p.id) (M.hijos[p.contenedor] ||= []).push(p.id);
    for (const v of p.vigila || []) {
      // D20: la unidad es del requisito que vigila la clave («tope» en kilos en uno, en euros en otro). `M.unidad[clave]` solo
      // vale si todos los requisitos que la vigilan están de acuerdo; si no, queda vacía y se pregunta por requisito.
      (M.unidadReq[p.id] ||= {})[v.clave] = v.unidad || '';
      if (!(v.clave in M.unidad)) M.unidad[v.clave] = v.unidad || '';
      else if (M.unidad[v.clave] !== (v.unidad || '')) M.unidad[v.clave] = '';
      if (v.nombre && !M.nombreClave[v.clave]) M.nombreClave[v.clave] = v.nombre;
    }
  }
  vista.estados.forEach((e, i) => { M.E[e.id] = { ...e, i, presentes: new Set(e.piezas) }; });
  for (const p of vista.peticiones) {
    const pasos = p.pasos || [];
    const pasoDe = {};
    pasos.forEach((x) => x.cambian.forEach((c) => { if (!(c.pieza in pasoDe)) pasoDe[c.pieza] = x.n; }));
    M.PET[p.id] = { ...p, pasoDe, nPasos: pasos.length };
  }
  M.ordenEstados = vista.estados.map((e) => e.id);
  M.vecinos = {};
  for (const v of vista.vinculos) {
    (M.vecinos[v.de] ||= []).push(v);
    (M.vecinos[v.a] ||= []).push(v);
  }
  return M;
}

// D10: vínculos vigentes en un estado (sin «estados», valen siempre que existan sus extremos).
// Además, sus dos extremos tienen que estar presentes (un programa de la verja cuenta siempre como presente).
const vigentes = (M, estado, presentes = M.E[estado]?.presentes) => M.vista.vinculos.filter((v) =>
  (!v.estados || v.estados.includes(estado)) && (!presentes || [v.de, v.a].every((x) => presentes.has(x) || !M.P[x])));
// D32: la ficha de una pieza tal como era en un estado (estado, fuente, protección); sin estado, la del último.
const fichaEn = (M, id, estado, fichas = null) => {
  const pz = M.P[id];
  if (fichas?.[id]) return { ...pz, ...fichas[id] }; // la de la instantánea de un paso de rama fusionada
  const v = estado && pz?.vigencias?.find((x) => x.estados.includes(estado));
  if (!v) return pz;
  const { estados: _e, ...ficha } = v; // D38: toda la ficha por vigencia (tipo, procedencia, regla, responsables, unidades)
  return { ...pz, ...ficha };
};
// Fichero físico de una pieza y número de ficheros (no de piezas) de un conjunto.
const ficheroDe = (M, id) => M.P[id]?.contenedor || id;
const cuantosFicheros = (M, ids) => new Set([...ids].map((id) => ficheroDe(M, id))).size;
const conHijos = (M, ids) => { const s = new Set(ids); for (const id of ids) for (const h of M.hijos[id] || []) s.add(h); return s; };
// D11: la aprobación solo es «aprobada» con constancia; si no, a lo sumo «prevista».
const aprobacionFinal = (p) => (!p.despues ? null : p.aprobacion?.estado === 'acreditada' ? 'aprobada' : p.aprobacion ? 'prevista' : null);
// D11: una discrepancia se da por resuelta solo si el sitio ya dice lo que espera el requisito.
// Lo esperado es lo que el requisito dice en ese momento (si ha cambiado de 250 a 300, ya no vale 250).
const esperaAhora = (valores, d) => { const r = valores[d.requisito] || {}; return d.clave in r ? r[d.clave] : d.espera; }; // null explícito: ya no promete nada
const resuelta = (valores, d) => { const x = (valores[d.pieza] || {})[d.clave]; const e = esperaAhora(valores, d); return x != null && e != null && String(x) === String(e); };

// La petición que produjo un estado.
const peticionDe = (M, estado) => Object.values(M.PET).find((p) => p.despues === estado) || null;

// ¿Está integrado lo que había en este estado? No si es un paso intermedio de una petición que aún no ha terminado, ni si la
// petición que llega a él está abierta o abandonada (D17).
function integradaEn(M, estado, pet) {
  const dueña = Object.values(M.PET).find((q) => (q.pasos ?? []).some((x) => x.estado === estado));
  if (dueña) return integradaEnPaso(dueña, dueña.pasos.find((x) => x.estado === estado).n);
  if (pet) return pet.situacion === 'integrada' || pet.situacion === 'sin-peticion';
  return true;
}

// D17: una petición queda integrada en el paso en que se archiva su cambio (fase `integracion`), no en el último: los pasos
// siguientes son modificaciones posteriores de algo ya integrado. Sin fases (casos sin modelo), en el último paso.
function pasoDeIntegracion(p) {
  const pasos = p.pasos ?? [];
  if (!pasos.length) return null;
  const j = pasos.find((x) => x.fase === 'integracion' || x.fase === 'posterior');
  return j ? j.n : pasos.some((x) => x.fase) ? null : pasos.length;
}
function integradaEnPaso(p, k) {
  if (p.situacion !== 'integrada') return false;
  const j = pasoDeIntegracion(p);
  return j !== null && k >= j;
}

// Qué hay en un momento: un estado de la rama, o una petición en un paso (paso null = petición terminada).
function momento(M, { estado = null, peticion = null, paso = null }) {
  if (!peticion) {
    const e = M.E[estado];
    const pet = peticionDe(M, estado);
    return {
      tipo: 'estado', estado, estadoFoto: estado, peticion: pet ? pet.id : null, paso: null,
      presentes: e.presentes, valores: e.valores, fantasmas: new Map(),
      tocadas: conHijos(M, pet ? pet.ficheros.map((f) => f.pieza) : []), pendientes: new Set(),
      discrepancias: M.vista.discrepancias.filter((d) => d.estado === estado),
      resueltas: [], ratificada: true, paquete: null, verja: pet ? pet.verja && pet.verja.resultados : null,
      aprueba: pet ? aprobacionFinal(pet) : null, integrada: integradaEn(M, estado, pet), vinculos: vigentes(M, estado),
      enlaces: e.enlaces || M.vista.cobertura?.enlaces,
    };
  }
  const p = M.PET[peticion];
  const antes = M.E[p.antes];
  const pasos = p.pasos || [];
  const k = paso === null ? pasos.length : paso;
  const presentes = new Set(antes.presentes);
  const valores = structuredClone(antes.valores);
  const tocadas = new Set(), fantasmas = new Map(), pendientes = new Set();
  let paquete = null, verja = undefined, aprueba = null, ratificada = !pasos.some((x) => x.ratifica);
  if (!pasos.length) {
    // Sin pasos: la petición se ve entera; si está integrada, con los valores del estado al que lleva.
    for (const f of p.ficheros) {
      tocadas.add(f.pieza);
      const con = [f.pieza, ...(M.hijos[f.pieza] || [])];
      if (f.accion === 'crea') con.forEach((id) => presentes.add(id));
      if (f.accion === 'borra') con.forEach((id) => presentes.delete(id));
    }
    // Integrada o abierta con destino: la instantánea exacta del estado al que lleva (los hijos de un fichero son los de hoy y
    // podrían no existir todavía en ese commit).
    if (p.despues) {
      presentes.clear(); M.E[p.despues].presentes.forEach((id) => presentes.add(id));
      for (const id of Object.keys(valores)) delete valores[id];
      Object.assign(valores, structuredClone(M.E[p.despues].valores));
    }
    paquete = new Set(p.ficheros.map((f) => f.pieza));
    verja = p.verja ? p.verja.resultados : null;
    aprueba = aprobacionFinal(p);
  } else {
    for (const x of pasos) {
      if (x.n <= k) {
        for (const c of x.cambian) {
          tocadas.add(c.pieza);
          // Crear o borrar un fichero crea o borra también los requisitos que contiene.
          const con = [c.pieza, ...(M.hijos[c.pieza] || [])];
          if (c.accion === 'crea') con.forEach((id) => presentes.add(id));
          if (c.accion === 'borra') con.forEach((id) => presentes.delete(id));
          if (c.valores && Object.keys(c.valores).length) valores[c.pieza] = { ...(valores[c.pieza] || {}), ...c.valores };
        }
        if (x.ratifica) ratificada = true;
        if (x.paquete) paquete = new Set([...(paquete || []), ...x.paquete]);
        if ('verja' in x) verja = x.verja;
        // Un paso no puede dar por aprobado lo que la petición solo tiene previsto (D11).
        if (x.aprueba !== undefined && x.aprueba !== null) aprueba = x.aprueba === 'aprobada' && p.aprobacion?.estado !== 'acreditada' ? (p.aprobacion ? 'prevista' : 'espera') : x.aprueba;
      } else {
        for (const c of x.cambian) {
          if (c.accion === 'crea') for (const id of [c.pieza, ...(M.hijos[c.pieza] || [])]) if (!presentes.has(id) && !fantasmas.has(id)) fantasmas.set(id, x.n);
          if (!tocadas.has(c.pieza)) pendientes.add(c.pieza);
        }
      }
    }
    if (paso === null && p.despues && aprueba !== 'aprobada') aprueba = aprobacionFinal(p);
    // D23: si el paso trae la instantánea de su commit (un estado de la rama o sus piezas), las piezas y los valores son
    // los de esa instantánea y no el resultado de ir sumando ficheros.
    const foto = pasos[k - 1];
    const fotoPiezas = foto && (foto.estado && M.E[foto.estado] ? M.E[foto.estado].presentes : foto.piezas ? new Set(foto.piezas) : null);
    if (fotoPiezas) {
      presentes.clear(); fotoPiezas.forEach((id) => presentes.add(id));
      const v = foto.estado && M.E[foto.estado] ? M.E[foto.estado].valores : foto.valores;
      if (v) for (const id of Object.keys(valores)) delete valores[id];
      if (v) Object.assign(valores, structuredClone(v));
      fantasmas.clear(); pendientes.clear();
      for (const x of pasos) if (x.n > k) for (const c of x.cambian) {
        if (c.accion === 'crea') for (const id of [c.pieza, ...(M.hijos[c.pieza] || [])]) if (!presentes.has(id) && !fantasmas.has(id)) fantasmas.set(id, x.n);
        if (!tocadas.has(c.pieza)) pendientes.add(c.pieza);
      }
    }
  }
  for (const h of conHijos(M, tocadas)) tocadas.add(h);
  // D17: solo está integrada la petición cuya situación lo es (una abierta o abandonada llega a un estado sin estar integrada).
  const integrada = !!p.despues && p.situacion === 'integrada' && (!pasos.length || integradaEnPaso(p, k));
  const disc = M.vista.discrepancias.filter((d) => d.peticion === p.id && (pasos.length ? d.paso === k : d.paso === null));
  const previas = pasos.length && k > 1 ? M.vista.discrepancias.filter((d) => d.peticion === p.id && d.paso === k - 1) : [];
  const clave = (d) => `${d.requisito}|${d.pieza}|${d.clave}`;
  const ahora = new Set(disc.map(clave));
  const resueltas = previas.filter((d) => !ahora.has(clave(d)) && resuelta(valores, d)).map((d) => ({ ...d, espera: esperaAhora(valores, d), dice: valores[d.pieza][d.clave] }));
  return {
    tipo: 'peticion', estado: p.despues, fichas: pasos[k - 1]?.fichas ?? null, estadoFoto: (pasos[k - 1]?.estado && M.E[pasos[k - 1].estado] ? pasos[k - 1].estado : null) ?? (pasos[k - 1] ? null : p.despues || p.antes), peticion: p.id, paso: pasos.length ? k : null,
    presentes, valores, fantasmas, tocadas, pendientes, discrepancias: disc, resueltas,
    ratificada, paquete, verja: verja === undefined ? null : verja, aprueba, integrada,
    // D26: con la instantánea de un paso, los vínculos son los de ese commit y no los del estado final.
    vinculos: vinculosDelPaso(M, pasos[k - 1], presentes) ?? vigentes(M, p.despues || p.antes, presentes),
    // Integrada: la del estado al que lleva. A medias: la del último paso que la registra; si ninguno, la de partida.
    enlaces: integrada ? M.E[p.despues].enlaces || M.vista.cobertura?.enlaces
      : (pasos.filter((x) => x.n <= k && x.enlaces).pop() || {}).enlaces || M.E[p.antes].enlaces || M.vista.cobertura?.enlaces,
  };
}

function vinculosDelPaso(M, foto, presentes) {
  if (!foto) return null;
  if (foto.estado && M.E[foto.estado]) return vigentes(M, foto.estado, presentes);
  if (foto.vinculos) return foto.vinculos.filter((v) => [v.de, v.a].every((x) => presentes.has(x) || !M.P[x]));
  return null;
}

// Paso en que la verja tomó su valor actual (para numerarla en la salida).
function pasoDeVerja(M, peticion, k) {
  const pasos = M.PET[peticion].pasos || [];
  let n = null;
  for (const x of pasos) if (x.n <= k && 'verja' in x) n = x.verja ? x.n : null;
  return n;
}

// Impacto de cambiar una pieza, con los vínculos del momento:
// actualizar = lo que sale de ella en cadena; cumplir = lo que comprueban las pruebas afectadas;
// revisar = lo que usa o comprueba algo de lo anterior, sin los programas de la verja.
function impacto(M, id, presentes, vinculos = M.vista.vinculos) {
  const vivo = (x) => presentes.has(x);
  const V = vinculos.filter((v) => vivo(v.de) && vivo(v.a) && v.tipo !== 'menciona');
  const sale = new Set(), cola = [id];
  while (cola.length) {
    const x = cola.shift();
    for (const v of V) {
      const desde = ['origina', 'modifica', 'elimina', 'renombra', 'concreta', 'vigila', 'cumple'].includes(v.tipo);
      let y = null;
      if (desde && ['origina', 'modifica', 'elimina', 'renombra'].includes(v.tipo) && v.de === x) y = v.a;
      if (desde && v.tipo === 'vigila' && v.de === x) y = v.a;
      if ((v.tipo === 'concreta' || v.tipo === 'cumple' || v.tipo === 'protege') && v.a === x) y = v.de;
      if (y && y !== id && !sale.has(y) && M.P[y]?.tipo !== 'cambio' && M.P[y]?.tipo !== 'intencion') { sale.add(y); cola.push(y); }
    }
  }
  const base = new Set([id, ...sale]);
  const cumplir = new Set();
  // Lo que comprueban las pruebas afectadas: tendrá que cumplir lo nuevo.
  for (const v of V) if (v.tipo === 'comprueba' && base.has(v.de) && !base.has(v.a) && M.P[v.a]?.tipo !== 'verja') cumplir.add(v.a);
  const todo = new Set([...base, ...cumplir]);
  const revisar = new Set();
  for (const v of V) {
    if (M.P[v.de]?.tipo === 'verja') continue;
    if ((v.tipo === 'usa' || v.tipo === 'comprueba') && todo.has(v.a) && !todo.has(v.de)) revisar.add(v.de);
  }
  const ord = (s) => [...s].sort();
  return { actualizar: ord(sale), cumplir: ord(cumplir), revisar: ord(revisar) };
}

// Texto de un valor con su unidad: «250 bolas».
// La unidad de una clave en una pieza: la que declara esa pieza (o su contenedor); si no la vigila, la de la clave si es única.
// D38: la unidad es la que declaraba la ficha de la pieza en ese estado (o en la instantánea de su paso); sin estado, la última.
const unidadDe = (M, pieza, clave, estado = null, fichas = null) => {
  clave = String(clave).split('#')[0]; // `clave#símbolo` (D39) lleva la unidad de la clave
  for (const id of [pieza, M.P[pieza]?.contenedor]) {
    const w = id && M.P[id] ? fichaEn(M, id, estado, fichas)?.vigila?.find((v) => v.clave === clave) : null;
    if (w) return w.unidad || '';
  }
  return M.unidad[clave] || '';
};
const conUnidad = (M, clave, valor, pieza = null, estado = null, fichas = null) => { const u = pieza ? unidadDe(M, pieza, clave, estado, fichas) : M.unidad[clave] || ''; return valor == null ? '' : `${valor}${u ? ' ' + u : ''}`; };
const partesValor = (M, clave, valor, pieza = null, estado = null, fichas = null) => [String(valor), pieza ? unidadDe(M, pieza, clave, estado, fichas) : M.unidad[clave] || ''];

// Lo que cambia en grande en una petición: «200 → 250 bolas», «+50 pts», o el número de ficheros.
function cambioClave(M, peticion) {
  const p = M.PET[peticion];
  const a = M.E[p.antes].valores, d = p.despues ? M.E[p.despues].valores : null;
  const candidatos = [];
  // Solo cuenta un valor que algún requisito declara vigilar: los valores de un inventario de pruebas no son «el cambio».
  // Se indexa por requisito y clave: «tope» de un requisito no es «tope» de otro.
  const vigilados = new Set(M.vista.piezas.flatMap((q) => (q.vigila || []).map((v) => `${q.id}\u0000${v.clave}`)));
  // D27: con las transiciones de la petición (solo sus commits) no se compara el estado final: otra petición pudo mover el
  // mismo fichero entre medias.
  const transiciones = p.cambiosValor ?? (d ? p.ficheros.flatMap((f) => Object.entries(d[f.pieza] || {}).map(([k, x]) => ({ pieza: f.pieza, clave: k, antes: (a[f.pieza] || {})[k] ?? null, despues: x }))) : []);
  for (const t of transiciones) {
    const pz = M.P[t.pieza];
    if (!pz || !d || t.despues == null && t.antes == null) continue;
    const k = t.clave, x = t.despues, antes = t.antes ?? undefined;
    if (!vigilados.has(`${t.pieza}\u0000${k}`) && !(pz.contenedor && vigilados.has(`${pz.contenedor}\u0000${k}`))) continue;
    if (antes !== x) candidatos.push({ k, x, antes, req: pz.tipo === 'requisito', pieza: t.pieza, unidad: t.unidad, unidadAntes: t.unidadAntes });
  }
  const e = candidatos.find((c) => c.req && c.antes != null) || candidatos.find((c) => c.req) || candidatos.find((c) => c.antes != null) || candidatos[0];
  if (!e) return null;
  // La unidad es la de la transición (la que valía al hacerse); sin ella, la del requisito. Si cambió de unidad, el antes lleva la suya.
  const unidad = e.unidad !== undefined && e.unidad !== null ? e.unidad : unidadDe(M, e.pieza, e.k);
  const cambiaUnidad = e.unidadAntes != null && e.unidadAntes !== unidad && e.antes != null;
  return { antes: e.antes == null ? null : cambiaUnidad ? `${e.antes} ${e.unidadAntes}` : e.antes, despues: e.x, unidad, clave: e.k, pieza: e.pieza };
}

// Lo que dicen los requisitos vigilados en un estado: «FR-018 250 bolas · FR-029 0 premios».
function specsDice(M, estado) {
  const e = M.E[estado];
  return [...e.presentes].filter((id) => M.P[id]?.tipo === 'requisito' && e.valores[id])
    .map((id) => `${M.P[id].ident || nombreCorto(id)} ${Object.entries(e.valores[id]).map(([k, x]) => conUnidad(M, k, x, id, estado)).join(', ')}`).join(' · ');
}

const nombreCorto = (id) => id.split('#').pop().split('/').pop();

// Sufijo de ruta más corto que distingue cada ruta de las demás: «multibola/FR-018.md» frente a «cases/FR-018.md».
function sufijosUnicos(rutas) {
  const sin = (r) => r.split('#')[0].split('/');
  const ancla = (r) => (r.includes('#') ? '#' + r.split('#')[1] : '');
  const cola = (r, n) => sin(r).slice(-n).join('/') + ancla(r);
  const out = {};
  for (const r of rutas) {
    const pr = sin(r);
    let n = 1;
    while (n < pr.length && rutas.some((o) => o !== r && cola(o, n) === cola(r, n))) n++;
    out[r] = (n < pr.length && n > 1 ? '…/' : '') + cola(r, n);
  }
  return out;
}

// Peticiones en el orden de la línea de estados.
function lineaDeEstados(M) {
  const orden = [];
  for (const id of M.ordenEstados.slice(1)) {
    const p = peticionDe(M, id);
    orden.push({ peticion: p, estado: id });
  }
  const borradores = Object.values(M.PET).filter((p) => !p.despues);
  return { pasos: orden, borradores };
}

// Los valores de una pieza en un estado, resumidos para una celda estrecha: nunca más de una línea corta, con el detalle
// aparte. Un solo valor se enseña tal cual; varios, «12 valores, 1 cambia: 10 → 12».
function resumenValores(M, vals, antes = null, pieza = null, estado = null, fichas = null) {
  const par = Object.entries(vals || {});
  if (!par.length) return null;
  const un = (k) => (pieza ? unidadDe(M, pieza, k, estado, fichas) : M.unidad[k] || '');
  const u = (k) => (un(k) ? ` ${un(k)}` : '');
  const detalle = par.map(([k, x]) => `${k}: ${x}${u(k)}${antes && k in antes && antes[k] !== x ? ` (antes ${antes[k]})` : ''}`).join('\n');
  if (par.length === 1) return { uno: true, valor: String(par[0][1]), unidad: un(par[0][0]), detalle };
  const cambian = antes ? par.filter(([k, x]) => antes[k] !== x) : [];
  let texto = `${par.length} valores`;
  if (antes) {
    texto += cambian.length ? `, ${cambian.length} cambia${cambian.length > 1 ? 'n' : ''}` : ', ninguno cambia';
    if (cambian.length === 1) texto += `: ${cambian[0][0] in antes ? antes[cambian[0][0]] : '—'} → ${cambian[0][1]}`;
  }
  return { uno: false, texto, detalle };
}

// Los estados seguidos de la línea que son pasos de una misma petición (los commits de su cambio en la rama pintada).
// Devuelve { pet, j }: la petición y el índice del último estado del tramo que empieza en ids[i]; null si no empieza ninguno.
function grupoDePasos(M, ids, i) {
  M._deP ??= (() => {
    const m = new Map(), porCommit = new Map(Object.values(M.E).filter((e) => e.commit).map((e) => [e.commit, e.id]));
    // Por el estado que dice el propio paso (D34); solo si no lo dice, por el commit (casos sin modelo).
    for (const p of Object.values(M.PET)) if (p.despues && p.nPasos > 1) for (const x of p.pasos) { const e = x.estado && M.E[x.estado] ? x.estado : porCommit.get(x.commit); if (e && !m.has(e)) m.set(e, p.id); }
    return m;
  })();
  const pid = M._deP.get(ids[i]);
  if (!pid || (i > 0 && M._deP.get(ids[i - 1]) === pid)) return null;
  let j = i;
  while (j + 1 < ids.length && M._deP.get(ids[j + 1]) === pid) j++;
  return j > i ? { pet: pid, j } : null;
}

/**
 * Qué estado se lee para enseñar un fichero que no cambia en un paso (D23): el del propio paso, que es el contenido que tenía
 * en ese commit. Sin estado (un paso de rama fusionada), el de antes de la petición solo si el fichero no cambió en ningún
 * paso anterior; si cambió, no hay texto que leer y se ofrece el paso de su último cambio.
 */
function estadoParaLeer(p, paso, hayCambioAnterior) {
  const x = p.pasos[paso - 1];
  return x?.estado ?? (hayCambioAnterior ? null : p.antes);
}

// ── esquema.js
// Validador mínimo de JSON Schema para el subconjunto que usa vista.schema.json (type con lista y null, enum, const,
// required, properties, additionalProperties, items, $ref a $defs, pattern, minLength, minItems, minimum).
// Puro: lo usan el visor antes de abrir un fichero y pruebas/validar-esquema.mjs.
function tipoDe(v) {
  if (v === null) return 'null';
  if (Array.isArray(v)) return 'array';
  if (Number.isInteger(v)) return 'integer';
  return typeof v; // string, number, boolean, object
}

function cumpleTipo(v, tipo) {
  const t = tipoDe(v);
  if (tipo === 'number') return t === 'number' || t === 'integer';
  return t === tipo;
}

function igual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function validar(datos, esquema) {
  const errores = [];

  function resolver(ref) {
    if (!ref.startsWith('#/')) throw new Error(`$ref no soportado: ${ref}`);
    let nodo = esquema;
    for (const parte of ref.slice(2).split('/')) nodo = nodo[parte];
    if (nodo === undefined) throw new Error(`$ref sin destino: ${ref}`);
    return nodo;
  }

  function visitar(valor, sch, ruta) {
    if (sch.$ref) return visitar(valor, resolver(sch.$ref), ruta);
    const donde = ruta || '(raíz)';
    if ('const' in sch && !igual(valor, sch.const)) {
      errores.push(`${donde}: debe ser ${JSON.stringify(sch.const)}`);
      return;
    }
    if (sch.enum && !sch.enum.some((e) => igual(e, valor))) {
      errores.push(`${donde}: ${JSON.stringify(valor)} no está en ${JSON.stringify(sch.enum)}`);
      return;
    }
    if (sch.type !== undefined) {
      const tipos = Array.isArray(sch.type) ? sch.type : [sch.type];
      if (!tipos.some((t) => cumpleTipo(valor, t))) {
        errores.push(`${donde}: tipo ${tipoDe(valor)}, se esperaba ${tipos.join('|')}`);
        return;
      }
    }
    if (typeof valor === 'string') {
      if (sch.pattern && !new RegExp(sch.pattern).test(valor)) errores.push(`${donde}: no cumple el patrón ${sch.pattern}`);
      if (sch.minLength !== undefined && valor.length < sch.minLength) errores.push(`${donde}: longitud menor que ${sch.minLength}`);
    }
    if (typeof valor === 'number' && sch.minimum !== undefined && valor < sch.minimum) {
      errores.push(`${donde}: ${valor} es menor que ${sch.minimum}`);
    }
    if (Array.isArray(valor)) {
      if (sch.minItems !== undefined && valor.length < sch.minItems) errores.push(`${donde}: menos de ${sch.minItems} elementos`);
      if (sch.items) valor.forEach((el, i) => visitar(el, sch.items, `${ruta}[${i}]`));
    } else if (valor !== null && typeof valor === 'object') {
      for (const req of sch.required ?? []) {
        if (!(req in valor)) errores.push(`${donde}: falta «${req}»`);
      }
      const props = sch.properties ?? {};
      for (const [clave, v] of Object.entries(valor)) {
        const sub = ruta ? `${ruta}.${clave}` : clave;
        if (clave in props) visitar(v, props[clave], sub);
        else if (sch.additionalProperties === false) errores.push(`${sub}: propiedad no permitida`);
        else if (sch.additionalProperties && typeof sch.additionalProperties === 'object') visitar(v, sch.additionalProperties, sub);
      }
    }
  }

  visitar(datos, esquema, '');
  return errores;
}

// ── coherencia.js
// Coherencia de un vista.json más allá del esquema: lo que el esquema no puede comprobar y el visor necesita
// para dibujar sin fallar. Devuelve una lista de problemas en castellano; vacía si todo cuadra.
// La usan el visor (antes de abrir un fichero) y pruebas/validar-esquema.mjs.
function coherencia(v) {
  const out = [];
  const mal = (t) => { if (out.length < 50) out.push(t); };
  if (!v || typeof v !== 'object') return ['No es un objeto JSON.'];
  if (v.formato !== 'visor-sdd/1') mal(`formato «${v.formato}»: se esperaba visor-sdd/1`);
  for (const k of ['piezas', 'vinculos', 'estados', 'peticiones', 'discrepancias', 'avisos', 'programas']) if (!Array.isArray(v[k])) mal(`falta la lista «${k}»`);
  for (const k of ['proyecto', 'origen', 'cobertura']) if (!v[k] || typeof v[k] !== 'object') mal(`falta el objeto «${k}»`);
  if (out.length) return out;
  const piezas = new Set(), estados = new Set(), peticiones = new Set(), programas = new Set();
  for (const g of v.programas) { if (programas.has(g.id)) mal(`programa repetido: ${g.id}`); programas.add(g.id); }
  for (const p of v.piezas) { if (piezas.has(p.id)) mal(`pieza repetida: ${p.id}`); piezas.add(p.id); }
  for (const p of v.piezas) if (p.contenedor && p.contenedor !== p.id && !piezas.has(p.contenedor)) mal(`${p.id}: su contenedor ${p.contenedor} no es una pieza`);
  if (!v.estados.length) mal('no hay estados: hace falta al menos el estado vacío');
  for (const e of v.estados) {
    if (estados.has(e.id)) mal(`estado repetido: ${e.id}`);
    estados.add(e.id);
    for (const id of e.piezas || []) if (!piezas.has(id)) mal(`el estado ${e.id} contiene ${id}, que no es una pieza`);
    for (const id of Object.keys(e.valores || {})) if (!piezas.has(id)) mal(`el estado ${e.id} da valores a ${id}, que no es una pieza`);
    // D12: cada versión citada tiene que estar en «contenidos».
    for (const [ruta, h] of Object.entries(e.ficheros || {})) if (!(v.contenidos || {})[h] && (v.contenidos || {})[h] !== '') mal(`el estado ${e.id} dice que ${ruta} es la versión ${h}, que no está en «contenidos»`);
  }
  const orden = Object.fromEntries(v.estados.map((e, i) => [e.id, i]));
  for (const p of v.peticiones) {
    if (peticiones.has(p.id)) mal(`petición repetida: ${p.id}`);
    peticiones.add(p.id);
    if (!estados.has(p.antes)) mal(`la petición ${p.id} parte del estado ${p.antes}, que no existe`);
    if (p.despues != null && !estados.has(p.despues)) mal(`la petición ${p.id} lleva al estado ${p.despues}, que no existe`);
    if (p.despues != null && estados.has(p.antes) && estados.has(p.despues) && orden[p.despues] <= orden[p.antes]) mal(`la petición ${p.id} va hacia atrás: de ${p.antes} a ${p.despues}`);
    if (!Array.isArray(p.commits)) mal(`la petición ${p.id} no tiene la lista «commits»`);
    for (const f of p.ficheros || []) if (!piezas.has(f.pieza)) mal(`la petición ${p.id} toca ${f.pieza}, que no es una pieza`);
    (p.pasos || []).forEach((x, i) => {
      if (x.n !== i + 1) mal(`la petición ${p.id}: el paso ${i + 1} dice ser el ${x.n}; los pasos se numeran 1, 2, 3…`);
      for (const c of x.cambian || []) if (!piezas.has(c.pieza)) mal(`la petición ${p.id}, paso ${x.n}, cambia ${c.pieza}, que no es una pieza`);
    });
  }
  // No se exige que cada estado tenga su petición: el extractor da un estado por commit y una petición puede durar varios.
  for (const l of v.vinculos) {
    const extremo = (x) => piezas.has(x) || (l.tipo === 'lanza' && programas.has(x));
    if (!extremo(l.de)) mal(`vínculo ${l.tipo}: ${l.de} no es una pieza`);
    if (!extremo(l.a)) mal(`vínculo ${l.tipo}: ${l.a} no es una pieza`);
    for (const e of l.estados || []) if (!estados.has(e)) mal(`vínculo ${l.de} → ${l.a}: vale en ${e}, que no es un estado`);
  }
  for (const d of v.discrepancias) {
    if (d.estado != null && !estados.has(d.estado)) mal(`discrepancia en el estado ${d.estado}, que no existe`);
    if (d.peticion != null && !peticiones.has(d.peticion)) mal(`discrepancia en la petición ${d.peticion}, que no existe`);
    if (d.paso != null && d.peticion == null) mal(`discrepancia en el paso ${d.paso} sin decir de qué petición`);
    const pd = v.peticiones.find((p) => p.id === d.peticion);
    if (pd && d.paso != null && !(pd.pasos || []).some((x) => x.n === d.paso)) mal(`discrepancia en el paso ${d.paso} de ${d.peticion}, que no tiene ese paso`);
    for (const x of [d.requisito, d.pieza]) if (!piezas.has(x)) mal(`discrepancia entre piezas que no existen: ${x}`);
  }
  for (const a of v.avisos) if (a.estado != null && !estados.has(a.estado)) mal(`aviso «${a.tipo}» en el estado ${a.estado}, que no existe`);
  return out;
}

// ── maquetar.js
// Disposición del mapa y recorrido de los cables, calculados con los datos. Funciones puras.
//
// Reglas (de la valoración de Codex del 18/12/2026):
// - Las piezas van en una rejilla común a todas las bandas, para que un requisito, su prueba y su código
//   queden en la misma columna cuando se pueda.
// - Los cables van por los pasillos: horizontales entre filas, verticales entre columnas. Nunca cruzan una pieza.
// - Los rótulos de discrepancia se colocan en un tramo horizontal de pasillo, donde caben.

const PZ = { w: 212, h: 54, gx: 34, gy: 52, cabeza: 40, pie: 22, entre: 12, x0: 24, dienteExtra: 10 };
// Dos densidades: «compacto» (solo el nombre, para orientarse) y «detalle» (nombre y fichero).
const DENSIDAD = { detalle: { w: 212, h: 54, gx: 34, gy: 52 }, compacto: { w: 190, h: 38, gx: 28, gy: 46 } };
function densidad(d) { Object.assign(PZ, DENSIDAD[d] || DENSIDAD.detalle, { modo: DENSIDAD[d] ? d : 'detalle' }); }
// Marco de cada carpeta abierta: rodea sus piezas, con diez unidades de aire.
function marcosDeCarpetas(L) {
  for (const g of L.items.filter((i) => i.rotulo)) {
    const su = L.items.filter((i) => i.enGrupo === g.grupo && i.banda === g.banda && i.id), m = 10;
    if (!su.length) continue;
    const x0 = Math.min(...su.map((i) => i.x)), y0 = Math.min(...su.map((i) => i.y));
    const x1 = Math.max(...su.map((i) => i.x)) + PZ.w, y1 = Math.max(...su.map((i) => i.y)) + PZ.h;
    g.marco = { x: x0 - m, y: y0 - m, w: x1 - x0 + 2 * m, h: y1 - y0 + 2 * m + (g.banda.id === 'test' ? PZ.dienteExtra : 0) };
  }
  return L;
}
const LIMITE_SUELTAS = 12; // una banda con más piezas pliega en montones las que no vienen al caso

const dir = (id) => { const r = id.split('#')[0]; const i = r.lastIndexOf('/'); return i < 0 ? '.' : r.slice(0, i); };

// Columna de referencia de cada pieza: la de su requisito, si está unida a uno.
function anclas(M, presentes, vinculos) {
  const req = [...presentes].filter((id) => M.P[id]?.tipo === 'requisito').sort((a, b) => (M.P[a].ident || a).localeCompare(M.P[b].ident || b, 'es', { numeric: true }));
  const orden = Object.fromEntries(req.map((id, i) => [id, i]));
  const ancla = {};
  for (const id of req) ancla[id] = id;
  // Dos saltos: requisito ← caso ← prueba ← código.
  for (let vuelta = 0; vuelta < 3; vuelta++) {
    for (const v of vinculos) {
      if (!presentes.has(v.de) || !presentes.has(v.a)) continue;
      if (['autoriza', 'lanza', 'sirve', 'menciona'].includes(v.tipo)) continue;
      if (ancla[v.de] && !ancla[v.a] && M.P[v.a]?.tipo !== 'cambio') ancla[v.a] = ancla[v.de];
      if (ancla[v.a] && !ancla[v.de] && M.P[v.de]?.tipo !== 'cambio') ancla[v.de] = ancla[v.a];
    }
  }
  return { ancla, orden };
}

// Qué se dibuja en una banda: piezas sueltas, en el orden recibido, y montones plegados por carpeta.
// Los cambios se agrupan por carpeta; la verja y los demás se pliegan enteros si nada de ellos viene al caso.
function itemsBanda(M, b, ids, cx) {
  const viene = (lista) => lista.some((id) => cx.relevantes.has(id));
  const abierto = (g, lista) => (cx.abiertos.has(g) ? true : cx.cerrados.has(g) ? false : viene(lista));
  // Una carpeta que se abre a mano va junta y enmarcada: { grupo } y después sus piezas con enGrupo.
  const enMarco = (g, lista) => [{ grupo: g, ids: lista }, ...lista.map((id) => ({ id, enGrupo: g }))];
  if ((b.id === 'verja' || b.id === 'otros') && cx.abiertos.has('banda:' + b.id)) return enMarco('banda:' + b.id, ids);
  if ((b.id === 'verja' || b.id === 'otros') && !abierto('banda:' + b.id, ids)) return [{ pila: 'banda:' + b.id, ids, fina: true }];
  const grupos = new Map();
  for (const id of ids) { const g = dir(id); if (!grupos.has(g)) grupos.set(g, []); grupos.get(g).push(id); }
  const items = [];
  if (b.id === 'cam') {
    for (const [g, lista] of grupos) {
      if (abierto(g, lista)) items.push(...enMarco(g, lista));
      else items.push({ pila: g, ids: lista });
    }
    return items;
  }
  if (ids.length <= LIMITE_SUELTAS) return ids.map((id) => ({ id }));
  const plegadas = new Set();
  const pilas = [], marcos = [];
  for (const [g, lista] of grupos) {
    if (lista.length === 1) continue;
    if (cx.abiertos.has(g)) { lista.forEach((id) => plegadas.add(id)); marcos.push(...enMarco(g, lista)); continue; }
    const resto = lista.filter((id) => !cx.relevantes.has(id));
    if (resto.length > 1) { resto.forEach((id) => plegadas.add(id)); pilas.push({ pila: g, ids: resto }); }
  }
  return [...ids.filter((id) => !plegadas.has(id)).map((id) => ({ id })), ...pilas, ...marcos];
}

// Un caso con valores vigilados cuelga etiquetas bajo las piezas: sus pasillos entre filas llevan más aire, para que
// quepan los rótulos de las discrepancias. Se decide por caso, no por momento, para que el mapa no cambie al saltar.
const conValores = (M) => (M._conValores ??= M.vista.estados.some((e) => Object.keys(e.valores || {}).length) || M.vista.peticiones.some((p) => (p.pasos || []).some((x) => x.cambian.some((c) => c.valores && Object.keys(c.valores).length))));
function maquetar(M, mom, cx) {
  PZ.gy = (DENSIDAD[PZ.modo] || DENSIDAD.detalle).gy + (conValores(M) ? 22 : 0);
  const presentes = new Set([...mom.presentes, ...mom.fantasmas.keys()]);
  const { ancla, orden } = anclas(M, presentes, mom.vinculos || M.vista.vinculos);
  const cols = cx.columnas || 6;
  const L = { bandas: [], items: [], pos: {}, cols, filasY: [], pasillosX: [] };
  let y = 0;
  // Columna deseada de cada requisito: su orden, repartido por la rejilla.
  const colReq = {};
  for (const b of BANDAS) {
    const ids = [...presentes].filter((id) => M.P[id] && M.P[id].banda === b.id);
    if (!ids.length) continue;
    ids.sort((a, c) => {
      const oa = ancla[a] in orden ? orden[ancla[a]] : 1e6, oc = ancla[c] in orden ? orden[ancla[c]] : 1e6;
      const pri = (x) => (['decision', 'proposito'].includes(M.P[x].tipo) ? -1 : 0), ta = pri(a), tc = pri(c);
      const pr = (x) => (M.P[x].tipo === 'requisito' ? -2 : M.P[x].protegida && !/\.(ya?ml|json)$/.test(x) ? -1 : 0);
      return ta - tc || oa - oc || pr(a) - pr(c) || a.localeCompare(c, 'es');
    });
    const items = itemsBanda(M, b, ids, cx);
    // Colocación: cada pieza intenta la columna de su requisito; si está ocupada, la libre más cercana.
    const ocupado = new Set();
    let fila = 0, col = 0;
    const libre = (r, c) => !ocupado.has(r + ',' + c);
    // Un grupo enmarcado empieza en una fila nueva y lo que le sigue, también: así el marco solo contiene lo suyo.
    const filaNueva = () => { const usadas = [...ocupado].map((k) => +k.split(',')[0]); fila = usadas.length ? Math.max(...usadas) + 1 : 0; col = 0; };
    let enMarcoAhora = false;
    for (const it of items) {
      if (it.grupo) { it.rotulo = true; filaNueva(); enMarcoAhora = true; continue; }
      if (enMarcoAhora && !it.enGrupo) { filaNueva(); enMarcoAhora = false; }
      let r = null, c = null;
      const deseo = it.id && !it.enGrupo && ancla[it.id] && colReq[ancla[it.id]] !== undefined && b.id !== 'spec' ? colReq[ancla[it.id]] : null;
      if (deseo !== null) {
        for (let rr = 0; r === null; rr++) { // sin tope: con muchas piezas unidas a un requisito, la banda crece
          for (let d = 0; d < cols; d++) {
            for (const cc of [deseo + d, deseo - d]) if (cc >= 0 && cc < cols && libre(rr, cc)) { r = rr; c = cc; break; }
            if (r !== null) break;
          }
        }
      } else {
        if (b.id !== 'spec' && !it.enGrupo && fila === 0 && col === 0) col = Math.max(-1, ...[...ocupado].filter((k) => k.startsWith('0,')).map((k) => +k.split(',')[1])) + 1;
        if (col >= cols) { col = 0; fila++; }
        while (!libre(fila, col)) { col++; if (col >= cols) { col = 0; fila++; } }
        r = fila; c = col;
      }
      ocupado.add(r + ',' + c);
      it.fila = r; it.col = c;
      if (it.id && M.P[it.id].tipo === 'requisito') colReq[it.id] = c;
      if (deseo === null) { col = c + 1; fila = r; if (col >= cols) { col = 0; fila++; } }
    }
    // Rótulos de grupo de cambios: encima de su primera pieza.
    items.forEach((it, i) => { if (it.rotulo) { const sig = items.slice(i + 1).find((x) => x.id); it.fila = sig ? sig.fila : 0; it.col = sig ? sig.col : 0; } });
    const filas = Math.max(0, ...items.filter((i) => i.fila !== undefined).map((i) => i.fila)) + 1;
    // Si un rótulo de grupo cae en la primera fila, la cabecera crece para no pisar el nombre de la banda.
    const cabeza = PZ.cabeza + (items.some((i) => i.rotulo && i.fila === 0) ? 30 : 0);
    const alto = cabeza + filas * PZ.h + (filas - 1) * PZ.gy + PZ.pie + (b.id === 'test' ? PZ.dienteExtra : 0);
    for (const it of items) {
      it.x = PZ.x0 + it.col * (PZ.w + PZ.gx);
      it.y = y + cabeza + it.fila * (PZ.h + PZ.gy);
      it.banda = b;
      if (it.id) L.pos[it.id] = { x: it.x, y: it.y, fila: it.fila, col: it.col, banda: b.id, bandaY: y, bandaAlto: alto, fant: !mom.presentes.has(it.id), protegida: !!M.P[it.id]?.protegida, tocada: mom.tocadas.has(it.id), etiqueta: mom.presentes.has(it.id) && Object.keys((mom.valores || {})[it.id] || {}).length > 0 };
    }
    L.bandas.push({ b, x: 0, y, w: 0, h: alto, filas });
    L.items.push(...items);
    y += alto + PZ.entre;
  }
  L.ancho = PZ.x0 * 2 + cols * PZ.w + (cols - 1) * PZ.gx;
  L.bandas.forEach((x) => { x.w = L.ancho; });
  L.alto = y - PZ.entre;
  return L;
}

// Pasillos horizontales: el hueco debajo de cada fila de piezas (y encima de la primera de cada banda).
const fondo = (M, id, p) => p.y + PZ.h + (M.P[id]?.tipo === 'prueba' && M.P[id]?.protegida ? PZ.dienteExtra : 0);

// Recorrido ortogonal con carriles: sale por abajo o por arriba, baja por el pasillo entre columnas y entra por arriba o por abajo.
function enrutar(M, L, lineas) {
  const P = L.pos;
  const carril = {};
  // Carriles dentro de un pasillo; cuando se llenan, los cables comparten carril en lugar de invadir las piezas.
  const tomar = (k, paso = 8, tope = PZ.gy / 2 - 8) => { const n = (carril[k] = (carril[k] || 0) + 1) - 1; const max = Math.floor(tope / paso); const i = n % (2 * max + 1); return (i % 2 ? 1 : -1) * Math.ceil(i / 2) * paso; };
  const puertos = {};
  for (const l of lineas) { (puertos[l.de + ':s'] ||= []).push(l); (puertos[l.a + ':e'] ||= []).push(l); }
  const desv = (id, lado, l) => { const t = puertos[id + ':' + lado]; const i = t.indexOf(l); return (i - (t.length - 1) / 2) * Math.min(22, (PZ.w - 40) / Math.max(1, t.length)); };
  const out = [];
  for (const l of lineas) {
    const A = P[l.de], B = P[l.a];
    const xa = A.x + PZ.w / 2 + desv(l.de, 's', l), xb = B.x + PZ.w / 2 + desv(l.a, 'e', l);
    const misma = A.y === B.y;
    const adyacentes = misma && Math.abs(A.col - B.col) === 1;
    let pts, rot = null;
    if (adyacentes && !l.rotulo) {
      const izq = A.x < B.x, yy = A.y + PZ.h / 2 + desv(l.de, 's', l) / 3;
      pts = [[izq ? A.x + PZ.w : A.x, yy], [izq ? B.x : B.x + PZ.w, yy]];
    } else if (B.y > A.y || misma) {
      // Baja: sale por abajo de A hasta el pasillo de debajo de su fila.
      const ya = fondo(M, l.de, A);
      const yc = ya + PZ.gy / 2 + tomar('h' + ya);
      if (misma) {
        const yb = fondo(M, l.a, B);
        pts = [[xa, ya], [xa, yc], [xb, yc], [xb, yb]];
        rot = { x: (xa + xb) / 2, y: yc };
      } else if (B.y - ya <= PZ.gy + 2) {
        pts = [[xa, ya], [xa, yc], [xb, yc], [xb, B.y]];
        rot = { x: (xa + xb) / 2, y: yc };
      } else {
        // Pasillo vertical entre columnas, del lado de B que queda hacia A.
        const g = B.col + (A.col > B.col ? 1 : A.col < B.col ? 0 : (B.col < L.cols - 1 ? 1 : 0));
        const xg = PZ.x0 + g * (PZ.w + PZ.gx) - PZ.gx / 2 + tomar('v' + g, 6, PZ.gx / 2 - 6);
        const yd = B.y - PZ.gy / 2 + tomar('h' + (B.y - PZ.gy), 8) * 0.6;
        const ydd = Math.min(yd, B.y - 10);
        pts = [[xa, ya], [xa, yc], [xg, yc], [xg, ydd], [xb, ydd], [xb, B.y]];
        rot = Math.abs(xa - xg) > Math.abs(xb - xg) ? { x: (xa + xg) / 2, y: yc } : { x: (xb + xg) / 2, y: ydd };
      }
    } else {
      // Sube: sale por arriba de A hasta el pasillo de encima de su fila.
      const ya = A.y;
      const yc = ya - PZ.gy / 2 + tomar('h' + (ya - PZ.gy), 8);
      const yb = fondo(M, l.a, B);
      if (ya - yb <= PZ.gy + 2 + PZ.dienteExtra) {
        pts = [[xa, ya], [xa, yc], [xb, yc], [xb, yb]];
        rot = { x: (xa + xb) / 2, y: yc };
      } else {
        const g = B.col + (A.col > B.col ? 1 : A.col < B.col ? 0 : (B.col < L.cols - 1 ? 1 : 0));
        const xg = PZ.x0 + g * (PZ.w + PZ.gx) - PZ.gx / 2 + tomar('v' + g, 6, PZ.gx / 2 - 6);
        const yd = yb + PZ.gy / 2 + tomar('h' + yb, 8) * 0.6;
        pts = [[xa, ya], [xa, yc], [xg, yc], [xg, yd], [xb, yd], [xb, yb]];
        rot = Math.abs(xa - xg) > Math.abs(xb - xg) ? { x: (xa + xg) / 2, y: yc } : { x: (xb + xg) / 2, y: yd };
      }
    }
    out.push({ ...l, pts, d: redondear(pts), rot, signo: SIGNO[l.tipo] || 'origen' });
  }
  separarRotulos(out, [...cajas(M, L), ...etiquetas(L), ...adornos(M, L)], L.ancho);
  return out;
}

// Esquinas con radio pequeño, para que se lea como un plano y no como una hoja de cálculo.
function redondear(pts, r = 9) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i];
    if (i === pts.length - 1) { d += ` L${x} ${y}`; break; }
    const [px, py] = pts[i - 1], [nx, ny] = pts[i + 1];
    const r1 = Math.min(r, Math.hypot(x - px, y - py) / 2), r2 = Math.min(r, Math.hypot(nx - x, ny - y) / 2);
    const ux = Math.sign(x - px), uy = Math.sign(y - py), vx = Math.sign(nx - x), vy = Math.sign(ny - y);
    d += ` L${x - ux * r1} ${y - uy * r1} Q${x} ${y} ${x + vx * r2} ${y + vy * r2}`;
  }
  return d;
}

// Los rótulos que se pisarían se desplazan a lo largo de su pasillo.
const anchoRotulo = (txt) => txt.length * 9.6 + 26;
// Tampoco pueden tapar una pieza ni la etiqueta de valor que cuelga de ella: se prueba a la izquierda y a la derecha.
function separarRotulos(lineas, obstaculos, ancho = Infinity) {
  const caja = (x, y, w) => ({ x: x - w / 2 - 4, y: y - 17, w: w + 8, h: 34 });
  const solapa = (r, o) => Math.max(0, Math.min(r.x + r.w, o.x + o.w) - Math.max(r.x, o.x)) * Math.max(0, Math.min(r.y + r.h, o.y + o.h) - Math.max(r.y, o.y));
  // Candidatos de cada rótulo: sobre su propio cable, en cualquiera de sus tramos horizontales, tocándolo (su centro a
  // menos de medio rótulo del tramo, o un poco por encima o por debajo si el pasillo está lleno) y dentro del lienzo.
  const con = lineas.filter((l) => l.rotulo && l.rot).map((l) => {
    const w = anchoRotulo(l.rotulo);
    const tramos = (l.pts || []).slice(1).map((p, n) => [l.pts[n], p]).filter(([a, b]) => a[1] === b[1] && a[0] !== b[0]);
    const cands = [];
    for (const [a, b] of tramos.length ? tramos : [[[l.rot.x, l.rot.y], [l.rot.x, l.rot.y]]]) {
      const y = a[1], lo = Math.max(w / 2, Math.min(a[0], b[0]) - w / 2 + 12), hi = Math.min(ancho - w / 2, Math.max(a[0], b[0]) + w / 2 - 12);
      if (lo > hi) continue;
      const nat = y === l.rot.y ? Math.min(Math.max(l.rot.x, lo), hi) : (lo + hi) / 2;
      for (const [dy, pena] of [[0, 0], [8, 2000], [-8, 2000], [15, 4000], [-15, 4000]])
        for (let n = 0; n < 240; n++) { const c = nat + (n % 2 ? 1 : -1) * Math.ceil(n / 2) * 12; if (c >= lo && c <= hi) cands.push({ x: c, y: y + dy, orden: n + pena + (y === l.rot.y ? 0 : 1000) }); }
    }
    if (!cands.length) cands.push({ x: Math.min(Math.max(l.rot.x, w / 2), ancho - w / 2), y: l.rot.y, orden: 0 });
    return { l, w, cands };
  });
  // Coloca en un orden y con una preferencia; devuelve dónde y cuánto tapan en total.
  const colocar = (lista, pref) => {
    const puestos = [], sitio = new Map();
    let total = 0;
    for (const r of lista) {
      let mejor = null;
      for (const c of [...r.cands].sort(pref)) {
        const bx = caja(c.x, c.y, r.w);
        const t = [...puestos, ...obstaculos].reduce((s, o) => s + solapa(bx, o), 0);
        if (!mejor || t < mejor.t) mejor = { ...c, t };
        if (t === 0) break;
      }
      total += mejor.t;
      sitio.set(r, mejor);
      puestos.push({ x: mejor.x - r.w / 2, y: mejor.y - 15, w: r.w, h: 30 });
    }
    return { sitio, total };
  };
  // Primero, cada uno lo más cerca posible de su sitio natural. Si así alguno tapa algo, se prueba a empaquetarlos
  // de izquierda a derecha, que deja sitio a todos cuando comparten pasillo; gana la opción que menos tapa.
  let res = colocar(con, (a, b) => a.orden - b.orden);
  if (res.total > 0) {
    const izq = [...con].sort((a, b) => Math.min(...a.cands.map((c) => c.x)) - Math.min(...b.cands.map((c) => c.x)));
    const otra = colocar(izq, (a, b) => a.x - b.x || a.orden - b.orden);
    if (otra.total < res.total) res = otra;
  }
  for (const r of con) { const m = res.sitio.get(r); r.l.rot = { x: m.x, y: m.y, w: r.w }; }
}
// Candado (abajo a la izquierda), marca de cambio (arriba a la derecha) y número de paso (a la derecha), que cuelgan de la caja.
const adornos = (M, L) => cajas(M, L).flatMap((c) => {
  const p = L.pos[c.id], out = [];
  if (p.fant) return out;
  if (p.protegida) out.push({ id: c.id + '#candado', x: c.x - 10, y: c.y + c.h - 14, w: 24, h: 26 });
  if (p.tocada) out.push({ id: c.id + '#marca', x: c.x + PZ.w - 20, y: c.y - 12, w: 28, h: 28 }, { id: c.id + '#paso', x: c.x + PZ.w - 12, y: c.y + c.h / 2 - 12, w: 27, h: 27 });
  return out;
});
// Etiqueta de valor de una pieza: cuelga de su esquina inferior derecha (como mucho, 140 de ancho y 27 de alto).
const etiquetas = (L) => Object.entries(L.pos).filter(([, p]) => p.etiqueta && !p.fant).map(([id, p]) => ({ id: id + '#etiqueta', x: p.x + PZ.w - 156, y: p.y + PZ.h - 8, w: 140, h: 27 }));

// Cajas de las piezas, para las comprobaciones: un cable no debe cruzar ninguna pieza salvo en sus extremos.
const cajas = (M, L) => Object.entries(L.pos).map(([id, p]) => ({ id, x: p.x, y: p.y, w: PZ.w, h: fondo(M, id, p) - p.y }));

// ── lineas.js
// Qué cables se dibujan en el mapa en cada momento. Lo comparten el visor y las comprobaciones.
// Rojo: dos piezas dicen valores distintos. Verde con «=»: la discrepancia del paso anterior se ha resuelto.
// Con una pieza elegida, sus vínculos; en un paso, los de las piezas que cambian o se señalan; con «todas», el resto, tenue.

function focoDe(M, mom, { sel, imp }) {
  if (imp) {
    const im = impacto(M, imp, mom.presentes, mom.vinculos);
    return { tipo: 'imp', ids: new Set([imp, ...im.actualizar, ...im.cumplir, ...im.revisar]), im };
  }
  if (sel) return { tipo: 'sel', ids: new Set([sel, ...mom.vinculos.filter((v) => v.de === sel || v.a === sel).flatMap((v) => [v.de, v.a])]) };
  if (mom.tipo === 'peticion' && mom.paso) {
    const x = (M.PET[mom.peticion].pasos || []).find((p) => p.n === mom.paso);
    const ids = new Set([...x.cambian.map((c) => c.pieza), ...(x.foco || [])]);
    return ids.size ? { tipo: 'paso', ids } : null;
  }
  // Una petición que toca muchos ficheros (la que crea el proyecto) no dibuja todos sus cables: solo los de la pieza elegida.
  if (mom.peticion && mom.tocadas.size) return { tipo: 'pet', ids: new Set(mom.tocadas), sinCables: mom.tocadas.size > 15 };
  return null;
}

function lineasDelMapa(M, mom, L, opc) {
  const P = L.pos;
  const vivo = (id) => P[id] && !P[id].fant;
  const foco = focoDe(M, mom, opc);
  const out = [], ya = new Set();
  const clave = (de, a) => [de, a].sort().join('|');
  for (const d of mom.discrepancias) {
    if (!vivo(d.requisito) || !vivo(d.pieza) || ya.has(clave(d.requisito, d.pieza))) continue;
    ya.add(clave(d.requisito, d.pieza));
    out.push({ de: d.requisito, a: d.pieza, tipo: 'origina', estilo: 'rojo', rotulo: `${d.espera} ≠ ${d.dice}`, d });
  }
  for (const d of mom.resueltas || []) {
    if (!vivo(d.requisito) || !vivo(d.pieza) || ya.has(clave(d.requisito, d.pieza))) continue;
    ya.add(clave(d.requisito, d.pieza));
    out.push({ de: d.requisito, a: d.pieza, tipo: 'origina', estilo: 'resuelta', rotulo: `${d.dice} = ${d.espera}`, d });
  }
  for (const v of mom.vinculos) {
    if (!vivo(v.de) || !vivo(v.a) || ya.has(clave(v.de, v.a))) continue;
    let ver = false, fuerte = true;
    if (foco && foco.tipo === 'sel') ver = v.de === opc.sel || v.a === opc.sel;
    else if (foco && !foco.sinCables) ver = foco.ids.has(v.de) && foco.ids.has(v.a) && v.tipo !== 'autoriza';
    if (!ver && opc.todas) { ver = true; fuerte = false; }
    if (v.tipo === 'menciona') fuerte = false; // una mención no afirma nada: se dibuja tenue
    if (!ver) continue;
    ya.add(clave(v.de, v.a));
    out.push({ de: v.de, a: v.a, tipo: v.tipo, estilo: fuerte ? 'normal' : 'debil', rotulo: null, v });
  }
  return out;
}

// ── formas.js
// Las piezas del plano AEL: la forma dice qué es un fichero; el color, a qué parte pertenece.

const C = {
  marino: '#17365D', grafito: '#25313C', azul: '#3768A4', naranja: '#C5783E', violeta: '#80619D',
  verde: '#4A825B', pizarra: '#5C6B7C', gris: '#8E9BAB', suave: '#C9D2DD', rojo: '#B3382F',
};
const COLOR_BANDA = Object.fromEntries(BANDAS.map((b) => [b.id, b.color]));

// Forma de cada pieza, a partir de su tipo y de su fichero.
function forma(p) {
  const r = (p.ruta || p.id).toLowerCase();
  switch (p.tipo) {
    case 'intencion': return 'peticion';
    case 'requisito': return 'regla';
    case 'caso': return 'tabla';
    case 'decision': return 'decision';
    case 'contrato': return 'config';
    case 'prueba': return /\.(ya?ml|json)$/.test(r) ? 'lista' : p.protegida ? 'diente' : 'prueba';
    case 'codigo': return /\.(html|css|vue|jsx|tsx|svelte)$/.test(r) ? 'interfaz' : /(package\.json|pom\.xml|\.(json|ya?ml|xml|toml|properties))$/.test(r) ? 'config' : 'codigo';
    case 'verja': return /\.(sh|mjs|cjs|js|py|ts)$/.test(r) && !r.includes('workflows/') ? 'script' : 'config';
    default: return 'papel';
  }
}
const MARGEN = {peticion: 16, papel: 15, regla: 25, tabla: 15, decision: 24, diente: 15, prueba: 21, lista: 31, codigo: 27, interfaz: 27, config: 17, script: 23};

const GLIFO = {
  peticion: '<path d="M1 2h10v6H5l-3 2V8H1z"/>',
  papel: '<path d="M2 1h6l2 2v8H2z M4 5h4 M4 7h4"/>',
  regla: '<path d="M1 1h10v10H1z"/><path d="M1 1h2.5v10H1z" class="r"/>',
  tabla: '<path d="M1 2h10v8H1z M1 5h10 M1 7.5h10 M4.5 2v8 M8 2v8"/>',
  diente: '<path d="M1 5h10v6H1z M2 5l1.2-3 1.2 3 M5 5l1-3 1 3 M8 5l1.2-3 1.2 3"/>',
  prueba: '<path d="M1.5 1.5h9v9h-9z M4 6l1.6 1.6L8.5 4.5"/>',
  lista: '<path d="M1 2h10 M1 6h10 M1 10h10"/>',
  decision: '<path d="M1 6L6 1l5 5v5H1z"/>',
  codigo: '<path d="M6 1l5 2.5v5L6 11 1 8.5v-5z M1 3.5L6 6l5-2.5 M6 6v5"/>',
  interfaz: '<path d="M1 1.5h10v7H1z M4 11h4 M6 8.5V11"/>',
  config: '<ellipse cx="6" cy="3" rx="5" ry="2"/><path d="M1 3v6c0 1.1 2.2 2 5 2s5-.9 5-2V3"/>',
  script: '<path d="M3.5 1.5h5L11 6l-2.5 4.5h-5L1 6z"/>',
};
const glifo = (t) => `<svg class="gl" viewBox="0 0 12 12">${GLIFO[t] || GLIFO.papel}</svg>`;

function contorno(t, w, h) {
  const r = 10;
  switch (t) {
    case 'peticion': return `M ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${h - r} Q ${w} ${h} ${w - r} ${h} H 60 L 30 ${h + 16} L 37 ${h} H ${r} Q 0 ${h} 0 ${h - r} V ${r} Q 0 0 ${r} 0 z`;
    case 'papel': return `M 6 0 H ${w - 24} L ${w} 24 V ${h - 6} Q ${w} ${h} ${w - 6} ${h} H 6 Q 0 ${h} 0 ${h - 6} V 6 Q 0 0 6 0 z`;
    case 'decision': return `M 20 0 H ${w - 20} L ${w} ${h / 2} L ${w - 20} ${h} H 20 L 0 ${h / 2} z`;
    case 'diente': { let d = ''; const n = 9, p = w / n; for (let i = n; i > 0; i--) d += ` L ${(i - 0.32) * p} ${h + 10} L ${(i - 1) * p} ${h}`; return `M ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${h}${d} V ${r} Q 0 0 ${r} 0 z`; }
    case 'prueba': { const a = 10; return `M ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${h / 2 - a} A ${a} ${a} 0 0 0 ${w} ${h / 2 + a} V ${h - r} Q ${w} ${h} ${w - r} ${h} H ${r} Q 0 ${h} 0 ${h - r} V ${h / 2 + a} A ${a} ${a} 0 0 0 0 ${h / 2 - a} V ${r} Q 0 0 ${r} 0 z`; }
    case 'codigo': case 'interfaz': case 'config': return `M 0 0 H ${w} V ${h} H 0 z`;
    default: return `M ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${h - r} Q ${w} ${h} ${w - r} ${h} H ${r} Q 0 ${h} 0 ${h - r} V ${r} Q 0 0 ${r} 0 z`;
  }
}
function rasgos(t, w, h, c) {
  const s = {
    papel: `<path d="M ${w - 24} 0 V 24 H ${w}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/>`,
    regla: `<path d="M 15 1.3 H 10 Q 1.3 1.3 1.3 10 V ${h - 10} Q 1.3 ${h - 1.3} 10 ${h - 1.3} H 15 z" fill="${c}"/>`,
    tabla: `<path d="M 1 ${h - 7} H ${w - 1} M ${w / 3} ${h - 7} V ${h - 1} M ${(2 * w) / 3} ${h - 7} V ${h - 1}" stroke="${c}" stroke-width="1.6"/>`,
    lista: `<path d="M 12 12 h 9 M 12 22 h 9 M 12 32 h 9 M 12 42 h 9" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
    codigo: `<path d="M 16 14 L 8 ${h / 2} L 16 ${h - 14} M ${w - 16} 14 L ${w - 8} ${h / 2} L ${w - 16} ${h - 14}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
    config: `<path d="M 6 6 H ${w - 6} V ${h - 6} H 6 z" fill="none" stroke="${c}" stroke-width="1.4"/>`,
    script: `<path d="M 12 1 V ${h - 1} M ${w - 12} 1 V ${h - 1}" stroke="${c}" stroke-width="1.8"/>`,
  };
  s.interfaz = s.codigo;
  return `<g class="rs">${s[t] || ''}</g>`;
}
const candado = (x, y) => `<g class="cand" transform="translate(${x} ${y})"><circle r="11" fill="#fff" stroke="${C.violeta}" stroke-width="2"/><path d="M -3.6 -1.5 V -4.6 a 3.6 3.6 0 0 1 7.2 0 V -1.5" fill="none" stroke="${C.violeta}" stroke-width="2"/><rect x="-6" y="-1.6" width="12" height="8.6" rx="2" fill="${C.violeta}"/></g>`;
const marcaEstado = (x, y, nuevo) => `<g transform="translate(${x} ${y})"><circle r="12" fill="${nuevo ? C.verde : C.naranja}" stroke="#fff" stroke-width="2.5"/>${nuevo ? '<path d="M -6 0 H 6 M 0 -6 V 6" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>' : '<path d="M -5.5 5.5 L -3.7 0.5 L 2.8 -6 L 6 -2.8 L -0.5 3.7 z" fill="#fff"/>'}</g>`;
const recortar = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

// ── idioma.js
// Interfaz en inglés del visor. El visor nació en castellano: las cadenas fijas (plantilla y aplicación) se traducen en
// el navegador cuando el caso declara `proyecto.idioma: "en"`. Solo traduce texto de interfaz; el contenido del
// proyecto (títulos, descripciones, rutas, identificadores) llega ya en su idioma y no se toca.
const EXACTO = {
  "actualizar": "update",
  "tendría que cumplir": "would have to meet",
  "conviene revisar": "worth checking",
  "impacto de": "impact of",
  "Si cambia": "If it changes",
  "Sale de él, en cadena.": "Follows from it, in a chain.",
  "Sale de lo que cambia, en cadena.": "Follows from what changes, in a chain.",
  "Lo comprueban las pruebas afectadas.": "Checked by the affected tests.",
  "Lo usa o lo comprueba algo de lo anterior, sin contar la verja.": "Used or checked by something above, not counting the gate.",
  "Ninguno.": "None.",
  "Habría que actualizar": "To be updated",
  "Tendría que cumplir": "Would have to be met",
  "árbol de trabajo": "working tree",
  "Sin Git": "No Git",
  "no se ha consultado Git": "Git was not queried",
  "Esta pieza no declara ningún valor que el proyecto vigile.": "This piece declares no value for the project to watch.",
  "Cita": "Cites",
  "Citado por": "Cited by",
  "· abrir ▸": "· open ▸",
  "Diff": "Diff",
  "Elige un fichero en el mapa o en el recorrido para ver aquí lo que cambió.": "Pick a file on the map or in the walkthrough to see here what changed.",
  "▴ Mostrar": "▴ Show",
  "▾ Ocultar": "▾ Hide",
  "Vista de conjunto": "Overview",
  "· pulsa o arrastra para moverte": "· click or drag to move",
  "Vista de conjunto: pulsa o arrastra para moverte": "Overview: click or drag to move",
  "La línea de arriba alterna": "The line above switches between",
  "de la rama y": "of the branch and",
  ". El": ". The",
  "abre una petición; el": "opens a request; the",
  "enseña un estado. Al elegir un fichero aparecen sus relaciones y, abajo, su diff.": "shows a state. When you pick a file its relations appear and, below, its diff.",
  "estados": "states",
  "peticiones": "requests",
  "recorrido": "walkthrough",
  "mapa": "map",
  "Lo que el proyecto no declara (1)": "What the project does not declare (1)",
  "Verja sin resultados (1)": "Gate without results (1)",
  "Ahora: árbol de trabajo": "Now: working tree",
  "Lo comprueban": "Checked by",
  "Lo usan": "Used by",
  "Lo protegen": "Protected by",
  "Lo protege": "Protected by",
  "Lo concretan": "Specified by",
  "Cumple": "Fulfils",
  "Lo cumplen": "Fulfilled by",
  "Menciona": "Mentions",
  "Lo mencionan": "Mentioned by",
  "Sirve para calcular": "Is used to calculate",
  "Se calcula con": "Calculated from",
  "Sale de": "Comes from",
  "Ninguna petición lo toca.": "No request touches it.",
  "En el árbol de trabajo dice:": "In the working tree it says:",
  "No cambia en el estado 0. Este caso no trae el texto de los ficheros.": "Does not change in state 0. This case does not carry the file text.",
  'Proyecto': 'Project', 'Abrir vista.json…': 'Open vista.json…', 'Recorrido': 'Walkthrough', 'Mapa': 'Map',
  'Estructura': 'Structure', 'Enlaces': 'Links', 'Verja': 'Gate', 'Valores': 'Values',
  'Compacto': 'Compact', 'Detalle': 'Detail', 'Todas las relaciones': 'All relations', 'Ver como lámina': 'View as plate', 'Mostrar panel y pie': 'Show panel and footer',
  'Intenciones': 'Intentions', 'Especificación': 'Specification', 'Pruebas': 'Tests', 'Código': 'Code', 'Instrucciones y otros': 'Instructions and others',
  'Cambios': 'Changes', 'Propósito': 'Purpose', 'Contratos': 'Contracts', 'Verja de calidad': 'Quality gate', 'Documentación': 'Documentation', 'Otros': 'Others',
  'Relaciones': 'Relations', 'Historia': 'History', 'RELACIONES': 'RELATIONS', 'HISTORIA': 'HISTORY',
  'Sale de': 'Comes from', 'Lo condiciona': 'Is conditioned by', 'Concreta': 'Specifies', 'Lo comprueba': 'Checked by', 'Lo protege': 'Protected by', 'Protege': 'Protects', 'Usa': 'Uses', 'Origina': 'Gives rise to', 'Condiciona': 'Conditions', 'Comprueba': 'Checks', 'Calcula': 'Calculates', 'Lo usa': 'Used by', 'Se calcula con': 'Calculated from',
  'Mostrar': 'Show', 'Ocultar': 'Hide', 'Vacío': 'Empty', 'protegida': 'protected', 'declarado': 'declared', 'inferido': 'inferred', 'deducido': 'deduced',
  'VISTA DE CONJUNTO · PULSA O ARRASTRA PARA MOVERTE': 'OVERVIEW · CLICK OR DRAG TO MOVE', 'Vista de conjunto · pulsa o arrastra para moverte': 'Overview · click or drag to move',
  'Elige un estado o una petición en la línea de arriba. En una petición con pasos, pulsa un número para ver ese momento. Al elegir un fichero, su diff aparece debajo.': 'Pick a state or a request in the line above. In a request with steps, press a number to see that moment. When you pick a file, its diff appears below.',
  'Pellizca o usa Ctrl + rueda para acercar · arrastra el fondo para moverte · teclas + – 0': 'Pinch or use Ctrl + wheel to zoom · drag the background to move · keys + – 0',
  'Todo': 'Fit', 'sin valor vigilado': 'no watched value', 'sin nada en la rama': 'nothing yet'
};
const REGLAS = [
  [/^impacto de (.+)$/, 'impact of $1'], [/^Si cambia (.+)$/, 'If $1 changes'],
  [/^Habría que actualizar \((\d+)\)$/, 'To be updated ($1)'], [/^Tendría que cumplir \((\d+)\)$/, 'Would have to be met ($1)'], [/^Conviene revisar \((\d+)\)$/, 'Worth checking ($1)'],
  [/^Respecto del árbol de trabajo\. Se calcula con los vínculos del contrato.*$/, 'Compared with the working tree. It is worked out from the links in the contract, so it is a starting list, not a guarantee.'],
  [/^árbol de trabajo · (\d+) piezas$/, 'working tree · $1 pieces'],
  [/^Carpetas del modelo común\. Lo cumple\.$/, 'Common-model folders. Met.'],
  [/^Carpetas del modelo común e historia en Git\. Lo cumple\.$/, 'Common-model folders and history in Git. Met.'],
  [/^Vínculos entre intención, requisito, casos, pruebas y código, tal como están en este estado\. Lo cumple\.$/, 'Links between intention, requirement, cases, tests and code, as they stand in this state. Met.'],
  [/^Programas de la verja y sus resultados guardados\. No lo declara: el visor no puede enseñarlo\.$/, 'Gate programs and their stored results. Not declared: the viewer cannot show it.'],
  [/^Valores vigilados declarados en los requisitos\. No lo declara: el visor no puede enseñarlo\.$/, 'Watched values declared in the requirements. Not declared: the viewer cannot show it.'],
  [/^Tamaño del recorrido \(también Ctrl \+ rueda\)$/, 'Walkthrough size (also Ctrl + wheel)'],
  [/^Ver el mapa entero \(0\)$/, 'Fit the whole map (0)'],
  [/^Tamaño real \(1\)$/, 'Actual size (1)'],
  [/^Arrastra para cambiar la altura del diff$/, 'Drag to change the diff height'],
  [/^¿Qué arrastra si cambia\? \((\d+)\)$/, 'What does it drag along if it changes? ($1)'],
  [/^Lo declara el proyecto en un sitio previsto\.(.*)$/, 'Declared by the project in an expected place.$1'],
  [/^Lo deduce el extractor con una regla: no está declarado\.(.*)$/, 'Deduced by the extractor with a rule: not declared.$1'],
  [/^(\d+) ficheros: (.*)$/, '$1 files: $2'],
  [/^Leído por el extractor (\S+), sin Git: (.*)$/, 'Read by extractor $1, without Git: $2'],
  [/^No cambia en el estado (\d+)\..*$/, 'Does not change in state $1. This case does not carry the file text.'],
  [/ · Sirve para calcular · /, ' · Is used to calculate · '],
  [/\(declarado, /, '(declared, '],
  [/\(inferido, /, '(inferred, '],
  [/ · Origina · /, ' · Gives rise to · '],
  [/^(\d+) piezas$/, '$1 pieces'], [/^main · (\d+) piezas$/, '$1 pieces'], [/^(\d+) ficheros$/, '$1 files'], [/^(\d+) nuevos? · (\d+) modificados?$/, '$1 new · $2 modified'],
  [/^Estado (\d+) de la rama$/, 'State $1 of the branch'], [/^Estado (\d+)$/, 'State $1'], [/^estado (\d+) de la rama$/, 'state $1 of the branch'],
  [/^la petición (.+)$/, 'request $1'], [/^Pellizca o usa Ctrl \+ rueda para acercar.*$/, 'Pinch or use Ctrl + wheel to zoom · drag the background to move · keys + – 0'],
  [/^En el estado (\d+) de la rama dice: (.*)$/, 'In state $1 of the branch it says: $2'], [/^(.+) nace$/, '$1 is born'],
  [/^(.+) crea en la petición (.+) · fichero binario o sin diff registrado\.?$/, '$1 created in request $2 · binary file or no diff recorded.'],
  [/^crea en la petición (.+) · fichero binario o sin diff registrado\.?$/, 'created in request $1 · binary file or no diff recorded.'],
  [/^requisito · (.+)$/, 'requirement · $1'], [/^intención · (.+)$/, 'intention · $1'], [/^decisión · (.+)$/, 'decision · $1'], [/^prueba · (.+)$/, 'test · $1'], [/^caso · (.+)$/, 'case · $1'], [/^término · (.+)$/, 'term · $1'], [/^código · (.+)$/, 'code · $1'], [/^glosario · (.+)$/, 'glossary · $1']
];
// Palabras sueltas dentro de la línea de datos de una pieza («requisito · FR-001 · … · protegida · responsable X · ratificó Y»).
const PALABRAS = [[/\bprotegida\b/g, 'protected'], [/ · responsable /g, ' · owner '], [/ · ratificó /g, ' · ratified by '], [/ · aprueba /g, ' · approver ']];
const traducir = (s) => {
  const lim = s.trim();
  if (!lim) return s;
  let r = Object.hasOwn(EXACTO, lim) ? EXACTO[lim] : undefined;
  if (r === undefined) for (const [re, to] of REGLAS) if (re.test(lim)) { r = lim.replace(re, to); break; }
  if (r === undefined && lim.includes(' · ')) { const x = PALABRAS.reduce((acc, [re, to]) => acc.replace(re, to), lim); if (x !== lim) r = x; }
  return r === undefined ? s : s.replace(lim, r);
};
// Lo que se traduce se recuerda para poder volver al castellano sin recargar: nodo (o atributo) → texto original.
const textos = new Map(), atributos = new Map();
let observador = null, ocupado = false;
const OBS = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['title', 'placeholder', 'aria-label'] };
function pasada(raiz) {
  ocupado = true;
  for (const n of [...textos.keys()]) if (!n.isConnected) textos.delete(n);
  for (const el of [...atributos.keys()]) if (!el.isConnected) atributos.delete(el);
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) { const t = traducir(n.nodeValue); if (t !== n.nodeValue) { if (!textos.has(n)) textos.set(n, n.nodeValue); n.nodeValue = t; } }
  for (const el of raiz.querySelectorAll ? raiz.querySelectorAll('[title],[placeholder],[aria-label]') : []) for (const a of ['title', 'placeholder', 'aria-label']) if (el.hasAttribute(a)) {
    const t = traducir(el.getAttribute(a));
    if (t !== el.getAttribute(a)) { const g = atributos.get(el) ?? {}; if (!(a in g)) g[a] = el.getAttribute(a); atributos.set(el, g); el.setAttribute(a, t); }
  }
  ocupado = false;
}
function restaurar() {
  for (const [n, o] of textos) if (n.isConnected) n.nodeValue = o;
  for (const [el, g] of atributos) if (el.isConnected) for (const [a, o] of Object.entries(g)) el.setAttribute(a, o);
  textos.clear(); atributos.clear();
}
function idioma(codigo) {
  document.documentElement.lang = codigo === 'en' ? 'en' : 'es';
  if (observador) { observador.disconnect(); observador = null; }
  if (codigo !== 'en') { restaurar(); return; }
  pasada(document.body);
  observador = new MutationObserver(() => { if (!ocupado) { observador.disconnect(); pasada(document.body); observador.observe(document.body, OBS); } });
  observador.observe(document.body, OBS);
}

// ── app.js
// Visor SDD: enseña cualquier proyecto descrito con el contrato visor-sdd/1 (visor/contrato/CONTRATO.md).
// No sabe nada de ningún proyecto concreto: todo sale de vista.json.







const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ESCALA_MIN = 0.93; // el texto más pequeño del mapa mide 13 px: a esta escala no baja de 12 px; si no cabe, la vista se desplaza
const DUR = 3300;
const RCOL = { origen: C.azul, comprueba: C.verde, acota: C.grafito, autoriza: C.violeta, usa: '#9AA6B4' };
const PROC = {
  declarado: 'Lo declara el proyecto en un sitio previsto.', inferido: 'Lo deduce el extractor con una regla: no está declarado.',
  deducido: 'Se calcula a partir de otros datos, por ejemplo CODEOWNERS.', guion: 'Lo ha escrito una persona para enseñar el caso.',
  registrada: 'Resultado guardado por el proyecto.',
};
const proc = (p, extra = '') => `<span class="proc" title="${esc(PROC[p] || '')}${extra ? ' ' + esc(extra) : ''}">${esc(p)}</span>`;

// ───────────────────────── datos ─────────────────────────
const CASOS = window.CASOS_VISOR || {};
let M = null;
const S = { desplegados: new Set(), densidad: 'compacto', caso: null, vista: 'recorrido', estado: null, pet: null, paso: null, play: false, t: 0, sel: null, imp: null, todas: false, abiertos: new Set(), cerrados: new Set() };
const memoria = { ctx: null, vals: {}, fantasmas: new Set(), L: null, mini: [], recien: new Set() };
const GRIS = '#B4BEC9'; // piezas que no vienen al caso: el color queda para lo que cambia o lo que se mira

function cargar(id, vista) {
  M = construir(vista);
  M.suf = sufijosUnicos(vista.piezas.map((p) => p.id));
  S.caso = id;
  const ult = M.ordenEstados[M.ordenEstados.length - 1];
  S.estado = ult;
  const conPasos = Object.values(M.PET).filter((p) => p.nPasos).pop();
  const pet = conPasos || peticionDe(M, ult);
  S.pet = pet ? pet.id : null;
  S.vista = S.pet ? 'recorrido' : 'mapa';
  S.paso = null; S.sel = null; S.imp = null; S.abiertos = new Set(); S.cerrados = new Set(); S.desplegados = new Set();
  memoria.ctx = null;
  $('#caso').innerHTML = Object.entries(CASOS).map(([k, v]) => `<option value="${esc(k)}"${k === id ? ' selected' : ''}>${esc(v.proyecto.nombre)}</option>`).join('')
    + (CASOS[id] ? '' : `<option selected>${esc(vista.proyecto.nombre)}</option>`);
  idioma(vista.proyecto.idioma);
}

const P = (id) => M.P[id] || { id, tipo: 'otro', ruta: id, titulo: nombreCorto(id), banda: 'otros' };
const PET = () => (S.pet ? M.PET[S.pet] : null);
const enAnim = () => S.paso !== null && PET() && PET().nPasos > 0;
function momentoActual() {
  if (S.vista === 'recorrido' && PET()) return momento(M, { peticion: S.pet, paso: enAnim() ? S.paso : null });
  if (enAnim()) return momento(M, { peticion: S.pet, paso: S.paso });
  if (PET() && !PET().despues) return momento(M, { peticion: S.pet, paso: null });
  return momento(M, { estado: S.estado });
}
const nEstado = (id) => M.E[id]?.i ?? '?';
const nombreEstado = (mom) => (mom.tipo === 'peticion' && enAnim() ? `árbol de trabajo de ${S.pet}, paso ${S.paso}` : mom.tipo === 'peticion' && !PET().despues ? `borrador ${S.pet}` : (M.vista.proyecto.rama === null ? 'árbol de trabajo' : `estado ${nEstado(mom.estado ?? S.estado)} de la rama`));
const titulo = (id) => P(id).titulo || nombreCorto(id);
// Dos ficheros con el mismo nombre (cases/FR-018.md y specs/…/FR-018.md) se distinguen por su carpeta.
const fichero = (id) => (id.includes('#') ? id.split('#')[1] : (M.suf && M.suf[id]) || nombreCorto(id));
const valoresTexto = (vals, id = null, est = null, fichas = null) => Object.entries(vals || {}).map(([k, x]) => conUnidad(M, k, x, id, est, fichas)).join(' · ');
const quien = (q) => QUIEN[q] || SIN_QUIEN;
const colorBanda = (id) => COLOR_BANDA[P(id).banda] || C.gris;

// ───────────────────────── cabecera y cobertura ─────────────────────────
function pintarCabecera(mom) {
  document.querySelectorAll('#vista button').forEach((b) => b.classList.toggle('act', b.dataset.v === S.vista));
  const o = M.vista.origen;
  // Qué se está pintando: la rama del repositorio local, y si coincide con la del servidor (según su último fetch).
  const pr = M.vista.proyecto, sv = M.vista.local ? M.vista.local.servidor : pr.servidor;
  const donde = o.tipo === 'guion' ? 'guion didáctico' : `${pr.rama || (pr.rama === null ? 'árbol de trabajo' : 'Git')}${pr.commit ? ' · ' + pr.commit : ''}`;
  const igual = o.tipo === 'guion' || sv === undefined ? '' : sv === null ? ' · sin servidor' : !sv.delante && !sv.detras ? ` · igual que ${sv.rama}` : ` · ${[sv.delante ? `${sv.delante} por delante` : '', sv.detras ? `${sv.detras} por detrás` : ''].filter(Boolean).join(' y ')} de ${sv.rama}`;
  $('#subtitulo').textContent = `${donde}${igual} · ${M.vista.piezas.length} piezas`;
  const c = M.vista.cobertura;
  const niv = [
    ['Estructura', c.estructura ? 'si' : 'no', M.vista.proyecto.rama === null ? 'Carpetas del modelo común.' : 'Carpetas del modelo común e historia en Git.'],
    ['Enlaces', (mom.enlaces || c.enlaces) === 'completos' ? 'si' : (mom.enlaces || c.enlaces) === 'parcial' ? 'medio' : 'no', 'Vínculos entre intención, requisito, casos, pruebas y código, tal como están en este estado.'],
    ['Verja', c.verja === 'registrada' ? 'si' : c.verja === 'configurada' ? 'medio' : 'no', 'Programas de la verja y sus resultados guardados.'],
    ['Valores', c.valores === 'declarados' ? 'si' : c.valores === 'parcial' ? 'medio' : 'no', 'Valores vigilados declarados en los requisitos.'],
  ];
  $('#cobertura').innerHTML = niv.map(([n, k, t]) => `<span class="${k}" title="${esc(t)} ${k === 'si' ? 'Lo cumple.' : k === 'medio' ? 'En parte.' : 'No lo declara: el visor no puede enseñarlo.'}">${n}</span>`).join('');
  const migas = [`<span>${esc(nombreEstado(mom))}</span>`];
  if (S.pet) migas.push(`<span>${esc(nombrePet(M.PET[S.pet]))}</span>`);
  if (S.sel) migas.push(`<span>${esc(titulo(S.sel))} <button data-limpiar="sel">✕</button></span>`);
  if (S.imp) migas.push(`<span>impacto de ${esc(titulo(S.imp))} <button data-limpiar="imp">✕</button></span>`);
  $('#migas').innerHTML = migas.join('<i>›</i>');
}

// ───────────────────────── línea de estados ─────────────────────────
function pintarLinea() {
  const fl = (p) => `<i class="fl${p ? ' p' : ''}"></i>`;
  const emitidas = new Set(); // peticiones cuya tarjeta ya está en la línea (la de sus pasos agrupados)
  let partes = [M.vista.proyecto.rama === null ? `<div class="es vacio"><b>Sin Git</b><span>no se ha consultado Git</span></div>` : `<div class="es vacio"><b>Vacío</b><span>sin nada en la rama</span></div>`];
  const ids = M.ordenEstados.slice(1);
  for (let i = 0; i < ids.length; i++) {
    const est = ids[i], pet = peticionDe(M, est);
    if (pet && pet.situacion === 'sin-peticion') {
      // Commits seguidos que entraron sin carpeta de cambio: agrupados, con la opción de desplegarlos uno a uno.
      let j = i;
      while (j + 1 < ids.length && peticionDe(M, ids[j + 1])?.situacion === 'sin-peticion') j++;
      const n = j - i + 1;
      if (n > 1 && !S.desplegados.has(ids[i])) {
        const msjs = ids.slice(i, j + 1).map((e) => (peticionDe(M, e).commits[0] || {}).mensaje || '').join('\n');
        // Si lo elegido está dentro del montón, el montón lo dice.
        const dentro = ids.slice(i, j + 1).some((e) => actPet(peticionDe(M, e).id)) || ids.slice(i, j).some(actEst);
        partes.push(`${fl()}<button class="tr sinp pila${dentro ? ' act' : ''}" data-desplegar="${esc(ids[i])}" title="${esc(`Estos ${n} cambios se guardaron sin una petición escrita: se sabe qué ficheros tocaron, pero nadie dejó escrito qué se pedía ni por qué.\n\n${msjs}\n\nPulsa para verlos uno a uno.`)}"><span class="tr-cab">cambios sin petición</span><span class="tr-fr"><b>${n}</b> cambios</span><span class="tr-pie">${dentro ? 'lo elegido está aquí · ' : ''}ver uno a uno ▸</span></button>${fl(true)}`);
        partes.push(placa(ids[j]));
      } else {
        // Desplegados: el tramo queda enmarcado, con su título y el botón para volver a juntarlo.
        const tramo = [];
        const fuera = partes;
        if (n > 1) partes = tramo;
        for (let k = i; k <= j; k++) {
          const pk = peticionDe(M, ids[k]), c = pk.commits[0] || {};
          partes.push(`${fl()}<button class="tr sinp ${actPet(pk.id) ? 'act' : ''}" data-pet="${esc(pk.id)}" title="${esc(`Cambio guardado sin petición escrita.\n${c.mensaje || ''} (${(c.commit || '').slice(0, 7)})`)}"><span class="tr-cab">cambio sin petición</span><span class="tr-fr">${esc(recortar(c.mensaje || '', 22))}</span><span class="tr-pie">${esc((c.commit || '').slice(0, 7))} · ${pk.ficheros.length} fichero${pk.ficheros.length === 1 ? '' : 's'}</span></button>${fl(true)}`);
          if (n > 1 && k === j) break; // el estado al que llevan queda fuera del marco
          partes.push(placa(ids[k]));
        }
        if (n > 1) {
          partes = fuera;
          partes.push(`<div class="tramoSin"><div class="tramoCab"><span>${n} cambios sin petición</span><button data-agrupar="${esc(ids[i])}" title="Volver a juntarlos en una sola caja">◂ juntar</button></div><div class="tramoFila">${tramo.join('')}</div></div>`, placa(ids[j]));
        }
      }
      i = j;
      continue;
    }
    // Los commits que son pasos de una petición van juntos en su tarjeta, que se despliega en un marco con su título.
    const gp = grupoDePasos(M, ids, i);
    if (gp) {
      const pp = M.PET[gp.pet], n = gp.j - i + 1, tit = pp.titulo || pp.id;
      emitidas.add(pp.id);
      if (!S.desplegados.has(ids[i])) {
        const dentro = actPet(pp.id) || ids.slice(i, gp.j).some(actEst);
        partes.push(`${fl()}<button class="tr pila${dentro ? ' act' : ''}" data-desplegar="${esc(ids[i])}" title="${esc(`${tit}\n\nLa petición ${pp.id} entró en ${n} commits seguidos de la rama: uno por paso. Pulsa para verlos uno a uno.`)}"><span class="tr-cab">${esc(recortar(pp.id, 22))}</span><span class="tr-fr">${esc(recortar(tit, 34))}</span><span class="tr-pie"><b>${n}</b> pasos · ver uno a uno</span></button>${fl(true)}`);
      } else {
        const tramo = [];
        for (let k = i; k < gp.j; k++) tramo.push(placa(ids[k]));
        partes.push(`${fl()}<div class="tramoSin tramoPet"><div class="tramoCab"><span>${esc(recortar(tit, 32))} · ${n} pasos</span><button data-pet="${esc(pp.id)}" title="Abrir el recorrido de la petición ${esc(pp.id)}">recorrido</button><button data-agrupar="${esc(ids[i])}" title="Volver a juntarlos en una sola caja">◂ juntar</button></div><div class="tramoFila">${tramo.join('')}</div></div>${fl(true)}`);
      }
      partes.push(placa(ids[gp.j]));
      i = gp.j;
      continue;
    }
    if (pet && !emitidas.has(pet.id)) {
      const enCurso = enAnim() && S.pet === pet.id;
      const cc = cambioClave(M, pet.id);
      const nuevos = pet.ficheros.filter((f) => f.accion === 'crea').length, mod = pet.ficheros.length - nuevos;
      const grande = cc ? (cc.antes != null ? `<span class="cc"><b>${esc(cc.antes)}</b><i>→</i><b>${esc(cc.despues)}</b> <small>${esc(cc.unidad)}</small></span>` : `<span class="cc"><i>+</i><b>${esc(cc.despues)}</b> <small>${esc(cc.unidad)}</small></span>`) : `<span class="tr-fr" title="${esc(pet.titulo || pet.id)}">${esc(recortar(pet.titulo || pet.id, 34))}</span>`;
      partes.push(`${fl()}<button class="tr ${enCurso || (S.pet === pet.id && S.vista === 'recorrido') ? 'act' : ''}" data-pet="${esc(pet.id)}" title="${esc(`${pet.titulo || pet.id}: ${pet.frase || ''}`)}">
        <span class="tr-cab">${esc(recortar(pet.id, 22))}</span>${grande}
        <span class="tr-pie">${enCurso ? `en curso · paso ${S.paso} de ${pet.nPasos}` : `${nuevos} nuevos · ${mod} modificados`}</span></button>${fl(true)}`);
    }
    partes.push(placa(est));
  }
  for (const b of Object.values(M.PET).filter((p) => !p.despues)) {
    partes.push(`<div class="rama"><svg viewBox="0 0 30 70"><path d="M0 52 C 18 52, 12 16, 30 16"/></svg></div>
      <button class="tr bor ${actPet(b.id) ? 'act' : ''}" data-pet="${esc(b.id)}" title="${esc(b.frase || '')}"><span class="tr-cab">${esc(b.id)}</span><span class="tr-fr">${esc(b.frase || b.titulo || '')}</span><span class="tr-pie">${b.situacion === 'abierta' ? 'abierta' : 'borrador sin ratificar'}</span></button>`);
  }
  $('#linea').innerHTML = partes.join('');
}
// Una sola cosa activa en la línea: en el mapa, el estado; en el recorrido o en una animación, la petición.
const actPet = (id) => S.pet === id && (S.vista === 'recorrido' || enAnim());
const actEst = (est) => S.vista === 'mapa' && !enAnim() && S.estado === est;
function placa(est) {
  const e = M.E[est], pet = peticionDe(M, est);
  const pendiente = enAnim() && pet && pet.id === S.pet && !momento(M, { peticion: S.pet, paso: S.paso }).integrada;
  const futuro = enAnim() && e.i > M.E[PET().despues ?? PET().antes].i;
  const barra = BANDAS.map((b) => { const c = [...e.presentes].filter((id) => P(id).banda === b.id).length; return c ? `<i data-st="flex:${c};background:${b.color}" title="${b.n}: ${c}"></i>` : ''; }).join('');
  const dice = specsDice(M, est);
  return `<button class="es ${actEst(est) ? 'act' : ''} ${pendiente ? 'pend' : ''} ${futuro ? 'fut' : ''}" data-estado="${esc(est)}" title="${esc(`${e.titulo}${e.commit ? ' · ' + e.commit : ''}${dice ? '\nLos requisitos dicen: ' + dice : ''}`)}">
    <b>Estado ${e.i}</b><div class="barra">${barra}</div><span>${pendiente ? 'pendiente' : `${cuantosFicheros(M, e.presentes)} ficheros`}</span></button>`;
}
$('#linea').addEventListener('click', (ev) => {
  const dsp = ev.target.closest('[data-desplegar],[data-agrupar]');
  if (dsp) { if (dsp.dataset.desplegar) S.desplegados.add(dsp.dataset.desplegar); else S.desplegados.delete(dsp.dataset.agrupar); return pintarLinea(); }
  const b = ev.target.closest('[data-pet],[data-estado]');
  if (!b) return;
  parar();
  if (b.dataset.pet) { S.pet = b.dataset.pet; const p = PET(); S.estado = p.despues || p.antes; S.vista = 'recorrido'; }
  else { S.estado = b.dataset.estado; const p = peticionDe(M, S.estado); S.pet = p ? p.id : null; S.vista = 'mapa'; }
  S.sel = null; S.imp = null;
  pintar();
});

// ───────────────────────── recorrido de una petición ─────────────────────────
const etiqueta = (vals, cls, antes = null, id = null, est = null, fichas = null) => {
  const r = resumenValores(M, vals, antes, id, est, fichas);
  if (!r) return '';
  return `<span class="vt ${cls}" title="${esc(r.detalle)}">${r.uno ? `<b>${esc(r.valor)}</b> ${esc(r.unidad)}` : esc(r.texto)}</span>`;
};
const marcaHTML = (nuevo, cls, trazo) => `<svg class="mkc ${cls}" viewBox="-15 -15 30 30">${trazo ? `<circle r="14" fill="none" stroke="${C.violeta}" stroke-width="1.6" stroke-dasharray="3 3"/>` : ''}${marcaEstado(0, 0, nuevo)}</svg>`;

function pintarRecorrido() {
  const p = PET(), box = $('#recorrido');
  if (!p) { box.innerHTML = '<p class="nota">Este proyecto no tiene peticiones. Elige un estado en la línea de arriba.</p>'; return; }
  if (!p.despues) { box.innerHTML = recorridoBorrador(p); return; }
  const N = p.nPasos, k = enAnim() ? S.paso : null, kk = k ?? N;
  const mom = momento(M, { peticion: p.id, paso: k });
  const aprobado = mom.integrada; // integrada en la rama; aprobar es otra cosa (D11)
  const antes = M.E[p.antes], despues = M.E[p.despues];
  const fich = p.ficheros.filter((f) => M.P[f.pieza] || true);
  const orden = (f) => p.pasoDe[f.pieza] ?? 0;
  const filas = BANDAS.map((b) => ({ b, fs: fich.filter((f) => P(f.pieza).banda === b.id).sort((x, y) => orden(x) - orden(y) || x.pieza.localeCompare(y.pieza, 'es')) })).filter((g) => g.fs.length);
  const discPaso = (n) => M.vista.discrepancias.filter((d) => d.peticion === p.id && d.paso === n);
  const enRojo = (n, id) => discPaso(n).some((d) => d.requisito === id || d.pieza === id);
  const clasePaso = (n) => (k === null ? '' : n === k ? 'ahora' : n > k ? 'fut' : '');
  const cols = N ? `minmax(250px, 320px) 116px repeat(${N}, minmax(38px, 1fr)) 116px` : `minmax(250px, 380px) 130px minmax(120px, 1fr) 130px`;
  const sinPet = p.situacion === 'sin-peticion';
  let h = `<div class="cab-tramo">
    <div><h2>${esc(p.titulo || p.id)} ${p.frase ? `<span class="frase">«${esc(p.frase)}»</span>` : ''}</h2>
    <p class="nota">${sinPet ? 'Cambio guardado sin petición. En el método, cada cambio empieza con una petición escrita en <code>changes/</code>: qué se pide, por qué, qué requisitos toca y quién lo aprueba. Este no la tiene, así que se sabe qué ficheros cambió, pero no para qué. Puede ser trabajo anterior a usar el método o un atajo; el visor no puede saber cuál de las dos cosas' : esc(p.cambio || 'sin petición escrita')}${p.intencion ? ` · ${esc(p.intencion)}` : ''}${p.nota ? ' · ' + esc(p.nota) : ''}
      ${(p.commits || []).length ? ` · commit${p.commits.length > 1 ? 's' : ''} ${p.commits.slice(0, 3).map((c) => `<code title="${esc(c.mensaje || '')}">${esc(c.commit.slice(0, 9))}</code>`).join(' ')}${p.commits.length > 3 ? ` y ${p.commits.length - 3} más` : ''}` : ''}</p></div>
    <div class="botones">${N && k === null ? `<button class="prim" data-accion="animar">▶ Ver cómo se produce</button>` : ''}<button data-accion="al-mapa">Ver estos ficheros en el mapa</button></div></div>`;
  if (N) h += `<p class="quienes">${Object.values(QUIEN).map(([t, c]) => `<span><i data-st="border-color:${c}"></i>${t.replace(/^(Lo hace|Trabaja) /, '')}</span>`).join('')}</p>`;
  else h += `<p class="nota">${(p.commits || []).length > 1 ? `Se guardó en ${p.commits.length} commits sin pasos anotados, así que se ve el conjunto: cómo estaba cada fichero antes y cómo quedó.` : 'Se guardó de una vez, así que se ve cómo estaba cada fichero antes y cómo quedó.'} Pulsa un fichero para ver qué cambió.</p>`;
  h += `<div class="rejilla" data-st="grid-template-columns:${cols}">`;
  h += `<div class="ch">Fichero</div><div class="ch c">Estado ${antes.i}<small>antes</small></div>`;
  if (N) (p.pasos || []).forEach((x) => {
    const q = quien(x.quien)[1];
    h += `<button class="ch paso ${clasePaso(x.n)}" data-paso="${x.n}" title="${esc(`Paso ${x.n} · ${x.titulo}. ${quien(x.quien)[0]}.`)}"><span class="circ" data-st="--c:${q}">${x.n}</span></button>`;
  });
  else h += `<div class="ch c">Cambio<small>líneas</small></div>`;
  h += `<div class="ch c">Estado ${despues.i}<small>${aprobado ? 'después' : 'pendiente'}</small></div>`;
  for (const { b, fs } of filas) {
    h += `<div class="banda" data-st="grid-column:1 / -1;color:${b.color}">${b.n}</div>`;
    for (const f of fs) {
      const id = f.pieza, pf = p.pasoDe[id] ?? null, nuevo = f.accion === 'crea', visto = k === null || (pf !== null && pf <= k);
      const vA = antes.valores[id], vD = despues.valores[id];
      const cambiaValor = vD && JSON.stringify(vA || {}) !== JSON.stringify(vD);
      const ant = antes.presentes.has(id) ? etiqueta(vA, '', null, id, p.antes) || '<span class="gris">existía</span>' : '<span class="gris">no existía</span>';
      const des = f.accion === 'borra' ? '<span>borrado</span>' : cambiaValor
        ? (aprobado ? etiqueta(vD, 'nar', vA, id, p.despues) : visto ? etiqueta(mom.valores[id], 'pend', vA, id, mom.estadoFoto || mom.estado, mom.fichas) : '<span class="gris">—</span>')
        : `<span class="${aprobado ? '' : 'gris'}">${visto || aprobado ? (nuevo ? 'nuevo' : 'cambiado') : '—'}</span>`;
      h += `<button class="nom ${S.sel === id ? 'sel' : ''}" data-f="${esc(id)}" data-st="--c:${colorBanda(id)}" title="${esc(id)}">${glifo(forma(P(id)))}<span class="nmf">${esc(recortar(titulo(id), 30))}</span><span class="fif">${esc(fichero(id))}</span></button>`;
      h += `<div class="val c">${ant}</div>`;
      if (N) {
        for (let n = 1; n <= N; n++) {
          const muestra = k === null || n <= k, rojo = muestra && enRojo(n, id);
          let dentro = '';
          if (n === pf) dentro = marcaHTML(nuevo, visto ? '' : 'previsto', P(id).tipo === 'cambio' && !momento(M, { peticion: p.id, paso: k ?? N }).ratificada);
          else if (pf !== null && n > pf) dentro = `<span class="tras ${rojo ? 'rojo' : ''} ${muestra ? '' : 'previsto'}" data-st="--c:${colorBanda(id)}"></span>`;
          else if (rojo) dentro = `<span class="tras discrepa"></span>`;
          h += `<div class="celda ${clasePaso(n)}" title="${rojo ? 'En este paso dice algo distinto de un fichero unido a él' : ''}">${dentro}</div>`;
        }
      } else {
        h += `<div class="val c">${marcaHTML(nuevo, '', false)} ${f.lineas ? `<span class="nota"><b data-st="color:${C.verde}">+${f.lineas.mas}</b> <b data-st="color:${C.rojo}">−${f.lineas.menos}</b></span>` : ''}</div>`;
      }
      h += `<div class="val c">${des}</div>`;
    }
  }
  if (N) {
    const fila = (nombre, celda, extra = '') => {
      h += `<div class="nom proc">${nombre}${extra}</div><div></div>`;
      for (let n = 1; n <= N; n++) h += `<div class="celda ${clasePaso(n)}">${k !== null && n > k ? '' : celda(n)}</div>`;
      h += `<div></div>`;
    };
    h += `<div class="banda" data-st="grid-column:1 / -1;color:${C.marino}">Proceso <span>ratificación y coherencia en cada paso</span></div>`;
    fila('Ratificación', (n) => (p.pasos[n - 1].ratifica ? `<span class="rat" title="Una persona ratifica el delta">✓</span>` : ''));
    fila('Discrepancias', (n) => {
      const r = discPaso(n);
      return r.length ? `<span class="nrojo" title="${esc(r.map((d) => `${fichero(d.requisito)} dice ${d.espera} ≠ ${fichero(d.pieza)} dice ${d.dice}`).join('\n'))}">${r.length}</span>` : '';
    }, ` <i class="info" title="Solo se comparan los valores vigilados que el proyecto declara. Que no haya rojo no demuestra que todo concuerde.">?</i>`);
  }
  h += `</div>`;
  h += `<div class="salida">${salidaSVG(p, k, mom)}</div>`;
  h += `<p class="nota pie-nota">Cada fila es un fichero que toca la petición${N ? ' y cada columna, un paso; el color del círculo dice quién lo hace. La marca indica el paso en que el fichero nace (+) o cambia (lápiz). En rojo, los pasos en que dice algo distinto de otro fichero unido a él' : ''}. Debajo, lo que sale: el paquete, la verja, quién aprueba y la rama.</p>`;
  box.innerHTML = h;
}

// Lo que sale de una petición: paquete → verja → quien aprueba → rama principal.
function salidaSVG(p, k, mom) {
  const N = p.nPasos, kk = k ?? N;
  const lista = [...p.ficheros].sort((a, b) => (p.pasoDe[a.pieza] ?? 0) - (p.pasoDe[b.pieza] ?? 0)).map((f) => f.pieza);
  const enPaq = mom.paquete || new Set();
  const suf = sufijosUnicos(lista);
  const pasoDe = (cond) => { const x = (p.pasos || []).find(cond); return x ? x.n : null; };
  const pPaq = pasoDe((x) => x.paquete), pVer = N ? pasoDeVerja(M, p.id, kk) : null, pFin = pasoDe((x) => x.aprueba === 'aprobada');
  const qc = (n) => quien((p.pasos || [])[n - 1]?.quien)[1];
  const num = (n, x, y) => (n === null ? '' : `<g transform="translate(${x} ${y})"><circle r="15" fill="#fff" stroke="${qc(n)}" stroke-width="2.5"/><text y="5.5" text-anchor="middle" class="sn" fill="${qc(n)}">${n}</text></g>`);
  const ahora = (n) => k !== null && k === n;
  const fin = mom.aprueba;
  // El paquete: tantas filas como ficheros, hasta doce.
  const PW = 450, cw = 202, ch = 26, max = 12;
  const vis = lista.length > max ? lista.slice(0, max - 1) : lista;
  const rows = Math.ceil((vis.length + (lista.length > max ? 1 : 0)) / 2);
  const progs = M.vista.programas;
  const paqH = 92 + rows * (ch + 7);
  const verH = 70 + Math.max(1, progs.length) * 38 + 28;
  const PH = Math.max(paqH, verH, 250);
  let chips = vis.map((id, j) => {
    const x = 16 + (j % 2) * (cw + 10), y = 80 + Math.floor(j / 2) * (ch + 7);
    return `<g transform="translate(${x} ${y})" class="pq${enPaq.has(id) ? '' : ' prev'}" data-f="${esc(id)}"><title>${esc(id)}</title><rect width="${cw}" height="${ch}" rx="6"/><text x="10" y="17.5">${esc(recortar(suf[id], 25))}</text></g>`;
  }).join('');
  if (lista.length > max) {
    const j = vis.length, x = 16 + (j % 2) * (cw + 10), y = 80 + Math.floor(j / 2) * (ch + 7);
    const dentro = lista.slice(max - 1).filter((id) => enPaq.has(id)).length;
    chips += `<g transform="translate(${x} ${y})" class="pq${dentro ? '' : ' prev'}"><rect width="${cw}" height="${ch}" rx="6"/><text x="10" y="17.5">y ${lista.length - max + 1} más</text></g>`;
  }
  const subPaq = enPaq.size ? `${enPaq.size} de ${lista.length} ficheros` : pPaq !== null ? `vacío: se forma en el paso ${pPaq}` : `${lista.length} ficheros`;
  const paquete = `<g class="obj${ahora(pPaq) ? ' ahora' : ''}"><path d="M 0 36 H ${PW} V ${PH} H 0 z" fill="#fff" stroke="${C.naranja}" stroke-width="3"/>
    <path d="M 0 36 L 20 10 H ${PW - 20} L ${PW} 36 M ${PW / 2} 10 V 36" fill="none" stroke="${C.naranja}" stroke-width="3" stroke-linejoin="round"/>
    <text x="16" y="64" class="ot">El paquete</text><text x="142" y="64" class="os">pull request · ${subPaq}</text>${chips}${num(pPaq, 0, 8)}</g>`;
  // La verja: su cabecera dice cómo está ahora (gris sin ejecutar, roja si algo falla, verde si todo pasa).
  const VX = PW + 56, VW = 310;
  const res = mom.verja;
  const algunaFalla = res && Object.values(res).includes('falla');
  const todasPasan = res && progs.length && progs.every((g) => res[g.id] === 'pasa');
  const colV = !res ? '#9AA6B4' : algunaFalla ? C.rojo : todasPasan ? C.verde : C.naranja;
  const luz = (g) => {
    const r = res ? res[g.id] : null;
    if (!r || r === 'no-ejecutado') return `<circle r="11" fill="#fff" stroke="#C9D2DD" stroke-width="2.5"/>`;
    const ko = r === 'falla';
    return `<circle r="12" fill="${ko ? C.rojo : C.verde}"/><path d="${ko ? 'M -4.5 -4.5 L 4.5 4.5 M 4.5 -4.5 L -4.5 4.5' : 'M -5.5 0 L -1.5 4 L 5.5 -4'}" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  };
  const filasV = progs.length ? progs.map((g, j) => `<g transform="translate(14 ${60 + j * 38})"><rect width="${VW - 28}" height="32" rx="5" fill="#fff" stroke="#E2E7ED" stroke-width="1.5"/>
    <text x="10" y="15" class="pn">${esc(recortar(g.nombre, 26))}</text><text x="10" y="27.5" class="pc">${esc(recortar(g.orden, 36))}</text><g transform="translate(${VW - 50} 16)">${luz(g)}</g></g>`).join('')
    : `<text x="${VW / 2}" y="90" text-anchor="middle" class="os">El proyecto no declara programas</text>`;
  const fallan = res ? progs.filter((g) => res[g.id] === 'falla').map((g) => g.nombre) : [];
  const vp = p.verja ? p.verja.procedencia : null;
  const pieV = !res ? (N ? 'aún no se ha ejecutado' : 'sin resultados registrados') : fallan.length ? `da rojo: falla ${fallan.join(', ')}` : todasPasan ? 'todo en verde' : 'resultados parciales';
  const verjaG = `<g transform="translate(${VX} 0)" class="obj${ahora(pVer) ? ' ahora' : ''}"><rect width="${VW}" height="${PH}" rx="12" fill="#fff" stroke="${colV}" stroke-width="3"/>
    <path d="M 12 0 H ${VW - 12} Q ${VW} 0 ${VW} 12 V 44 H 0 V 12 Q 0 0 12 0 z" fill="${colV}"/><text x="16" y="31" class="ot bl">La verja</text><text x="${VW - 16}" y="30" text-anchor="end" class="os bl">CI</text>
    ${filasV}<text x="${VW / 2}" y="${PH - 12}" text-anchor="middle" class="op">${esc(pieV)}${vp ? ' · ' + esc(vp) : ''}</text>${num(pVer, 0, 0)}</g>`;
  // Quien aprueba y la rama.
  const AX = VX + VW + 56, AW = 200;
  // D11: el visto bueno solo con constancia de que alguien aprobó; si solo se sabe a quién le toca, «prevista».
  const ac = fin === 'aprobada' || fin === 'espera' ? C.violeta : fin === 'prevista' ? '#B7A6C9' : '#C9D2DD';
  const quienes = p.aprobacion ? p.aprobacion.quien.join(', ') : 'no consta';
  const aprueba = `<g transform="translate(${AX} 0)" class="obj${ahora(pFin) ? ' ahora' : ''}"><rect width="${AW}" height="112" rx="26" fill="#fff" stroke="${ac}" stroke-width="3"${fin === 'espera' || fin === 'prevista' ? ' stroke-dasharray="8 5"' : ''}/>
    <g transform="translate(${AW / 2} 34)"><circle r="20" fill="${ac}"/><circle cy="-6" r="6.5" fill="#fff"/><path d="M -10.5 11 a 10.5 10.5 0 0 1 21 0 z" fill="#fff"/></g>
    <text x="${AW / 2}" y="76" text-anchor="middle" class="ot${fin ? '' : ' gr2'}">Aprueba</text><text x="${AW / 2}" y="96" text-anchor="middle" class="os">${fin === 'espera' ? 'espera a una persona' : fin === 'prevista' ? `le toca a ${esc(recortar(quienes, 18))}` : esc(recortar(quienes, 26))}</text>
    ${fin === 'aprobada' ? `<g transform="translate(${AW - 8} 8)"><circle r="14" fill="${C.verde}" stroke="#fff" stroke-width="2.5"/><path d="M -6 0 L -2 4 L 6 -4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` : ''}
    <text x="${AW / 2}" y="128" text-anchor="middle" class="op">${fin === 'prevista' ? 'no consta que aprobara' : p.aprobacion ? esc(p.aprobacion.procedencia) + (p.aprobacion.fuente ? ': ' + esc(p.aprobacion.fuente) : '') : ''}</text>${num(pFin, 0, 0)}</g>`;
  const ok = mom.integrada, mc = ok ? C.verde : '#C9D2DD', MY = 152, MH = Math.max(90, PH - MY);
  const rama = `<g transform="translate(${AX + 15} ${MY})" class="obj"><path d="M 0 16 V ${MH - 16} A 85 16 0 0 0 170 ${MH - 16} V 16" fill="#fff" stroke="${mc}" stroke-width="3"/><ellipse cx="85" cy="16" rx="85" ry="16" fill="#fff" stroke="${mc}" stroke-width="3"/>
    <text x="85" y="${MH / 2 + 12}" text-anchor="middle" class="ot${ok ? '' : ' gr2'}">${esc(M.vista.proyecto.rama || 'main')}</text><text x="85" y="${MH / 2 + 32}" text-anchor="middle" class="os">${ok ? `ya es el estado ${M.E[mom.estadoFoto && M.E[mom.estadoFoto] ? mom.estadoFoto : p.despues].i}` : `sigue en el estado ${M.E[p.antes].i}`}</text></g>`;
  const flecha = (x1, y1, x2, y2) => `<path d="M ${x1} ${y1} L ${x2} ${y2}" stroke="${C.marino}" stroke-width="3" marker-end="url(#sal-fl)"/>`;
  const W = AX + AW + 20, H = Math.max(PH, MY + MH);
  return `<svg viewBox="-20 -20 ${W + 30} ${H + 40}" width="${W + 30}" height="${H + 40}" data-st="max-width:${Math.round((W + 30) * 0.95)}px" xmlns="http://www.w3.org/2000/svg">
    <defs><marker id="sal-fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.marino}"/></marker></defs>
    ${flecha(PW + 6, PH / 2, VX - 6, PH / 2)}${flecha(VX + VW + 6, 56, AX - 6, 56)}${flecha(AX + AW / 2, 136, AX + AW / 2, MY - 2)}
    ${paquete}${verjaG}${aprueba}${rama}</svg>`;
}

function recorridoBorrador(p) {
  const est = M.E[p.antes];
  const reqs = requisitosDe(p);
  const tocados = new Set();
  const im = { actualizar: new Set(), cumplir: new Set(), revisar: new Set() };
  for (const r of reqs) { const x = impacto(M, r, est.presentes, vigentes(M, p.antes)); for (const k of Object.keys(im)) x[k].forEach((id) => im[k].add(id)); tocados.add(r); }
  const lista = (s) => [...s].map(chipEnlace).join('') || '<span class="nota">ninguno</span>';
  return `<div class="cab-tramo"><div><h2>${esc(p.titulo || p.id)} <span class="frase">«${esc(p.frase || '')}»</span></h2>
    <p class="nota">${p.situacion === 'abierta' ? 'Abierta' : 'Borrador'}${p.nota ? ' · ' + esc(p.nota) : ''}</p></div>
    ${reqs.length ? `<div class="botones"><button class="prim" data-accion="imp-borrador">Ver su impacto en el mapa</button></div>` : ''}</div>
    <p>No ha entrado en la rama y no llega a ningún estado.${reqs.length ? ` Su delta cambiaría ${reqs.map((r) => `<b>${esc(P(r).ident || titulo(r))}</b>`).join(', ')}. Si se ratificara, respecto del estado ${est.i}:` : ''}</p>
    ${reqs.length ? `<div class="impacto">
      <div><h3>Habría que actualizar</h3><p class="nota">Sale de lo que cambia, en cadena.</p>${lista(im.actualizar)}</div>
      <div><h3>Tendría que cumplir</h3><p class="nota">Lo comprueban las pruebas afectadas.</p>${lista(im.cumplir)}</div>
      <div><h3>Conviene revisar</h3><p class="nota">Usa o comprueba algo de lo anterior.</p>${lista(im.revisar)}</div></div>` : ''}
    <h3>Ficheros del borrador</h3>${p.ficheros.map((f) => chipEnlace(f.pieza)).join('')}`;
}
// Requisitos que cambiaría una petición sin integrar: los que toca y los que origina su delta.
function requisitosDe(p) {
  const est = M.E[p.antes], suyos = new Set(p.ficheros.map((f) => f.pieza));
  const r = new Set([...suyos].filter((id) => P(id).tipo === 'requisito'));
  for (const v of vigentes(M, p.antes)) if (suyos.has(v.de) && ['origina', 'modifica', 'elimina', 'renombra', 'concreta'].includes(v.tipo) && P(v.a).tipo === 'requisito') r.add(v.a);
  return [...r].filter((id) => est.presentes.has(id));
}
const nombreGrupo = (g) => (g.startsWith('banda:') ? (BANDAS.find((b) => 'banda:' + b.id === g)?.n || g) : g.split('/').slice(-2).join('/') + '/');
const chipEnlace = (id) => `<button class="enl" data-f="${esc(id)}" data-st="--c:${colorBanda(id)}" title="${esc(id)}">${glifo(forma(P(id)))}${esc(recortar(titulo(id) === nombreCorto(id) ? fichero(id) : titulo(id), 34))}</button>`;

// Zoom del recorrido: escala todo el contenido (tabla, salida y textos), se guarda entre visitas.
// La lectura también va protegida: sin almacenamiento (o con un valor estropeado) se empieza al 100 %.
const ZR = { k: (() => { try { const k = +localStorage.getItem('visorSDD.zoomRec'); return Number.isFinite(k) && k > 0 ? k : 1; } catch { return 1; } })() };
function aplicarZoomRec(k) {
  ZR.k = Number.isFinite(k) ? Math.min(1.6, Math.max(0.5, Math.round(k * 20) / 20)) : 1;
  $('#recorrido').style.zoom = ZR.k;
  $('#zoomRecPct').textContent = Math.round(ZR.k * 100) + ' %';
  try { localStorage.setItem('visorSDD.zoomRec', ZR.k); } catch {}
}
$('#zoomRec').addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-zr]');
  if (b) aplicarZoomRec(+b.dataset.zr === 0 ? 1 : ZR.k + 0.1 * +b.dataset.zr);
});
$('#vistaRecorrido').addEventListener('wheel', (ev) => {
  if (!ev.ctrlKey && !ev.metaKey) return;
  if (Math.abs(ev.deltaY) < 1) return;
  ev.preventDefault();
  aplicarZoomRec(ZR.k + (ev.deltaY < 0 ? 0.05 : -0.05));
}, { passive: false });
aplicarZoomRec(ZR.k);
$('#recorrido').addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-f],[data-paso],[data-accion]');
  if (!b) return;
  if (b.dataset.f) { S.sel = S.sel === b.dataset.f ? null : b.dataset.f; S.imp = null; pintar(); }
  else if (b.dataset.paso) irPaso(+b.dataset.paso, false);
  else accion(b.dataset.accion);
});

// ───────────────────────── mapa ─────────────────────────
function contexto(mom) {
  const foco = focoDe(M, mom, S);
  const enRojo = new Set(mom.discrepancias.flatMap((d) => [d.requisito, d.pieza]));
  const relevantes = new Set([...mom.tocadas, ...(foco ? foco.ids : []), ...enRojo, ...mom.fantasmas.keys(), ...(S.sel ? [S.sel] : [])]);
  return { foco, enRojo, relevantes, abiertos: S.abiertos, cerrados: S.cerrados, im: foco && foco.tipo === 'imp' ? foco.im : null, columnas: 6 };
}

function banda(Lb) {
  const b = Lb.b;
  const carpetas = [...new Set(Lb.ids.map((id) => id.split('/')[0] + (id.includes('/') ? '/' : '')))].slice(0, 4).join(' ');
  return `<g><rect x="0" y="${Lb.y}" width="${Lb.w}" height="${Lb.h}" rx="12" fill="#fff" stroke="#E2E7ED" stroke-width="1.5"/>
    <rect x="0" y="${Lb.y}" width="6" height="${Lb.h}" rx="3" fill="${b.color}"/>
    <text x="22" y="${Lb.y + 27}" class="bn" fill="${b.color}">${b.n}</text>
    <text x="${Lb.w - 18}" y="${Lb.y + 27}" class="bc" text-anchor="end">${esc(recortar(carpetas, 60))}</text></g>`;
}

function pieza(it, mom, cx, mismo) {
  const { w, h } = PZ;
  if (it.rotulo) {
    // Carpeta abierta: un marco con su nombre, cuántos ficheros tiene y cómo plegarla.
    const r = it.marco, c = it.banda.color;
    return `<g class="marco${memoria.recienGrupo === it.grupo ? ' recien' : ''}" data-plegar="${esc(it.grupo)}"><title>Carpeta abierta: ${esc(it.grupo)}. Pulsa el rótulo para plegarla.</title>
      <rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="12" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="7 5"/>
      <text class="mrot" x="${r.x + 4}" y="${r.y - 7}"><tspan fill="${c}" font-weight="700">${esc(nombreGrupo(it.grupo))}</tspan><tspan class="plg"> · ${it.ids.length} ficheros · </tspan><tspan class="plg2">▴ plegar</tspan></text></g>`;
  }
  if (it.fina) return `<text class="gr fina" data-pila="${esc(it.pila)}" x="${it.x + 110}" y="${it.y - 8}">${it.ids.length} ficheros: ${esc(recortar(it.ids.map(fichero).join(', '), 90))} <tspan class="plg">· abrir ▸</tspan></text>`;
  if (it.pila) {
    const c = GRIS, t = forma(P(it.ids[0])), sec = cx.foco ? ' sec' : '';
    memoria.mini.push([it.x, it.y, null]);
    const capa = (dx) => `<path d="${contorno(t, w, h)}" transform="translate(${dx} ${-dx})" class="cont" fill="#fff" stroke="${c}" stroke-width="2"/>`;
    return `<g class="pz pila${sec}" data-pila="${esc(it.pila)}" transform="translate(${it.x} ${it.y})"><title>${esc(it.ids.join('\n'))}</title>${capa(10)}${capa(5)}
      <path d="${contorno(t, w, h)}" class="cont" fill="#fff" stroke="${c}" stroke-width="2.5"/>${rasgos(t, w, h, c)}
      ${PZ.modo === 'compacto' ? `<text x="${MARGEN[t]}" y="${h / 2 + 5}" class="nm">${esc(recortar(it.pila.split('/').pop() + '/', 13))} <tspan class="cuantos">· ${it.ids.length}</tspan></text>`
        : `<text x="${MARGEN[t]}" y="24" class="nm">${esc(recortar(it.pila.split('/').pop() + '/', 17))}</text><text x="${MARGEN[t]}" y="42" class="fi">${it.ids.length} ficheros · pulsa para abrir</text>`}</g>`;
  }
  const id = it.id, pz = P(id), t = forma(pz), m = MARGEN[t] || 15, pet = mom.peticion ? M.PET[mom.peticion] : null;
  const nombre = recortar(titulo(id), Math.floor((w - m - 26) / (PZ.modo === 'compacto' ? 8 : 8.4)));
  const fi = recortar(fichero(id), Math.floor((w - m - 24) / 7.4));
  if (mom.fantasmas.has(id)) {
    return `<g class="pz fant" data-f="${esc(id)}" transform="translate(${it.x} ${it.y})"><title>${esc(id)}</title><path d="${contorno(t, w, h)}" fill="#fff" stroke="#C9D2DD" stroke-width="2" stroke-dasharray="6 5"/>
      ${PZ.modo === 'compacto' ? `<text x="${m}" y="${h / 2 + 5}" class="nm">${esc(nombre)}</text>` : `<text x="${m}" y="24" class="nm">${esc(nombre)}</text><text x="${m}" y="42" class="fi">aún no existe · paso ${mom.fantasmas.get(id)}</text>`}</g>`;
  }
  const tocado = mom.tocadas.has(id);
  // Un requisito dentro de un fichero toma la acción de su fichero: si el fichero nace, el requisito también.
  const fich = pet ? pet.ficheros.find((f) => f.pieza === id) || pet.ficheros.find((f) => f.pieza === ficheroDe(M, id)) : null;
  const nuevo = tocado && fich && fich.accion === 'crea';
  const rojo = cx.enRojo.has(id);
  const sec = cx.foco && !cx.foco.ids.has(id) && !rojo;
  const nace = mismo && memoria.fantasmas.has(id);
  const trazo = enAnim() && pz.tipo === 'cambio' && tocado && !mom.ratificada;
  const im = cx.im;
  const impCls = !im ? '' : id === S.imp ? 'origen' : im.actualizar.includes(id) ? 'act' : im.cumplir.includes(id) ? 'cum' : im.revisar.includes(id) ? 'rev' : '';
  // El color de la banda solo en lo que cambia, lo elegido o lo que está en rojo; el resto, en gris.
  const viva = tocado || rojo || S.sel === id || !!impCls || (cx.foco && cx.foco.ids.has(id));
  const c = viva ? colorBanda(id) : GRIS;
  memoria.mini.push([it.x, it.y, viva ? colorBanda(id) : null]);
  const halo = rojo ? ['#EFC4BF', 12] : S.sel === id || impCls === 'origen' ? [C.naranja, 8] : tocado ? ['#EFD5C0', 10] : null;
  let s = `<g class="pz${sec ? ' sec' : ''}${memoria.recien.has(id) ? ' recien' : ''}" data-f="${esc(id)}" transform="translate(${it.x} ${it.y})"><title>${esc(`${pz.titulo}\n${id}`)}</title><g class="cuerpo${nace ? ' nace' : ''}">`;
  if (halo) s += `<path class="halo" d="${contorno(t, w, h)}" fill="none" stroke="${halo[0]}" stroke-width="${halo[1]}" stroke-linejoin="round"/>`;
  if (impCls && impCls !== 'origen') s += `<rect class="imp ${impCls}" x="-8" y="-8" width="${w + 16}" height="${h + 16 + (t === 'diente' ? 8 : 0)}" rx="14"/>`;
  s += `<path class="cont" d="${contorno(t, w, h)}" fill="#fff" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"${trazo ? ' stroke-dasharray="8 5"' : ''}/>${rasgos(t, w, h, c)}`;
  s += PZ.modo === 'compacto' ? `<text x="${m}" y="${h / 2 + 5}" class="nm">${esc(nombre)}</text>` : `<text x="${m}" y="24" class="nm">${esc(nombre)}</text><text x="${m}" y="42" class="fi">${esc(fi)}</text>`;
  if (fichaEn(M, id, mom.estadoFoto, mom.fichas)?.protegida) s += candado(2, h - 1);
  if (tocado) s += marcaEstado(w - 6, 2, nuevo);
  const n = pet && tocado ? pet.pasoDe[id] : null;
  if (n) {
    const q = quien(pet.pasos[n - 1].quien)[1];
    s += `<g transform="translate(${w + 1} ${h / 2 + 2})"><circle r="12" fill="#fff" stroke="${q}" stroke-width="2.2"/><text y="4.6" text-anchor="middle" class="np" fill="${q}">${n}</text></g>`;
  }
  s += `</g>`;
  // Etiqueta de valor: naranja si cambia en esta petición; a trazos si cambiará más adelante.
  const vals = mom.valores[id] || {};
  const claves = Object.keys(vals);
  if (claves.length) {
    const todas = claves.map((k) => partesValor(M, k, vals[k], id, mom.estadoFoto || mom.estado, mom.fichas));
    // La etiqueta no pasa del ancho de su pieza: un fichero que vigila muchos valores (tests/dientes.yaml vigila diez)
    // se salía del mapa por la izquierda. Se enseñan los que caben y «+N» con los demás; la lista entera va en el título.
    const anchoParte = ([x, u]) => x.length * 11.5 + u.length * 7.2 + 6;
    const partes = [];
    let usado = 16;
    for (let i = 0; i < todas.length; i++) {
      const resto = todas.length - i - 1;
      const extra = anchoParte(todas[i]) + (partes.length ? 14 : 0);
      if (partes.length && usado + extra + (resto ? 14 + String(resto + 1).length * 8.5 + 16 : 0) > w - 4) break;
      partes.push(todas[i]); usado += extra;
    }
    const faltan = todas.length - partes.length;
    const tw = usado + (faltan ? 14 + String(faltan).length * 8.5 + 16 : 0);
    const antesV = pet ? M.E[pet.antes].valores[id] : null;
    const fijado = tocado && pet && JSON.stringify(antesV || {}) !== JSON.stringify(vals);
    const pendiente = enAnim() && mom.pendientes.has(id);
    const txtClave = JSON.stringify(vals), previo = mismo && memoria.vals[id] && memoria.vals[id] !== txtClave ? Object.values(JSON.parse(memoria.vals[id])).join(' · ') : null;
    const txt = partes.map(([x, u]) => `<tspan class="n">${esc(x)}</tspan><tspan class="u"> ${esc(u)}</tspan>`).join('<tspan class="u"> · </tspan>')
      + (faltan ? `<tspan class="u"> · </tspan><tspan class="n">+${faltan}</tspan>` : '');
    const lista = faltan ? `<title>${esc(todas.map(([x, u]) => `${x} ${u}`.trim()).join(' · '))}</title>` : '';
    s += `<g transform="translate(${w - tw - 16} ${h - 8})">${lista}${previo && !faltan ? `<text class="sale" x="${tw / 2}" y="-7" text-anchor="middle">${esc(previo)}</text>` : ''}
      <g class="${previo ? 'salta' : ''}"><rect width="${tw}" height="27" rx="7" class="tg${fijado ? ' nar' : pendiente ? ' pend' : ''}${rojo ? ' rj' : ''}"/>
      <text x="${tw / 2}" y="19.5" text-anchor="middle" class="tt${fijado ? ' bl' : rojo ? ' rjt' : ''}">${txt}</text></g></g>`;
  }
  return s + `</g>`;
}

const MARCADORES = `<defs>
  <marker id="fin-origen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="${RCOL.origen}"/></marker>
  <marker id="fin-usa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="${RCOL.usa}"/></marker>
  <marker id="fin-autoriza" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="${RCOL.autoriza}"/></marker>
  <marker id="fin-comprueba" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse"><circle cx="6" cy="6" r="4.4" fill="#fff" stroke="${RCOL.comprueba}" stroke-width="2.4"/></marker>
  <marker id="fin-acota" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M8 0V10" stroke="${RCOL.acota}" stroke-width="3"/></marker>
</defs>`;

function cables(rutas) {
  let s = '', rot = '';
  for (const r of rutas) {
    if (r.estilo === 'rojo' || r.estilo === 'resuelta') {
      const ok = r.estilo === 'resuelta';
      s += `<path d="${r.d}" class="cab ${ok ? 'resuelta' : 'rojo'}"/>`;
      const tw = anchoRotulo(r.rotulo);
      rot += `<g transform="translate(${r.rot.x} ${r.rot.y})"><rect x="${-tw / 2}" y="-15" width="${tw}" height="30" rx="15" fill="#fff" stroke="${ok ? C.verde : C.rojo}" stroke-width="2.5"/><text y="6" text-anchor="middle" class="rt${ok ? ' ok' : ''}">${esc(r.rotulo)}</text></g>`;
    } else {
      s += `<path d="${r.d}" class="cab ${r.signo}${r.estilo === 'debil' ? ' debil' : ''}" stroke="${RCOL[r.signo]}" marker-end="url(#fin-${r.signo})"><title>${esc(`${titulo(r.de)} · ${VERBO[r.tipo]?.[0] || r.tipo} · ${titulo(r.a)}${r.v ? ` (${r.v.procedencia}${r.v.campo ? ', ' + r.v.campo : ''})` : ''}`)}</title></path>`;
    }
  }
  return { s, rot };
}

function tituloMapa(mom, cx) {
  return tituloMapaBase(mom, cx) + abiertosHTML();
}
// Lo que está abierto a mano, con su botón para ir y para plegar.
function abiertosHTML() {
  const L = memoria.L, gs = L ? L.items.filter((i) => i.rotulo && S.abiertos.has(i.grupo)) : [];
  if (!gs.length) return '';
  return `<span class="abiertos"><span class="nota">Abierto:</span>${gs.map((g) => `<span class="chipA" data-st="--c:${g.banda.color}"><button data-ir-grupo="${esc(g.grupo)}" title="Ir a la carpeta">${esc(nombreGrupo(g.grupo))} <small>${g.ids.length}</small></button><button data-plegar="${esc(g.grupo)}" title="Plegar">✕</button></span>`).join('')}</span>`;
}
function tituloMapaBase(mom, cx) {
  const leyImp = cx.im ? `<span class="ley"><i class="imp-act"></i>actualizar <i class="imp-cum"></i>tendría que cumplir <i class="imp-rev"></i>conviene revisar</span>` : '';
  // En una animación, las discrepancias ya van en el pie: aquí se repetirían y le quitarían alto al mapa.
  const rojos = mom.discrepancias.length && !enAnim() ? `<span class="rojoT">${mom.discrepancias.map((d) => `${esc(fichero(d.requisito))} dice ${esc(d.espera)} · ${esc(fichero(d.pieza))} dice ${esc(d.dice)}`).join(' — ')}</span>` : '';
  const ok = mom.resueltas.length && !enAnim() ? `<span class="rojoT okT">${[...new Map(mom.resueltas.map((d) => [d.pieza + d.dice, d])).values()].map((d) => `${esc(fichero(d.pieza))} ya dice ${esc(d.dice)}, como ${esc(fichero(d.requisito))}`).join(' — ')}</span>` : '';
  if (!enAnim()) {
    if (mom.tipo === 'peticion') return `<span class="tit"><b>Borrador ${esc(S.pet)}</b><small>sobre el estado ${M.E[PET().antes].i}: lo que añadiría sin ratificar</small></span>${leyImp}`;
    const dice = specsDice(M, mom.estado);
    const e = M.E[mom.estado];
    return `<span class="tit"><b>${M.vista.proyecto.rama === null ? esc(e.titulo) : `Estado ${e.i} de la rama`}</b><small>${esc(e.titulo)}${e.commit ? ` · <code>${esc(e.commit.slice(0, 9))}</code>` : ''}${dice ? ` · los requisitos dicen: ${esc(dice)}` : ''}</small></span>${rojos}${leyImp}`;
  }
  const p = PET(), x = p.pasos[S.paso - 1], q = quien(x.quien);
  return `<span class="nav"><button data-a="prev" title="Paso anterior">◀</button><button data-a="next" title="Paso siguiente">▶</button></span>
    <span class="nump" data-st="--c:${q[1]}">${S.paso}</span>
    <span class="tit"><b>${esc(x.titulo)}</b><small><span data-st="color:${q[1]};font-weight:600">${q[0]}</span> · ${esc(p.id)}, paso ${S.paso} de ${p.nPasos} · ${mom.integrada ? `integrada: ya es el estado ${M.E[x.estado && M.E[x.estado] ? x.estado : p.despues].i} de la rama` : 'árbol de trabajo: todavía no es la rama'}</small></span>${rojos}${ok}${leyImp}`;
}

function pintarMapa() {
  const mom = momentoActual();
  const cx = contexto(mom);
  densidad(S.densidad);
  const L = maquetar(M, mom, cx);
  L.bandas.forEach((Lb) => { Lb.ids = L.items.filter((i) => i.banda === Lb.b).flatMap((i) => i.id ? [i.id] : i.ids || []); });
  const ctx = (S.pet || '') + '|' + (enAnim() ? 'a' : 'e' + S.estado);
  const mismo = memoria.ctx === ctx;
  const rutas = enrutar(M, L, lineasDelMapa(M, mom, L, S));
  const cab = cables(rutas);
  marcosDeCarpetas(L);
  const lienzo = $('#lienzo');
  memoria.mini = [];
  lienzo.innerHTML = MARCADORES + L.bandas.map(banda).join('') + cab.s + L.items.map((i) => pieza(i, mom, cx, mismo)).join('') + cab.rot;
  memoria.ctx = ctx; memoria.vals = {}; memoria.fantasmas = new Set(mom.fantasmas.keys());
  for (const id of Object.keys(L.pos)) memoria.vals[id] = JSON.stringify(mom.valores[id] || {});
  memoria.bandas = L.bandas;
  Z.B = { x: -12, y: -18, w: L.ancho + 30, h: L.alto + 40 };
  const anterior = memoria.L;
  memoria.L = L;
  $('#mapaTitulo').innerHTML = tituloMapa(mom, cx);
  // El encuadre se calcula al abrir el caso o cambiar la densidad; al saltar de un momento a otro se conserva (Codex).
  if (!Z.listo) encuadreInicial();
  else if (Z.mostrar) {
    // Lo que se acaba de abrir o plegar se pone a la vista, con su rótulo.
    const g = L.items.find((i) => i.rotulo && i.grupo === Z.mostrar) || L.items.find((i) => i.pila === Z.mostrar);
    if (g) asegurarRect(g.marco ? { x: g.marco.x, y: g.marco.y - 26, w: g.marco.w, h: g.marco.h + 26 } : { x: g.x, y: g.y - 12, w: PZ.w + 12, h: PZ.h + 24 });
  } else if (Z.ancla) anclar(anterior, L);
  else if (S.sel && L.pos[S.sel]) asegurarVisible(L.pos[S.sel]);
  Z.mostrar = null; Z.ancla = null;
  memoria.recien = new Set(); memoria.recienGrupo = null;
  aplicarZoom();
}
// ── Zoom y desplazamiento. Z.x, Z.y: punto del mapa en la esquina superior izquierda del marco; Z.k: escala.
// Al cambiar de momento, el mapa se encaja a lo ancho sin bajar de ESCALA_MIN (letra legible); dentro del
// mismo momento, la vista se conserva y la pieza pulsada se queda bajo el puntero.
const Z = { k: 1, x: 0, y: 0, B: null, listo: false, ancla: null, arrastrado: false };
const marcoTam = () => { const r = $('#marco').getBoundingClientRect(); return [Math.max(1, r.width), Math.max(1, r.height)]; };
function limitar() {
  const [W, H] = marcoTam(), vw = W / Z.k, vh = H / Z.k, B = Z.B;
  // Si el mapa cabe en un eje, se centra; si no, no se deja salir del todo.
  Z.x = B.w <= vw ? B.x - (vw - B.w) / 2 : Math.min(Math.max(Z.x, B.x - vw * 0.3), B.x + B.w - vw * 0.7);
  Z.y = B.h <= vh ? B.y : Math.min(Math.max(Z.y, B.y - vh * 0.3), B.y + B.h - vh * 0.7);
}
function aplicarZoom() {
  if (!Z.B || S.vista !== 'mapa') return;
  const [W, H] = marcoTam();
  limitar();
  const l = $('#lienzo');
  l.setAttribute('viewBox', `${Z.x} ${Z.y} ${W / Z.k} ${H / Z.k}`);
  l.classList.toggle('lejos', Z.k < 0.62);
  $('#zoomPct').textContent = `${Math.round(Z.k * 100)} %`;
  pintarMini(W, H);
}
function encuadreTodo() { const [W, H] = marcoTam(); Z.k = Math.min(1.2, W / Z.B.w, H / Z.B.h); Z.x = Z.B.x; Z.y = Z.B.y; }
function encuadreInicial() {
  const [W] = marcoTam();
  Z.k = Math.max(ESCALA_MIN, Math.min(1.1, W / Z.B.w)); Z.x = Z.B.x; Z.y = Z.B.y; Z.listo = true;
}
function zoomEn(px, py, f) {
  const k = Math.min(2.5, Math.max(0.2, Z.k * f));
  const mx = Z.x + px / Z.k, my = Z.y + py / Z.k;
  Z.k = k; Z.x = mx - px / k; Z.y = my - py / k;
  aplicarZoom();
}
function zoomCentro(f) { const [W, H] = marcoTam(); zoomEn(W / 2, H / 2, f); }
// Dónde está ahora lo que se pulsó: la pieza, o el montón que la contiene.
function posEn(L, a) {
  for (const id of a.busca) if (L.pos[id]) return L.pos[id];
  if (a.pila) { const it = L.items.find((x) => x.pila === a.pila); if (it) return it; }
  const it = L.items.find((x) => x.ids && x.ids.some((i) => a.busca.includes(i)));
  return it || null;
}
function anclar(Lantes, L) {
  const a = Z.ancla, antes = posEn(Lantes, a.clave.startsWith('pila:') ? { busca: [], pila: a.clave.slice(5) } : a), ahora = posEn(L, a);
  if (!antes || !ahora) return;
  Z.x += ahora.x - antes.x; Z.y += ahora.y - antes.y;
}
function asegurarRect(r) {
  const [W, H] = marcoTam(), vw = W / Z.k, vh = H / Z.k, m = 16 / Z.k;
  if (r.w + 2 * m > vw || r.h + 2 * m > vh) { Z.x = r.x - m; Z.y = r.y - m; return; }
  if (r.x - m < Z.x) Z.x = r.x - m; else if (r.x + r.w + m > Z.x + vw) Z.x = r.x + r.w + m - vw;
  if (r.y - m < Z.y) Z.y = r.y - m; else if (r.y + r.h + m > Z.y + vh) Z.y = r.y + r.h + m - vh;
}
function asegurarVisible(p) {
  const [W, H] = marcoTam(), vw = W / Z.k, vh = H / Z.k;
  if (p.x < Z.x || p.x + PZ.w > Z.x + vw || p.y < Z.y || p.y + PZ.h > Z.y + vh) { Z.x = p.x + PZ.w / 2 - vw / 2; Z.y = p.y + PZ.h / 2 - vh / 2; }
}
// Vista de conjunto: bandas, piezas (en color las que vienen al caso) y el recuadro de lo que se ve.
function pintarMini(W, H) {
  const mini = $('#mini'), B = Z.B, vw = W / Z.k, vh = H / Z.k;
  const cabe = vw >= B.w - 12 && vh >= B.h - 12;
  $('#miniCaja').hidden = cabe;
  if (cabe) return;
  const ancho = mini.getBoundingClientRect().width || 298;
  const alto = Math.min(260, Math.max(60, ancho * B.h / B.w));
  mini.setAttribute('viewBox', `${B.x} ${B.y} ${B.w} ${B.h}`);
  mini.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  mini.style.height = `${alto}px`;
  const bandas = (memoria.bandas || []).map((Lb) => `<rect x="0" y="${Lb.y}" width="${B.w - 30}" height="${Lb.h}" rx="10" fill="#fff" stroke="#E2E7ED" stroke-width="4"/><rect x="0" y="${Lb.y}" width="14" height="${Lb.h}" fill="${Lb.b.color}"/>`).join('');
  const piezas = memoria.mini.map(([x, y, c]) => `<rect x="${x}" y="${y}" width="${PZ.w}" height="${PZ.h}" rx="6" fill="${c || '#DCE2E9'}"/>`).join('');
  mini.innerHTML = `<title>Vista de conjunto: pulsa o arrastra para moverte</title>${bandas}${piezas}<rect class="vp" x="${Z.x}" y="${Z.y}" width="${vw}" height="${vh}" rx="6"/>`;
}
function irMini(ev) {
  const m = $('#mini'), r = m.getBoundingClientRect(), B = Z.B;
  const s = Math.min(r.width / B.w, r.height / B.h), ox = (r.width - B.w * s) / 2, oy = (r.height - B.h * s) / 2;
  const [W, H] = marcoTam();
  Z.x = B.x + (ev.clientX - r.left - ox) / s - W / Z.k / 2; Z.y = B.y + (ev.clientY - r.top - oy) / s - H / Z.k / 2;
  aplicarZoom();
}
$('#mini').addEventListener('pointerdown', (ev) => { ev.stopPropagation(); irMini(ev); $('#mini').setPointerCapture(ev.pointerId); });
$('#mini').addEventListener('pointermove', (ev) => { if (ev.buttons) irMini(ev); });
$('#marco').addEventListener('wheel', (ev) => {
  if (S.vista !== 'mapa') return;
  ev.preventDefault();
  const r = $('#marco').getBoundingClientRect();
  if (ev.ctrlKey || ev.metaKey) zoomEn(ev.clientX - r.left, ev.clientY - r.top, Math.exp(-ev.deltaY * 0.01));
  else { Z.x += ev.deltaX / Z.k; Z.y += ev.deltaY / Z.k; aplicarZoom(); }
}, { passive: false });
{
  let ini = null;
  const l = $('#lienzo');
  l.addEventListener('pointerdown', (ev) => { if (ev.button === 0) ini = { x: ev.clientX, y: ev.clientY, zx: Z.x, zy: Z.y, id: ev.pointerId, mov: false }; });
  l.addEventListener('pointermove', (ev) => {
    if (!ini) return;
    const dx = ev.clientX - ini.x, dy = ev.clientY - ini.y;
    if (!ini.mov && Math.hypot(dx, dy) < 5) return;
    if (!ini.mov) { ini.mov = true; l.setPointerCapture(ini.id); l.classList.add('arrastra'); }
    Z.x = ini.zx - dx / Z.k; Z.y = ini.zy - dy / Z.k; aplicarZoom();
  });
  const fin = () => { if (ini && ini.mov) Z.arrastrado = true; ini = null; l.classList.remove('arrastra'); };
  l.addEventListener('pointerup', fin); l.addEventListener('pointercancel', fin);
}
$('#zoomCtl').addEventListener('click', (ev) => {
  const z = ev.target.closest('[data-z]')?.dataset.z;
  if (z === 'mas') zoomCentro(1.25); else if (z === 'menos') zoomCentro(0.8);
  else if (z === 'uno') zoomCentro(1 / Z.k); else if (z === 'todo') { encuadreTodo(); aplicarZoom(); }
});
addEventListener('resize', aplicarZoom);
$('#lienzo').addEventListener('click', (ev) => {
  if (Z.arrastrado) { Z.arrastrado = false; return; }
  const r = $('#marco').getBoundingClientRect();
  const enPantalla = [ev.clientX - r.left, ev.clientY - r.top];
  const p = ev.target.closest('[data-pila]');
  if (p) {
    // Al abrir un montón, su primera pieza aparece donde estaba el montón y las nuevas destellan.
    return abrirGrupo(p.dataset.pila);
  }
  const g = ev.target.closest('[data-plegar]');
  if (g) return plegarGrupo(g.dataset.plegar);
  const b = ev.target.closest('[data-f]');
  S.imp = null;
  const antes = S.sel;
  S.sel = b && S.sel !== b.dataset.f ? b.dataset.f : null;
  // Elegir o soltar una pieza no mueve el mapa: la pieza se queda bajo el puntero.
  const fija = (b && b.dataset.f) || antes;
  if (fija) Z.ancla = { clave: fija, busca: [fija], enPantalla };
  pintar();
});
// Abrir una carpeta: sus ficheros van juntos en un marco al final de su banda, la vista va hasta él y destellan.
function abrirGrupo(g) {
  const it = memoria.L.items.find((x) => x.pila === g);
  memoria.recien = new Set(it ? it.ids : []); memoria.recienGrupo = g;
  Z.mostrar = g; S.cerrados.delete(g); S.abiertos.add(g); pintar();
}
function plegarGrupo(g) {
  memoria.recien = new Set(); memoria.recienGrupo = null;
  Z.mostrar = g; S.abiertos.delete(g); S.cerrados.add(g); pintar();
}
$('#mapaTitulo').addEventListener('click', (ev) => {
  const pl = ev.target.closest('[data-plegar]'); if (pl) return plegarGrupo(pl.dataset.plegar);
  const ir = ev.target.closest('[data-ir-grupo]'); if (ir) { Z.mostrar = ir.dataset.irGrupo; memoria.recienGrupo = ir.dataset.irGrupo; return pintar(); } const b = ev.target.closest('[data-a]'); if (b && enAnim()) irPaso(S.paso + (b.dataset.a === 'next' ? 1 : -1), false); });
$('#todas').addEventListener('change', (ev) => { S.todas = ev.target.checked; pintar(); });
$('#lamina').addEventListener('click', () => { document.body.classList.toggle('lamina'); $('#lamina').textContent = document.body.classList.contains('lamina') ? 'Mostrar panel y pie' : 'Ver como lámina'; aplicarZoom(); });
$('#densidad').addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (b && b.dataset.d !== S.densidad) { S.densidad = b.dataset.d; Z.listo = false; pintar(); } });

// ───────────────────────── diff del fichero elegido ─────────────────────────
// Nombre para personas: una petición por su nombre; un cambio sin petición, por su mensaje.
const nombrePet = (p) => !p ? '' : p.situacion === 'sin-peticion' ? `el cambio «${recortar((p.commits[0] || {}).mensaje || p.id, 40)}»` : `la petición ${p.id}`;
function diffElegido(mom) {
  if (!S.sel) return null;
  const id = S.sel;
  const p = mom.peticion ? M.PET[mom.peticion] : null;
  // Un requisito dentro de un fichero (D4) enseña el diff de su fichero.
  const fis = ficheroDe(M, id), es = (x) => x.pieza === id || x.pieza === fis;
  const dentro = fis !== id ? fis : null;
  if (p && enAnim()) {
    const c = p.pasos[S.paso - 1].cambian.find(es);
    if (c) return { ...c, donde: `${p.id}, paso ${S.paso}`, hay: true, dentro };
    // No cambia en este paso: se dice, y se ofrece su último cambio anterior.
    let ultimo = null;
    for (let n = S.paso - 1; n >= 1 && !ultimo; n--) if (p.pasos[n - 1].cambian.some(es)) ultimo = n;
    // Si no ha cambiado en ningún paso anterior, su texto es el de antes de la petición.
    return { donde: `el paso ${S.paso}`, hay: false, ultimo, leer: estadoParaLeer(p, S.paso, !!ultimo) };
  }
  if (p) { const f = p.ficheros.find(es); return f ? { ...f, donde: nombrePet(p), hay: true, dentro } : { donde: nombrePet(p), hay: false, leer: p.despues || p.antes }; }
  return { donde: `el estado ${M.E[mom.estado]?.i}`, hay: false, leer: mom.estado };
}
function pintarDiff(mom) {
  const d = diffElegido(mom), box = $('#diffCuerpo');
  const plegar = `<button data-plegar-diff>${$('#diff').classList.contains('plegado') ? '▴ Mostrar' : '▾ Ocultar'}</button>`;
  if (!d) { box.innerHTML = `<div class="dcab"><b>Diff</b><span class="nota">Elige un fichero en el mapa o en el recorrido para ver aquí lo que cambió.</span>${plegar}</div>`; return; }
  const cab = `<div class="dcab"><b>${esc(titulo(S.sel))}</b><code>${esc(S.sel)}</code>`;
  if (!d.hay) {
    // D12: si no cambia, se enseña cómo es el fichero en ese momento (si el caso trae su texto).
    const ruta = ficheroDe(M, S.sel), est = d.leer && M.E[d.leer];
    const h = est && est.ficheros && est.ficheros[ruta], txt = h != null ? (M.vista.contenidos || {})[h] : null;
    const ir = d.ultimo ? `<button data-ir-paso="${d.ultimo}">Ver su último cambio, en el paso ${d.ultimo}</button>` : '';
    if (txt == null) {
      const porque = !est ? '' : !est.presentes.has(ruta) ? ' En ese momento el fichero no existe.' : M.vista.contenidos ? ' Este caso no trae su texto (binario o demasiado grande).' : ' Este caso no trae el texto de los ficheros.';
      box.innerHTML = `${cab}<span class="nota">No cambia en ${esc(d.donde)}.${porque}</span>${ir}${plegar}</div>`;
      return;
    }
    // En un requisito dentro de un fichero, se resalta su apartado: desde la línea que lo nombra hasta el siguiente título del mismo nivel.
    const ls = txt.replace(/\n$/, '').split('\n');
    let desde = -1, hasta = -1;
    const ident = S.sel.includes('#') ? S.sel.split('#')[1] : null;
    if (ident) {
      desde = ls.findIndex((l) => l.includes(ident));
      const nivel = desde >= 0 ? (ls[desde].match(/^#+/) || [''])[0].length : 0;
      hasta = ls.length - 1;
      if (desde >= 0 && nivel) for (let i = desde + 1; i < ls.length; i++) { const m = ls[i].match(/^#+/); if (m && m[0].length <= nivel) { hasta = i - 1; break; } }
    }
    const filas = ls.map((l, i) => `<span class="${desde >= 0 && i >= desde && i <= hasta ? 'sel' : ''}"${i === desde ? ' id="lineaSel"' : ''}><i>${i + 1}</i>${esc(l) || ' '}</span>`).join('');
    const prev = box.dataset.clave, clave = S.sel + '|leer|' + d.leer;
    box.innerHTML = `${cab}<span class="nota">No cambia en ${esc(d.donde)}: así es el fichero${ruta !== S.sel ? ` que lo contiene, ${esc(ruta)},` : ''} en el estado ${est.i} · ${ls.length} líneas.</span>${ir}${plegar}</div><pre class="texto">${filas}</pre>`;
    if (prev !== clave) { box.scrollTop = 0; const sel = box.querySelector('#lineaSel'); if (sel) box.scrollTop += sel.getBoundingClientRect().top - box.getBoundingClientRect().top - 60; }
    box.dataset.clave = clave;
    return;
  }
  if (!d.diff) {
    box.innerHTML = `${cab}<span class="nota">${d.accion} en ${esc(d.donde)} · ${M.vista.origen.tipo === 'guion' ? 'el guion no trae el texto de este fichero' : 'fichero binario o sin diff registrado'}.</span>${plegar}</div>`;
    return;
  }
  const lineas = d.diff.split('\n').filter((l) => !/^(diff --git|index |--- |\+\+\+ )/.test(l)).map((l) => {
    const c = l.startsWith('@@') ? 'h' : l.startsWith('+') ? 'a' : l.startsWith('-') ? 'q' : l.startsWith('\\') ? 'm' : '';
    return `<span class="${c}">${esc(l) || ' '}</span>`;
  }).join('');
  const prev = box.dataset.clave, clave = S.sel + '|' + d.donde;
  box.innerHTML = `${cab}<span>${esc(d.accion)} en ${esc(d.donde)}${d.dentro ? ` <span class="nota">· diff de ${esc(d.dentro)}, que lo contiene</span>` : ''}</span>${d.lineas ? `<span class="mas">+${d.lineas.mas}</span><span class="menos">−${d.lineas.menos}</span>` : ''}${d.truncado ? '<span class="nota">recortado a 400 líneas</span>' : ''}${plegar}</div><pre>${lineas}</pre>`;
  if (prev !== clave) box.scrollTop = 0;
  box.dataset.clave = clave;
}
// La altura del diff es del usuario: se arrastra el tirador, se guarda y no cambia sola.
const ALTO_DIFF = 'visorSDD.altoDiff';
function altoDiff(h, guardar) {
  const max = Math.round(innerHeight * 0.7), v = Math.max(42, Math.min(max, h));
  document.getElementById('app').style.setProperty('--altoDiff', `${v}px`);
  if (guardar) try { localStorage.setItem(ALTO_DIFF, String(v)); } catch { /* sin almacenamiento: vale para esta sesión */ }
  aplicarZoom();
}
// De entrada, la franja está plegada (solo su cabecera): el mapa tiene todo el alto. Se recuerda si se abre y a qué altura.
const PLEGADO_DIFF = 'visorSDD.diffPlegado';
{
  let h = 0, pleg = true;
  try { h = +localStorage.getItem(ALTO_DIFF) || 0; pleg = localStorage.getItem(PLEGADO_DIFF) !== '0'; } catch { /* sin almacenamiento */ }
  $('#diff').dataset.alto = h || 200;
  $('#diff').classList.toggle('plegado', pleg);
  altoDiff(pleg ? 46 : h || 200, false);
}
{
  const t = $('#tirador');
  let ini = null;
  t.addEventListener('pointerdown', (ev) => { ini = { y: ev.clientY, h: $('#diff').getBoundingClientRect().height }; t.setPointerCapture(ev.pointerId); t.classList.add('activo'); $('#diff').classList.remove('plegado'); });
  t.addEventListener('pointermove', (ev) => { if (ini) altoDiff(ini.h - (ev.clientY - ini.y), false); });
  const fin = () => { if (!ini) return; ini = null; t.classList.remove('activo'); altoDiff($('#diff').getBoundingClientRect().height, true); try { localStorage.setItem(PLEGADO_DIFF, '0'); } catch { /* nada */ } };
  t.addEventListener('pointerup', fin); t.addEventListener('pointercancel', fin);
}
$('#diff').addEventListener('click', (ev) => {
  const ir = ev.target.closest('[data-ir-paso]');
  if (ir) return irPaso(+ir.dataset.irPaso, false);
  if (!ev.target.closest('[data-plegar-diff]')) return;
  const d = $('#diff'), plegado = !d.classList.contains('plegado');
  d.classList.toggle('plegado', plegado);
  if (plegado) { d.dataset.alto = d.getBoundingClientRect().height; altoDiff(46, false); } else altoDiff(+d.dataset.alto || 200, false);
  try { localStorage.setItem(PLEGADO_DIFF, plegado ? '1' : '0'); } catch { /* nada */ }
  pintarDiff(momentoActual());
});

// ───────────────────────── panel ─────────────────────────
function pintarPanel(mom) {
  let h;
  if (S.imp) h = panelImpacto(S.imp, mom);
  else if (S.sel) h = panelFichero(S.sel, mom);
  else if (PET() && (S.vista === 'recorrido' || enAnim())) h = panelPeticion(PET(), mom);
  else h = panelGeneral(mom);
  $('#panelCuerpo').innerHTML = h;
}
const porBanda = (ids) => BANDAS.map((b) => {
  const de = ids.filter((id) => P(id).banda === b.id);
  return de.length ? `<div class="pgrupo"><span data-st="color:${b.color}">${b.n}</span>${de.map(chipEnlace).join('')}</div>` : '';
}).join('') || '<p class="nota">Ninguno.</p>';

function panelGeneral(mom) {
  // Solo los avisos que ya valen en este momento.
  const iAhora = M.E[mom.estado ?? PET()?.antes ?? S.estado]?.i ?? Infinity;
  const av = M.vista.avisos.filter((a) => (!a.estado || !M.E[a.estado] || M.E[a.estado].i <= iAhora) && (!a.hasta || !M.E[a.hasta] || M.E[a.hasta].i >= iAhora));
  const tipos = {};
  for (const a of av) (tipos[a.tipo] ||= []).push(a);
  const NOMBRE_AVISO = { 'sin-enlace': 'Sin enlace', 'enlace-roto': 'Enlaces rotos', 'sin-prueba': 'Requisitos sin prueba', 'sin-caso': 'Requisitos sin caso', 'cabecera-en-prosa': 'Cabeceras en prosa', 'sin-peticion': 'Cambios sin petición escrita', 'valor-sin-sitio': 'Valores sin sitio', 'verja-sin-resultados': 'Verja sin resultados', otro: 'Otros' };
  const pres = mom.presentes;
  return `<h2>${esc(M.vista.proyecto.nombre)}</h2>${M.vista.proyecto.descripcion ? `<p>${esc(M.vista.proyecto.descripcion)}</p>` : ''}
    <p class="nota">${M.vista.origen.tipo === 'guion' ? 'Guion didáctico escrito a mano' : (M.vista.proyecto.rama === null ? `Leído por el extractor ${esc(M.vista.origen.version || '')}, sin Git` : `Extraído de Git por el extractor ${esc(M.vista.origen.version || '')}`)}${M.vista.origen.nota ? ': ' + esc(M.vista.origen.nota) : ''}</p>
    <p>La línea de arriba alterna <b>estados</b> de la rama y <b>peticiones</b>. El <b>recorrido</b> abre una petición; el <b>mapa</b> enseña un estado. Al elegir un fichero aparecen sus relaciones y, abajo, su diff.</p>
    <h3>Ahora: ${esc(nombreEstado(mom))}</h3>
    <ul class="cuenta">${BANDAS.map((b) => { const n = [...pres].filter((id) => P(id).banda === b.id).length; return n ? `<li><i data-st="background:${b.color}"></i>${b.n}<b>${n}</b></li>` : ''; }).join('')}</ul>
    <h3>Lo que el proyecto no declara (${av.length})</h3>
    ${av.length ? `<ul class="avisos">${Object.entries(tipos).map(([t, l]) => `<li><b>${esc(NOMBRE_AVISO[t] || t)} (${l.length})</b>: ${l.slice(0, 4).map((a) => esc(a.texto)).join(' ')}${l.length > 4 ? ` <span class="nota">y ${l.length - 4} más</span>` : ''}</li>`).join('')}</ul>` : '<p class="nota">Nada: todo lo que el visor necesita está declarado.</p>'}`;
}

function panelPeticion(p, mom) {
  const N = p.nPasos;
  const hechos = p.ficheros.filter((f) => !enAnim() || (p.pasoDe[f.pieza] ?? 0) <= S.paso);
  const nuevos = hechos.filter((f) => f.accion === 'crea').map((f) => f.pieza), mods = hechos.filter((f) => f.accion !== 'crea').map((f) => f.pieza);
  const nTot = p.ficheros.filter((f) => f.accion === 'crea').length, mTot = p.ficheros.length - nTot;
  const de = (n, t) => (enAnim() ? `${n} de ${t}` : `${n}`);
  let h = `<h2>${esc(p.titulo || p.id)}</h2>${p.frase ? `<p class="frase">«${esc(p.frase)}»</p>` : ''}${p.nota ? `<p class="nota">${esc(p.nota)}</p>` : ''}`;
  if (enAnim()) h += `<ol class="pasos">${p.pasos.map((x) => `<li data-paso="${x.n}" class="${x.n === S.paso ? 'act' : x.n < S.paso ? 'ya' : ''}"><i data-st="background:${quien(x.quien)[1]}"></i>${esc(x.titulo)}</li>`).join('')}</ol>`;
  h += `<h3>Nuevos (${de(nuevos.length, nTot)})</h3>${porBanda(nuevos)}`;
  if (mTot) h += `<h3>Modificados (${de(mods.length, mTot)})</h3>${porBanda(mods)}`;
  const enPaq = mom.paquete ? mom.paquete.size : 0;
  h += `<h3>Paquete, verja y aprobación</h3><p>${!enAnim() ? `${p.ficheros.length} ficheros viajan en el mismo paquete.` : enPaq ? `En este paso el paquete lleva ${enPaq} de ${p.ficheros.length} ficheros.` : 'Todavía no hay paquete.'}</p>`;
  h += `<p>La verja: ${p.verja ? `${proc(p.verja.procedencia)} ${esc(p.verja.nota || '')}` : 'el proyecto no guarda sus resultados para esta petición.'}</p>`;
  h += `<p>${!p.aprobacion ? 'Aprobación: no consta.' : p.aprobacion.estado === 'acreditada' && mom.aprueba !== 'aprobada' ? `Aprobará: ${esc(p.aprobacion.quien.join(', '))} ${proc(p.aprobacion.procedencia, p.aprobacion.fuente || '')}<br><span class="nota">Todavía no ha llegado ese paso.</span>` : p.aprobacion.estado === 'acreditada' ? `Aprobó: ${esc(p.aprobacion.quien.join(', '))} ${proc(p.aprobacion.procedencia, p.aprobacion.fuente || '')}` : `Le toca aprobar a ${esc(p.aprobacion.quien.join(', '))} ${proc(p.aprobacion.procedencia, p.aprobacion.fuente || '')}<br><span class="nota">Prevista: no consta que aprobara.</span>`}</p>`;
  if (p.ratificacion) h += `<p>Ratifica: ${esc(p.ratificacion.quien || 'no consta quién')}${p.ratificacion.fecha ? ', ' + esc(p.ratificacion.fecha) : ''} ${proc(p.ratificacion.procedencia, p.ratificacion.fuente || '')}</p>`;
  return h;
}

function panelFichero(id, mom) {
  const pz = fichaEn(M, id, mom.estadoFoto, mom.fichas) ?? P(id);
  const fis = ficheroDe(M, id);
  const hist = Object.values(M.PET).flatMap((p) => p.ficheros.filter((f) => f.pieza === id || f.pieza === fis).map((f) => ({ p, f })));
  const vivo = (x) => mom.presentes.has(x);
  const grupos = {};
  for (const v of mom.vinculos) {
    if (!vivo(v.de) || !vivo(v.a)) continue;
    // «Cita» solo para `cites-case` (proyectos 3.0.0); en 2.x una mención sigue siendo «Menciona»
    const verbo = (i) => (v.tipo === 'menciona' && v.campo === 'cites-case' ? ['Cita', 'Citado por'][i] : VERBO[v.tipo]?.[i] || v.tipo);
    if (v.de === id) (grupos[verbo(0)] ||= []).push([v.a, v]);
    if (v.a === id) (grupos[verbo(1)] ||= []).push([v.de, v]);
  }
  // Una pieza aparece una vez por relación aunque la acrediten varias fuentes; las procedencias se juntan.
  const rel = Object.entries(grupos).map(([t, l]) => {
    const una = new Map();
    for (const [x, v] of l) { if (!una.has(x)) una.set(x, []); una.get(x).push(v); }
    return `<div class="pgrupo"><span>${esc(t)}</span>${[...una].map(([x, vs]) => chipEnlace(x) + [...new Set(vs.filter((v) => v.procedencia !== 'declarado' && v.procedencia !== 'guion').map((v) => v.procedencia))].map((pr) => proc(pr, vs.filter((v) => v.procedencia === pr).map((v) => v.regla || v.fuente || '').join(' · '))).join('')).join('')}</div>`;
  }).join('');
  const im = vivo(id) ? impacto(M, id, mom.presentes, mom.vinculos) : null;
  const n = im ? im.actualizar.length + im.cumplir.length + im.revisar.length : 0;
  const vals = mom.valores[id];
  return `<h2 data-st="color:${colorBanda(id)}">${esc(pz.titulo)}</h2><p><code>${esc(id)}</code></p>${pz.descripcion ? `<p>${esc(pz.descripcion)}</p>` : ''}
    <p class="nota">${esc(pz.tipo)}${pz.ident ? ' · ' + esc(pz.ident) : ''}${pz.estado ? ' · ' + esc(pz.estado) : ''}${pz.protegida ? ' · protegida' : ''}${pz.propietario ? ' · responsable ' + esc(pz.propietario) : ''}${pz.ratificadoPor ? ' · ratificó ' + esc(pz.ratificadoPor) : ''}${pz.responsables?.length ? ' · aprueba ' + esc(pz.responsables.join(', ')) : ''} ${proc(pz.procedencia, pz.fuente || '')}</p>
    ${vivo(id) ? (valoresTexto(vals, id, mom.estadoFoto || mom.estado, mom.fichas) ? `<p>En el ${esc(nombreEstado(mom))} dice: <b>${esc(valoresTexto(vals, id, mom.estadoFoto || mom.estado, mom.fichas))}</b></p>` : `<p class="nota">Esta pieza no declara ningún valor que el proyecto vigile.</p>`) : `<p class="nota">No existe en el ${esc(nombreEstado(mom))}.</p>`}
    <h3>Historia</h3><ul class="hist">${hist.map(({ p, f }) => `<li><button class="lnk" data-ir-pet="${esc(p.id)}">${esc(recortar(p.id, 24))}</button> ${f.accion === 'crea' ? 'nace' : f.accion === 'borra' ? 'se borra' : 'cambia'}${f.lineas ? ` <span class="nota">+${f.lineas.mas} −${f.lineas.menos}</span>` : ''}</li>`).join('') || '<li class="nota">Ninguna petición lo toca.</li>'}</ul>
    <h3>Relaciones</h3>${rel || '<p class="nota">Ninguna declarada.</p>'}
    <div class="botones col">${n ? `<button class="prim" data-imp="${esc(id)}">¿Qué arrastra si cambia? (${n})</button>` : ''}${S.vista === 'recorrido' ? `<button data-ir-mapa>Ver en el mapa</button>` : ''}</div>`;
}

function panelImpacto(id, mom) {
  const im = impacto(M, id, mom.presentes, mom.vinculos);
  return `<h2>Si cambia ${esc(titulo(id))}</h2><p class="nota">Respecto del ${esc(nombreEstado(mom))}. Se calcula con los vínculos del contrato, así que es una lista de partida, no una garantía.</p>
    <h3>Habría que actualizar (${im.actualizar.length})</h3><p class="nota">Sale de él, en cadena.</p>${porBanda(im.actualizar)}
    <h3>Tendría que cumplir (${im.cumplir.length})</h3><p class="nota">Lo comprueban las pruebas afectadas.</p>${porBanda(im.cumplir)}
    <h3>Conviene revisar (${im.revisar.length})</h3><p class="nota">Lo usa o lo comprueba algo de lo anterior, sin contar la verja.</p>${porBanda(im.revisar)}
    <div class="botones col"><button data-quitar>Quitar el impacto</button></div>`;
}
$('#panel').addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-f],[data-imp],[data-quitar],[data-ir-pet],[data-ir-mapa],[data-paso]');
  if (!b) return;
  if (b.dataset.f) { S.sel = b.dataset.f; S.imp = null; }
  else if (b.dataset.imp) { S.imp = b.dataset.imp; S.sel = null; S.vista = 'mapa'; }
  else if ('quitar' in b.dataset) S.imp = null;
  else if (b.dataset.irPet) { parar(); S.pet = b.dataset.irPet; S.estado = PET().despues || PET().antes; S.vista = 'recorrido'; }
  else if ('irMapa' in b.dataset) S.vista = 'mapa';
  else if (b.dataset.paso) return irPaso(+b.dataset.paso, false);
  pintar();
});

// ───────────────────────── animación y pie ─────────────────────────
function irPaso(n, play = S.play) {
  const p = PET();
  if (!p || !p.nPasos) return;
  S.paso = Math.max(1, Math.min(p.nPasos, n)); S.play = play; S.t = performance.now();
  S.estado = p.despues || p.antes;
  pintar();
}
function parar() { S.paso = null; S.play = false; }
function tic(now) {
  if (enAnim() && S.play && now - S.t > DUR) {
    if (S.paso < PET().nPasos) irPaso(S.paso + 1, true);
    else { S.play = false; pintarPie(momentoActual()); }
  }
  requestAnimationFrame(tic);
}
function pintarPie(mom) {
  if (!enAnim()) { $('#pie').innerHTML = `<span class="nota">Elige un estado o una petición en la línea de arriba. En una petición con pasos, pulsa un número para ver ese momento. Al elegir un fichero, su diff aparece debajo.</span>`; return; }
  const p = PET(), x = p.pasos[S.paso - 1], q = quien(x.quien);
  const rojos = mom.discrepancias.map((d) => `${fichero(d.pieza)} dice ${d.dice} ≠ ${fichero(d.requisito)} dice ${d.espera}`);
  const oks = mom.resueltas.map((d) => `${fichero(d.pieza)} ya dice ${d.dice}`);
  $('#pie').innerHTML = `<div class="ctl"><button data-a="prev">◀</button><button data-a="play">${S.play ? '❚❚' : '▶'}</button><button data-a="next">▶|</button><button data-a="salir">Salir</button></div>
    <span class="nump" data-st="--c:${q[1]}">${S.paso}</span>
    <div class="texto"><div><b class="pt">${esc(x.titulo)}</b> <span class="quien" data-st="color:${q[1]}">${q[0]} · paso ${S.paso} de ${p.nPasos}</span></div><p>${esc(x.texto || '')}</p>
    <div class="rojosT">${esc(rojos.join(' · '))}</div>${oks.length ? `<div class="okT2">${esc(oks.join(' · '))}</div>` : ''}</div>`;
}
$('#pie').addEventListener('click', (ev) => {
  const b = ev.target.closest('button');
  if (!b || !enAnim()) return;
  const a = b.dataset.a;
  if (a === 'prev') irPaso(S.paso - 1, false);
  else if (a === 'next') irPaso(S.paso + 1, false);
  else if (a === 'play') { if (S.paso >= PET().nPasos) S.paso = 0; irPaso(S.paso + 1, !S.play); }
  else if (a === 'salir') { parar(); pintar(); }
});
function accion(a) {
  if (a === 'animar') { S.sel = null; irPaso(1, true); }
  else if (a === 'al-mapa') { S.vista = 'mapa'; S.sel = null; S.imp = null; pintar(); }
  else if (a === 'imp-borrador') {
    const p = PET(); const r = requisitosDe(p)[0];
    S.vista = 'mapa'; S.estado = p.antes; S.pet = peticionDe(M, p.antes)?.id || null; S.imp = r; S.sel = null; pintar();
  }
}

// ───────────────────────── composición ─────────────────────────
$('#migas').addEventListener('click', (ev) => { const b = ev.target.closest('[data-limpiar]'); if (b) { S[b.dataset.limpiar] = null; pintar(); } });
document.querySelectorAll('#vista button').forEach((b) => b.addEventListener('click', () => { S.vista = b.dataset.v; pintar(); }));
$('#caso').addEventListener('change', (ev) => { if (CASOS[ev.target.value]) { cargar(ev.target.value, CASOS[ev.target.value]); pintar(); } });
$('#abrir').addEventListener('change', async (ev) => {
  const f = ev.target.files[0];
  if (!f) return;
  try {
    const v = JSON.parse(await f.text());
    // Antes de sustituir el caso activo: si algo no cuadra, se dice qué y no se abre.
    // Primero el esquema entero; luego la coherencia entre listas.
    const deEsquema = window.ESQUEMA_VISOR ? validar(v, window.ESQUEMA_VISOR) : [];
    const fallos = deEsquema.length ? deEsquema : coherencia(v);
    if (fallos.length) throw new Error(`${f.name} no cuadra con el contrato:\n· ${fallos.slice(0, 12).join('\n· ')}${fallos.length > 12 ? `\n… y ${fallos.length - 12} más` : ''}`);
    // Se prueba a dibujarlo; si falla, vuelve el caso que había y nada queda a medias.
    const antes = { M, S: { ...S }, casos: $('#caso').innerHTML };
    try {
      cargar('fichero', v);
      // Se recorren todos los momentos antes de darlo por bueno: un fallo en una petición lejana se ve ahora, no al elegirla.
      for (const e of M.ordenEstados) momento(M, { estado: e });
      for (const p of Object.values(M.PET)) for (let k = 0; k <= (p.pasos || []).length; k++) momento(M, { peticion: p.id, paso: k || null });
      pintar();
    } catch (err) {
      M = antes.M; Object.assign(S, antes.S); $('#caso').innerHTML = antes.casos; pintar();
      throw new Error(`${f.name} cumple el contrato pero el visor no ha podido dibujarlo (${err.message}). Sigue abierto el caso anterior.`);
    }
  } catch (e) { alert('No se puede abrir. ' + e.message); }
  ev.target.value = '';
});

// La web no admite atributos style (su política de contenido lleva style-src-attr 'none'). Los estilos que dependen de
// los datos se escriben en data-st y se aplican con el CSSOM, que sí está permitido: al final de cada pintado y, para lo
// que se pinte fuera de él, en cuanto entra en el documento.
function aplicarEstilos(raiz = document.body) {
  for (const el of raiz.querySelectorAll('[data-st]')) { el.style.cssText = el.dataset.st; el.removeAttribute('data-st'); }
}
new MutationObserver(() => aplicarEstilos()).observe(document.body, { childList: true, subtree: true });

function pintar() {
  const mom = momentoActual();
  pintarCabecera(mom);
  pintarLinea();
  $('#vistaRecorrido').hidden = S.vista !== 'recorrido';
  $('#vistaMapa').hidden = S.vista !== 'mapa';
  if (S.vista !== 'mapa') $('#miniCaja').hidden = true;
  if (S.vista === 'recorrido') pintarRecorrido(); else pintarMapa();
  pintarPanel(mom);
  pintarDiff(mom);
  pintarPie(mom);
  aplicarEstilos();
  document.body.classList.toggle('anim', enAnim());
  document.querySelectorAll('#densidad button').forEach((b) => b.classList.toggle('act', b.dataset.d === S.densidad));
}
addEventListener('keydown', (ev) => {
  if (ev.target.closest && ev.target.closest('select,input')) return;
  if (enAnim() && ev.key === 'ArrowRight') irPaso(S.paso + 1, false);
  if (enAnim() && ev.key === 'ArrowLeft') irPaso(S.paso - 1, false);
  if (enAnim() && ev.key === ' ') { ev.preventDefault(); irPaso(S.paso, !S.play); }
  if (S.vista === 'mapa' && (ev.key === '+' || ev.key === '=')) zoomCentro(1.25);
  if (S.vista === 'mapa' && ev.key === '-') zoomCentro(0.8);
  if (S.vista === 'mapa' && ev.key === '0') { encuadreTodo(); aplicarZoom(); }
  if (S.vista === 'mapa' && ev.key === '1') zoomCentro(1 / Z.k);
  if (ev.key === 'Escape') { if (S.imp || S.sel) { S.imp = null; S.sel = null; } else parar(); pintar(); }
});

// Sin caso en la dirección se abre el primero que esté en el idioma pedido (?lang=en); si no hay ninguno, el primero.
function casoInicial() {
  const lang = new URLSearchParams(location.search).get('lang'), ids = Object.keys(CASOS);
  return (lang && ids.find((k) => (CASOS[k].proyecto.idioma || 'es') === lang)) || ids[0];
}

// Vista inicial desde la URL: #caso=tickets-elena&vista=mapa&estado=e3&sel=…, #pet=tope-250&paso=7, &lamina=1
function desdeHash(h) {
  const q = new URLSearchParams(h.replace(/^#/, ''));
  const caso = q.get('caso') && CASOS[q.get('caso')] ? q.get('caso') : S.caso || casoInicial();
  if (caso !== S.caso || !M) cargar(caso, CASOS[caso]);
  parar();
  if (q.get('vista')) S.vista = q.get('vista');
  if (q.get('estado')) { S.estado = q.get('estado'); if (!q.get('pet')) S.pet = peticionDe(M, S.estado)?.id || null; }
  if (q.get('pet') && M.PET[q.get('pet')]) { S.pet = q.get('pet'); if (!q.get('estado')) S.estado = PET().despues || PET().antes; }
  if (q.get('dens')) S.densidad = q.get('dens');
  Z.listo = false;
  S.sel = q.get('sel'); S.imp = q.get('imp'); S.todas = !!q.get('todas'); $('#todas').checked = S.todas;
  document.body.classList.toggle('lamina', !!q.get('lamina'));
  $('#lamina').textContent = q.get('lamina') ? 'Mostrar panel y pie' : 'Ver como lámina';
  if (q.get('paso') && PET() && PET().nPasos) { S.paso = +q.get('paso'); S.play = !!q.get('anim') && false; }
  else if (q.get('anim') && PET() && PET().nPasos) { S.paso = 1; S.play = true; S.t = performance.now(); }
  pintar();
}
window.__visor = { S, desdeHash, get M() { return M; } };
addEventListener('hashchange', () => desdeHash(location.hash));
desdeHash(location.hash);
requestAnimationFrame(tic);

})();
