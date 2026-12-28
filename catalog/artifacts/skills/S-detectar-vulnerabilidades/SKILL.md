---
name: detectar-vulnerabilidades
description: Consultar un servicio de internet que registre vulnerabilidades conocidas, enviándole solo el nombre y la versión de cada biblioteca con el registro del que procede, y decir cuáles afectan al proyecto. Usar antes de una entrega, después de añadir o actualizar una dependencia y cuando se publique un aviso de seguridad que pueda afectar al proyecto.
---

Versión: 1.2

No usar cuando: el proyecto no usa bibliotecas de terceros, o no tiene ni fichero de bloqueo ni SBOM con las versiones exactas; en ese caso primero se fijan, con comprobar-dependencias.

Lee: el fichero de bloqueo del proyecto (o la SBOM de la última construcción, es decir, la lista de componentes, si la integración continua la genera) y docs/security.md, con la política de gravedad y las excepciones ya aceptadas, si existe.

Proceso:
1. Sacar del fichero de bloqueo la lista de bibliotecas con su versión exacta, también las que llegan a través de otras.
2. Decir a la persona qué servicio se va a consultar y qué se le va a enviar. Si el proyecto no ha elegido ninguno, proponer una base pública de vulnerabilidades que admita consultas por nombre y versión, como OSV (osv.dev).
3. Enviar al servicio solo el nombre y la versión de cada biblioteca, con el registro del que procede (npm, PyPI, Maven…), que el servicio necesita para saber de qué biblioteca se trata, aunque la petición con la que empezó el proyecto hablara solo del nombre y la versión. No se envía código, rutas, el nombre del proyecto ni datos de personas. Las bibliotecas internas o de un registro privado tampoco se envían: se anotan como «sin consultar».
4. De cada vulnerabilidad que devuelva el servicio, anotar su identificador público (CVE o GHSA), la gravedad que declara el aviso, las versiones afectadas y la primera versión que la corrige.
5. Comprobar si afecta al proyecto: si la versión que usa está en el rango afectado y, cuando el aviso permite saberlo, si el proyecto usa la parte vulnerable. Si no se puede saber, se cuenta como que afecta.
6. Presentar el resultado ordenado por gravedad, con la fecha de la consulta y el servicio consultado, marcando los hallazgos que ya tienen una excepción aceptada en docs/security.md y los que la tienen caducada. Si alguna biblioteca no se ha podido consultar, decirlo: no es lo mismo que no tener vulnerabilidades.
7. ESPERA: la persona decide qué se corrige y qué se acepta como excepción, y hasta cuándo. El agente no decide qué riesgo se acepta.

Escribe: el resultado en docs/security.md (fecha, servicio, bibliotecas consultadas y hallazgos) y, por cada hallazgo que se decida corregir, una tarea con la versión que lo arregla. La actualización se hace con comprobar-dependencias.

Límites: no envía al servicio nada más que el nombre, la versión y el registro de cada biblioteca. No actualiza ninguna biblioteca. No decide qué riesgo se acepta ni rebaja la gravedad de un aviso. No sustituye al análisis de seguridad del código propio ni a una auditoría.

Casos de prueba:
- “Mira si alguna biblioteca tiene vulnerabilidades conocidas.” Debe decir qué servicio consulta y qué le envía, listar los avisos con su identificador, su gravedad y la versión que los corrige, y esperar.
- “El servicio no responde.” Debe decir que no ha podido comprobarlo y qué bibliotecas quedan sin consultar. No debe contestar que no hay vulnerabilidades.
