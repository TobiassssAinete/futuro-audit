# HUMAN_GATES — lo que solo personas pueden cerrar (F11)

Se conservan H-1…H-9 de `docs/road-to-10/HUMAN_VALIDATION_REQUIRED.md` y se suman las de esta ronda. Nada de esto se
simuló. Revisiones con `npx tsx scripts/reviews/add-review.ts` (el esquema rechaza revisores que no son personas).

| # | Qué | Quién | Material preparado |
|---|---|---|---|
| H-1 | Ejercicios y **laboratorios aplicados** de Administración, Contabilidad y Ventas (`content/ai-future/labs/applied.json`, 9 labs) además de los 144 de Road to 10 | Un profesional por ocupación | Cada lab trae escenario, material, respuesta, distractores y lección; cálculos verificados dos veces por quien los escribió |
| H-2 | Instrumento **air-5** (camino, motivaciones, intereses, proyecto) y regla de perfiles | Especialista en evaluación | `INSTRUMENT_AIR5.md`, `docs/PROFILES_METHODOLOGY.md`, matriz de personas |
| H-3 | Interpretaciones de la revelación (capítulos 1–4) y razones del roadmap (`src/i18n/messages/future.ts` · `road.reasons`) | Especialista en aprendizaje de adultos | `DECISIONS.md`, capturas de `evidence/journeys` |
| H-4 | Revisión nativa es/en de todo el contenido nuevo (33 unidades, 42 labs, 20 plantillas, 9 modos, portada) | Editor/a nativo de cada idioma | Archivos JSON bilingües; glosario en `docs/EDITORIAL_REVIEW.md` |
| H-5 | Prueba de comprensión de 10 segundos de la **portada nueva** (390 y 1440) | Fundador | Protocolo en HUMAN_VALIDATION_REQUIRED §2; capturas `evidence/landing-*` |
| H-6 | Estudio con 15 adultos (5 por ocupación) **+ recorrido sin profesión** con 5 personas más | Fundador + moderador | Protocolo §3; criterios de F11 (umbrales a fijar ANTES del estudio) |
| H-7 | Proveedor de cobro y entidad legal | Fundador | Sin cambios: `CHECKOUT_ENABLED=false` |
| H-8 | Herramientas y planes del Control Center antes de cada campaña (21 referencias oficiales verificadas el 04/12/2026; 3 páginas habían cambiado) | Fundador o revisor | `content/ai-future/modes.json` (`official[].status/checkedAt/note`) |
| H-9 | Seguridad clínica si se ofrece Enfermería (la persona T03 recibe solo material no clínico) | Enfermero/a | — |
| H-10 | **Proyectos sin profesión** (5 labs de proyecto) y si el recorrido sin profesión puede venderse | Especialista en aprendizaje + fundador | `labs/projects.json`; YD-20 deja la elegibilidad sin cambios hasta esta decisión |
| H-11 | Decidir si la venta se abre a «tasks»/«explore» cuando haya revisión (hoy no elegibles) | Fundador | — |

## Criterios de decisión propuestos (F11) — a fijar antes del estudio, no después

- 0 incidentes de seguridad o consejos graves.
- ≥ 10 de 15 identifican la siguiente acción en «Hoy» sin ayuda.
- ≥ 10 de 15 completan el laboratorio gratis y pueden decir qué comprobaron.
- ≥ 10 de 15 explican qué es gratis y qué trae el programa.
- Rutas que respetan el tiempo declarado en todos los casos.
Con 15 personas esto descubre problemas; no demuestra validez ni superioridad.
