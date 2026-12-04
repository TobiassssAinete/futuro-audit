# BEFORE_AFTER — comparación visual y de experiencia

Antes = rama `road-to-10` @ `4b393b2` (capturas en `baseline/`). Después = rama `your-ai-future` (capturas en
`evidence/`). Mismas condiciones: servidor local, catálogo en vista previa, Chromium de Playwright, movimiento reducido.

## Estructura

| Momento | Antes | Después |
|---|---|---|
| Primera pantalla | Titular «Aprende a usar la IA en tu propio trabajo», demo de una tabla para leer | «El trabajo está cambiando…», acción principal y una demo **operable** (elegir caso, decidir, corrección en el lugar) en el primer viewport de 1440 y al pie del primero en 390 |
| Entrada al test | Elegir ocupación (o «otro tipo de trabajo») | Elegir **camino**: profesión, tareas, sin profesión o decidir después — con pictogramas propios |
| Test | 47 preguntas (contadora), sin motivaciones ni intereses | Breve (28 sin profesión) o completo (49–59), con intereses, proyecto y motivaciones voluntarias al final |
| Resultado | Informe de una página | **Revelación en 7 capítulos** con índice fijo y botón «Hacer tu primera práctica» en la cabecera |
| Primera práctica | «Encuentra el error» (opción múltiple) | Laboratorio elegido por profesión, confianza o tendencia, con devolución por ítem, evidencia, lección, caso nuevo y lo que conservas |
| Programa | Una página con «Hoy» arriba y 20 secciones | **App por rutas**: Hoy, Mi camino (mapa), unidad (lección + laboratorio), Práctica, Modos de IA, Prompt Studio, Biblioteca, Perfil |
| Modos de IA | No existía | Control Center con 9 modos, fuentes oficiales, comparaciones y 4 mini experiencias |
| Instrucciones | Constructor de 5 campos y kits fijos | Prompt Studio: 20 plantillas ordenadas para la persona, con el porqué de cada sección |

## Alturas medidas (px, página completa)

| Pantalla | Antes 1440 | Después 1440 | Antes 390 | Después 390 |
|---|---:|---:|---:|---:|
| Portada | 7.863 | 6.926 | 12.871 | 12.443 |
| Resultado (contadora, T01) | 13.138 | 10.162 (−23 %) | 22.090 | ≈ 16.100 (−27 %) |
| Programa: pantalla de entrada | 24.068 (todo el programa) | Hoy ≈ 1.700 (el resto en pantallas propias) | — | — |

La revelación es más corta aunque ahora incluye el laboratorio completo, el mapa del camino y la oferta. En 390 px sigue
siendo larga (N-04); el índice fijo de capítulos y el botón de la cabecera llevan a la primera práctica en un toque.

## Capturas para comparar

- Portada: `baseline/landing-es-1440.png` ↔ `evidence/landing-es-full-1440.png`; 390: `baseline/landing-es-390.png` ↔ `evidence/landing-es-390.png`.
- Resultado: `baseline/personas/accountant-es-1440-03-result.png` ↔ `evidence/smoke/T01-es-1440-03-result-full.png`.
- Programa: `baseline/personas/accountant-es-1440-06-plan.png` ↔ `evidence/smoke/T02-es-1440-04-today.png` + `05-*`.
