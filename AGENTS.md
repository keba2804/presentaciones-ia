# Reglas para agentes (Codex, Claude Code y cualquier otro)

Este repositorio produce **presentaciones animadas en HTML** con varios agentes trabajando en paralelo. Lea esto antes de tocar nada.

## Antes de empezar
1. Lea `trabajo/BRIEF.md` y `trabajo/CONSENSO.md` del proyecto (si existen) y su **encargo**: qué rol tiene y qué archivos son suyos (`trabajo/REPARTO.md`).
2. Lea `docs/03_contrato_de_escena.md` (cómo se escribe una escena) y `docs/04_reglas_de_contenido.md` (qué se puede decir).

## Reglas duras
- **Toque solo sus archivos.** Los comunes (`deck/index.html`, `deck/js/motor.js`, `deck/js/kit.js`, `deck/css/base.css`) son del coordinador. Si necesita un cambio ahí, pídalo en su informe.
- **Nada de internet en la presentación:** ni librerías, ni fuentes, ni imágenes remotas. Web Animations API, CSS, SVG y canvas 2D.
- **Cifras solo reales y con fuente.** Si no hay fuente, se marca como "por verificar" y no va a pantalla. Nunca invente un número para que una escena "se vea bien".
- **Español de Ecuador, sin guiones largos.** Lo técnico (SQL, nombres de tablas, fórmulas) va en las notas del presentador, no en pantalla.
- **Rendimiento:** 60 fps a 1080p en una laptop corriente. En `salir()` se detiene todo (timers, requestAnimationFrame, videos).
- **No borre** trabajo de otro agente ni archivos del usuario. Para cambiar un archivo ajeno, respáldelo primero con el sufijo `.antes-AAAAMMDD`.

## Cómo se escribe una escena
Use `Kit.escenaPorPasos` (ver `deck/escenas/02_captura.js`): `estado(i)` pone el paso al instante y `transiciones[i]` anima y devuelve su duración. El kit fija el estado final correcto: **no llame a estado(i) al final de una transición** usted mismo.

## Cómo se entrega
1. `python herramientas/revisar.py deck` sin problemas.
2. `python herramientas/capturar.py <su-escena>`: mire CADA captura (no basta con que no haya errores).
3. Informe corto en `trabajo/informes/<rol>.md` con la plantilla `plantillas/INFORME_AGENTE.md`: qué quedó, capturas, cifras usadas con su fuente, pendientes y lo que necesita del coordinador.
