# Registro de implementación — Living Intelligence (01/12/2026)

Rama `ai-readiness`, a partir de `fc1f0a7`. Staging `9869758f`. Producción `b8ab40c3` desde el 01/12 (OK explícito; anterior `fbf17463`).
`CHECKOUT_ENABLED=false` en todos los entornos.

## Fases

| Fase | Hecho | Verificación |
|---|---|---|
| A · Dirección creativa | Auditoría con capturas del estado inicial; concepto (tres franjas, error con evidencia, movimiento con causa). | `docs/evidence/living/before/`, LIVING_INTELLIGENCE.md |
| B · Fundamentos | Tokens de movimiento y profundidad; `living.js`; validador de evidencia. | MOTION_SYSTEM.md, DESIGN_TOKENS.md |
| C · Primera impresión | Hero con Live Career Preview y laboratorio; copy del hero. | `living.mjs` 32 combinaciones, local y staging |
| D · Evaluación | Selector que se abre con tareas y resalta coincidencias; mapa del recorrido; dirección de las preguntas. | `living.mjs --only=picker`; `personas.mjs` |
| E · Revelación | Entrada escalonada; Future Field; tarea en tres franjas. | `personas.mjs` 8 anchos; pruebas de `field` |
| F · Experiencia educativa | Mesa de trabajo con evidencia en 144 actividades; constructor de instrucciones. | `check-practice --evidence`; pruebas del constructor |
| G · Producto premium | Recorrido del programa; qué cambió en el plan; riel de semanas. | `personas.mjs --plan`; pruebas de `planChange` |
| H · Perfeccionamiento | Áreas táctiles, impresión, axe, movimiento reducido. | ACCESSIBILITY_REPORT.md, VISUAL_QA.md |
| I · Auditoría final | Antes/después por pilares y objeciones pendientes. | BEFORE_AFTER.md |

Segunda pasada del mismo día: suite `tests/e2e` (móvil y escritorio), revelación sin opacidad, portada sin
numeración decorativa, ruta de 90 días como riel con bifurcaciones, y nueva medición de rendimiento con la máquina
en reposo.

Tercera pasada (02/12/2026): el resultado como informe personal con el programa a la vista y su contenido cerrado
(LIVING_INTELLIGENCE.md §7; `src/ui/living/report.tsx`; `PlanPreview` suma `weeks`, `taskId` y `drill`). Staging
`5bfb07b7`; producción sigue en `b8ab40c3`, sin este cambio.

Cuarta pasada (02/12/2026): «Tu lectura» (LIVING_INTELLIGENCE.md §8): `src/domain/readiness/reading.ts` (diez reglas
que cruzan respuestas), `src/ui/living/reading.tsx`, `tests/unit/reading.test.ts` (11 pruebas). El resultado suma
`public.reading` y el plan `premium.reading`, ambos opcionales para los resultados ya guardados.

No se hizo (queda dicho en LIVING_INTELLIGENCE.md §6): rediseño de las secciones inferiores de la portada, más tipos
de ejercicio, estados secundarios, video, proyectos `firefox` y `webkit` de la suite e2e.

## Archivos

Nuevos:
- `src/domain/readiness/demo.ts`, `plan-change.ts`, `prompt-builder.ts`
- `src/ui/living/career-preview.tsx`, `future-field.tsx`, `plan-pieces.tsx`, `tour.tsx`
- `src/client/living.ts` → `public/assets/living.js`
- `src/i18n/messages/living.ts`
- `tests/unit/living.test.ts` (11 pruebas)
- `scripts/qa/living.mjs`, `scripts/qa/lcp-debug.mjs`
- Documentos de esta entrega.

Modificados:
- `public/assets/app.css`: bloque «LIVING INTELLIGENCE» al final (+39 kB sin comprimir).
- `src/domain/readiness/engine-v2.ts`, `report-types-v2.ts`: `public.field`, `drill.evidence`.
- `src/domain/readiness/types.ts`: `evidence` opcional en el esquema del ejercicio.
- `src/domain/readiness/preview-v2.ts`: `builderSample`.
- `src/services/readiness.ts`: `planV2With`. `src/services/events.ts`: dos eventos.
- `src/http/readiness-pages.tsx`: demo en la portada, `?antes=` y parámetros `pb_*` en el plan.
- `src/ui/pages/readiness-landing.tsx`, `readiness.tsx`, `readiness-v2.tsx`, `readiness-conv.tsx`.
- `src/client/readiness.ts`: mapa del recorrido, dirección, resaltado de la búsqueda.
- `content/ai-readiness/practice/*.json` (24): campo `evidence` en las 144 actividades. Catálogo regenerado.
- `scripts/readiness/check-practice.mjs` (`--evidence`), `scripts/qa/personas.mjs`, `scripts/qa/vitals.mjs`,
  `scripts/build-client.mjs`.
- `tests/security/readiness-pages.test.ts`: tres cadenas esperadas.

## Decisiones

| Decisión | Motivo |
|---|---|
| Estados con radios + `:has()` en vez de JavaScript | Todo tiene que funcionar sin JavaScript; con `@supports` para navegadores sin `:has`. |
| Future Field en dos columnas, no radial | Legible a 320 px con el texto real de cada tarea (FUTURE_FIELD.md). |
| Constructor sin modelo de IA | Determinista, sin costo, sin datos privados; el material siempre es inventado. |
| La evidencia vive en el contenido, no se deduce | Una cita exacta validada es verificable; adivinarla no. |
| Sin View Transitions entre documentos | Errores de consola en Chromium con redirecciones. |
| Sin fundido de entrada de página | Perjudica LCP. |
| `field` y `evidence` opcionales | Los resultados ya guardados siguen abriendo; simplemente no muestran la pieza nueva. |
| El instrumento `air-2` no cambió | Ninguna pregunta nueva; no hizo falta versión. |
| Sin migraciones de base de datos | Nada nuevo se persiste. |

## Contenido escrito por agentes (borrador)

Cuatro agentes agregaron las 144 citas de evidencia (texto exacto del error y de la línea del material). El
validador comprueba que son subcadenas exactas y únicas; **no comprueba que sean la cita correcta**. Señalaron como
decisiones discutibles, para la revisión profesional (H-AI-03):

- `bookkeeping-clerk:2493` — el error está en dos líneas; se marca solo una.
- `bookkeeping-clerk:2486` — suma equivocada de diez filas; se marca la línea del total de control.
- `accountant:21507` — el material no trae días de la semana; se marca la fila de la fecha a comprobar.
- `graphic-designer:23971`, `graphic-designer:300`, `it-support:1289` — se eligió una frase entre dos posibles.
- `sales-rep:20267`, `paralegal:21062` — dato inventado; se marcó la línea más cercana en vez de dejarlo sin material.
- `secondary-teacher:6643`, `real-estate-agent:2447`, `office-supervisor:9712` — el error contradice más de una línea.
- Sin línea de material (error sin correspondencia): `claims-adjuster:21421`, `operations-manager:20704`,
  `purchasing-agent:1146`.

Ningún agente encontró una actividad cuyo error plantado fuera en realidad correcto.

## Regresiones corregidas

Ver VISUAL_QA.md («Defectos encontrados y corregidos»).

## Pendientes humanos (sin cambios)

H-AI-03 revisión profesional del contenido (ahora incluye las citas de evidencia) · H-AI-02 prueba con 15 adultos ·
H-13 revisión de traducciones (incluye `living.ts`) · H-AI-01 / H-AI-05 proveedor de pagos y entidad legal ·
producción requiere autorización explícita.
