# Traducción inglesa del catálogo

El catálogo (`dist/*/catalogo.json`) está sellado y en castellano. Su traducción inglesa vive aquí y se publica aparte,
como `catalogo-en.json` junto a cada `catalogo.json`. La página del catálogo (`web/edificio/cargar.js`) solo lo carga
cuando se abre en inglés, y lo pone en los mismos campos `{ es, en }`. Si falta, la página sale en castellano.

- `piezas/<ID>.md`: el texto inglés de cada petición, skill y ADR. Los hooks no tienen: su contenido es una orden.
- `piezas/<ID>.json`: título y descripción en inglés, solo cuando el catálogo no los trae, y la orden inglesa de cada hook
  (`orden`: la misma orden con los nombres de fichero en inglés).
- `extras.json`: los grupos de peticiones, las frases de la petición de arranque y el registro de cambios del equipo.
- `huellas.json`: la huella de cada pieza en castellano cuando se tradujo. Si la pieza cambia en una edición nueva, su
  traducción deja de usarse, la pieza se ve en castellano con el aviso «Not translated yet» y `unir.mjs` lo avisa.
- Los nombres y la explicación de las capacidades salen de la guía: `web/traduccion-en/guia-en.js`.

`web/publicar.mjs` genera `catalogo-en.json` al publicar. Para verlo a mano:

```
node web/traduccion-en/unir.mjs dist/general/catalogo.json /tmp/catalogo-en.json --estricto
```

Después de traducir una pieza nueva o cambiada:

```
node web/traduccion-en/unir.mjs --huellas dist/general/catalogo.json dist/equipo/catalogo.json
```

Cómo se hizo (7 de diciembre de 2026): nueve agentes tradujeron por lotes, con un glosario común, y Codex revisó cada lote
frase a frase y después la coherencia entre lotes. Reglas: inglés británico; no se traduce el código;
`[NECESITA ACLARACIÓN]` es `[NEEDS CLARIFICATION]` y `ESPERA:` es `WAIT:`.

## Nombres del método en inglés (8 de diciembre de 2026)

Los nombres propios del método (skills, carpetas y ficheros como `docs/relevo.md`, scripts, la marca de commit
`Sin-documentación`, identificadores de los ejemplos) van en inglés en la traducción, los mismos en todas las piezas:

- `nombres.json`: la tabla. `cambian` (castellano → inglés) y `se quedan` (lo que ya es inglés o es un nombre real de
  fuera, con el motivo). Los ID del catálogo (S-aclarar, EQ-P-001…) y las direcciones web no cambian nunca.
- `nombres.mjs`: la función que aplica la tabla a un texto (nombre entero, sin tocar ID ni direcciones).
- `aplicar-nombres.mjs`: la aplica a `piezas/` y `extras.json`, escribe la orden inglesa de cada hook (`orden`) y el título
  inglés de cada skill que se titula con su nombre. Se puede repetir. Con `--comprueba` solo dice si queda algo por cambiar
  (lo usa `web/edificio/comprobar.mjs`).
- La guía en inglés (una herramienta de la guía que no está en este repositorio) aplica la misma tabla al escribir `datos-en.js`.

Después de traducir una pieza nueva, pasa `node web/traduccion-en/aplicar-nombres.mjs`; si la pieza trae un nombre nuevo,
añádelo antes a la tabla.

## Descargas y MCP en inglés

- `zip-en.mjs`: construye `catalogo-en.zip` (piezas en inglés con nombres de fichero ingleses, `README.md`, `AGENTS.md`,
  `SHA256SUMS`). `web/publicar.mjs` lo publica junto a `catalogo.zip` y la página de descargas enseña su tamaño y su sha256.
- El servidor MCP da las piezas en inglés con `--idioma en` (lee `catalogo-en.json` junto al catálogo): ver `mcp/LEEME.md`.
