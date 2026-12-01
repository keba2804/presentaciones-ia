/* Kit de utilidades para escenas. Lo mantiene el coordinador (igual que motor.js).

   Kit.escenaPorPasos({...}) es la forma RECOMENDADA de escribir una escena. Separa dos cosas:
     estado(i, k)        -> pone la pantalla del paso i AL INSTANTE (sin animar). i = -1 es "antes del paso 0".
     transiciones[i](k)  -> anima desde el estado i-1 hasta el i y DEVUELVE cuánto dura (ms).
   El kit se encarga del resto, y así no se repite el error clásico de terminar una transición fijando el
   estado equivocado al insertar un paso nuevo (lección aprendida, ver docs/06_lecciones.md):
     - avanzar      : estado(i-1) + transiciones[i] y, al terminar, estado(i) automático;
     - retroceder   : estado(i) directo (hacia atrás nunca se anima);
     - salir        : corta timers y animaciones (k.cortar()).
   pasos = transiciones.length (no se escribe a mano).

   Dentro de estado y transiciones use SIEMPRE k.T (timers) y k.A (animaciones): así todo se cancela solo. */
window.Kit = (function () {
  "use strict";
  const EASE = "cubic-bezier(.2,.8,.2,1)";

  function reloj() {
    const timers = [], anims = [];
    return {
      T(fn, ms) { timers.push(setTimeout(fn, ms)); },
      A(nodo, frames, o) {
        const a = nodo.animate(frames, Object.assign({ duration: 600, easing: EASE, fill: "forwards" }, o));
        anims.push(a); return a;
      },
      cortar() { while (timers.length) clearTimeout(timers.pop()); anims.forEach(a => a.cancel()); anims.length = 0; },
    };
  }

  // Números con formato de Ecuador: 1.234.567,89
  function num(v, dec) {
    const [e, d] = Math.abs(v).toFixed(dec || 0).split(".");
    return (v < 0 ? "-" : "") + e.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (d ? "," + d : "");
  }
  const dinero = v => "$ " + num(v, 2);
  const pct = (v, dec) => num(v, dec === undefined ? 1 : dec) + " %";

  // Escribe un texto letra por letra; devuelve el ms en que termina.
  function teclear(k, nodo, texto, ms, desde) {
    desde = desde || 0;
    k.T(() => { nodo.textContent = ""; }, desde);
    for (let i = 1; i <= texto.length; i++) k.T(() => { nodo.textContent = texto.slice(0, i); }, desde + i * ms);
    return desde + texto.length * ms;
  }

  // Cuenta hasta un valor (desacelerando); fmt = función de formato. Devuelve el ms en que termina.
  function contar(k, nodo, valor, fmt, dur, desde) {
    desde = desde || 0; const n = 28;
    for (let i = 1; i <= n; i++) k.T(() => { const x = 1 - Math.pow(1 - i / n, 3); nodo.textContent = fmt(i === n ? valor : valor * x); }, desde + i * dur / n);
    return desde + dur;
  }

  function escenaPorPasos(def) {
    const k = reloj();
    const n = def.transiciones.length;
    const fijar = i => { k.cortar(); def.estado(i, k); };
    const correr = i => {
      k.cortar(); def.estado(i - 1, k);
      const dur = def.transiciones[i](k) || 0;
      k.T(() => fijar(i), dur);
    };
    Deck.escena({
      id: def.id, titulo: def.titulo, presenta: def.presenta, pasos: n, pesada: !!def.pesada, notas: def.notas,
      crear(el) { def.crear(el, k); },
      entrar(p, atras) { atras ? fijar(p) : correr(p); },
      paso(i, atras) { atras ? fijar(i) : correr(i); },
      salir() { k.cortar(); if (def.salir) def.salir(); },
    });
  }

  // CSS propio de una escena, prefijado con [data-id="<id>"] para no chocar con otras.
  function estilo(id, css) {
    if (document.getElementById("css-" + id)) return;
    const s = document.createElement("style"); s.id = "css-" + id;
    s.textContent = css.replace(/&/g, `[data-id="${id}"]`);
    document.head.appendChild(s);
  }

  return { reloj, num, dinero, pct, teclear, contar, escenaPorPasos, estilo, EASE };
})();
