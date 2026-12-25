# Seguridad: lo que instalas es responsabilidad tuya

*In English: [SECURITY.md](SECURITY.md).*

El servidor MCP de este repositorio es un programa que se ejecuta en tu ordenador, con tus permisos. Instalarlo, como instalar cualquier programa, skill, hook o servidor MCP, tiene riesgos. **Esos riesgos los asumes tú, y protegerte es tarea tuya**: revisar lo que instalas, decidir con qué permisos se ejecuta y vigilar lo que tu agente hace con ello. Este material es gratuito y sin garantía; lee también el [aviso legal](AVISO-LEGAL.md).

Aquí tienes lo que hace el servidor, qué podría salir mal y cómo reducir el riesgo.

## Qué hace el servidor en tu ordenador

- **Lee** el catálogo: de `https://hardment.com/conocimiento-agentico/equipo/catalogo.json`, o del fichero o la dirección que le des con `--catalogo`. Con `--idioma en` lee también la traducción, `catalogo-en.json`, del mismo sitio. Con `--novedades` lee el `conocimiento-agentico.json` de tu proyecto.
- **Escribe** solo si le das un buzón con `--buzon`: cada propuesta de `propose` es una carpeta nueva `PR-NNNN` dentro de esa carpeta. Sin buzón no escribe nada.
- **Se conecta a la red** solo para descargar el catálogo. Si lo lee de una dirección web, lo vuelve a descargar cuando tu agente le hace una consulta y han pasado más de 10 minutos desde la última vez. Con la herramienta `kit` descarga además, de la web que le indiques, dos ficheros zip (el modelo y el extractor del visor), aunque el catálogo sea local; comprueba su huella contra el índice del catálogo y no los escribe en ningún sitio. No manda a ningún sitio tus búsquedas, tu código ni tus propuestas.
- **No ejecuta órdenes**, no tiene dependencias, no abre puertos y no se actualiza solo.

Todo eso depende del código, no de Node: Node no aísla al programa. Un fichero `.mjs` cambiado podría leer cualquier fichero tuyo o conectarse a donde quisiera. Por eso conviene revisar el fichero y comprobar que es el auténtico.

## Qué podría salir mal

1. **Un fichero del servidor manipulado.** Si alguien cambiara el `.mjs` publicado en hardment.com, quien lo descargara después ejecutaría su código. El servidor no se actualiza solo: el riesgo está en cada descarga.
2. **Un catálogo manipulado.** Las piezas son texto que lee tu agente. Las skills y los hooks, una vez instalados, pueden hacer que tu agente ejecute órdenes. Un texto del catálogo también podría intentar darle órdenes a tu agente: es lo que se llama inyección de instrucciones. El servidor le dice al agente que el catálogo es material para leer y no órdenes, pero un agente se puede equivocar. Una forma de esconder esas órdenes es escribirlas con caracteres invisibles (de ancho cero, de cambio de dirección o de etiqueta), que el agente lee y tú no ves al revisar la pieza. Los catálogos de hardMent no los llevan nunca: el generador no deja que entren. Si una pieza los trae, `get` y `download` avisan con un «AVISO DE SEGURIDAD» que dice el código y la línea de cada uno (hasta cinco por texto), y entregan el texto tal cual, sin limpiarlo, para que puedas verlo. Un texto sin invisibles también puede pedir algo peligroso: el aviso no dice que el resto sea inofensivo.
3. **Las huellas no prueban quién escribió algo.** El servidor comprueba la huella sha256 de cada pieza antes de entregarla. Así detecta un fichero dañado, pero no un ataque: la huella viene en el mismo `catalogo.json` que el texto, y quien pueda cambiar uno puede cambiar la otra. Cada pieza lleva la huella de su original en castellano; la traducción inglesa solo se puede fijar entera, como fichero. La solución sería una firma digital, que solo puede poner quien tiene la clave; hardMent todavía no firma lo que publica. Mientras tanto, puedes fijar la edición que has revisado (punto 3 de la lista de abajo).
4. **Lo que se manda con `propose`.** Lo que tu agente le pasa a `propose` se guarda en el buzón, y el buzón acaba en un repositorio que ven otras personas. Si el agente mete código del proyecto, datos o una clave, se van con la propuesta. El servidor rechaza lo que tiene forma de secreto conocido (claves privadas, tokens de GitHub, AWS, Slack, OpenAI o Anthropic, líneas como `password=…`), pero no reconoce todos los secretos. Tampoco guarda una propuesta que lleve caracteres invisibles, ni la que parta de una pieza que los lleve.
5. **El hook de novedades.** Se ejecuta al empezar cada sesión de Claude Code, y lo que escribe entra en el contexto de tu agente antes de que escribas nada.
6. **Las «normas de empresa» del catálogo.** El catálogo puede marcar decisiones (ADR) como normas de empresa. Solo tienen sentido si el catálogo es el de tu organización. El servidor se lo dice así a tu agente: si no sabe de quién es el catálogo, tiene que preguntarte.

