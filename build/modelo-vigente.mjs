// Fuentes del modelo de datos vigente, en un solo sitio (D-53, 23/12/2026).
//
// Roberto, 23/12/2026: «Sube la 3 en obras, no quiero que haya más de una versión en la web». Desde entonces el modelo
// que publica la web es el 3.0 «en obras» y el 2.10.1 deja de ofrecerse. El 3.0 se sigue construyendo en la rama
// nombres-universales, dentro de la carpeta del piloto; esta rama la une al cerrar cada vuelta, así que las fuentes se
// leen de ahí y no se copian. Todo generador que necesite el modelo, sus plantillas, sus ejemplos, sus diccionarios o su
// comprobador importa estas rutas: si un día el 3.0 se muda a su sitio definitivo, solo cambia este fichero.
//
// Las rutas son relativas a la raíz del repositorio. Ninguna de ellas puede aparecer en lo que se publica (son internas).
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ_REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = 'docs/propuestas/nombres-universales/piloto-fr-001';

export const VIGENTE = Object.freeze({
  estado: 'en-obras',                                  // se publica como borrador: puede cambiar en cualquier vuelta
  carpeta: P,
  modelo: `${P}/method/model.json`,                    // model-version: 3.0.0-pilot
  diccionario: { es: `${P}/method/display/es.json`, en: `${P}/method/display/en.json` },  // rótulos que lee la persona
  plantillas: { es: `${P}/method/templates/es`, en: `${P}/method/templates/en` },
  ejemplos: {
    completo: { es: `${P}/examples/complete-es`, en: `${P}/examples/complete-en` },      // proyecto de ejemplo con todas las fichas
    conversor: { es: `${P}/examples/converter-es`, en: `${P}/examples/converter-en` },   // el conversor de temperatura migrado
  },
  comprobador: `${P}/tools/check-names.mjs`,           // comprobarProyecto(dir, { lang })
  migrador: `${P}/tools/migrate.mjs`,                  // de un proyecto 2.10 a 3.0
  peticionMigrar: { es: `${P}/peticiones/migrar-a-3-0.md`, en: `${P}/peticiones/migrate-to-3-0.md` },
  tablaRenombrado: `${P}/method/rename-table.json`,    // nombre 2.10 → identificador 3.0 (rutas, campos, valores)
  enObras: 'docs/propuestas/nombres-universales/en-obras.json',  // resumen para la página de estado (tools/en-obras.mjs)
});

export const ruta = (rel) => path.join(RAIZ_REPO, rel);
