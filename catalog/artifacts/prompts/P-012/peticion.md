Para cada operación de la lista de operaciones críticas, propón un interruptor de emergencia y deja la propuesta para revisión en `changes/<cambio>/proposal.md` o donde el proyecto guarde sus propuestas.

Indica qué parte de la operación suspende (por ejemplo, solo las transferencias a beneficiarios nuevos).

Describe la respuesta que el contrato OpenAPI deberá devolver mientras esté activo, con su código y su mensaje.

Indica qué operaciones siguen disponibles, como la consulta del saldo y de los movimientos.

Define quién puede activarlo y exige la misma autorización para desactivarlo.

Registra en cada activación y desactivación quién la hizo y por qué, con fecha y hora.

Separa este interruptor manual del cortacircuitos automático y no los mezcles en la misma configuración.

Escribe una prueba de contrato que compruebe la respuesta prevista con el interruptor activo.

Anota como pendiente cada decisión que no esté en la especificación, como el tiempo máximo que puede estar activo.