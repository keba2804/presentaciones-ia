/* Escena 2 · Captura con recorrido. EJEMPLO de la plantilla (patrón de "mostrar una pantalla real y recorrerla").
   Paso 0: la captura entera en un marco de navegador. Pasos 1..N: la cámara se acerca a una zona, un recuadro
   la marca y una leyenda dice qué mirar.
   Para usar su captura: cambie IMG (y su tamaño) y las ZONAS, que van en FRACCIONES de la imagen (0 a 1).
   Lecciones incluidas (docs/06_lecciones.md):
     - la leyenda va abajo por defecto; ponga arriba:true si tapa la cifra clave de esa zona;
     - la cámara no sale de la imagen: una zona pegada al borde se ve con margen hacia adentro;
     - una zona MUY ancha no acerca nada (la escala la manda el lado más largo): achíquela. */
(function () {
  "use strict";
  const ID = "captura";
  const IMG = { src: "assets/ejemplo/tablero.svg", w: 1600, h: 1000 };
  const URL = "herramienta.empresa.com";
  const ZONAS = [
    null, // paso 0: entera
    { x: .02, y: .1, w: .5, h: .22, foco: { x: .025, y: .11, w: .219, h: .2 }, texto: "Venta total · +5,4 % (dato de ejemplo)" },
    { x: .02, y: .34, w: .47, h: .63, foco: { x: .175, y: .69, w: .17, h: .175 }, texto: "Cumplimiento del presupuesto · 96,5 %" },
    { x: .5, y: .34, w: .48, h: .63, foco: { x: .83, y: .47, w: .05, h: .43 }, texto: "El sábado fue el mejor día", lado: "izq" },
  ];
  // Leyenda: abajo y al centro por defecto; arriba:true la sube; lado:"izq" | "der" la corre (para no tapar lo importante).
  const LEYENDA0 = "Así se ve hoy la herramienta (datos de ejemplo)";
  const MAX_ZOOM = 3;
  // marco: barra de 44 px + vista con la proporción de la imagen, centrado
  const BARRA = 44, VISTA_H = 816, VISTA_W = Math.round(VISTA_H * IMG.w / IMG.h);
  const MARCO = { x: Math.round((1920 - VISTA_W) / 2), y: 190 };
  let n = {};

  Kit.estilo(ID, `
& { background: radial-gradient(1200px 700px at 70% 30%, #0c1630 0%, var(--fondo) 70%); }
& .k-cab { position:absolute; left:${MARCO.x}px; top:58px; }
& .k-tit { font:600 60px var(--ff-titulo); margin-top:10px; }
& .k-marco { position:absolute; left:${MARCO.x}px; top:${MARCO.y}px; width:${VISTA_W}px; height:${VISTA_H + BARRA}px; border-radius:18px; overflow:hidden;
  background:#0b1226; border:1px solid #22305a; box-shadow:0 30px 80px rgba(0,0,0,.5); }
& .k-barra { height:${BARRA}px; display:flex; align-items:center; gap:8px; padding:0 18px; background:#111a33; }
& .k-barra i { width:12px; height:12px; border-radius:50%; background:#2a3657; }
& .k-url { margin-left:18px; padding:4px 16px; border-radius:999px; background:#0b1226; color:var(--tinta-2); font:500 15px var(--ff-texto); }
& .k-vista { position:relative; width:${VISTA_W}px; height:${VISTA_H}px; overflow:hidden; }
& .k-lienzo { position:absolute; left:0; top:0; width:100%; height:100%; transform-origin:0 0; }
& .k-lienzo img { width:100%; height:100%; display:block; }
& .k-foco { position:absolute; border:4px solid var(--cian); border-radius:14px; box-shadow:0 0 0 3px rgba(79,216,255,.25), 0 0 30px rgba(79,216,255,.5); opacity:0; }
& .k-leyp { position:absolute; left:0; right:0; bottom:26px; padding:0 24px; display:flex; justify-content:center; pointer-events:none; }
& .k-leyp.arriba { top:22px; bottom:auto; }
& .k-leyp.izq { justify-content:flex-start; }
& .k-leyp.der { justify-content:flex-end; }
& .k-ley { padding:12px 26px; border-radius:999px; white-space:nowrap;
  background:rgba(5,7,13,.88); border:1px solid #2a3a66; font:600 30px var(--ff-texto); color:var(--tinta); }
& .k-ley b { display:inline-block; width:12px; height:12px; border-radius:50%; background:var(--cian); margin-right:14px; vertical-align:middle; }
`);

  function camara(z) {
    if (!z) return "translate(0px,0px) scale(1)";
    const W = VISTA_W, H = VISTA_H;
    const s = Math.min(MAX_ZOOM, Math.max(1, Math.min(1 / z.w, 1 / z.h) * .94));
    let tx = W / 2 - (z.x + z.w / 2) * W * s, ty = H / 2 - (z.y + z.h / 2) * H * s;
    tx = Math.min(0, Math.max(W - W * s, tx)); ty = Math.min(0, Math.max(H - H * s, ty));
    return `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${s.toFixed(4)})`;
  }
  function ponerFoco(z) {
    const f = z && z.foco;
    n.foco.style.opacity = f ? 1 : 0;
    if (f) Object.assign(n.foco.style, { left: f.x * 100 + "%", top: f.y * 100 + "%", width: f.w * 100 + "%", height: f.h * 100 + "%" });
  }
  function ponerLeyenda(i) {
    const z = ZONAS[i];
    n.ley.innerHTML = "<b></b>" + (z ? z.texto : LEYENDA0);
    n.leyp.classList.toggle("arriba", !!(z && z.arriba));
    n.leyp.classList.toggle("izq", !!(z && z.lado === "izq"));
    n.leyp.classList.toggle("der", !!(z && z.lado === "der"));
  }

  Kit.escenaPorPasos({
    id: ID, titulo: "Una pantalla real", presenta: "Presentador 2",
    notas: ["Esta es la pantalla que todos conocen.", "Primero, la venta total.", "El cumplimiento del presupuesto.", "Y el mejor día de la semana."],
    crear(el) {
      const cab = Deck.el("div", { class: "k-cab" }, el, `<div class="kicker">En acción</div>`);
      n.tit = Deck.el("div", { class: "k-tit titulo" }, cab, "Lo que ya conocen, recorrido paso a paso");
      const m = n.marco = Deck.el("div", { class: "k-marco" }, el);
      Deck.el("div", { class: "k-barra" }, m, `<i></i><i></i><i></i><span class="k-url">${URL}</span>`);
      const v = Deck.el("div", { class: "k-vista" }, m);
      n.lienzo = Deck.el("div", { class: "k-lienzo" }, v);
      Deck.el("img", { src: IMG.src, alt: "", draggable: "false" }, n.lienzo);
      n.foco = Deck.el("div", { class: "k-foco" }, n.lienzo);
      n.leyp = Deck.el("div", { class: "k-leyp" }, v);
      n.ley = Deck.el("div", { class: "k-ley" }, n.leyp);
    },
    estado(i) {
      n.marco.style.opacity = i >= 0 ? 1 : 0;
      n.lienzo.style.transform = camara(ZONAS[Math.max(0, i)]);
      ponerFoco(i >= 1 ? ZONAS[i] : null);
      ponerLeyenda(Math.max(0, i));
      n.ley.style.opacity = i >= 0 ? 1 : 0;
    },
    transiciones: ZONAS.map((z, i) => k => {
      if (i === 0) {
        k.A(n.marco, [{ opacity: 0, transform: "translateY(40px) scale(.98)" }, { opacity: 1, transform: "none" }], { duration: 800 });
        k.A(n.ley, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 700 });
        return 1300;
      }
      const desde = camara(ZONAS[i - 1]), hasta = camara(z);
      k.A(n.ley, [{ opacity: 1 }, { opacity: 0 }], { duration: 250 });
      k.T(() => { ponerLeyenda(i); }, 260);
      k.A(n.ley, [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 450, delay: 300 });
      k.A(n.lienzo, [{ transform: desde }, { transform: hasta }], { duration: 1300, easing: "cubic-bezier(.65,0,.35,1)" });
      k.T(() => ponerFoco(z), 1200);
      if (z.foco) k.A(n.foco, [{ opacity: 0, transform: "scale(1.04)" }, { opacity: 1, transform: "none" }], { duration: 450, delay: 1200 });
      return 1800;
    }),
  });
})();
