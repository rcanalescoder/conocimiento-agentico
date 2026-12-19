'use strict';
// Índice común al Modelo y a la Petición de inicio.
function iniciarIndice({ raiz, menu, abrir, progreso, secciones, enlaces }, marcarBloque) {
  // Al abrir directamente un fragmento, algunos navegadores consideran el
  // título :focus-visible incluso antes de la primera pulsación de teclado.
  let turno = 0;
  function interaccion(evento) {
    turno++;
    if (evento.type !== 'wheel') raiz.toggleAttribute('data-teclado', evento.type === 'keydown');
  }
  for (const tipo of ['keydown', 'pointerdown', 'wheel']) {
    document.addEventListener(tipo, interaccion, { capture: true, passive: true });
  }

  let altoIndice = 0;
  function medir() {
    if (menu.classList.contains('menu--abierto')) return;
    altoIndice = abrir.offsetHeight ? menu.offsetHeight : 0;
    raiz.style.setProperty('--alto-indice', altoIndice + 'px');
  }
  function marcar() {
    // Con la cabecera móvil, el primer tercio puede quedar detrás del índice.
    const cabecera = parseFloat(getComputedStyle(raiz).getPropertyValue('--hm-envoltura-alto')) || 0;
    const corte = Math.max(innerHeight * 0.3, cabecera + altoIndice + 24);
    let actual = secciones[0];
    for (const sec of secciones) if (sec.getBoundingClientRect().top <= corte) actual = sec;
    for (const [id, a] of enlaces) a.toggleAttribute('aria-current', id === actual.id);
    if (marcarBloque) marcarBloque(actual, corte);
    const tot = document.documentElement.scrollHeight - innerHeight;
    progreso.style.setProperty('--leido', tot > 0 ? String(Math.min(1, scrollY / tot)) : '0');
  }
  medir();
  marcar();
  addEventListener('scroll', marcar, { passive: true });
  addEventListener('resize', () => { medir(); marcar(); });
  if (window.ResizeObserver) new ResizeObserver(medir).observe(menu);

  // Las secciones se crean con JS. Repetir el salto tras el primer pintado
  // y la carga de las fuentes, salvo que el lector ya se haya movido.
  async function saltar() {
    const hash = location.hash;
    if (!hash) return;
    let destino;
    try { destino = document.getElementById(decodeURIComponent(hash.slice(1))); }
    catch { return; }
    if (!destino || !raiz.contains(destino)) return;
    const situar = () => {
      medir();
      destino.scrollIntoView({ block: 'start', behavior: 'instant' });
      marcar();
    };
    situar();
    const pendiente = ++turno;
    // El módulo diferido de hardMent pliega la cabecera en móvil. Su
    // ResizeObserver actualiza --hm-envoltura-alto después del primer cálculo.
    if (document.readyState !== 'complete') {
      await new Promise(resolve => addEventListener('load', resolve, { once: true }));
    }
    await document.fonts?.ready;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (location.hash === hash && pendiente === turno) situar();
    }));
  }
  saltar();
  addEventListener('hashchange', saltar);
}
