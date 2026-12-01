/* Motor de presentaciones animadas (escenario fijo de 1920x1080 que se escala a la ventana).
   NO SE EDITA por escena: si una escena necesita algo del motor, se pide al coordinador
   (ver docs/03_contrato_de_escena.md).

   Una escena = un archivo escenas/NN_nombre.js que se registra con Deck.escena({...}).
   Solo la escena activa está visible; las demás quedan con display:none y deben detener todo en salir().

     Deck.escena({
       id: "cifra",                   // único, sin espacios (se usa en el hash: #cifra.2)
       titulo: "La cifra",            // para el HUD
       presenta: "Ana",               // quién la dice
       pasos: 3,                      // cuántos clics tiene (mínimo 1)
       pesada: false,                 // true = se crea por adelantado mientras se ve la escena anterior
       notas: ["qué decir en el paso 0", "paso 1", ...],
       crear(el) {},                  // una vez, la primera vez; el = <section> de 1920x1080
       entrar(paso, haciaAtras) {},   // al llegar (paso 0, o el último si se viene hacia atrás)
       paso(i, haciaAtras) {},        // al avanzar o retroceder dentro de la escena
       salir() {}                     // al irse: parar requestAnimationFrame, timers, videos
     });

   Teclas: → ↓ Espacio Enter PageDown = siguiente · ← ↑ PageUp = anterior · F = pantalla completa ·
           P = HUD con escena, paso y notas · Inicio/Fin · el hash #escena.paso salta (ej. #cifra.2 o #3.0). */
(function () {
  const W = 1920, H = 1080;
  const escenas = [];
  const escenario = document.getElementById("escenario");
  const hud = document.getElementById("hud");
  let actual = -1, pasoActual = 0;

  // Las escenas marcadas pesada:true se crean en un rato libre ANTES de llegar a ellas (evita el tirón del primer clic).
  let precarga = 0;
  function prepararSiguiente(n) {
    if (!window.requestIdleCallback) return;
    if (precarga) cancelIdleCallback(precarga);
    precarga = 0;
    const e = escenas[n + 1];
    if (!e || e._creada || !e.pesada) return;
    const preparar = plazo => {
      precarga = 0;
      if (actual !== n || e._creada) return;
      if (plazo.timeRemaining() < 8) { precarga = requestIdleCallback(preparar); return; }
      seccion(e);
    };
    precarga = requestIdleCallback(preparar, { timeout: 4000 });
  }

  function escalar() {
    const s = Math.min(innerWidth / W, innerHeight / H);
    escenario.style.transform = `translate(${(innerWidth - W * s) / 2}px, ${(innerHeight - H * s) / 2}px) scale(${s})`;
  }

  function seccion(e) {
    if (!e._el) {
      e._el = document.createElement("section");
      e._el.className = "escena";
      e._el.dataset.id = e.id;
      escenario.appendChild(e._el);
    }
    if (!e._creada) {
      e._creada = true;
      // montada pero invisible mientras se crea: así las medidas (getBoundingClientRect, anchos) salen bien
      e._el.classList.add("creando");
      try { e.crear && e.crear(e._el); } catch (err) { console.error("crear", e.id, err); }
      e._el.classList.remove("creando");
    }
    return e._el;
  }

  function pintarHud() {
    const e = escenas[actual]; if (!e) return;
    const nota = (e.notas && e.notas[pasoActual]) || "";
    hud.innerHTML = `<b>${actual}. ${e.titulo || e.id}</b> · ${e.presenta || ""} · paso ${pasoActual + 1}/${e.pasos || 1}` +
      (nota ? `<div class="hud-nota">${nota}</div>` : "");
    history.replaceState(null, "", `#${e.id}.${pasoActual}`);
  }

  function ir(n, paso, haciaAtras) {
    n = Math.max(0, Math.min(escenas.length - 1, n));
    const e = escenas[n];
    const total = Math.max(1, e.pasos || 1);
    paso = paso === "ultimo" ? total - 1 : Math.max(0, Math.min(total - 1, paso || 0));
    if (n !== actual) {
      const prev = escenas[actual];
      if (prev) { try { prev.salir && prev.salir(); } catch (err) { console.error("salir", prev.id, err); } prev._el.classList.remove("activa"); }
      const el = seccion(e);
      el.classList.add("activa");
      actual = n; pasoActual = paso;
      try { e.entrar && e.entrar(paso, !!haciaAtras); } catch (err) { console.error("entrar", e.id, err); }
      prepararSiguiente(n);
    } else if (paso !== pasoActual) {
      pasoActual = paso;
      try { e.paso && e.paso(paso, !!haciaAtras); } catch (err) { console.error("paso", e.id, err); }
    }
    pintarHud();
  }

  function siguiente() {
    const e = escenas[actual];
    if (pasoActual < Math.max(1, e.pasos || 1) - 1) ir(actual, pasoActual + 1, false);
    else if (actual < escenas.length - 1) ir(actual + 1, 0, false);
  }
  function anterior() {
    if (pasoActual > 0) ir(actual, pasoActual - 1, true);
    else if (actual > 0) ir(actual - 1, "ultimo", true);
  }

  function desdeHash() {
    let h = location.hash.slice(1);
    try { h = decodeURIComponent(h); } catch (_) { return false; }   // un marcador dañado no rompe la apertura
    const m = h.match(/^([\w-]+)(?:\.(\d+))?$/);
    if (!m) return false;
    const n = /^\d+$/.test(m[1]) ? +m[1] : escenas.findIndex(e => e.id === m[1]);
    if (n < 0 || n >= escenas.length) return false;
    ir(n, +(m[2] || 0));
    return true;
  }

  addEventListener("keydown", ev => {
    if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(ev.key)) { ev.preventDefault(); siguiente(); }
    else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(ev.key)) { ev.preventDefault(); anterior(); }
    else if (ev.key === "Home") ir(0, 0);
    else if (ev.key === "End") ir(escenas.length - 1, 0);
    else if (ev.key === "f" || ev.key === "F") { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
    else if (ev.key === "p" || ev.key === "P") hud.classList.toggle("visible");
  });
  addEventListener("resize", escalar);
  addEventListener("hashchange", desdeHash);

  window.Deck = {
    W, H,
    escena(def) {
      if (escenas.some(e => e.id === def.id)) console.error("escena repetida", def.id);
      escenas.push(def);
    },
    iniciar() { escalar(); if (!desdeHash()) ir(0, 0); },
    get actual() { return escenas[actual]; },
    get escenas() { return escenas.map(e => ({ id: e.id, titulo: e.titulo, pasos: e.pasos || 1, presenta: e.presenta })); },
    ir: (id, paso) => ir(typeof id === "number" ? id : escenas.findIndex(e => e.id === id), paso || 0),
    // utilidades comunes
    el(tag, attrs, padre, html) {
      const n = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs || {})) { if (k === "class") n.className = v; else if (k === "style") n.style.cssText = v; else n.setAttribute(k, v); }
      if (html !== undefined) n.innerHTML = html;
      if (padre) padre.appendChild(n);
      return n;
    },
    esperar: ms => new Promise(r => setTimeout(r, ms)),
    // Anima con la Web Animations API y devuelve una promesa (sin librerías externas)
    animar(nodo, frames, opciones) { const a = nodo.animate(frames, Object.assign({ duration: 600, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" }, opciones)); return a.finished.catch(() => {}); },
  };
})();
