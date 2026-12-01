"""Arma el .zip para compartir: solo lo que el deck usa, más un LEEME con instrucciones.

Uso:  python herramientas/empaquetar.py "Nombre de la presentación" [--deck deck] [--salida dist]
Deja fuera: capturas de revisión, respaldos (*.antes-*), borradores (_*.js) y archivos de assets que ninguna escena
nombra (los lista para que confirme que de verdad sobran). Después de empaquetar, pruebe el zip descomprimido con
herramientas/revisar.py sobre la carpeta extraída.
"""
import argparse
import pathlib
import re
import sys
import unicodedata
import zipfile

sys.stdout.reconfigure(encoding="utf-8")
ap = argparse.ArgumentParser()
ap.add_argument("nombre")
ap.add_argument("--deck", default="deck")
ap.add_argument("--salida", default="dist")
ap.add_argument("--incluir-todo", action="store_true", help="no quitar assets sin referencia")
a = ap.parse_args()
DECK = pathlib.Path(a.deck).resolve()
sin_tildes = unicodedata.normalize("NFKD", a.nombre).encode("ascii", "ignore").decode()
slug = re.sub(r"[^A-Za-z0-9]+", "_", sin_tildes).strip("_")
SALIDA = pathlib.Path(a.salida).resolve(); SALIDA.mkdir(exist_ok=True)
ZIP = SALIDA / (slug + ".zip")

codigo = "\n".join(f.read_text(encoding="utf-8", errors="ignore") for f in DECK.rglob("*")
                   if f.is_file() and f.suffix in (".js", ".html", ".css"))
LEEME = f"""{a.nombre}

CÓMO ABRIRLA
1. Descomprima el .zip completo (clic derecho > Extraer todo). No la abra desde dentro del .zip.
2. Entre a la carpeta y haga doble clic en index.html. Se abre en Edge o Chrome, sin internet.

TECLAS
  Flecha derecha o Espacio : avanzar        F : pantalla completa
  Flecha izquierda         : retroceder     P : notas del presentador

Uso interno: puede contener cifras de la empresa. No reenviar fuera de ella.
"""
sin_uso, n = [], 0
with zipfile.ZipFile(ZIP, "w", zipfile.ZIP_DEFLATED) as z:
    z.writestr(slug + "/LEEME.txt", LEEME.replace("\n", "\r\n"))
    for f in sorted(DECK.rglob("*")):
        if not f.is_file():
            continue
        rel = f.relative_to(DECK)
        if ".antes-" in f.name or f.name.startswith("_") or "capturas_revision" in rel.parts:
            continue
        if rel.parts[0] == "assets" and not a.incluir_todo and f.name not in codigo:
            sin_uso.append(rel.as_posix()); continue
        z.write(f, slug + "/" + rel.as_posix()); n += 1
print("%d archivos -> %s (%.1f MB)" % (n, ZIP, ZIP.stat().st_size / 1e6))
if sin_uso:
    print("Quedaron fuera por no estar nombrados en el código (use --incluir-todo si alguno se arma con variables):")
    for s in sin_uso:
        print("  ", s)
if ZIP.stat().st_size > 20e6:
    print("Pesa más de 20 MB: compártalo por OneDrive o Teams, no por correo.")
