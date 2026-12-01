"""Revisión automática del deck: recorre TODOS los pasos con el teclado (como el presentador) y también hacia atrás.

Reporta: errores de consola, archivos que no cargan, escenas sin notas, pasos que no avanzan y el tiempo total.
Uso:  python herramientas/revisar.py [ruta/al/deck]        (por defecto ./deck)
Sale con código 1 si encuentra problemas: úselo antes de entregar (docs/05_checklist_calidad.md).
"""
import pathlib
import sys

from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8")
DECK = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "deck").resolve()
URL = (DECK / "index.html").as_uri()
PAUSA_MS = 900          # entre teclas: suficiente para que arranque cada transición


def main() -> int:
    problemas = []
    with sync_playwright() as p:
        nav = p.chromium.launch(channel="msedge", headless=True)
        pg = nav.new_page(viewport={"width": 1920, "height": 1080})
        consola, fallas = [], []
        pg.on("pageerror", lambda e: consola.append("pageerror: %s" % e))
        pg.on("console", lambda m: consola.append("%s: %s" % (m.type, m.text)) if m.type in ("error", "warning") else None)
        pg.on("requestfailed", lambda r: fallas.append(r.url) if not r.url.endswith((".webm", ".mp4")) else None)
        pg.goto(URL); pg.wait_for_timeout(1500)
        escenas = pg.evaluate("Deck.escenas")
        total = sum(e["pasos"] for e in escenas)
        print("Escenas: %d · pasos: %d" % (len(escenas), total))
        for e in escenas:
            print("  %-14s %-28s %d pasos · %s" % (e["id"], (e["titulo"] or "")[:28], e["pasos"], e["presenta"] or "sin presentador"))
        # hacia adelante
        vistos = [pg.evaluate("location.hash")]
        for _ in range(total + 2):
            pg.keyboard.press("ArrowRight"); pg.wait_for_timeout(PAUSA_MS)
            h = pg.evaluate("location.hash")
            if h == vistos[-1]:
                break
            vistos.append(h)
        if len(vistos) != total:
            problemas.append("hacia adelante se recorrieron %d de %d pasos" % (len(vistos), total))
        # hacia atrás
        for _ in range(total + 2):
            pg.keyboard.press("ArrowLeft"); pg.wait_for_timeout(250)
        if pg.evaluate("location.hash") != vistos[0]:
            problemas.append("hacia atrás no volvió al inicio")
        # notas: cada escena debe tener una nota por paso
        faltan = pg.evaluate("""() => { const malas = [];
            for (const id of Deck.escenas.map(e => e.id)) { Deck.ir(id, 0); const e = Deck.actual;
              const n = (e.notas || []).filter(Boolean).length; if (n < (e.pasos || 1)) malas.push(id + ' (' + n + '/' + (e.pasos || 1) + ')'); }
            return malas; }""")
        if faltan:
            problemas.append("escenas con notas incompletas: " + ", ".join(faltan))
        if consola:
            problemas.append("consola: " + " | ".join(sorted(set(consola))[:8]))
        if fallas:
            problemas.append("archivos que no cargan: " + ", ".join(sorted(set(f.split("/deck/")[-1] for f in fallas))))
        nav.close()
    print("\nRecorridos %d pasos." % len(vistos))
    if problemas:
        print("PROBLEMAS:"); [print("  -", x) for x in problemas]
        return 1
    print("Sin problemas.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
