# EVIDENCE — Identity & Future (04/12/2026)

Todo se repite con el comando indicado, en la rama `identity-future-commercial`. Personas y datos ficticios; las
compras son de la pasarela de PRUEBA local (servidor con `--var CHECKOUT_ENABLED:true`, solo en la máquina local).
Nada de esto es un resultado de usuarios reales ni una venta.

## 1. Pruebas automáticas
| Qué | Comando | Antes (`f521708`) | Ahora |
|---|---|---|---|
| CI completo (lint, tipos, unitarias, integración, seguridad, catálogo, readiness, contenido, compuerta de venta, build) | `npm run ci` | 489/489, código 0 | **527/527 (37 archivos), código 0** |
| Matriz del paquete T01–T40 | `npx vitest run tests/security/identity-future.test.ts` | — | 34/34 |
| Migración 0007 ida y vuelta sobre base anterior con datos | `npx vitest run tests/integration/migration-0007.test.ts` | — | 4/4 |
| Contenido (48 laboratorios, 33 unidades, 20 plantillas) | `npm run future:check` | 45 labs, 0 errores | 48 labs, 0 errores, 2 avisos (labs extra no principales de una unidad, a propósito) |
| Compuerta de venta | `npm run release:check:ci` | OK, venta cerrada | OK, venta cerrada en los tres entornos |

Pruebas existentes adaptadas (no borradas): la fixture común suma las dos respuestas de air-6; la versión esperada del
snapshot pasa de air-5 a air-6; una prueba de la revelación fija `CHECKOUT_ENABLED=false` (como los entornos reales);
dos pruebas combinatorias pesadas tienen 90 s de límite (fallaban por tiempo bajo carga, no por resultado).

## 2. Recorridos reales (Playwright contra la app local, `scripts/qa/future-journey.mjs`)
Cada recorrido falla ante errores de consola, desborde horizontal, texto con opacidad < 0,99 y violaciones de axe
(WCAG 2.2 A/AA automatizable). Carpetas en `evidence/journeys/`.

| Carpeta | Persona y condiciones | Resultado |
|---|---|---|
| `t04-tiers-us2` | T04 administración, es, 390, dos ofertas, mercado EE.UU.; compra de prueba Identity Pro → análisis → upgrade | 0 errores; orden Pro `delivered` con alcance `identity`, luego upgrade |
| `t04-en-1440` | T04, en, 1440, dos ofertas, compras Pro + upgrade, axe, capítulos | 0 errores |
| `t11-es-390c` + `t11-es-390-fix` | T11 sin profesión creativa, es, 390, oferta única, compra AI Future, axe | Primera corrida: 1 hallazgo de axe (contraste del subtítulo del análisis) → corregido → 0 errores |
| `t12-en-1440` | T12 sin profesión analítica, en, 1440, dos ofertas, axe, capítulos | 0 errores |
| `widths` + `widths-fix` | T12, es, 320/360/430/768, axe | Primera corrida: tabla de la práctica desplazable sin foco a 320/360 → corregido (región enfocable) → 0 errores |
| `t09-es-390` | T09 casi todo «No sé», es, 390, dos ofertas | 0 errores; Identity Pro **no se ofrece** y dice qué falta (T35); el texto de la oferta se ajustó a «una opción» |
| `t17-nojs` | T17 sin JavaScript, es, 390 | 0 errores; 51 preguntas en una página |
| `t03-en-390` | T03 enfermería, IA prohibida, en, 390, oferta única, axe | 0 errores |
| `staging` | Contra staging real (ver §4) | ver §4 |

Carpetas `t04-tiers`, `t04-tiers-us`, `t11-es-390` y `t11-es-390b` son corridas descartadas mientras se corregía el
script (selector de la oferta) y un hallazgo real (la ruta sin profesión no era vendible; ID-09). Se conservan.

## 3. Hallazgos durante la ronda (todos corregidos y con prueba)
1. El registro de air-6 como versión vigente no se había aplicado (reemplazo sobre un archivo con CRLF que falló en
   silencio): detectado porque las sesiones nuevas seguían en air-5; corregido y cubierto por T11 (quiz_version air-6).
2. La ruta sin profesión no se podía comprar (regla heredada de la ocupación): ID-09, solo para air-6.
3. «Qué evitar» sacaba una unidad del mapa, contra lo que promete la pregunta: ahora solo ordena (prueba M06).
4. Mercado sin precio (Argentina) mostraba tarjetas sin importe: se muestra el previsto internacional (ID-10).
5. Evidencia del estilo con ids internos («connector») y condiciones con valores crudos («both»): textos legibles.
6. Accesibilidad: contraste del subtítulo del análisis; tabla desplazable sin foco a 320/360 px.
7. Con dos ofertas y Pro no elegible, el texto decía «dos opciones»: ahora depende de las ofertas reales.

## 4. Staging (autorizado por el paquete)
Versión `42332d28-0acf-4b2a-a477-e181ddf43cef` en https://futuro-staging.asistente-demo.workers.dev, migración 0007
aplicada (marcador D1 previo `00000705-00000000-00005137-3a2c984ddea78131baf4939f17ab5c79`). `/health`:
`checkout:false`. Aviso con `?oferta=control` y `?oferta=tiers` muestra los precios de cada variante y «Vista de
prueba: precios previstos; no se aceptan pagos reales». Recorridos contra staging: T04 (es, 390, dos ofertas, 42 preguntas) y T12 (en, 1440, oferta única, 47 preguntas), **0 errores** con axe (`evidence/journeys/staging/`).

**Producción no se tocó**: sigue en `21e3296a` (Your AI Future), sin la migración 0007.

## 5. Eventos (spec 06 §3) — equivalencias (ID-12)
| Spec | Evento real | Propiedades |
|---|---|---|
| landing_view | `landing_view` | variante de experimentos, idioma, mercado |
| demo_start / demo_complete | `demo_started` / `demo_completed` | placement, correct |
| assessment_start / complete | `quiz_start` / resultado (`preview_view`) | quiz_version |
| first_practice_start / complete | `practice_attempted` | source, lab_type, passed |
| offer_view | `offer_view` | price_version (open/closed), variant, skus |
| offer_select / interest | `offer_select` + `presale_interest` | sku, variant (sin importe) |
| checkout_start | `checkout_start` | order_ref, value, currency, sku, offer_variant |
| purchase_verified / upgrade_verified | `purchase_confirmed` | value (incremental en el upgrade), currency, sku |
| refund_verified | `refund_confirmed` | value, currency, sku |
| learning_return / unit_complete | `path_resumed`, `artifact_saved` | screen, kind |

Probado: ninguna respuesta, preocupación ni texto libre llega a la analítica (T36/T37); los eventos de prueba se
marcan como tales.

## 6. Lo que no se ejecutó (declarado)
- e2e histórica de Playwright en Firefox y WebKit (B-11): no re-ejecutada; los recorridos de esta ronda usan Chromium.
- Medición de rendimiento de laboratorio (LCP/CLS) de las pantallas nuevas.
- Ninguna validación con personas, proveedor ni revisión profesional (H01–H06).
