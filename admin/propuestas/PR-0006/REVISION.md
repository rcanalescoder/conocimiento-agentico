# Revisión de la propuesta PR-0006

Estado: **pendiente**. Propuesta el 2026-12-07 por Roberto Canales Mora (administrador del catálogo), a partir de la revisión del vídeo de gobierno.

**Qué propone.** EQ-ADR-003 pasa a la versión 1.1 con el título «Identidad: acceso con credenciales corporativas». Cambia solo el título y una línea de versión; las obligaciones 3.1 a 3.5 no cambian.

**Por qué.** «Se entra con la cuenta corporativa» describe solo el primer paso; la norma también dice de dónde salen los permisos, y ahí es donde chocó la aplicación de tickets. El título nuevo nombra la norma entera y es el que usa el vídeo.

**De dónde sale.** Etapa 5: los programadores mejoran el catálogo. Sesión guardada: `Revisión del vídeo «Gobierno corporativo de activos» (versión f), 7 dic 2026: la escena del choque nombra la norma por su asunto, «Credenciales corporativas»`.
- Diferencia con la versión 1.0: la primera línea y la nota de versión al final; el resto, igual byte a byte.

## Lo que entraría en el catálogo del equipo

### EQ-ADR-003 · pieza · adr · Identidad: acceso con credenciales corporativas

- Versión 1.1. Cubre: CAP-0106.
- Cuándo aplica: Toda aplicación con personas que entran en ella. Los servicios que solo hablan con otros servicios quedan fuera de este ADR.
- La entrada es por OpenID Connect contra el proveedor de identidad de la empresa; ninguna aplicación guarda contraseñas ni da altas de cuentas.
- Ámbito: **empresa** · decisión **vigente**.
- Fichero: `admin/propuestas/PR-0006/equipo/artifacts/adrs/EQ-ADR-003/adr.md` (2541 bytes)
- Piezas que ya cubren alguna de esas capacidades (hay que compararlas antes de aprobar): P-052 «Seguridad por defecto (Pearce; Wu et al.; Deng, Fan y Meng)» v2.0 (publicado-en-el-libro); S-seguridad «seguridad» v1.1 (propuesta); EQ-ADR-003 «Identidad: se entra con la cuenta corporativa» v1.0 (aprobado-por-el-equipo); EQ-ADR-009 «Excepción temporal: responsables de aprobación de gastos fuera del token» v1.0 (aprobado-por-el-equipo).
- Huella de aprobación: `sha256:2f2baa2de10b184f5d217e725c8a89d3f1463ca72355e11483d939d1187afb5d`

## Comprobación

El generador acepta el catálogo con la propuesta incorporada (ensayo en una carpeta temporal; aquí no se ha tocado nada).

| | Hoy | Con la propuesta |
| --- | --- | --- |
| Capacidades | 348 | 348 |
| Con pieza | 109 | 109 |
| Solo con pieza propuesta | 16 | 16 |
| Huecos | 223 | 223 |
| Peticiones | 139 | 139 |
| Skills | 31 | 31 |
| Hooks | 7 | 7 |
| ADR | 9 | 9 |
| Propias del equipo | 12 | 12 |

Cada capacidad está en uno de tres grupos, que suman el total: con pieza, solo con pieza propuesta (hay una pieza del libro enlazada a ella por nosotros y sin revisar) y hueco (ninguna pieza).

El catálogo del libro no cambia: misma huella (sha256:40e6eb237d97…).

## Antes de decidir: cómo mirar de dónde sale

El generador no puede comprobar que la sesión existe ni que dice lo que la propuesta cuenta: eso lo mira quien aprueba. Está en `Revisión del vídeo «Gobierno corporativo de activos» (versión f), 7 dic 2026: la escena del choque nombra la norma por su asunto, «Credenciales corporativas»`, dentro de este repositorio. Lo mínimo es abrir ese registro y comprobar que cuenta lo que dice la propuesta. Si `sesion` empieza por «ensayo:», no hay registro que abrir y la propuesta no debería aprobarse en un catálogo real.

**Límites que declara la propuesta.** Es un cambio de nombre: no se ha medido nada. Los proyectos que tienen fijada la 1.0 lo verán en novedades como versión nueva de una norma de empresa.

## Qué pasa si apruebas, y cómo se deshace

- Aprobar **no publica nada**. Copia la pieza a `equipo/` en este ordenador y apunta quién la aprobó y qué aprobó. La web, las descargas y el MCP siguen como estaban.
- Para que salga publicada hacen falta después tres pasos aparte: generar (`node build/construir.mjs`), sellar la edición (`node admin/propuestas.mjs sella`) y publicar la web.
- Antes de publicar se deshace con el control de versiones, si la carpeta está en git: `git checkout -- equipo admin/propuestas` deja todo como antes de aprobar. Sin git, haz una copia de `equipo/` y de `admin/propuestas/` antes de aprobar y devuélvelas a su sitio.
- Después de publicar no se borra una edición: se publica otra versión sin la pieza. Todavía no hay una orden que lo haga sola.
- «--por» es un nombre de la lista de `equipo/base.json`, no una firma: quién lo hizo de verdad lo dice el commit.

## Para decidir

La **revisión** es un código corto que identifica exactamente lo que acabas de leer (la pieza, su ficha y la nota del cambio): `184115795601`. Hay que citarla al aprobar. Si alguien cambia la propuesta después, el código cambia, la orden de abajo falla y hay que volver a ejecutar «revisa» y leerla.

**Esta propuesta lleva un ADR de ámbito empresa o una excepción a uno de empresa.** Solo pueden aprobarla: Roberto Canales Mora (no hay «aprobadoresEmpresa»: vale la lista «aprobadores»).

La versión actual del catálogo del equipo es la 0.6.0; la nueva la eliges tú al aprobar, y tiene que ser mayor (la orden de abajo propone 0.7.0).

```bash
node admin/propuestas.mjs aprueba PR-0006 --por "Roberto Canales Mora" --revision 184115795601 --version 0.7.0
```

```bash
node admin/propuestas.mjs rechaza PR-0006 --por "Roberto Canales Mora" --motivo "…"
```
