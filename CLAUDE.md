# Claude Code en este repositorio

@AGENTS.md

## Además, para Claude Code
- **Si usted es el coordinador** (la sesión principal con la persona): lance a los agentes especialistas con la herramienta Agent, uno por encargo, en paralelo cuando no dependan entre sí, con el prompt de su rol de `docs/02_roles_y_prompts.md`. Cada uno recibe solo su encargo y sus archivos.
- **Codex desde Claude Code:** si está instalado el plugin de Codex, úselo para la propuesta técnica, la revisión cruzada y el control de calidad final (`/codex:rescue` o el agente `codex:codex-rescue`). Si no, la persona corre `codex` en otra terminal sobre esta misma carpeta: Codex lee `AGENTS.md` solo.
- **Para agentes que construyen a la vez,** use `isolation: "worktree"` si van a tocar muchos archivos, o el reparto estricto de archivos de `trabajo/REPARTO.md` si trabajan en la misma carpeta.
- **Antes de decir que algo está listo:** corra `herramientas/revisar.py`, saque capturas con `herramientas/capturar.py` y **mírelas**.
