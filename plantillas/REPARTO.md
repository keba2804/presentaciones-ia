# Reparto: <nombre de la presentación>

Plan: `trabajo/CONSENSO.md`. Duración objetivo: <N> min. Entrega de escenas: <fecha y hora>. Control de calidad: <hora>.

## Reglas para todos
Ver `AGENTS.md`. Además:
- <regla propia del proyecto, ej. "frase de apertura literal: ...">
- <cifras permitidas: solo las de la tabla del consenso>

## Especialistas (cada uno toca SOLO sus archivos)
| Agente | Modelo | Especialidad | Archivos | Escenas |
|---|---|---|---|---|
| Coordinador | Claude (sesión principal) | integración | `deck/index.html`, `deck/js/*`, `deck/css/base.css` | todas |
| <nombre> | Claude | <ej. tipografía cinética y números> | `deck/escenas/01_cifra.js` | 1 |
| <nombre> | Codex | <ej. datos reales> | `deck/datos/<archivo>.js`, `herramientas/generar_<x>.py` | (datos de 3 y 5) |
| Control de calidad | Codex | revisión final | solo informe | todas |

## Contratos entre agentes
<Formato de los archivos que uno produce y otro consume. Ejemplo:>
```js
window.DATOS = { generado: "AAAA-MM-DD", fuente: "...", valores: [ ... ] };   // mientras no exista: null, y la escena avisa
```

## Entrega de cada especialista
Escena con `Kit.escenaPorPasos`, capturas en `capturas_revision/<id>_pasoN.png` y `trabajo/informes/<rol>.md`.
