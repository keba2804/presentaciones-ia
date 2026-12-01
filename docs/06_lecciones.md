# Lecciones aprendidas

De la presentación original para un comité de gerentes (noviembre de 2026). Agregue las suyas al final, con fecha.

## Proceso
- **Propuestas separadas y luego revisión cruzada.** Las tres propuestas, una de ellas de Codex, chocaron en duración y alcance. La revisión cruzada lo resolvió en una ronda. Una sola propuesta habría pasado de largo que no cabía en el tiempo.
- **El brief con la transcripción del pedido es lo más valioso.** Los agentes que lo leyeron completo acertaron el tono; las ideas sueltas se pierden.
- **Un especialista por parte, con archivos exclusivos.** Siete agentes trabajaron a la vez sin pisarse. El único cuello de botella fueron los archivos comunes, y por eso esos los toca solo el coordinador.
- **Antes de cambiar, proponer.** Ante un pedido del responsable ("cambiemos esa slide"), conviene primero ubicar el lugar exacto, mostrar cómo está y proponer. Evita rehacer.

## Técnicas
- **Al insertar un paso, revisar los finales de transición.** Al agregar un paso nuevo entre dos existentes, la transición siguiente terminaba fijando `estado(2)` (que pasó a ser el paso nuevo) y la pantalla "volvía atrás" sola. `Kit.escenaPorPasos` evita esto porque el kit fija el estado final, no la escena.
- **Probar con el teclado, como el presentador.** Saltar con `#id.paso` muestra el estado final, pero no prueba las transiciones. `revisar.py` y `capturar.py` avanzan con →.
- **Leyendas que tapan la cifra.** En un recorrido, la leyenda de abajo tapaba la cifra principal del velocímetro. Se pasó arriba, o se movió a un lado (`arriba`, `lado`).
- **La cámara no sale de la imagen.** Una zona pegada al borde se ve con margen hacia adentro y puede dejar ver el título de al lado a medias. Para sacarlo de cuadro, acerque más (zona más chica).
- **Una zona muy ancha no acerca.** La escala la manda el lado más largo; achique la zona para que haya zoom.
- **Capturas del mismo mes que lo que se compara.** Poner el reporte oficial de un mes al lado de la herramienta mostrando otro mes no permite comparar. Se rehízo la captura con el mismo mes y las cifras coincidieron una por una.
- **Las cifras "del día" caducan.** "Ayer vendimos X" solo vale el día de la presentación. Anote la fecha de corte en el código y en las notas.
- **El zip se prueba descomprimido.** Abrir desde dentro del zip no funciona; poner esa instrucción primero en el LEEME.
- **Sacar lo que no se usa antes de empaquetar.** El paquete bajó a menos de un tercio quitando capturas de revisión, respaldos y videos viejos.

## Datos
- **Mismo alcance en las dos consultas de un cumplimiento.** Dividir la venta de una sola unidad de negocio por la meta de toda la empresa dio un cumplimiento falso, varios puntos por debajo del real.
- **Cuando un reporte oficial y la herramienta difieren,** primero encuentre el alcance exacto del reporte (comercios, canales, fechas) y luego decida con el negocio cuál es la regla. No la decida usted.
