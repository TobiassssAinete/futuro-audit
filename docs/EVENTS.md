# EVENTS — diccionario de analítica (FASE 17)

Código: `src/services/events.ts`. Los eventos se guardan en la tabla `events` de D1, en la base propia, sin terceros.

**Columnas comunes de cada evento:**
- `event_id`: único, para deduplicar;
- `created_at`;
- `type`;
- `props`: solo las claves permitidas y con valores seguros;
- `experiment` y `variant`;
- `angle` y `utm_*`: atribución de primer toque;
- `env`: separa producción de prueba y sandbox;
- `is_internal`.

**Versión:** `quiz_version` en `quiz_start` y `quiz_complete`; la del algoritmo y la del catálogo quedan en el resultado congelado.

**Retención:** eventos crudos 90 días (`RETENTION.eventsRawDays`); los agregados del panel no tienen datos personales.

**Nunca entran:** respuestas, perfil, ocupaciones, segmento, correo (ni hasheado), IP.

| Evento pedido (FASE 17) | Evento | Origen | Propiedades | Propósito |
|---|---|---|---|---|
| LandingView | `landing_view` | servidor | variant, device | Tráfico por ángulo y dispositivo |
| QuizStart | `quiz_start` | servidor | quiz_version | Inicio del embudo |
| QuestionViewed | `question_view` | navegador | question_id, ordinal | Abandono por pregunta |
| QuestionAnswered | `question_answered` | servidor | question_id, latency_bucket | Dificultad por pregunta |
| QuizAbandoned | derivado: `quiz_start` sin `quiz_complete` a las 24 h | panel | — | Abandono; no hace falta otro evento |
| QuizCompleted | `quiz_complete` | servidor | quiz_version, duration_bucket | Finalización |
| FreeResultViewed | `preview_view` | servidor | result_version | Resultado visto |
| PremiumOfferViewed | `offer_view` | navegador | price_version | Oferta vista |
| CheckoutStarted | `checkout_start` | servidor | order_ref, value, currency | Inicio de pago (uno por orden: un doble clic no lo duplica) |
| PaymentPending | `payment_pending` | servidor | value, currency | Pagos en efectivo o en revisión |
| PurchaseConfirmed | `purchase_confirmed` | servidor, al verificar el pago | value, currency | **Fuente de verdad financiera** (junto con la conciliación) |
| ReportDelivered | `report_delivered` | servidor | channel | Entrega |
| ReportDownloaded | `report_download` | navegador | format | Uso del PDF |
| — | `comparator_sort` | navegador | key | Qué criterios importan (hipótesis P5 de POSITIONING) |
| RecoveryRequested | `recovery_requested` | servidor | matched (sí o no) | Recuperaciones fallidas |
| Refund | `refund_confirmed` | servidor | value, currency | Reembolsos |
| Chargeback | `chargeback` | servidor | value, currency | Contracargos |
| ResultShared | `share_created` | servidor y navegador | format | Recomendación |
| ReferralVisit | `referral_visit` | servidor | referral | Visitas por enlace compartido |
| ReferralPurchase | PENDIENTE: requiere asociar el código de referido a la orden | — | — | Se implementa si los enlaces compartidos generan visitas (no antes) |
| — | `satisfaction_submitted` | servidor | rating 1–5 | Satisfacción posterior a la compra |
| — | `delivery_error`, `age_gate_declined`, `experiment_exposure` | servidor | code / — | Operación y experimentos |

**Prueba:** `tests/integration/concurrency.test.ts` («eventos de embudo del servidor»), que además verifica que no se guarde ningún correo.
