/* Escena 1 · Cifra héroe. EJEMPLO de la plantilla.
   Regla: una cifra en pantalla SIEMPRE lleva su fuente (docs/04_reglas_de_contenido.md). Esta es de ejemplo y lo dice.
   Paso 0: la cifra cuenta hasta su valor. Paso 1: aparece qué significa y de dónde sale. */
(function () {
  "use strict";
  const ID = "cifra";
  const CIFRA = { valor: 1234567, fmt: v => Kit.num(Math.round(v)), que: "consultas respondidas en el año",
                  fuente: "DATO DE EJEMPLO · reemplazar por la cifra real con su fuente (tabla, fecha y filtros)" };
  let n = {};

  Kit.estilo(ID, `
& .c-num { font:700 260px/1 var(--ff-titulo); letter-spacing:-.02em; color:var(--oro); text-shadow:0 0 60px rgba(242,193,78,.35); }
& .c-que { font:500 52px var(--ff-texto); color:var(--tinta); margin-top:28px; opacity:0; }
& .c-fuente { margin-top:40px; opacity:0; }
`);

  Kit.escenaPorPasos({
    id: ID, titulo: "La cifra", presenta: "Presentador 1",
    notas: ["(Silencio dos segundos mientras cuenta.)", "Esto es lo que significa, y de aquí sale el dato."],
    crear(el) {
      const c = Deck.el("div", { class: "centro" }, el);
      const caja = Deck.el("div", {}, c);
      n.num = Deck.el("div", { class: "c-num" }, caja, "0");
      n.que = Deck.el("div", { class: "c-que" }, caja, CIFRA.que);
      n.fuente = Deck.el("div", { class: "fuente c-fuente" }, caja, CIFRA.fuente);
    },
    estado(i) {
      n.num.textContent = i >= 0 ? CIFRA.fmt(CIFRA.valor) : "";
      n.que.style.opacity = i >= 1 ? 1 : 0;
      n.fuente.style.opacity = i >= 1 ? 1 : 0;
    },
    transiciones: [
      k => Kit.contar(k, n.num, CIFRA.valor, CIFRA.fmt, 1800, 300) + 400,
      k => {
        k.A(n.que, [{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }], { duration: 700 });
        k.A(n.fuente, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: 600 });
        return 1400;
      },
    ],
  });
})();
