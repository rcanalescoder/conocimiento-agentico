# Generador del catálogo

1. Requiere Node 20 o superior (probado con Node 26). No hay dependencias de npm: no hace falta `npm install`.
2. Regenerar: `node build/construir.mjs`. Lee `catalog/` (el libro) y `equipo/` (lo local) y escribe `dist/general/` y `dist/equipo/`.
3. Cada carpeta de `dist/` lleva `catalogo.json` (el índice, contrato en `docs/formato-catalogo.md`), `catalogo.zip` y `huellas.json`.
4. Si la validación da un error (pieza sin capacidad, identificador repetido, huella que no casa, relación rota, campo obligatorio que falta) no se escribe nada y sale con código 1. Cada error empieza por una etiqueta: `[lectura]`, `[esquema]`, `[duplicado]`, `[sin-capacidad]`, `[referencia]`, `[relacion]`, `[huella]`, `[base]`, `[aprobacion]`, `[candado]`, `[edicion]`. Cuándo salta cada una está en `admin/LEEME.md`, «Lo que impide el generador».
5. Los avisos (huecos, campos pendientes, textos sin traducir) se imprimen pero no impiden generar.
6. Cambiar el contenido de una pieza obliga a actualizar su `huella` en la `ficha.json` (`sha256:` del fichero, byte a byte).
7. Nadie edita `dist/`. Lo que cambia, cambia en `catalog/` o `equipo/` y se regenera. `dist/` se guarda en git.
8. La fecha de generación es la de hoy; para fijarla: `CATALOGO_GENERADO=2026-12-06 node build/construir.mjs`. Mismas entradas y misma fecha dan el mismo zip.
9. Pruebas: `node --test build/pruebas/*.test.mjs`. Sus datos viven en `build/pruebas/ejemplo/`, nunca en `equipo/`.
10. El código está en `build/nucleo.mjs` (lectura, validación, composición, zip); `construir.mjs` solo lo ejecuta y escribe.
11. `catalog/metodo/` lleva el esquema del método (`esquema.json`: nombres de carpetas y ficheros en castellano y en inglés, claves, estados, identificadores, valores de serie de los hooks) y sus siete plantillas (`plantillas/es/` y `plantillas/en/`). El generador las pone en el campo `metodo` del índice y en el zip (`metodo/…`). Una prueba, que no está en este repositorio, comprueba el esquema, las plantillas, que los hooks y las piezas lo cumplen y el comprobador del modelo común. Cambiar el esquema o una plantilla cambia la huella del índice: edición nueva.
