# Instrumento air-5 (F02)

Fuente: `content/ai-readiness/instrument/air-5.json`, generado por `node scripts/future/build-air5.mjs` desde air-4.
Estado: **borrador**, semillas editoriales sin validación psicométrica (H-2). Ninguna respuesta se suma en una nota global.

## Mapa de las 55 semillas de la directiva

| Bloque directiva | Ítems air-5 | Uso (efecto real en el producto) |
|---|---|---|
| Contexto C01–C04 | `situation` (C01), `years` (C02, se omite sin profesión y en breve), `goal` (C03), `work_country` (C04) | Seguridad por jurisdicción, transferencia entre roles |
| Camino (nuevo) | `path`, `occupation` (opcional), `task_areas` (multi, solo «tasks») | Qué tareas se preguntan; laboratorios aplicados |
| Recorrido (nuevo) | `depth` (breve / completo) | Qué autodeclaraciones se omiten |
| Motivaciones M01–M05 | `motive` (M01), `barrier` (M02), `confidence` (M04), `preserve` (M05). M03 eliminada (redundante) | Orden (peso 0,5), tono, primera actividad, «lo que sigue siendo tuyo». Nunca precio, acceso ni nivel |
| Aspiraciones A01–A05 | `goal` (A01/A05), `win` (A02), `project` (A03, nuevo). A04 = `project` + `win` | Proyecto final, señal «goal» del roadmap |
| Forma de pensar P01–P08 y de trabajar W01–W07 | 8 situaciones `ws_*` + 4 adaptativas `ws_x*` (profiles-2) | Tendencia; modalidad de entrada |
| Tecnología T01–T05 | `dg_docs`, `dg_sheets`, `dg_check`, `dg_learn`; T05 = `device` | Nivel de apoyo |
| IA declarada I01–I05 | `ai_use`, `ai_brief`, `ai_verify`, `ai_privacy`, `ai_routine` | Nivel por habilidad (declarado, separado de lo observado) |
| Desempeño D01–D06 | `ck_invented`, `ck_math`, `ck_privacy`, `ck_source`, `ck_brief`, `ck_human` | Evidencia observada: lo demostrado no se agenda |
| Intereses N01–N05 | `interests` (multi, hasta 3) | Qué capacidades suben en el roadmap |
| Condiciones R01–R05 | `minutes`, `device`, `tools_have` (nuevo, multi), `permission`, `budget` | Restricciones duras del calendario |

## Longitud (medida, no estimada)

| Recorrido | Sin profesión | Con profesión (8 tareas) |
|---|---:|---|
| Breve | 28 preguntas (+4 adaptativas si el estilo es ambiguo) | ~37 |
| Completo | 49 (T11, T12) | 55–59 (T01, T02) |

`tests/unit/future.test.ts` exige breve entre 20 y 30 y completo entre 35 y 55 sin profesión. El tiempo real en minutos
no se midió con personas (H-6).

## Reglas

- «No sé» se guarda como NULL y nunca cuenta como cero. «Prefiero no responder» es una opción explícita en `motive`.
- Selección múltiple: ids ordenados, separados por coma, sin repetidos, con máximo y exclusivas (`none_yet`).
- Omisiones: lista de reglas (basta una). El navegador oculta; sin JavaScript la pregunta es opcional.
- Profesión: con «job» se elige en la lista; con el catálogo publicado vacío (producción hoy) «job» no se ofrece.

## Pendiente humano

H-2 (especialista en evaluación): redacción, deseabilidad social, equivalencia es/en, respuesta forzada. H-6: tiempo
real y abandono por bloque con personas.
