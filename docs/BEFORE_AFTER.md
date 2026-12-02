# Antes y después (Living Intelligence, 01/12/2026)

Capturas: `docs/evidence/living/before/` (commit fc1f0a7) y `docs/evidence/living/after/` (esta ronda), mismos
recorridos (`scripts/qa/personas.mjs`). Las puntuaciones son una autoevaluación del equipo que lo construyó, sin
usuarios: sirven para ordenar el trabajo que falta, no como prueba de calidad.

## Pantalla por pantalla

| Pantalla | Antes | Después | Captura (después) |
|---|---|---|---|
| Portada | Titular, lista de «gratis en 8 minutos», ejemplo estático más abajo. | Titular + demostración: 7 campos, la tarea en tres franjas y un error real para detectar. | `accountant-es-1440-01-landing.png`, `qa/landing-es-390-2-lab.png` |
| Ocupación | Lista de radios por familia. | La elegida se abre con 3 tareas oficiales; la búsqueda resalta coincidencias. | — (ver pendientes) |
| Cuestionario | Barra + 7 mini-barras. | Mapa del recorrido por capítulos (riel lateral en escritorio). | `nurse-es-1440-02-question.png` |
| Resultado | Filas «clave: valor» y texto. | Ocupación, titular, Future Field, tarea en tres franjas. | `nurse-es-1024-03a-field.png`, `accountant-es-1440-03-result.png` |
| Ejercicio | Respuesta simulada en un bloque gris; explicación en texto. | Mesa de trabajo; al responder se marca la evidencia en la respuesta y en el material. | `*-03b-drill.png` |
| Vista previa | Lista de títulos + caja de precio. | Recorrido en 4 vistas con «ya es tuyo» / «en el programa» y muestra del constructor. | `*-05-preview.png` |
| Plan | Ajustar recargaba sin explicación; sin constructor. | Resumen de qué cambió, riel de semanas con avance real, constructor de instrucciones. | `*-07-builder.png`, `*-08-plan-change.png` |

## Evaluación por pilares (0–10, autoevaluación)

| # | Pilar | Antes | Después | Evidencia o motivo |
|---|---|---|---|---|
| 1 | Originalidad | 4 | 7 | Tres franjas y mapa tarea↔habilidad propios; el resto sigue siendo editorial convencional. |
| 2 | Identidad visual | 7 | 8 | Misma paleta y tipografías; ahora la inversión papel/tinta tiene un significado fijo. |
| 3 | Primera impresión | 5 | 8 | La portada se puede usar en el primer pantallazo (escritorio); en celular la demostración queda debajo del texto. |
| 4 | Calidad cinematográfica | 3 | 5 | Hay una secuencia cuidada en el resultado; no hay narrativa con scroll ni video. |
| 5 | Composición | 6 | 7 | Hero asimétrico y mesa de trabajo; las secciones heredadas de la portada no cambiaron. |
| 6 | Tipografía | 7 | 7 | Sin cambios de sistema; los componentes nuevos evitan rótulos en mayúsculas. |
| 7 | Profundidad visual | 4 | 7 | Tres alturas y luz sobre tinta con regla de uso. |
| 8 | Animaciones | 3 | 7 | Gramática de nueve movimientos con significado; pocas y cortas. |
| 9 | Microinteracciones | 5 | 7 | Estados de presión, selección y foco en lo nuevo; lo heredado sin revisar una por una. |
| 10 | Fluidez | 6 | 6 | Sin transición entre páginas (dos intentos descartados). |
| 11 | Continuidad | 4 | 7 | Las franjas y el vocabulario acompañan portada → resultado → plan. |
| 12 | Interactividad | 4 | 8 | Demostración, mapa, constructor, recorrido, plan que explica sus cambios. |
| 13 | Visualización de información | 3 | 7 | Un gráfico real (Future Field), dos rieles y la ruta de 90 días con sus bifurcaciones. |
| 14 | Personalización visible | 6 | 8 | El mapa y el recorrido usan solo datos de la persona. |
| 15 | Experiencia de descubrimiento | 4 | 7 | Explorar el mapa y encontrar el error. |
| 16 | Cuestionario | 6 | 7 | Mapa del recorrido y dirección; las preguntas son las mismas. |
| 17 | Revelación del resultado | 4 | 7 | Secuencia en orden de lectura, sin espera. |
| 18 | Practice Studio | 6 | 7 | Mesa de trabajo con evidencia; un solo tipo de interacción (elegir entre tres). |
| 19 | Producto premium | 6 | 7 | Constructor y plan que explica; biblioteca y ruta sin rediseño. |
| 20 | Confianza | 7 | 8 | Cada pieza dice de dónde sale el dato y qué es demostración. |
| 21 | Claridad | 7 | 8 | Menos filas de texto; leyendas en lenguaje llano. |
| 22 | Facilidad de uso | 7 | 7 | Sin prueba con personas: no se puede afirmar mejora. |
| 23 | Conversión potencial | ? | ? | Hipótesis; no hay datos. |
| 24 | Mobile-first | 7 | 8 | Todo probado de 320 a 1920 px con toques medidos en las piezas nuevas. |
| 25 | Accesibilidad | 7 | 8 | axe sin hallazgos (también con movimiento activado), teclado y foco en la suite e2e; sin lector de pantalla real. |
| 26 | Rendimiento | 6 | 7 | +9,6 kB gzip; LCP de laboratorio mediana 2,3 s (anterior 2,6 s), CLS 0; sin datos de campo ni INP. |
| 27 | Consistencia | 6 | 7 | La portada ya no mezcla encabezados numerados; biblioteca y fundamentos del plan conservan el estilo anterior. |
| 28 | Calidad técnica | 8 | 8 | 325 pruebas unitarias y de servidor, e2e 18/18 en móvil y en escritorio, tipos, lint. |
| 29 | Estabilidad | 8 | 8 | Dos fallas encontradas y corregidas en la ronda (PDF colgado, paneles superpuestos). |
| 30 | Experiencia general | 5 | 7 | Mejora clara en portada, resultado y ejercicio; plan a medio camino. |

## Auditoría adversarial: lo que un director creativo exigente todavía objetaría

1. **Las secciones de la portada debajo de la demostración son correctas pero convencionales** (se les quitó la
   numeración decorativa; no se rediseñaron).
2. **En celular la demostración no está en el primer pantallazo**: hay que desplazarse un pantallazo.
3. **No hay transición entre pantallas.** Cada paso es una carga de página.
4. **El mapa es correcto pero sobrio**: dos columnas y curvas. Es legible, no espectacular.
5. **Un solo tipo de desafío.** «Encuentra el error» es siempre elegir entre tres opciones.
6. **El plan sigue siendo largo.** Se agregaron piezas, no se quitó nada.
7. **Los estados de error y vacíos no se tocaron.**
8. **Nada se probó con personas**, así que «se siente vivo» es una opinión.

Ninguno es un defecto reproducible; son el trabajo siguiente (LIVING_INTELLIGENCE.md §6).
