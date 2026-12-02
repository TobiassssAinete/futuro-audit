# Presupuesto de rendimiento (Living Intelligence)

Fecha: 01/12/2026. **Todo lo de esta página es de laboratorio.** No hay datos de campo: el producto no tiene
tráfico real. Los objetivos de campo (LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 en el percentil 75) no se pueden
afirmar ni negar hasta que haya usuarios.

## 1. Peso (medido, determinista)

| Recurso | Antes (fc1f0a7) | Ahora | Diferencia |
|---|---|---|---|
| `app.css` | 81,2 kB · 16,9 kB gzip | 120,5 kB · 24,8 kB gzip | +7,9 kB gzip |
| `living.js` (nuevo) | — | 4,1 kB · 1,7 kB gzip | +1,7 kB gzip |
| `readiness.js` | 12,3 kB (gzip no medido) | 12,9 kB · 5,3 kB gzip | +0,6 kB sin comprimir |
| `app.js` | 15,8 kB · 6,4 kB gzip | sin cambios | 0 |
| HTML de la portada `/es/` | no medido | 50,7 kB · 13,7 kB gzip | incluye los 7 paneles de la demostración |
| Transferencia total de la portada (móvil emulado) | 177 kB · 6 solicitudes | 196 kB · 7 solicitudes | +19 kB, +1 solicitud (`living.js`) |

Sin dependencias nuevas: ni librerías de animación, ni de gráficos, ni fuentes, ni imágenes.

### Presupuesto desde hoy

| Recurso | Tope |
|---|---|
| `app.css` gzip | 27 kB |
| `living.js` gzip | 3 kB |
| JavaScript total por pantalla, gzip | 15 kB |
| HTML de la portada, gzip | 16 kB |
| Solicitudes de la portada | 7 |
| Dependencias de ejecución nuevas | 0 |

Pasarse de un tope exige justificarlo en IMPLEMENTATION_LOG.md.

## 2. Indicadores de laboratorio

Método: `scripts/qa/vitals.mjs` y `scripts/qa/lcp-debug.mjs`, Pixel 7 emulado, 4G lento (150 ms, 1,6 Mbps), CPU 4×
más lenta. «Anterior» = portada de producción (`fbf17463`, sin demostración); «nueva» = staging `9869758f`.

**Medición válida (máquina en reposo, 5 pares intercalados, `/es/`):**

| | LCP por corrida | Mediana | Diseño (`LayoutDuration`, frenado) |
|---|---|---|---|
| Anterior (producción) | 5,6 · 7,1 · 2,4 · 2,6 · 2,0 s | 2,6 s | 1,2 – 5,8 s |
| Nueva (staging) | 3,3 · 2,8 · 2,3 · 2,0 · 2,2 s | **2,3 s** | 0,8 – 1,8 s |

`vitals.mjs` contra staging, 3 corridas: `/es/` 2,3 · 2,0 · 2,8 s; `/en/` 2,0 · 1,6 · 2,2 s; **CLS 0** en todas.

Lectura: la portada nueva, con la demostración incluida, no es más lenta que la anterior y su mediana queda bajo
2,5 s en estas condiciones; una de cada tres o cuatro corridas lo supera. Las dos páginas no son idénticas (producción
no tiene fichas publicadas), así que es una cota, no una comparación exacta. INP no se midió.

**Una medición anterior de esta misma ronda quedó invalidada y se deja anotada como advertencia.** Con 35 procesos
de Chromium colgados de pruebas interrumpidas, las mismas páginas dieron 5–13 s, y la portada de producción, que no
había cambiado, también. Regla: antes de medir, confirmar que no quedan navegadores de prueba abiertos y medir
siempre intercalando la versión de referencia.

## 3. Lo que sí se corrigió por rendimiento

- Se quitó un fundido de entrada de página: lo que se pinta primero con opacidad 0 no cuenta para LCP. Regla nueva:
  nada que esté arriba del pliegue al cargar empieza transparente (las franjas del hero y la cabecera del resultado
  entran solo con desplazamiento).
- Las animaciones usan `opacity`, `transform`, `clip-path` y `background-size`: ninguna cambia el alto de una caja.
- No hay bucles de animación nuevos, ni `requestAnimationFrame`, ni observadores de scroll: no queda nada corriendo
  fuera de pantalla ni con la pestaña oculta.
- Los paneles de la demostración que no se ven están en `display:none`: no se diseñan ni se pintan.
- `living.js` se carga con `defer` y solo instala escuchas; no toca el DOM al cargar salvo marcar el primer nodo del
  mapa y, en el plan, activar el constructor.
- El Future Field es SVG generado en el servidor: sin Canvas ni WebGL.
- Impresión: el constructor dejaba colgado el motor de PDF de Chromium (rejilla con columna fija y caja con scroll
  al paginar). Corregido, y la prueba de recorridos ahora falla si el PDF no sale en 30 s.

## 4. Pendiente

- Medir con Lighthouse y en dispositivos reales.
- Medir INP en el cuestionario y en el constructor.
- Datos de campo cuando haya tráfico (el sitio no carga ninguna librería de medición de terceros).
