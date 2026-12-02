# QA visual y funcional (Living Intelligence, 01/12/2026)

## Herramientas

| Guion | Qué hace |
|---|---|
| `scripts/qa/personas.mjs` | Tres personas responden el cuestionario con sus respuestas y recorren portada → cuestionario → resultado → Future Field → ejercicio → cierre → vista previa → (solo local) plan pago, PDF, constructor y ajuste del plan. Falla con errores de consola, desborde, controles tapados o bajos, PDF que no se genera y, con `--axe`, infracciones WCAG. |
| `scripts/qa/living.mjs` | Demostración de la portada y selector de ocupación, con y sin JavaScript, a los 8 anchos. |
| `scripts/qa/readiness.mjs --conversion` | Embudo existente (regresión). |
| `scripts/qa/vitals.mjs`, `scripts/qa/lcp-debug.mjs` | Indicadores de laboratorio y diagnóstico de LCP. |

## Qué se ejecutó y qué dio

| Prueba | Entorno | Resultado |
|---|---|---|
| `npm run ci` (lint, tipos, 325 pruebas, catálogo, compuerta de venta, build) | local | OK. Lint 0 problemas; 325/325; `check-practice --evidence`: 144 tareas, 144 con evidencia. |
| Demostración: 2 idiomas × 8 anchos (320, 360, 390, 430, 768, 1024, 1440, 1920) × con y sin JavaScript | local y staging | OK (32 combinaciones cada vez). |
| Selector de ocupación: es × 360 y 1440 × con y sin JavaScript | local | OK. |
| Persona enfermera, es, los 8 anchos, con plan pago en 1920 | local | OK. |
| 3 personas × es/en × 390 y 1440, con plan pago, PDF, constructor y ajuste | local | OK (12 recorridos). |
| 3 personas × es/en × 390 y 1440, con axe (movimiento reducido) | staging `0790e229` | OK (12 recorridos, 0 infracciones). |
| Plan pago con axe: 1 persona × es/en × 390 y 1440 | local | OK. |
| Embudo `--conversion` | staging | OK. |
| Suite Playwright `tests/e2e`, proyecto `mobile` (a11y, teclado, recorridos, seguridad) | local | 18/18. |
| Suite Playwright `tests/e2e`, proyecto `desktop` | local | 17/18 en la primera corrida (contraste durante la revelación); corregido; 18/18 al repetirla completa. |
| 3 personas × es/en × 390 y 1440, con axe y **con movimiento activado** | staging `9869758f` | OK (12 recorridos, 0 infracciones). |
| Demostración y selector, 2 idiomas × 8 anchos × con y sin JavaScript | staging `9869758f` | OK. |
| `/health` | staging | `checkout:false`, todos los mercados bloqueados. |

## Qué NO se ejecutó

- El plan pago en staging: no se concede acceso en una base remota. Se probó solo en local.
- `scripts/qa/live.mjs`: pertenece al explorador vocacional, que no se tocó.
- Proyectos `firefox` y `webkit` de la suite e2e, navegadores reales y dispositivos físicos.
- Lector de pantalla, zoom manual, Lighthouse.
- Grabaciones en video.

## Defectos encontrados y corregidos durante la ronda

| Defecto | Cómo se detectó | Corrección |
|---|---|---|
| Los siete laboratorios de la demostración se veían a la vez. | `living.mjs` (más de un panel visible). | Una regla `display:grid` posterior pisaba el `display:none`. |
| El SVG del mapa inflaba las filas a ~126 px en escritorio. | Captura a 1440. | SVG en posición absoluta dentro de su celda. |
| El PDF del plan no terminaba nunca. | El recorrido se colgaba; bisección ocultando piezas. | Estilos de impresión del constructor (sin rejilla, sin sticky, sin scroll). La prueba ahora tiene límite de 30 s. |
| Errores de consola en cada navegación. | `personas.mjs`. | Se descartó View Transitions entre documentos. |
| LCP inflado por un fundido de entrada de página. | `lcp-debug.mjs`. | Se quitó; nada arriba del pliegue empieza transparente. |
| Región con scroll no enfocable en el constructor. | axe. | Se quitó el scroll interno. |
| Contraste bajo durante la revelación del resultado (30 elementos). | Suite e2e de escritorio (axe con movimiento). | Revelación sin opacidad. |
| Mediciones de rendimiento infladas (5–13 s). | La portada de producción, sin cambios, medía igual. | 35 navegadores de prueba colgados; se cerraron y se volvió a medir intercalando. |
| La prueba nueva del selector agotaba el límite de sesiones del servidor en staging. | `living.mjs` (24 errores «no se llegó al selector»). | La pieza corre en dos anchos salvo que se pida sola. |
| La prueba tomaba un enlace del mapa por el botón principal. | `personas.mjs` (tiempo agotado). | Selector de la prueba acotado a `a.btn`. |

## Evidencia

- `docs/evidence/living/before/` — estado inicial (commit fc1f0a7).
- `docs/evidence/living/after/` — local: texto visible de cada pantalla (`*.txt`) y capturas de las piezas.
- `docs/evidence/living/qa/` — demostración y selector por ancho.
- `docs/evidence/living/staging/` — recorridos en staging.

Se conservan los `.txt` de todos los recorridos y una selección de capturas; el resto se puede regenerar con los
guiones.
