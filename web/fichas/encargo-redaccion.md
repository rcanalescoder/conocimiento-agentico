# Escribir las fichas de las piezas

Cada pieza del catálogo (petición, skill o hook) tiene una ficha que contesta a una persona que no la conoce: qué gana con ella, qué cambia en su proyecto y cómo comprobarlo. La lee gente joven con poca experiencia. Escribe como lo contaría una persona, en frases completas.

## Qué recibes

Un fichero por lote con las piezas: su texto entero en castellano y en inglés, el beneficio que ya publica el mapa de valor, los valores del mapa que se le atribuyen y pistas sobre los documentos que nombra. Recibes también `ejemplo.json` (la aplicación común) y `modelo-resumen.json` (los tipos y relaciones que existen).

## Qué escribes

Un JSON por pieza, en `datos/<ID>.json`, con esta forma exacta:

```json
{
  "id": "P-000",
  "version": "la que trae el lote",
  "modelo": {"crea": [], "cambia": [], "lee": []},
  "relaciones": [],
  "negocio": [],
  "es": {"valor": "", "antes": "", "despues": "", "queda": "", "comprobar": "", "noUsar": "", "modelo": "", "negocio": ""},
  "en": {"valor": "", "antes": "", "despues": "", "queda": "", "comprobar": "", "noUsar": "", "modelo": "", "negocio": ""}
}
```

- **valor**: qué gana la persona con la pieza. Una o dos frases. Tiene que decir algo que solo sea verdad de esta pieza.
- **antes**: qué pasa en Gastos de casa si nadie la usa. Un hecho concreto con personas, pantallas o cifras de `ejemplo.json`.
- **despues**: el mismo hecho, con la pieza usada. Tiene que ser la continuación de «antes» y resolver justo eso.
- **queda**: qué fichero, prueba, aviso o cambio encuentra Marta en el proyecto. Si la pieza nombra la ruta, ponla exacta. Si no deja nada escrito, dilo.
- **comprobar**: qué hace una persona para saber que ha funcionado. Una acción y lo que tiene que ver.
- **noUsar**: cuándo no compensa.
- **modelo**: una frase sobre qué hace con los documentos y tipos de la lista. Si no toca ninguno, di sobre qué actúa.
- **negocio**: una frase sobre los términos del negocio que protege, aclara o cambia en el ejemplo.
- `modelo.crea`, `cambia` y `lee`: identificadores de `modelo-resumen.json`. Solo lo que el texto de la pieza pide hacer. Un tipo aparece en una sola de las tres listas. Vacías si no toca ninguno.
- `relaciones`: identificadores de `modelo-resumen.json` que la pieza hace escribir o comprobar. Uno de los dos extremos tiene que estar en `modelo`. Vacía si no hay.
- `negocio`: de uno a cuatro identificadores de los términos de `ejemplo.json`, los que salen en tu ejemplo.

## Reglas

- Cada texto, entre 12 y 55 palabras.
- La pieza manda: no prometas nada que su texto no pida. Si solo avisa, no digas que impide.
- No inventes otras personas ni cambies las cifras del ejemplo. Puedes añadir una cifra si se deduce de ellas.
- Varía los ejemplos: usa toda la aplicación (reparto, extracto, justificantes, presupuesto, devoluciones, móvil, base de datos), no siempre la compra del supermercado.
- Si dos piezas del lote se parecen, sus fichas tienen que explicar en qué se distinguen.
- Nombra las cosas con palabras normales. La primera vez que salga un término técnico, explícalo en la misma frase.
- Sin eslóganes, sin «no es X, es Y», sin preguntas retóricas, sin rayas largas, sin «crucial», «clave», «robusto» ni «garantiza».
- No cites el libro, a su autor, ediciones, versiones ni códigos internos (V-000, D-00).
- El inglés es británico y se escribe de nuevo para que suene natural, no palabra por palabra. Dice lo mismo que el castellano. Usa el punto decimal y el euro delante (€84.30).

Al terminar, ejecuta `node web/fichas/comprobar.mjs <ID> <ID>…` desde la raíz del repositorio y corrige hasta que no dé fallos. No toques nada más.
