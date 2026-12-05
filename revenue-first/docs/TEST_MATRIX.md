# TEST_MATRIX — las 56 pruebas del paquete (06_QA_Y_CRITERIOS.md)

«RF» = `tests/security/revenue-first.test.ts` (26 pruebas, cada una con su ID). «Estrés» = `scripts/qa/quiz-stress.mjs`
en Chromium, WebKit y Firefox. «Recorrido» = `scripts/qa/test-journey.mjs`. «Otra suite» = existente, re-ejecutada en
`npm run ci` (553/553). PASS = ejecutado y verificado; PARCIAL = ejecutado con un límite dicho; HUMANO = no se cierra
con código.

| ID | Prueba | Dónde | Estado |
|---|---|---|---|
| Q01 | Entrada ES/EN | RF Q01; recorridos ES/EN | PASS |
| Q02 | UTM y regreso | RF Q02 (cohortes fijas); `captureUtm` en la entrada | PASS |
| Q03 | Menor de edad | RF Q03 | PASS |
| Q04 | Opción única air-7, historial intacto | RF Q04/Q51 | PASS |
| Q05 | Doble toque | Estrés (3 motores) | PASS |
| Q06 | Teclado y radio | Cliente: letras A–I, foco en la pregunta nueva; axe en recorridos | PARCIAL (sin prueba manual con lector de pantalla) |
| Q07 | Retroceso durante la transición | Estrés (3 motores) | PASS |
| Q08 | Cambio de respuesta ramificada | RF Q08 | PASS |
| Q09 | Sin red tras respuestas | Estrés (sin red + recarga) | PASS |
| Q10 | Cerrar antes del ACK | Cola en el dispositivo + envío al salir (`keepalive`) | PARCIAL (probado recarga; cierre real de pestaña no automatizado) |
| Q11 | 409 dos pestañas | RF Q11/Q12 | PASS |
| Q12 | 400 lote inválido | RF Q11/Q12 (devuelve la pregunta) | PASS |
| Q13 | 429/500 | Cliente con espera creciente y mensaje | PARCIAL (lógica revisada; sin inyección de 500 automatizada) |
| Q14 | Final con pendientes | RF Q14/Q15 | PASS |
| Q15 | Cierre concurrente | RF Q14/Q15 | PASS |
| Q16 | Progreso adaptativo | Cliente: respondidas / vigentes + 1; recorridos | PASS (inspección) |
| Q17 | Descubrimiento respaldado | RF Q17/Q18 | PASS |
| Q18 | Cambiar respuesta anterior | RF Q17/Q18 | PASS |
| Q19 | NA/omitidas | RF Q19/Q24; recorrido «unknown» | PASS |
| Q20 | Miedo alto vs bajo | RF Q20 | PASS |
| Q21 | Contable vs enfermera | RF Q21/Q22 | PASS |
| Q22 | Dos personas misma ocupación | RF Q21/Q22 | PASS |
| Q23 | Sin profesión | RF Q23/Q25 | PASS |
| Q24 | Evidencia insuficiente | RF Q19/Q24, report-first | PASS |
| Q25 | Fuente y versión | RF Q23/Q25; informe muestra método y test | PASS |
| Q26 | Paywall A y B | RF Q01/Q26, Q26/Q27 | PASS |
| Q27 | Premium fuera del DOM | RF Q26/Q27 | PASS |
| Q28 | Precio 499/799 | RF Q28 | PASS |
| Q29 | Mercado sin precio | RF Q29 | PASS |
| Q30 | Bundle/upgrade | RF Q30/Q41 | PASS |
| Q31 | Upgrade concurrente | RF Q31 | PASS |
| Q32 | Webhook inválido | Otra suite: `billing.test.ts` (firma) | PASS |
| Q33 | Webhook repetido | Otra suite: `identity-future` T23, `readiness-billing` | PASS |
| Q34 | Webhook fuera de orden | Otra suite: `identity-future` T23 (conciliación) | PASS |
| Q35 | Importe/moneda incorrectos | RF Q35 | PASS |
| Q36 | Checkout cancelado | Otra suite: `billing.test.ts` «pendiente y rechazado: sin acceso, se puede reintentar» (A17) y «reutiliza la orden pendiente» | PASS |
| Q37 | Refund/chargeback | Otra suite: `identity-future` T27; RF Q31 (cotización vieja tras reembolso) | PASS |
| Q38 | Recuperación por token | Otras suites: `billing.test.ts` A20 (uniforme, un uso, expira), `readiness-billing` (otro dispositivo) | PASS |
| Q39 | Borrado de datos | RF Q39 (Clear-Site-Data + cola local) | PASS |
| Q40 | IDOR/XSS/CSRF | Otras suites `security/*`; RF Q26/Q27 (sin derecho → 303) | PASS |
| Q41 | Métricas upgrade | RF Q30/Q41 | PASS |
| Q42 | Sandbox | RF Q30/Q41 (real = 0) | PASS |
| Q43 | Eventos privados | RF Q43 | PASS |
| Q44 | 320–1440 | Recorridos 320, 390, 768, 1440 (desborde + axe) | PASS (360/430 no repetidos en esta ronda) |
| Q45 | Movimiento reducido | Recorridos con `reducedMotion: reduce`; CSS sin animación | PASS |
| Q46 | Safari/Firefox/Chromium | Estrés y recorridos en los 3 motores | PASS (WebKit ≠ Safari en iPhone real) |
| Q47 | Sin JS | RF Q47; recorrido `--nojs` | PASS |
| Q48 | Rendimiento red lenta | Estrés: LCP 1,27 s / 0,93 s local; 2,09 / 2,44 s staging | PASS (laboratorio, no RUM) |
| Q49 | Avance local | Estrés: p95 172–238 ms según motor | PARCIAL (p95 > 200 en WebKit/Firefox local) |
| Q50 | Carga 25/50 | `test-load.mjs`: 0 pérdidas, resultados únicos | PASS (local; staging pendiente de autorizar) |
| Q51 | Acceso histórico | RF Q04/Q51, Q51; suites air-6 | PASS |
| Q52 | Plan educativo | Otras suites (`future.test.ts` invariantes de presupuesto y permisos) | PASS |
| Q53 | Gates sin aprobación | RF Q53 | PASS |
| Q54 | Entrega y soporte | Otras suites (entrega con correo, recuperación); recibo/política: HUMANO | PARCIAL |
| Q55 | Migración ida/reversa | RF Q55; `migration-0007` | PASS |
| Q56 | Prueba humana | — | HUMANO |