## Cómo protegerte

1. **Lee el código antes de instalarlo.** Es un único fichero sin dependencias. Puedes pedirle a tu agente que te explique qué lee, qué escribe y a qué se conecta, y comprobarlo tú buscando esas palabras:

   ```bash
   grep -n "fetch\|writeFile\|mkdir\|child_process\|eval" ~/conocimiento-agentico-mcp.mjs
   ```

2. **Comprueba la huella del fichero con dos fuentes distintas.** La web publica la huella en la [página de descargas](https://hardment.com/conocimiento-agentico/descargas.html?lang=es#mcp). Compárala con la del mismo fichero en GitHub, que se publica por otro camino. Las tres líneas tienen que dar el mismo número:

   ```bash
   shasum -a 256 ~/conocimiento-agentico-mcp.mjs
   curl -fsSL https://raw.githubusercontent.com/rcanalescoder/conocimiento-agentico/main/mcp/conocimiento-agentico-mcp.mjs | shasum -a 256
   curl -fsSL https://hardment.com/conocimiento-agentico/descargas.html | grep -o 'data-huella-mcp>[0-9a-f]*'
   ```

   En Linux, `sha256sum` hace lo mismo que `shasum -a 256`.

3. **Fija las versiones.** Guarda la copia del servidor que has revisado y no la sustituyas sin revisar la nueva. Haz lo mismo con el catálogo: descarga una edición sellada (cada una tiene una dirección que no cambia; están en la página de descargas), revísala y conecta el servidor a tu copia con `--catalogo ~/catalogo.json`. Así no cambia nada sin que tú lo decidas, y el servidor no necesita conexión. Si prefieres leerlo de la web, `--huella-catalogo sha256:…` hace que el servidor solo acepte esa edición exacta (con `--idioma en`, añade `--huella-traduccion` para la traducción), y `--version-minima` hace que no acepte una edición anterior a la que indiques.
4. **Dale los permisos mínimos.** No lo ejecutes como administrador ni con `sudo`. En una empresa, ejecútalo con un usuario sin privilegios o dentro de un contenedor que no vea tus carpetas, tus credenciales ni la red. Por ejemplo, con Docker, sin red, con el disco en solo lectura y leyendo una copia local del catálogo:

   ```bash
   claude mcp add conocimiento-agentico -- docker run --rm -i --read-only --cap-drop ALL \
     --security-opt no-new-privileges --network none --user node \
     -v "$HOME/conocimiento-agentico-mcp.mjs:/app/servidor.mjs:ro" \
     -v "$HOME/catalogo.json:/app/catalogo.json:ro" \
     node:22-alpine node /app/servidor.mjs --acepto-aviso=1 --catalogo /app/catalogo.json
   ```

   Si quieres fijar también la imagen, cambia `node:22-alpine` por su versión exacta con huella (`node:22-alpine@sha256:…`).
5. **No le des buzón si no vas a proponer mejoras.** Si lo usas, que sea una carpeta solo tuya y que no se sincronice ni se publique sola. Antes de confirmar una propuesta con git, léela entera (`git diff --cached`). Y cuando tu agente te pida permiso para usar `propose`, pídele que te enseñe primero el texto exacto que va a mandar.
6. **Revisa cada pieza antes de instalarla**, sobre todo los hooks y las skills: lee las órdenes que ejecutan. Revisa también la orden del hook de novedades antes de añadirla a `.claude/settings.json`.
7. **Deja tus normas en tus ficheros.** Lo que digan `CLAUDE.md` o `AGENTS.md` de tu proyecto, y las normas de tu organización, mandan sobre lo que diga el catálogo. Si un texto del catálogo le pide a tu agente algo raro (ejecutar algo, mandar ficheros, cambiar permisos), tu agente debe enseñártelo y esperar a que decidas. Si ves un «AVISO DE SEGURIDAD» de caracteres invisibles, no instales esa pieza y avísanos: o el catálogo no es el de hardMent, o alguien lo ha cambiado.
8. **Si lo adopta tu organización**, revisad el fichero una vez, guardad esa copia en un sitio vuestro y repartidla desde ahí. Publicad vuestro propio catálogo en un servidor que controléis.
9. **Si notas algo raro**, quita el servidor (`claude mcp remove conocimiento-agentico` o `codex mcp remove conocimiento-agentico`) y avísanos.

## Cómo avisar de un problema de seguridad

Escribe a contacto@hardment.com. Cuenta qué has visto y cómo reproducirlo, y no lo publiques hasta que hayamos podido contestarte.
