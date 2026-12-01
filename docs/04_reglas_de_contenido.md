# Reglas de contenido

## Cifras
- **Toda cifra en pantalla tiene fuente**: tabla o reporte, fecha de corte, alcance (comercios, canales, filtros) y quién la verificó. La fuente va en las notas o en una línea `.fuente` de la escena.
- **Sin fuente, no va.** Si la frase depende de una cifra que no se puede medir, se cambia la frase o se presenta como "a medir". (En la presentación original se descartó una comparación porcentual atractiva con el mercado por no tener medición propia.)
- **Mismo alcance al comparar:** una venta de un comercio no se divide por la meta de toda la empresa. Al poner dos pantallas lado a lado, que sean del mismo mes y alcance.
- Una proyección se rotula "proyección" o "referencia lineal". Una visión a futuro se cuenta como visión, no como promesa.
- **Formato de Ecuador:** 1.234.567,89 · $ 4,20 M · 96,5 %.

## Lenguaje
- Español de Ecuador, frases cortas, voz activa. Sin guiones largos.
- **Estratégico en pantalla, técnico en las notas:** SQL, nombres de tablas, fórmulas y arquitectura van en las notas del presentador o en un anexo.
- Los nombres propios de herramientas internas se usan como los usa la empresa (por ejemplo, "el asistente de datos de la empresa", y no otro rótulo que se le ocurra al agente).

## Confidencialidad
- Las presentaciones internas pueden llevar cifras de la empresa; **no se publican** fuera de los canales de la empresa (OneDrive, Teams).
- Material para público externo (charlas, congresos): sin nombre de la empresa, sin datos reales; use datos sintéticos.
- No ponga nombres de personas en pantalla salvo los presentadores; las preguntas reales de usuarios van anonimizadas.

## Identidad visual
- Colores en `deck/css/base.css` (`:root`). El código de color tiene significado: **oro = la persona decide**, **cian = la IA sugiere**, **rojo = alerta o nadie controla**, **verde = bien**. Úselo siempre igual en todas las escenas.
- Fuentes del sistema (Bahnschrift para títulos, Segoe UI para texto): no se descargan.
- Un personaje o mascota (si lo hay) es lo único ilustrado; lo demás es interfaz, datos u holograma.
