# Piezas del equipo

Aquí van las piezas propias y las adaptaciones de piezas del libro, con la misma estructura que `catalog/artifacts/`:
una carpeta por pieza (`prompts/EQ-P-001/`, `skills/EQ-S-nombre/`, `hooks/EQ-H-01/`, `adrs/EQ-ADR-001/`) con su contenido nativo y su `ficha.json`.

- La ficha de una pieza **aprobada** lleva `procedencia: { "fuente": "equipo", "iteracion": "…", "aprobadoPor": "…" }`, `estado: "aprobado-por-el-equipo"` y `desde` (la fecha de la aprobación). La de una pieza **propuesta** (la que vive en `admin/propuestas/PR-NNNN/equipo/`) lleva `estado: "propuesta"`, `desde: null` y `procedencia` solo con `fuente` e `iteracion`, **sin** `aprobadoPor`: esos tres campos los escribe la orden `aprueba` al copiarla aquí. Si en una propuesta pones otro `estado` o un `aprobadoPor`, `revisa` la rechaza. Ejemplo mínimo completo y cómo se calcula la huella: `admin/LEEME.md`, «Cómo se escribe una propuesta».
- Una adaptación declara `adapta: "P-006"` (la pieza del libro) y no la sustituye: la original sigue consultable.
- Toda pieza, también la local, tiene que enlazar al menos una capacidad (`capacidades` o `capacidadesPropuestas`).
- Cada entrada se apunta en `equipo/cambios.md` y `equipo/cambios.json`.
- No se escribe aquí a mano: una pieza llega como propuesta en `admin/propuestas/` y entra cuando alguien la aprueba (`admin/LEEME.md`). El generador rechaza lo que esté aquí sin aprobación o haya cambiado después.
- Un ADR (`adrs/EQ-ADR-001/`, con `adr.md` y su `ficha.json`) lleva además `ambito` (`"empresa"` o `"proyecto"`) y `decision` (`estado`, `sustituidaPor`, `excepcionDe` y `excepcion`), y el generador le aplica el candado de `admin/LEEME.md` («ADR: ámbito y candado»). Un ADR de empresa, o uno que es excepción de uno de empresa, solo lo aprueba quien esté en `aprobadoresEmpresa` de `equipo/base.json` (si no existe, en `aprobadores`). Ejemplo de decisión de un ADR de proyecto sustituido por uno de empresa: `"decision": { "estado": "sustituida", "sustituidaPor": "EQ-ADR-001", "excepcionDe": null, "excepcion": null }`.
