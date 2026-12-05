# INSTRUMENT_AIR7 — test de exposición de tareas (método exposure-1)

Generado por `scripts/future/build-air7.mjs` desde air-6. air-1…air-6 siguen registrados y congelados por hash: las
sesiones que los fijaron siguen con su recorrido. Nuevas sesiones usan `cfg.instrumentVersion` (por defecto air-7;
`INSTRUMENT_VERSION=air-6` permite pausar air-7 sin redesplegar).

## Qué cambió
- Solo preguntas de una opción (0 de selección múltiple). Una pregunta por pantalla, avance automático.
- La profesión es una pregunta dentro del test, buscable, con «Mi trabajo no está en la lista» y «No tengo una
  profesión definida». Sin pantallas previas de camino ni de lista.
- Con profesión: 4 tareas del catálogo (las de mayor importancia O*NET) en lugar de las 3 tareas genéricas de texto,
  datos y procedimientos, y de la de decisiones; sin profesión: 6 tareas genéricas, actividad principal y tarea repetida.
- Preguntas mostradas medidas con personas ficticias: 35 con profesión, 32–33 sin profesión (36 sin JavaScript, que
  muestra la profesión y las tareas en dos envíos). Objetivo del paquete: 25–33, máximo 35.

## Banco (spec 02) contra air-7
| Paquete | air-7 | Uso |
|---|---|---|
| C01 situación | `situation` | contexto; con «entre trabajos» se omite el permiso |
| C02 profesión | `occupation` (catálogo / other / none) | rama; `$job` decide qué tareas se preguntan |
| C03 país | `work_country` (solo con profesión) | jurisdicción del aviso, nunca precio |
| C04 actividad principal | `main_activity` (sin profesión) | ejemplos |
| T01–T06 | `tk_write`, `tk_data`, `tk_rules`, `tk_presence`, `tk_people`, `tk_judgment` | mapa de exposición |
| T07 tarea más frecuente | `focus` (entre sus tareas del catálogo) | primera oportunidad |
| T08 tarea repetida | `repeat_task` (sin profesión) | primera oportunidad |
| T09 parte digital | `digital_share` | contexto de adopción (no cambia la exposición) |
| T10 lo que sigue siendo tuyo | `preserve` | acción, no inmunidad |
| A01 uso de IA | `ai_use` | uso declarado |
| A02 herramienta nueva | `new_tool` | preferencia, no capacidad |
| A03 documentos | `dg_docs` | base declarada |
| A04 contrastar | `ai_verify` (si usa IA más que «probé») | hábito |
| A05 rutina | `ai_routine` (si usa IA mensual o más) | rutina |
| A06 permisos | `permission` | seguridad |
| D01–D05 desafíos | `ck_invented`, `ck_source`, `ck_privacy`, `ck_brief`, `ck_math` | habilidades observadas |
| P01–P04 preferencias | `ws_problem`, `ws_enjoy`, `ws_afternoon`, `ws_setback` | tendencias (con 4 no se nombra un tipo) |
| M01–M04 | `motive`, `concern`, `win`, `barrier` | voluntarias; la preocupación no puntúa nada |
| R01–R04 | `device`, `minutes`, `budget`, `interests` (una opción) | plan |

## Mapa de exposición (exposure-1, `src/domain/exposure/exposure.ts`)
- Por tarea: banda declarada (nada / poco / media / mucho / no sé) — nunca «% de la jornada» — y clase:
  **transforma** (redactar, resumir, procesar datos), **asiste** (procedimientos, decisiones, verificación) o
  **principalmente humana** (presencia, trato con personas). Base: modo editorial de la tarea del catálogo o
  clasificación editorial de FUTURO para las genéricas. Todo en borrador (H01/H02).
- Exposición OIT del grupo ISCO: aparte, como dato del grupo, con fuente y límites. Sin profesión: no se muestra.
- Sin índice agregado (preferencia del paquete hasta revisión). Categoría descriptiva del resumen a partir de las tareas
  frecuentes (banda media o alta): «mayormente humana» si ninguna puede cambiar; «mixta» si lo presencial o con personas
  pesa tanto o más (comparación ordinal: media = 2, mucha = 3); si no, «varias» o «una». Solo elige la frase; no se
  muestra ningún número de índice. Corregido en esta ronda: la primera regla decía «varias» a un trabajo de cuidado.
- Elegible para vender el informe solo con ≥ 4 tareas respondidas sin «No sé» y ≥ 3 desafíos respondidos.
- Se fija al completar: el mapa completo va en el payload pago; el gratis lleva solo el resumen.
- Invariancia probada: la preocupación, el precio y la variante no cambian el mapa (Q20).

## Descubrimientos en vivo (`src/domain/exposure/insights.ts`)
14 reglas sobre respuestas guardadas; llegan con la confirmación del guardado; se retiran si la respuesta cambia; las
de desafíos solo con el bloque completo. Sin percentiles: `COHORT_INSIGHTS_ENABLED = false` hasta tener población
comparable, N, fecha, método, consentimiento y revisión.
