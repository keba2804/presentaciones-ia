/* Escena 3 · Cierre. EJEMPLO de la plantilla: una frase en dos tiempos (blanco, luego oro). */
(function () {
  "use strict";
  const ID = "cierre";
  let n = {};

  Kit.estilo(ID, `
& .z-caja { position:absolute; left:150px; top:360px; }
& .z-l { font:600 110px/1.12 var(--ff-titulo); letter-spacing:-.015em; opacity:0; }
& .z-pie { margin-top:60px; opacity:0; font:500 30px var(--ff-texto); color:var(--tinta-2); }
`);

  Kit.escenaPorPasos({
    id: ID, titulo: "Cierre", presenta: "Presentador 1",
    notas: ["Gracias. ¿Preguntas?"],
    crear(el) {
      const c = Deck.el("div", { class: "z-caja" }, el);
      n.l1 = Deck.el("div", { class: "z-l" }, c, "El dato ya está aquí,");
      n.l2 = Deck.el("div", { class: "z-l oro" }, c, "la decisión es nuestra.");
      n.pie = Deck.el("div", { class: "z-pie" }, c, "Hecho con la plantilla presentaciones-ia");
    },
    estado(i) { [n.l1, n.l2, n.pie].forEach(x => { x.style.opacity = i >= 0 ? 1 : 0; x.style.transform = "none"; }); },
    transiciones: [
      k => {
        k.A(n.l1, [{ opacity: 0, transform: "translateY(40px)" }, { opacity: 1, transform: "none" }], { duration: 800 });
        k.A(n.l2, [{ opacity: 0, transform: "translateY(40px)" }, { opacity: 1, transform: "none" }], { duration: 800, delay: 600 });
        k.A(n.pie, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 1400 });
        return 2100;
      },
    ],
  });
})();
