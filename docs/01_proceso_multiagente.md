# Proceso multiagente

Cómo se hizo una presentación real para un comité de gerentes en dos días, convertido en método.

## Quiénes participan

| Rol | Quién | Qué hace |
|---|---|---|
| **Responsable** | La persona que presenta | Da el encargo, aprueba el consenso, ve las capturas y decide. Es la única que decide qué se dice. |
| **Coordinador** | La sesión principal de Claude Code, con el responsable | Arma el brief, lanza a los agentes, une resultados, mantiene los archivos comunes y verifica. |
| **Propositores** | 2 o 3 agentes, al menos uno de otro modelo (Codex) | Proponen por separado y luego se revisan entre sí. |
| **Especialistas** | Un agente por parte del trabajo | Construyen su escena o su pieza y solo tocan sus archivos. |
| **Control de calidad** | Un agente del modelo que NO construyó (Codex si construyó Claude) | Revisa todo al final: integración, consola, rendimiento, cifras y estilo. |

Usar **dos modelos distintos** no es adorno: cada uno ve errores que el otro no ve. En la presentación original, Codex recortó el alcance a lo que cabía en el tiempo y exigió conciliar cada cifra; Claude aportó la narrativa y lo visual.

## Fases

### 0. Brief (coordinador, 30 min)
Junte en `trabajo/BRIEF.md` (plantilla en `plantillas/BRIEF.md`):
- lo que pidieron, idealmente la **transcripción** de la reunión o del audio, que es la fuente principal;
- el público, la duración y quién presenta qué;
- el material disponible (imágenes, personaje, capturas, presentaciones previas);
- las **cifras reales con su fuente**, y las que no tienen fuente marcadas como tales;
- las restricciones de estilo y de confidencialidad.

**Punto de control:** el responsable lee el brief y corrige. Un brief malo multiplica el error por cada agente.

### 1. Propuestas en paralelo (3 agentes a la vez, 30 a 60 min)
Cada propositor lee el brief y escribe `trabajo/propuestas/<rol>.md` **sin ver a los demás**:
- **Narrativa** (Claude): tesis, mensajes para llevarse, orden, tiempos y qué dice cada presentador.
- **Visual** (Claude): hilo visual, código de colores, cómo se ve cada escena y qué es animación y qué es captura real.
- **Técnica y riesgos** (Codex): esfuerzo real, qué cabe en el tiempo, rendimiento, plan B por escena y verificación de cifras.

### 2. Revisión cruzada (los mismos 3, 20 min)
Cada uno lee las otras dos propuestas y escribe `trabajo/revisiones/<rol>.md`: en qué coincide, en qué no y **qué cambia de su propia propuesta**.

### 3. Consenso (coordinador, 20 min)
El coordinador une todo en `trabajo/CONSENSO.md`:
- tesis y 3 mensajes;
- hilo visual;
- **orden de escenas** (número, escena, quién presenta, duración, cómo se ve);
- versión corta;
- decisiones cerradas;
- cifras permitidas;
- esfuerzo, corte y deseables.

**Punto de control:** el responsable aprueba el consenso. Desde aquí no se discute el qué, solo el cómo.

### 4. Reparto (coordinador, 15 min)
`trabajo/REPARTO.md`, con la plantilla `plantillas/REPARTO.md`:
- un especialista por parte, con **especialidad**, **archivos que son suyos** y **escenas**;
- las reglas comunes;
- los contratos entre agentes, por ejemplo el formato de un archivo de datos que produce uno y consume otro.

Regla de oro: **dos agentes nunca escriben el mismo archivo.**

### 5. Construcción en paralelo (especialistas, horas)
- **Cómo se lanzan:** el coordinador lanza a todos los especialistas a la vez, cada uno con su prompt de `docs/02_roles_y_prompts.md`.
- **Qué entrega cada uno:**
  - su escena con `Kit.escenaPorPasos`;
  - capturas de cada paso en `capturas_revision/`;
  - su informe en `trabajo/informes/<rol>.md`.
- **Mientras tanto,** el coordinador:
  - agrega las escenas a `index.html`;
  - consigue las capturas reales que hagan falta (de la herramienta verdadera, no inventadas);
  - responde los pedidos de cambio a los archivos comunes.

### 6. Control de calidad (el otro modelo, 30 min)
Con el prompt de QA de `docs/02_roles_y_prompts.md`, revisa:
- **integración:** todas las escenas en orden, adelante y atrás;
- **consola** limpia y **rendimiento**;
- **cifras:** cada una contra su fuente;
- **estilo y coherencia** entre escenas;
- **notas** del presentador completas.

Entrega una lista priorizada. El coordinador arregla o reparte los arreglos.

### 7. Revisión con el responsable y ensayo
- **Revisión de capturas:** el responsable ve todas las capturas, o el deck completo, y pide ajustes concretos, por ejemplo "en esta slide debería verse el tablero real".
- **Cada ajuste:** el coordinador primero propone ("reviso dónde es y te propongo"), luego hace el cambio, saca capturas y las mira antes de decir que está listo.
- **Ensayo:** en la laptop y el proyector reales, con clicker y sin red. Lleve una copia en USB.

### 8. Entrega
- `python herramientas/revisar.py deck` sin problemas;
- `python herramientas/empaquetar.py "Nombre"`;
- se prueba el zip descomprimido en otra carpeta;
- se comparte por OneDrive o Teams.

## Tiempos de referencia (presentación de 20 min, 14 escenas)
- Brief, propuestas, revisión y consenso: medio día.
- Construcción en paralelo: un día con 7 especialistas.
- Control de calidad, ajustes y ensayo: medio día.

Fije un **corte**: si a cierta hora una escena difícil no está, se reemplaza por su versión simple (el consenso la define de antemano).
