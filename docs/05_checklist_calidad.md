# Checklist de calidad (antes de decir "listo")

## Por escena (el especialista)
- [ ] `python herramientas/revisar.py deck` sin problemas.
- [ ] Capturas de cada paso con `herramientas/capturar.py <id>` y **miradas una por una**.
- [ ] Ningún texto se tapa, se corta o se sale del marco. Las leyendas no tapan la cifra clave.
- [ ] Hacia atrás cada paso queda igual que hacia adelante. Saltar con `#id.paso` también.
- [ ] Clic rápido en medio de una animación no deja nada a medias.
- [ ] Cada paso tiene su nota para el presentador.
- [ ] Cada cifra tiene fuente, y el informe dice cuál.
- [ ] En `salir()` se detiene todo (no queda ninguna animación corriendo en la consola de rendimiento).

## De la presentación (control de calidad)
- [ ] Orden y duración según `trabajo/CONSENSO.md`; la versión corta está identificada.
- [ ] Recorrido completo adelante y atrás sin errores de consola ni archivos faltantes.
- [ ] Coherencia: mismos colores con el mismo significado, mismo estilo de títulos, mismas cifras en todas las escenas.
- [ ] 60 fps en las escenas pesadas (en la laptop real).
- [ ] Videos de respaldo se reproducen.

## Entrega
- [ ] `herramientas/empaquetar.py` y prueba del zip **descomprimido en otra carpeta**.
- [ ] Ensayo en la laptop y proyector reales, sin red, con clicker. Copia en USB.
- [ ] Compartido por OneDrive o Teams (no por servicios externos si tiene datos de la empresa).
