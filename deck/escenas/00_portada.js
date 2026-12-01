/* Escena 0 · Portada. EJEMPLO de la plantilla: reemplácela por la suya.
   Paso 0: kicker y título que se escribe. Paso 1: tres mensajes para llevarse. */
(function () {
  "use strict";
  const ID = "portada";
  const TITULO = "El dato a tiempo";
  const SUB = "Una presentación de ejemplo, hecha con varios agentes de IA";
  const MENSAJES = ["La persona decide", "La IA sugiere", "Cada cifra tiene fuente"];
  let n = {};

  Kit.estilo(ID, `
& { background: radial-gradient(ellipse at 70% 40%, #0c1838 0%, #070b18 50%, #05070d 80%); }
& .p-caja { position:absolute; left:150px; top:330px; width:1300px; }
& .p-tit { font:600 132px/1.02 var(--ff-titulo); letter-spacing:-.015em; margin-top:26px; min-height:140px; white-space:nowrap; }
& .p-sub { font:400 44px/1.3 var(--ff-texto); color:var(--tinta-2); margin-top:22px; }
& .p-chips { display:flex; gap:16px; margin-top:56px; }
& .p-chip { padding:12px 28px; border-radius:999px; font:500 30px var(--ff-texto); border:1.5px solid; opacity:0; }
& .p-chip.c0 { color:var(--oro); border-color:rgba(242,193,78,.6); background:rgba(242,193,78,.08); }
& .p-chip.c1 { color:var(--cian); border-color:rgba(79,216,255,.6); background:rgba(79,216,255,.08); }
& .p-chip.c2 { color:var(--ok); border-color:rgba(61,220,151,.6); background:rgba(61,220,151,.08); }
`);

  Kit.escenaPorPasos({
    id: ID, titulo: "Portada", presenta: "Presentador 1",
    notas: [
      "Buenos días. Hoy les queremos mostrar cómo tener el dato a tiempo.",
      "Tres ideas para llevarse: la persona decide, la IA sugiere y cada cifra tiene fuente.",
    ],
    crear(el) {
      const caja = Deck.el("div", { class: "p-caja" }, el);
      n.kicker = Deck.el("div", { class: "kicker" }, caja, "Inteligencia de Negocios · Su empresa");
      n.tit = Deck.el("div", { class: "p-tit" }, caja);
      n.sub = Deck.el("div", { class: "p-sub" }, caja, SUB);
      const chips = Deck.el("div", { class: "p-chips" }, caja);
      n.chips = MENSAJES.map((t, i) => Deck.el("div", { class: "p-chip c" + i }, chips, t));
    },
    // i = -1 (nada), 0 (título), 1 (título + mensajes)
    estado(i) {
      n.kicker.style.opacity = i >= 0 ? 1 : 0;
      n.tit.textContent = i >= 0 ? TITULO : "";
      n.sub.style.opacity = i >= 0 ? 1 : 0;
      n.chips.forEach(c => { c.style.opacity = i >= 1 ? 1 : 0; c.style.transform = "none"; });
    },
    transiciones: [
      k => {
        k.A(n.kicker, [{ opacity: 0, transform: "translateX(-30px)" }, { opacity: 1, transform: "none" }], { duration: 700 });
        const fin = Kit.teclear(k, n.tit, TITULO, 55, 500);
        k.A(n.sub, [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 700, delay: fin + 200 });
        return fin + 1000;
      },
      k => {
        n.chips.forEach((c, i) => k.A(c, [{ opacity: 0, transform: "translateY(18px) scale(.9)" }, { opacity: 1, transform: "none" }],
          { duration: 500, delay: 150 + i * 220, easing: "cubic-bezier(.3,1.4,.5,1)" }));
        return 150 + 3 * 220 + 600;
      },
    ],
  });
})();
