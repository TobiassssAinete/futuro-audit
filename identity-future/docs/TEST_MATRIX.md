# TEST_MATRIX — los 40 escenarios del paquete (qa/07)

Archivo principal: `tests/security/identity-future.test.ts` (cada prueba lleva su ID). «Otra suite» = ya cubierto
antes y re-ejecutado en esta ronda con el resto de `npm run ci`. «Recorrido» = Playwright contra la app local
(`scripts/qa/future-journey.mjs`), ver `EVIDENCE.md`. Personas y datos ficticios; pagos de la pasarela de prueba.

| ID | Escenario | Dónde se verifica | Estado |
|---|---|---|---|
| T01 | Administración, novato, móvil, 15 min | identity-future T01 (semana 1 con primera sesión, ninguna semana > 15) | Pasa |
| T02 | Administración, avanzado, escritorio | identity-future T02 (verificación observada no se agenda, otro proyecto) | Pasa |
| T03 | Sin profesión, creativo | identity-future T03/T04; recorrido T11 es/390 con compra | Pasa |
| T04 | Sin profesión, analítico | identity-future T03/T04 (otra práctica, otra plantilla, otra oportunidad); recorrido T12 en/1440 | Pasa |
| T05 | Contador avanzado (E01/E04) | Otra suite: `future.test.ts` (matriz de personas, labs aplicados de contabilidad) | Pasa |
| T06 | Enfermería sin IA permitida | Otra suite: `future.test.ts` persona T03; recorrido T03 en/390 | Pasa (ver EVIDENCE) |
| T07 | Preferencia mixta | identity-future T07/T08 | Pasa |
| T08 | Abierta / muchos «No sé» | identity-future T07/T08; T35; recorrido T09 | Pasa |
| T09 | Cambiar una respuesta | identity-future T09 (oportunidades estables) | Pasa |
| T10 | Cambiar solo la preocupación | identity-future T10 (6 valores: mismo camino, misma identidad, misma oferta) | Pasa |
| T11 | Cambiar idioma durante el test | identity-future T11 (variante fija en la sesión, air-6) | Pasa |
| T12 | Reanudar tras cerrar | Otra suite: `readiness-pages.test.ts` (sin JS), `readiness-http.test.ts` | Pasa |
| T13 | Cambiar profesión | Otra suite: `future-pages.test.ts` T18 (aplicar a una profesión conserva el resultado anterior) | Pasa |
| T14 | Cambiar disponibilidad | identity-future T14; `future.test.ts` T16 | Pasa |
| T15 | Solo herramientas gratis | identity-future T15/T16; Control Center sin precios (`future-pages.test.ts`) | Pasa |
| T16 | Permiso no conocido | identity-future T15/T16 (datos inventados, lista con «fictitious_data») | Pasa |
| T17 | Control A | identity-future T17 (servicio) y T17/T18/T32 (HTTP, precio antes del test) | Pasa |
| T18 | Variante B | identity-future T18 HTTP (dos ofertas, misma utilidad gratis byte a byte) | Pasa |
| T19 | Compra Pro sandbox | identity-future T19; recorrido T04 con compra por la interfaz | Pasa |
| T20 | Compra Future sandbox | identity-future T20; recorrido T11 con compra | Pasa |
| T21 | Upgrade válido | identity-future T21 (1000 centavos, crédito único, total 1499); recorrido T04 | Pasa |
| T22 | Upgrade inválido | identity-future T22 (6 casos puros + Pro reembolsado) | Pasa |
| T23 | Webhook duplicado/desordenado | identity-future T23 (un derecho, un evento, conciliación) | Pasa |
| T24 | Dos pestañas | identity-future T24; `concurrency.test.ts` | Pasa |
| T25 | URL/API directa de contenido pago | identity-future T18/T25 (análisis → 303 a la oferta, privado); `future-pages.test.ts` T20 | Pasa |
| T26 | Otro usuario conoce el id | identity-future T26 | Pasa |
| T27 | Reembolso y contracargo | identity-future T27 (upgrade → IDENTITY; Pro con upgrade → sigue + alerta; contracargo → FREE) | Pasa |
| T28 | Resultado histórico/vocacional | identity-future T28; `migration-0007.test.ts` (ida y vuelta) | Pasa |
| T29 | Checkout desactivado | identity-future T29 (ningún SKU, ni por API); `release:check:ci` | Pasa |
| T30 | Sin JS / movimiento | Recorrido T17 sin JavaScript; capturas con movimiento reducido (por defecto) | Ver EVIDENCE |
| T31 | Anchos 320–1440 | Recorrido «widths» (320, 360, 430, 768) + 390 y 1440 | Ver EVIDENCE |
| T32 | ES/EN | identity-future T32 (mismas claves) y T17/T18/T32 (aviso en los dos idiomas) | Pasa |
| T33 | Práctica R03/R04 | identity-future T33 (corrección + CSV con los dos vacíos) | Pasa |
| T34 | Práctica sin profesión | identity-future T34 (A es la única viable, calculado desde la tabla) | Pasa |
| T35 | Pro sin evidencia | identity-future T35; recorrido T09 | Pasa |
| T36 | Expurgo / analítica | identity-future T36/T37 (sin preocupaciones ni respuestas en eventos); `privacy.test.ts` (borrado) | Pasa |
| T37 | Métricas sandbox vs real | identity-future T36/T37 (interés no es compra); eventos sandbox marcados | Pasa |
| T38 | Abandono y retorno | identity-future T38 | Pasa |
| T39 | E06–E13 históricos | Otras suites completas (`interpretations`, `readiness-*`, `exercise-audit`, `editorial`) re-ejecutadas | Pasa |
| T40 | Pro vs gratis con la misma respuesta | identity-future T40 (recorte en el servidor) y T18 HTTP (nada de Pro en el HTML gratis) | Pasa |

No confundir: que pasen no valida comprensión, utilidad, precio ni el instrumento. Eso son los gates H01–H06.
