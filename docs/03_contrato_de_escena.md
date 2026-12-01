# Contrato de escena

## Estructura
- `deck/index.html` carga `js/motor.js`, `js/kit.js` y las escenas **en orden**. Se abre con doble clic (file://).
- Escenario fijo de **1920x1080**, escalado a la ventana. Todo se posiciona en píxeles de ese escenario.
- Una escena = un archivo `deck/escenas/NN_nombre.js`. Sus imágenes van en `deck/assets/<su-carpeta>/`.
- Comunes (solo el coordinador): `index.html`, `js/motor.js`, `js/kit.js`, `css/base.css`.

## La forma recomendada: `Kit.escenaPorPasos`
```js
(function () {
  "use strict";
  const ID = "mi-escena";
  let n = {};                                  // nodos de la escena
  Kit.estilo(ID, `& .titulo-grande { font:600 96px var(--ff-titulo); }`);   // & = [data-id="mi-escena"]

  Kit.escenaPorPasos({
    id: ID, titulo: "Mi escena", presenta: "Ana",
    notas: ["qué digo en el paso 0", "qué digo en el paso 1"],
    crear(el) { n.t = Deck.el("div", { class: "titulo-grande" }, el, "Hola"); },
    estado(i) { n.t.style.opacity = i >= 0 ? 1 : 0; },        // i = -1, 0, 1: la pantalla AL INSTANTE
    transiciones: [
      k => { k.A(n.t, [{ opacity: 0 }, { opacity: 1 }], { duration: 800 }); return 800; },   // hacia el paso 0
      k => { /* hacia el paso 1 */ return 600; },
    ],
  });
})();
```
- `estado(i)` debe dejar la pantalla **idéntica** a como queda al terminar `transiciones[i]`. Así ir hacia atrás, saltar con `#id.paso` o hacer clic rápido nunca deja la escena a medias.
- `transiciones[i](k)` anima desde `estado(i-1)` y **devuelve su duración en ms**. Al terminar, el kit llama a `estado(i)`.
- Use siempre `k.A(...)` para animar y `k.T(fn, ms)` para esperar: se cancelan solos al cambiar de paso o de escena.
- `pasos` sale del largo de `transiciones`. Para **insertar un paso**, agregue su transición en el lugar correcto y su caso en `estado`; el resto se acomoda solo.
- Utilidades del kit:
  - `Kit.teclear(k, nodo, texto, ms, desde)` escribe letra por letra;
  - `Kit.contar(k, nodo, valor, formato, dur, desde)` hace un contador;
  - `Kit.num`, `Kit.dinero` y `Kit.pct` dan formato de Ecuador (1.234,56).

## Si escribe la escena "a mano" con `Deck.escena`
Vea el comentario de `js/motor.js`. Cuidado con:
- **Índices de estado:** si una transición termina fijando un estado, use el índice del paso al que llega. Al insertar un paso, revise TODOS los finales de transición (ver `docs/06_lecciones.md`).
- **Limpieza:** `salir()` debe cancelar timers, animaciones infinitas, `requestAnimationFrame` y videos.

## Rendimiento (60 fps a 1080p)
- Solo se dibuja la escena activa. Nada de animaciones infinitas fuera de la escena visible.
- **Muchos elementos:** use canvas 2D con posiciones precalculadas (un grafo de 500 nodos no va en SVG animado). **Pocos elementos:** use CSS o SVG.
- Anime `transform` y `opacity`; evite animar `width`, `top` o filtros grandes.
- Una escena pesada (canvas, video, muchas imágenes) se declara con `pesada: true`, y el motor la crea por adelantado.

## Capturas reales
- Van en `assets/` como PNG (2x si se hace zoom). Del **mismo período y alcance** que lo que se compara al lado.
- Las zonas de un recorrido van en **fracciones de la imagen** (0 a 1). Si cambia la imagen, se recalculan.
- Si la captura no está todavía, la escena debe verse con un marcador ("captura pendiente"), nunca con cifras inventadas.
