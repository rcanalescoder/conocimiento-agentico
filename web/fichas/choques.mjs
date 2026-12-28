// Comprueba la lista de choques entre piezas (choques.json).
// Una contradicción es un fallo: se resuelve en el texto de las piezas y entonces se quita de la lista. Las piezas que
// se repiten, las que piden un orden y las que se cargan juntas de más se pueden publicar, porque la página las explica.
export const TIPOS_CHOQUE = ['contradice', 'repite', 'orden', 'carga'];

/** Devuelve los fallos de la lista. `existe(id)` dice si la pieza está en el catálogo; `texto(x, idioma)` da sus pegas de redacción. */
export function fallosDeChoques(lista, existe, texto = () => []) {
  const fallos = [], pares = new Set();
  for (const c of lista) {
    const mal = (t) => fallos.push(`choque ${c.a} con ${c.b}: ${t}`), par = [c.a, c.b].sort().join();
    if (!existe(c.a) || !existe(c.b) || c.a === c.b) mal('pieza que no existe');
    if (pares.has(par)) mal('repetido');
    pares.add(par);
    if (!TIPOS_CHOQUE.includes(c.tipo)) mal('tipo ' + c.tipo);
    if (c.tipo === 'contradice') mal('las dos piezas se contradicen; hay que resolverlo en su texto antes de publicar');
    for (const l of ['es', 'en']) for (const k of ['que', 'regla']) {
      const x = c[l]?.[k];
      if (!x) { mal(`falta ${l}.${k}`); continue; }
      const n = x.trim().split(/\s+/).length;
      if (n < 6 || n > 60) mal(`${l}.${k}: ${n} palabras`);
      for (const p of texto(x, l)) mal(`${l}.${k}: ${p}`);
    }
  }
  return fallos;
}
