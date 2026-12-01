"""Capturas de revisión a 1920x1080 (Edge), una por paso, con la transición ya terminada.

Uso:  python herramientas/capturar.py [escena] [--espera SEGUNDOS] [--deck RUTA]
      python herramientas/capturar.py              -> todas las escenas, todos los pasos
      python herramientas/capturar.py captura      -> solo la escena "captura"
Las imágenes quedan en capturas_revision/<escena>_pasoN.png (carpeta ignorada por git).
Cada paso se alcanza DESDE EL ANTERIOR con la tecla →, así se ve el estado real al que llega la animación.
"""
import argparse
import pathlib
import sys

from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8")
ap = argparse.ArgumentParser()
ap.add_argument("escena", nargs="?")
ap.add_argument("--espera", type=float, default=6.0, help="segundos tras cada tecla (subir si hay animaciones largas)")
ap.add_argument("--deck", default="deck")
a = ap.parse_args()
DECK = pathlib.Path(a.deck).resolve()
OUT = DECK.parent / "capturas_revision"
OUT.mkdir(exist_ok=True)

with sync_playwright() as p:
    nav = p.chromium.launch(channel="msedge", headless=True)
    pg = nav.new_page(viewport={"width": 1920, "height": 1080}); errores = []
    pg.on("pageerror", lambda e: errores.append(str(e)))
    pg.on("console", lambda m: errores.append(m.text) if m.type == "error" else None)
    pg.goto((DECK / "index.html").as_uri()); pg.wait_for_timeout(1200)
    for e in pg.evaluate("Deck.escenas"):
        if a.escena and e["id"] != a.escena:
            continue
        pg.evaluate("(id) => Deck.ir(id, 0)", e["id"]); pg.wait_for_timeout(int(a.espera * 1000))
        for paso in range(e["pasos"]):
            if paso:
                pg.keyboard.press("ArrowRight"); pg.wait_for_timeout(int(a.espera * 1000))
            ruta = OUT / ("%s_paso%d.png" % (e["id"], paso))
            pg.screenshot(path=str(ruta)); print(ruta)
    nav.close()
print("consola:", errores or "limpia")
