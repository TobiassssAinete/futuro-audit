# PERFORMANCE — antes y después (mediciones, no afirmaciones)

Script: `scripts/qa/quiz-stress.mjs` (Playwright). Mide en un navegador real: feedback (clic → opción marcada), cambio
de pregunta (clic → pregunta siguiente visible), doble toque, retroceso durante la transición, respuestas sin red +
recarga, y la carga del aviso y del test con **red lenta (150 ms, 1,6 Mbps) y CPU 4× más lenta** (solo Chromium: CDP).
Son mediciones de laboratorio en una sola máquina, no datos de campo (RUM): no se presentan como experiencia real de
usuarios. Archivos: `evidence/baseline/` (antes, `ffa6093`) y `evidence/after/` + `evidence/staging/` (después).

## Interacción (local, 12 preguntas, p50 / p95 en ms)
| Motor | Cambio de pregunta ANTES | DESPUÉS | Feedback ANTES | DESPUÉS | Objetivo |
|---|---|---|---|---|---|
| Chromium | 241 / 254 | **161 / 200** | 11 / 14 | 9 / 16 | cambio p95 < 200; feedback p95 < 100 |
| WebKit | 293 / 318 | **169 / 210** | — | 17 / 25 | ídem |
| Firefox | 244 / 290 | **161 / 238** | — | 8 / 18 | ídem |
| Chromium contra **staging** | — | **159 / 172** | — | 4 / 14 | ídem |

El cambio de pregunta incluye a propósito 140 ms de confirmación visual de la opción elegida (no es espera de red: el
guardado va en segundo plano). En WebKit y Firefox el p95 local quedó apenas sobre 200 ms (210 y 238) en una máquina
cargada con otras pruebas; contra staging, Chromium da p95 172. Pendiente: medir en un teléfono real de gama media.

## Correctitud de navegación (los 3 motores)
| Prueba | ANTES | DESPUÉS |
|---|---|---|
| Doble toque (dos opciones con 40 ms) | Avanzó **2** preguntas (salteó una) | Avanza 1 |
| «Anterior» 60 ms después de elegir | Quedó en la misma (el avance pendiente pisó el retroceso) | Vuelve a la anterior |
| 3 respuestas sin red + recarga | Sin pérdida en este escenario | Sin pérdida (y además quedan en el dispositivo hasta la confirmación) |

## Carga de página (red lenta + CPU 4×, Chromium, sin caché)
| Página | LCP ANTES | DESPUÉS (local) | DESPUÉS (staging) | CLS ANTES | DESPUÉS |
|---|---|---|---|---|---|
| Aviso / entrada del test | 2.756 ms | **1.268 ms** | 2.088 ms | 0 | 0 |
| Test | 2.168 ms | **932 ms** | 2.440 ms | 0 | 0,003 |
| JS de la pantalla del test (transferido) | 14,9 KB (app + readiness + living) | **4,2 KB** (test.js) | — | | |
| CSS | 41,7 KB | 36,2 KB | — | | |

Un intento intermedio dio CLS 0,81 (sin JavaScript se veían todas las preguntas y luego se ocultaban): se corrigió
marcando en el servidor la pregunta actual y activando la vista «todas juntas» solo dentro de `<noscript>`.
Objetivo LCP < 2,5 s: se cumple en laboratorio, también contra staging. Fuentes (83 KB) siguen siendo el mayor peso.

## Carga concurrente (Q50, servidor local de desarrollo, `scripts/qa/test-load.mjs`)
| Personas simultáneas | Terminaron | Resultados únicos | Respuestas perdidas | Guardado p50 / p95 | Cierre p50 / p95 |
|---|---|---|---|---|---|
| 25 | 25 | 25 | 0 | 738 / 920 ms | 487 / 504 ms |
| 50 | 50 | 50 | 0 | 1.445 / 1.803 ms | 2.144 / 2.216 ms |

Es `wrangler dev` en una sola máquina (un hilo), no Cloudflare. El guardado nunca bloquea la interfaz (va en segundo
plano con cola); lo que importa acá es que no se pierde ni se mezcla nada. Repetir en staging con autorización para
generar 50 sesiones de prueba.
