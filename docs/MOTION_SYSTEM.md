# FUTURO Motion System

Fuente: bloque «LIVING INTELLIGENCE» de `public/assets/app.css` (tokens en `:root`). Sin librerías de animación.

## 1. Tokens

| Token | Valor | Para qué |
|---|---|---|
| `--m-instant` | 100 ms | Respuesta al toque: borde, color al pasar o presionar. |
| `--m-select` | 160 ms | Una opción queda elegida (fondo, relleno, tecla). |
| `--m-comp` | 220 ms | Un componente cambia de estado: nodo del mapa, explicación, línea resaltada. |
| `--m-screen` | 300 ms | Cambio de pantalla o de panel: entrada de página, pregunta, pestaña. |
| `--m-reveal` | 560 ms | Revelaciones: resultado, evidencia del error, plan recalculado. |
| `--e-out` | `cubic-bezier(.16,1,.3,1)` | Algo llega y se asienta (entradas). |
| `--e-inout` | `cubic-bezier(.6,0,.2,1)` | Algo se traslada o se barre (evidencia, líneas). |
| `--d-near` / `--d-mid` / `--d-far` | 6 / 14 / 28 px | Distancia de entrada según el tamaño de la pieza. |

Los tokens anteriores (`--motion-fast` 140 ms, `--motion-normal` 240 ms, `--ease`) siguen vigentes en los componentes
heredados. Los valores se eligieron dentro de los rangos de la directiva y se ajustaron mirando las capturas; no
hubo prueba con usuarios.

## 2. Gramática: qué comunica cada movimiento

| Significado | Movimiento | Dónde |
|---|---|---|
| Causa y efecto | Lo que cambia entra desde abajo, escalonado 70 ms | Franjas al elegir otro campo (`lane-in`). |
| Selección | Cambio de fondo y borde en 160 ms; escala .97–.99 al presionar | Campos, opciones, pestañas, nodos. |
| Dirección | La pregunta entra desde el lado hacia el que se avanza | Cuestionario (`q-fwd`, `q-back`). |
| Progreso | El nodo del capítulo actual emite un halo una vez | Mapa del recorrido (`jm-arrive`). |
| Revelación | Entrada escalonada en orden de lectura, ~1,2 s en total; solo desplazamiento y barrido, sin opacidad | Resultado (`rv-slide`, `ff-node-in`, `ff-links-in`). |
| Relación | Dos marcas se barren de izquierda a derecha con 120 ms de diferencia | Evidencia del error y línea del material (`ev-sweep`). |
| Transformación | El bloque nuevo aparece; lo agregado lleva etiqueta y entra después | Plan recalculado (`.plan-diff`, `.is-new`). |
| Cambio puntual | La parte que cambió destella y se apaga | Constructor (`pb-flash`). |

## 3. Reglas

1. Nada se mueve sin una acción de la persona o la llegada de un dato real. No hay animaciones en bucle nuevas.
2. Solo `opacity`, `transform`, `clip-path`, `background-size` y colores. Ninguna animación cambia el alto de una
   caja, así que no hay saltos de diseño (CLS 0 en las mediciones, PERFORMANCE_BUDGET.md).
3. Ninguna animación retrasa la lectura: el contenido está en el HTML. La revelación del resultado se completa al
   instante con cualquier gesto (toque, tecla, rueda) y sola a los 2,4 s como máximo.
4. La revelación solo acompaña la primera lectura: al volver de responder el ejercicio no se repite.
5. No hay hover imprescindible: todo estado de hover tiene su equivalente de foco y de selección.

## 4. Reducir movimiento

Regla global existente: `@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}`.
Cubre todo lo nuevo. Además `living.js` no instala el «completar al gesto» ni usa desplazamiento suave. Las personas
que reducen el movimiento ven exactamente el mismo contenido y los mismos estados (la evidencia queda marcada, el
plan muestra qué cambió): ninguna información vive dentro de una animación. Las pruebas de recorridos corren con
movimiento reducido y las de la capa viva sin JavaScript también.

## 5. Lo que se probó y se descartó

**View Transitions entre documentos.** Se implementó `@view-transition{navigation:auto}` con un elemento compartido
(la ocupación elegida → cabecera del cuestionario). En el Chromium de Playwright 1.65 cada navegación con
redirección registraba en consola «Transition was aborted because of invalid state. ViewTransition opt-in
disabled», con y sin movimiento reducido, y capturar las promesas de `pageswap`/`pagereveal` no lo evitó. El
producto exige cero errores de consola y casi todas sus navegaciones son formularios con redirección: se quitó.

**Fundido de entrada de página** (`main > *` de opacidad 0 a 1). Lo que se pinta primero transparente no cuenta
para LCP hasta más tarde: se quitó.

**Fundidos en la revelación del resultado.** La suite e2e de escritorio ejecuta axe mientras la entrada está en
curso y marcó contraste insuficiente en 30 elementos a media opacidad. Era transitorio, pero es contraste bajo real
durante medio segundo: la revelación ahora usa solo desplazamiento y barrido (`clip-path`).

**Regla que queda de las tres:** el texto nunca se anima con opacidad al cargar una pantalla. La opacidad se reserva
para lo que aparece en respuesta a una acción (explicación del ejercicio, plan recalculado, panel del mapa).
No hay transición entre pantallas; volver a evaluar View Transitions cuando haya navegaciones sin redirección.
