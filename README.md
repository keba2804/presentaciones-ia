# presentaciones-ia

Plantilla y estándar para hacer **presentaciones animadas con varios agentes de IA trabajando a la vez** (Claude Code y Codex).

Nació de una presentación real, hecha en dos días con siete agentes en paralelo. Esto no es esa presentación: es el **método** y las **piezas reutilizables** para hacer otras parecidas, con calidad pareja y sin depender de una persona.

## Qué trae

| Carpeta | Qué es |
|---|---|
| `deck/` | Plantilla que funciona: abra `deck/index.html` con doble clic. Motor de escenas de 1920x1080, kit de animación y 4 escenas de ejemplo (portada, cifra héroe, captura con recorrido y cierre). Sin internet, sin librerías externas. |
| `docs/` | El estándar: proceso multiagente por fases, roles y prompts, contrato de escena, reglas de contenido, checklist de calidad y lecciones aprendidas. |
| `plantillas/` | Documentos para llenar en cada proyecto: brief, propuesta, revisión, consenso, reparto e informe de agente. |
| `herramientas/` | `revisar.py` (recorre todos los pasos y busca errores), `capturar.py` (una captura por paso) y `empaquetar.py` (el .zip para compartir). |
| `trabajo/` | Donde los agentes dejan propuestas, revisiones e informes de un proyecto. |
| `AGENTS.md` / `CLAUDE.md` | Reglas que leen solos Codex y Claude Code al trabajar en el repositorio. |

## Inicio rápido (una presentación nueva)

1. **Copie el repositorio** con el nombre de su presentación: `git clone <url> mi-presentacion` (o copie la carpeta).
2. **Escriba el brief** (`plantillas/BRIEF.md` -> `trabajo/BRIEF.md`) con lo que le pidieron. Si hay una grabación o reunión, pegue la transcripción: es la fuente principal.
3. **Siga las fases** de `docs/01_proceso_multiagente.md`: propuestas en paralelo, revisión cruzada, consenso, reparto, construcción en paralelo, control de calidad y ensayo. Los prompts de cada rol están en `docs/02_roles_y_prompts.md`.
4. **Revise** antes de entregar:
   ```
   pip install -r herramientas/requirements.txt
   python herramientas/revisar.py deck
   python herramientas/capturar.py
   ```
5. **Empaquete:** `python herramientas/empaquetar.py "Nombre de la presentación"` deja el zip en `dist/`. Compártalo por OneDrive o Teams (más de 20 MB no pasa por correo).

## Las tres ideas del estándar

1. **Cada agente es especialista en una parte y solo toca sus archivos.** Así varios trabajan a la vez sin pisarse. El coordinador (una persona con su agente principal) es el único que toca `index.html`, `motor.js`, `kit.js` y `base.css`.
2. **Dos modelos distintos se revisan entre sí.** Claude propone y construye; Codex propone por su lado, revisa y hace el control de calidad final (o al revés). Las propuestas independientes y la revisión cruzada encuentran lo que uno solo no ve.
3. **Nada se da por bueno sin verlo.** Cada escena se entrega con capturas por paso, consola limpia y cifras con fuente. La herramienta `revisar.py` recorre todo como el presentador.

## Requisitos

- Edge o Chrome (la presentación) y Python 3.11+ con Playwright (las herramientas de revisión).
- Claude Code y, opcionalmente, Codex CLI (o el plugin de Codex dentro de Claude Code).

## Licencia

[MIT](LICENSE): úselo, cópielo, modifíquelo y compártalo libremente, también con fines comerciales. Solo mantenga el aviso de autoría y la licencia en las copias del código.
