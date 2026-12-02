# SECURITY — modelo de amenazas y controles

| Amenaza | Control implementado | Prueba |
|---|---|---|
| IDOR sobre el informe premium | Consulta única que exige sesión dueña + entitlement activo + orden paga; 404 sin enumeración | `tests/security/http.test.ts` («B no accede a nada de A»), `tests/integration/billing.test.ts` (A21), E2E |
| Webhook falsificado | Firma `x-signature` (HMAC-SHA256, manifiesto oficial), comparación en tiempo constante, consulta autoritativa a la API | billing.test «firma inválida», E2E A13 |
| Replay / doble acceso | `webhook_inbox` único por huella, jobs deduplicados, `UNIQUE(provider, provider_payment_id)`, `UNIQUE(order_id)` en entitlements, transiciones con `WHERE status = actual` | billing.test A14/A27 |
| Manipulación de precio | Importe desde `price_versions` (inmutable por trigger); el cliente no envía importes; discrepancia → cuarentena | http.test A11, billing.test A16 |
| Return URL falsificada | La vuelta del checkout solo dispara una conciliación contra MP | http.test A12 |
| Robo de sesión | Token 256 bits en cookie HttpOnly/Secure/SameSite=Lax; en la base solo HMAC con pimienta; expiración; revocación en borrado; tokens nunca en analítica | sessions/privacy tests |
| CSRF | Verificación de `Origin` en toda mutación con cookie; panel con token CSRF HMAC y cookie SameSite=Strict en `/admin` | E2E CSRF, http.test admin |
| XSS | JSX con escape automático; CSP `script-src 'self'; style-src 'self'` sin `unsafe-inline`; sin HTML arbitrario del contenido | lint (`scripts/lint.mjs`) bloquea estilos/scripts en línea |
| Inyección SQL | Solo sentencias preparadas con `bind`; validación zod de toda entrada | revisión de código |
| Fuerza bruta / spam de recuperación | Rate limit por IP (HMAC, sin IP cruda): sesiones 20/10 min, órdenes 10/10 min, recuperación 5/15 min, soporte 10/h, login admin 10/15 min; respuesta uniforme | billing.test recuperación |
| Filtración de secretos | `.dev.vars` y `.env*` ignorados; lint de patrones de credenciales; config valida pimienta ≥ 32 | lint, http.test «sin pimienta» |
| Abuso del panel | Token + TOTP (RFC 6238), cookie firmada 8 h, auditoría append-only (trigger) | http.test admin |
| Datos personales en logs | Logs estructurados solo con ruta y tipo de error; lint bloquea `console.log` con correo/token/respuestas | lint |
| Sandbox en producción | `buildServices` rechaza sandbox con `APP_ENV=production`; rutas `/sandbox` y `/dev` responden 404; release:check | http.test A35/A39 |
| Costos / DoS | Tamaño máximo de cuerpo 32 KB (webhook 16 KB), reintentos acotados (8, backoff hasta 6 h) | — |
| Cadena de suministro | Versiones fijadas, lockfile, 2 dependencias de runtime (hono, zod) | `npm audit --omit=dev` en CI |
| Recomendación insegura | Gate de fuentes, avisos en profesiones reguladas, actividades de exploración sin prácticas peligrosas | revisión editorial (humana) |
| Backups | D1 Time Travel (la ventana depende del plan: verificar en la documentación de Cloudflare antes de fijar el RPO) + `wrangler d1 export` periódico | `ops:restore-drill` local OK (A31); repetir en staging |

## Hallazgos corregidos en esta sesión

1. El borrado de datos usaba `NOT IN (SELECT result_id …)` y fallaba en silencio con nulos; además chocaba con el historial de órdenes. Reescrito con cascadas y anonimización, con pruebas.
2. `/dev/correos` estaba habilitado en staging (público) y los correos incluyen enlaces de acceso. Ahora solo desarrollo/test, y los cuerpos solo se guardan allí.
3. Con `Referrer-Policy: no-referrer` Chrome envía `Origin: null` y los formularios propios fallaban el control CSRF; se usa `same-origin`.

4. Hono 4.13.15 tenía avisos públicos (entre ellos, middleware comodín que el router podía saltear, justo donde viven CSRF y cabeceras). Actualizado a 4.13.20; `npm audit --omit=dev` en 0 y en CI.
5. Con teclado, las flechas cambiaban de pregunta solas (avance automático): ahora solo se avanza con Enter o «Siguiente».
6. La tabla comparativa desplazable no era enfocable con teclado (axe): ahora es una región con nombre y `tabindex`.

7. (staging) Carrera en el navegador: «Ver mi resultado» no esperaba el guardado en vuelo de la última respuesta y la perdía al navegar. Corregido con un único guardado en vuelo que el envío espera; E2E con red lenta simulada que falla con el código anterior.
8. (staging) Carrera en el servidor: subir la revisión y escribir respuestas eran dos pasos; un cálculo intermedio congelaba un resultado incompleto. Ahora es una transacción condicionada a la revisión.
9. Verificado en staging: Cloudflare rechaza un `cf-connecting-ip` puesto por el cliente (error 1000), así que el límite por IP no se saltea falsificando la cabecera.

## Hecho en local y en staging (28/11)

Ensayo de restauración (`ops:restore-drill`), carga concurrente (`qa:load`), vitals (`qa:vitals`), E2E en 4 navegadores. Alertas al operador por correo (`OPERATOR_EMAIL`): probadas en integración; en staging el correo solo se registra.

## Pendientes

Revisión de la CSP contra la redirección real de Mercado Pago (requiere credenciales de prueba); prueba con lector de pantalla real; revisión externa de seguridad antes de escalar.

## FUTURO 2.0 · 28/11/2026 (FASE 22)
- **Concurrencia de cobro:** una orden abierta por resultado (índice único parcial). Las transiciones de estado se escriben junto con su evento en una sola transacción, y hay alerta de cobro doble entre órdenes del mismo informe (ADR-014).
- **Habilitación comercial:** compuerta en tiempo de ejecución que no se puede saltear con una variable (ADR-013).
- **Indexación:** sitemap y canonical solo en páginas públicas. `/compartir` ahora también figura en `Disallow`, además del `noindex` que ya tenía.
- **Analítica:** los eventos nuevos (`payment_pending`, `chargeback`, `recovery_requested`) no llevan correo, hash ni IP (prueba en `concurrency.test.ts`).
- **Dependencias:** `npm audit` sin vulnerabilidades, en producción y en desarrollo.
- **Auditoría adversarial interna** con un agente independiente: `docs/ADVERSARIAL_AUDIT_2026-11-28.md`. Es una revisión de IA, **no** una revisión de seguridad externa.
- **Pendiente:** revisión de seguridad externa por una persona antes de escalar el gasto.
