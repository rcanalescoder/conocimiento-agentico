// Dibuja en el plano los documentos que el modelo describe y el ejemplo mínimo no necesita: lecciones, modelo del
// dominio, método, arquitectura… Cada uno es una ficha de la franja inferior, unida a las piezas que el modelo le
// asigna en `documents[*].related`. Las fichas se marcan como opcionales y su texto sale del ejemplo completo.
import { GRUPO_FAMILIA } from './modelo-plano.mjs';

// Franja propia bajo las seis columnas de siempre: [columna, orden dentro de ella]. Cada documento queda debajo de
// las piezas que toca, para que sus enlaces sean cortos y no crucen el plano.
export const SITIO_DOCUMENTO = {
  lessons: [0, 0], 'integration-policy': [0, 1], method: [1, 0], 'external-action': [1, 1],
  'domain-model': [2, 0], characterisation: [2, 1], constitution: [3, 0], architecture: [4, 0], structure: [5, 0], recovery: [5, 1]
};

// Un vínculo por cada documento y pieza relacionada: el apartado o la clave de la que sale y qué cuenta.
// `parte` es la clave del diccionario (o de la propia estructura, si el documento no es Markdown).
export const VINCULOS_DOCUMENTO = {
  method: {
    glossary: { parte: 'vocabulary', es: 'Las palabras del método se definen aquí; las del negocio, en el glosario.', en: 'Terms used in the method are defined here; business terms belong in the glossary.' },
    change: { parte: 'workflow', es: 'Explica los pasos por los que pasa un cambio y quién aprueba cada uno.', en: 'Explains the steps a change goes through and who approves each one.' }
  },
  'domain-model': {
    glossary: { parte: 'concepts', es: 'Cada concepto del dominio se explica con términos que ya están definidos en el glosario.', en: 'Each domain concept is explained using terms already defined in the glossary.' },
    requirement: { parte: 'aggregates', es: 'Las reglas que obligan a cambiar varios datos a la vez se acuerdan en los requisitos.', en: 'Rules that require several values to change together are agreed in the requirements.' }
  },
  architecture: {
    'code-file': { parte: 'parts', es: 'Sitúa cada parte de la aplicación en el código que la contiene.', en: 'Locates each part of the application in the code that contains it.' },
    decision: { parte: 'checks', es: 'Enlaza las decisiones que explican por qué la aplicación está organizada así.', en: 'Links the decisions that explain why the application is organised this way.' },
    structure: { parte: 'dependencies', es: 'El plano de carpetas escribe estas dependencias en un formato que un programa puede leer.', en: 'The folder map records these dependencies in a format a program can read.' },
    observation: { parte: 'assumptions', es: 'Lo que se ve en el código sin que nadie lo haya acordado se anota como observación.', en: 'Behaviour seen in the code but not yet agreed is recorded as an observation.' }
  },
  constitution: {
    decision: { parte: 'rules-and-checks', es: 'Una regla del proyecto nace de una decisión que alguien tomó.', en: 'A project rule comes from a decision someone made.' },
    'integration-policy': { parte: 'rules-and-checks', es: 'La política de integración aplica estas reglas antes de unir un cambio.', en: 'The integration policy applies these rules before a change is merged.' },
    test: { parte: 'rules-and-checks', es: 'Cada regla lleva al lado la prueba o comprobación que la vigila.', en: 'Each rule is listed next to the test or check that enforces it.' }
  },
  structure: {
    architecture: { parte: 'parts', es: 'Las partes son las que describe el documento de arquitectura.', en: 'The parts are those described in the architecture document.' },
    contract: { parte: 'calls', es: 'Anota qué funciones usa una parte de otra; el contrato fija cómo se llaman.', en: 'Records which functions one part uses from another; the contract sets how to call them.' },
    'code-file': { parte: 'parts', es: 'Indica qué carpetas del código pertenecen a cada parte.', en: 'Shows which code folders belong to each part.' }
  },
  lessons: {
    logbook: { parte: 'origin', es: 'La lección dice de qué día y conversación viene; la bitácora guarda lo que pasó en esa sesión.', en: 'The lesson states the day and conversation it came from; the logbook keeps what happened in that session.' },
    change: { parte: 'origin', es: 'Al cerrar un cambio se anota lo que enseñó, con la prueba que lo demuestra.', en: 'When a change is closed, what it taught is recorded with the evidence for it.' },
    requirement: { parte: 'destination', es: 'Cuando la persona confirma la lección, su regla se lleva al sitio donde se aplica, como un requisito, una prueba o una instrucción del agente.', en: 'Once the person confirms the lesson, its rule moves to where it applies, such as a requirement, a test or an agent instruction.' }
  },
  'integration-policy': {
    delivery: { parte: 'blocking-changes', es: 'Dice qué cambios detienen la entrega hasta que los mire una persona.', en: 'States which changes stop the delivery until a person looks at them.' },
    'protected-test-entry': { parte: 'required-tests', es: 'Las pruebas que hay que pasar antes de integrar están en el inventario de protegidas.', en: 'The tests that must pass before merging are in the protected test inventory.' },
    constitution: { parte: 'human-review-paths', es: 'Señala los ficheros que necesitan revisión de una persona por las reglas del proyecto.', en: 'Lists the files that need human review under the project rules.' }
  },
  recovery: {
    architecture: { parte: 'stored-data', es: 'Los datos que hay que poder recuperar son los que la arquitectura dice que se guardan.', en: 'The data to be recovered is the data the architecture says is stored.' },
    logbook: { parte: 'last-drill', es: 'El día en que se ensayó la recuperación queda en la bitácora.', en: 'The day the recovery drill took place is kept in the logbook.' }
  },
  characterisation: {
    observation: { parte: 'observations', es: 'Reproduce con entradas fijas lo que una observación dice que hace el código.', en: 'Uses fixed inputs to reproduce what an observation says the code does.' },
    'code-file': { parte: 'version-and-environment', es: 'Anota qué versión del código se ejecutó para obtener los resultados.', en: 'Records which version of the code produced the results.' }
  },
  'external-action': {
    change: { parte: 'action', es: 'La petición se guarda en la carpeta del cambio que la necesita.', en: 'The request is kept in the folder of the change that needs it.' },
    proposal: { parte: 'reason', es: 'El motivo de la acción se apoya en lo que propone el cambio.', en: 'The reason for the action rests on what the change proposes.' },
    handover: { parte: 'missing-permissions', es: 'Si la acción queda pendiente de permiso, el relevo lo dice a la sesión siguiente.', en: 'If the action is waiting for permission, the handover tells the next session.' }
  }
};
// `commands` no es una ficha del plano: las órdenes ya salen entre los ficheros del ejemplo.
const SIN_FICHA = new Set(['commands']);

export function dibujarDocumentos({ M, D, L, pagina, familias, avisos = [] }) {
  const T = D.documents, docs = pagina.documentos.filter(d => M.documents[d.id]);
  const titulo = (id, parte) => (T[id].parts || {})[parte] || parte;
  const valorEn = (texto, a) => {
    const ls = texto.split('\n'), l = ls[a.linea - 1] || '', campo = /^- \*\*[^*]+:\*\*\s*(.*)$/.exec(l);
    if (campo) return campo[1];
    if (/^#/.test(l)) return ls.slice(a.linea).find(x => x.trim()) || '';
    const valor = l.replace(/^\s*"?[\w-]+"?:\s*/, '');
    if (valor && !/^[[{]$/.test(valor)) return valor;
    // una lista: sus elementos, hasta la clave siguiente
    const sangria = /^\s*/.exec(l)[0].length, resto = ls.slice(a.linea), fin = resto.findIndex(x => x.trim() && /^\s*/.exec(x)[0].length <= sangria);
    return (fin < 0 ? resto : resto.slice(0, fin)).map(x => x.trim().replace(/^- /, '').replace(/,$/, '')).filter(x => /\w/.test(x)).map(x => x.replace(/\s*\[$/, '')).join(', ');
  };
  for (const momento of ['cambio', 'inicio']) {
    const P = pagina.plano[momento], tipos = new Set([...P.esquema.nodos.map(n => n.id), ...docs.map(d => d.id)]);
    const nodos = [], aristas = [];
    for (const d of docs) {
      const familia = familias.find(f => (f.documentos || []).includes(d.id));
      const campos = [...d.ficha.apartados.map(a => ({ n: a.titulo, linea: a.linea, regla: a.regla })), ...d.ficha.cabecera.map(c => ({ n: c.clave, linea: c.linea, regla: c.explica || c.regla || '' }))]
        .map(a => ({ n: a.n, t: 'text', v: valorEn(d.ejemplo.texto, a), l: a.linea, g: '', d: a.regla }));
      const f = { id: P.ficheros.length, ruta: d.rutas[0], kind: d.id, rol: 'opcional', grupo: GRUPO_FAMILIA[familia && familia.id] ?? 4, etiqueta: d.nombre, categoria: d.nombre, sobre: d.resumen, alArrancar: false, status: null, campos };
      P.ficheros.push(f);
      if (!(d.id in SITIO_DOCUMENTO)) avisos.push(`plano: el documento ${d.id} no tiene sitio`);
      const [col, orden] = SITIO_DOCUMENTO[d.id] || [0, 9];
      nodos.push({ id: d.id, nombre: d.nombre, sub: d.rutas[0], f: f.id, col, y0: orden, opcional: true });
      const vinculos = VINCULOS_DOCUMENTO[d.id] || {}, relacionados = M.documents[d.id].related.filter(x => !SIN_FICHA.has(x));
      for (const x of Object.keys(vinculos)) if (!relacionados.includes(x)) avisos.push(`plano: ${d.id} → ${x} no está en el modelo`);
      for (const x of relacionados) {
        const v = vinculos[x];
        if (!v || !tipos.has(x)) { avisos.push(`plano: ${d.id} → ${x} sin explicación o sin ficha`); continue; }
        const campo = campos.find(c => c.n === v.parte) || campos.find(c => c.n === titulo(d.id, v.parte)), src = campo ? campo.n : v.parte;
        if (!campo) avisos.push(`plano: ${d.id} no tiene «${v.parte}»`);
        aristas.push({ a: d.id, b: x, capa: 'documento', almacenamiento: 'documento', etiqueta: src, src, card: '0..*', destino: '', d: v[L], fuente: `documents.${d.id}.related`, linea: campo ? campo.l : 0, inversa: null });
      }
    }
    nodos.sort((a, b) => a.y0 - b.y0 || a.col - b.col);
    aristas.forEach((e, i) => { e.id = 'd' + i; });
    for (const g of [P.esquema, P.conjunto]) { g.nodos.push(...nodos.map(n => ({ ...n }))); g.aristas.push(...aristas.map(e => ({ ...e }))); }
    P.cifras.documentos = nodos.length;
    P.cifras.deDocumentos = aristas.length;
  }
}
