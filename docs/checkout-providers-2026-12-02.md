# Proveedores de cobro para FUTURO (verificado el 2 de diciembre de 2026)

Caso exacto: venta única de USD 14,99 de un producto educativo digital (programa de aprendizaje personalizado entregado en línea), vendido a todo el mundo con Estados Unidos primero, operado por una persona física residente en Argentina, sin empresa en EE. UU. ni en la UE.

Cómo leer este documento: **VERIFICADO** significa que lo leí hoy en una página oficial del proveedor (URL al lado). **INCIERTO** significa que la página oficial no lo dice, no abrió, o solo lo vi en terceros. Ninguna fila implica aprobación: todos los proveedores revisan la cuenta y el producto antes de habilitar cobros, y pueden rechazar.

## Resumen

| Proveedor | ¿Vendedor en Argentina? | MoR (impuestos) | Neto de USD 14,99 (antes de retiro) | Estado para este caso |
| --- | --- | --- | --- | --- |
| Paddle | No figura entre los países excluidos (VERIFICADO); retiro por transferencia o Payoneer | Sí | USD 13,74 | Candidato 1. Riesgo: política de productos centrada en software |
| Polar | Argentina en la lista de retiros (VERIFICADO) | Sí | USD 13,74 (tarjeta de EE. UU.) / 13,52 (tarjeta de otro país) | Candidato 2. Cursos figuran como aceptables |
| Dodo Payments | Argentina en la lista de países aceptados (VERIFICADO) | Sí | USD 13,99 (EE. UU.) / 13,77 (internacional) | Candidato 3. Retiro caro en montos chicos |
| Lemon Squeezy | Argentina en retiros bancarios, pero **cerrado a altas nuevas** (VERIFICADO) | Sí | n/a | Descartado |
| Stripe directo / Managed Payments | No disponible en Argentina (VERIFICADO) | Managed Payments sí, pero no para Argentina | n/a | Descartado sin empresa en el exterior |
| Gumroad | Retiro bancario a Argentina en ARS (VERIFICADO) | Sí (desde 01/01/2025) | USD 12,99 | Respaldo: caro y paga en pesos |
| FastSpring | INCIERTO | Sí | Precio no publicado | No recomendado para este tamaño |
| Creem | Argentina en la tabla de países (VERIFICADO), celda de transferencia vacía | Sí | INCIERTO | Alternativa a confirmar |
| Freemius | Argentina con al menos un método de retiro (VERIFICADO) | Sí | INCIERTO | Solo software; encaje dudoso |
| Hotmart | INCIERTO (páginas de ayuda no legibles) | INCIERTO | INCIERTO | No evaluable hoy |
| Mercado Pago | Sí (local) | No | INCIERTO | Solo como cobro local para LatAm, más adelante |

## 1. Paddle

- (a) País del vendedor. VERIFICADO: "Paddle works with software businesses anywhere in the world with the exception of the unsupported countries listed below." La lista de excluidos (Afghanistan, Belarus, Cuba, Iran, Russia, Venezuela, etc.) no incluye Argentina. La página no nombra a Argentina como admitida; solo no la excluye. https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle
- (b) MoR. VERIFICADO: "Start selling globally with Paddle as your Merchant of Record"; incluye "Global tax and regulatory compliance" y "Fraud protection, chargebacks, and buyer support". https://www.paddle.com/pricing
- (c) Comisión. VERIFICADO: "5% + 50¢" por transacción; "No monthly fees, migration fees, or hidden extras"; "If you're selling product with under 10$ value you can contact us for bespoke pricing." Cálculo: 14,99 × 5 % = 0,75 + 0,50 = 1,25 → **neto USD 13,74** (8,3 %). INCIERTO: si el 5 % se calcula sobre el precio con o sin impuesto.
- (d) Medios de pago. VERIFICADO: tarjetas, Apple Pay, Google Pay, PayPal y otros; Apple Pay y Google Pay en todos los países salvo IN y TR, para compras únicas y suscripciones. https://developer.paddle.com/concepts/payment-methods/overview
- (e) Restricciones de producto. VERIFICADO: Paddle está pensado para "software companies (including B2B SaaS, Consumer Software, and Games)". Categorías prohibidas relevantes: "Where there is no bona fide software or service sold"; "Certifications and exam preparation services", incluidos "any certifications or courses for which the business is not the owner or creator of the underlying product"; servicios humanos y coaching no ligados a un software; "get-rich-quick schemes"; y, dentro de generación de contenido, "Automated decision-making or categorization of people". La lista "is not an exhaustive list". La página no menciona cursos en línea propios, libros electrónicos ni evaluaciones. https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle
  - Lectura para FUTURO (interpretación, no dato): el producto es una aplicación web propia que genera un programa, lo que encaja como software de consumo. Los dos puntos sensibles son que el cuestionario se describa como "categorización de personas" y que el producto se vea como un PDF sin software detrás. La descripción debe decir que es una aplicación de aprendizaje, con contenido propio, sin certificación ni promesa de resultado.
- (f) Alta. VERIFICADO (revisión de dominio): "Site must be live and secured with an SSL certificate (HTTPS)"; "Terms and Conditions, Refund Policy, and Privacy Policy (these must be clearly accessible via navigation on your website)"; "Pricing details or a pricing page (a screenshot is acceptable if not yet available)"; "A clear description of your product or service"; "Include the company name or sole proprietor's brand (legal name preferred for sole proprietors) in the Terms & Conditions". La página no pide identificación fiscal. https://www.paddle.com/help/start/account-verification/what-is-domain-verification — INCIERTO: documentos exactos de identidad para una persona física argentina (la página de verificación de cuenta dio 404).
- (g) Retiros. VERIFICADO: "You can receive your payment either via wire transfer or Payoneer"; pagos una vez por mes; umbral "the minimum being $100 adjustable all the way to $100,000"; lo que no llega al umbral pasa al mes siguiente. https://www.paddle.com/help/manage/get-paid/when-and-how-do-i-get-paid — Comisiones de retiro, VERIFICADO: "Paddle will not add any fees beyond the Paddle fee on payouts made to you"; por SWIFT "These transfers will incur a wire fee of $/€/£15" más comisiones de bancos intermediarios; Payoneer: "You are subject to all Payoneer fees"; margen de conversión "up to 1.5%" si se retira en otra moneda. https://www.paddle.com/help/manage/get-paid/is-there-a-fee-taken-for-payouts — INCIERTO: que Payoneer o la transferencia funcionen de hecho hacia Argentina (la página no nombra países). PayPal como retiro no aparece en estas páginas.
  - Efecto práctico: hacen falta 8 ventas para llegar a USD 100, y un SWIFT de USD 15 se come el 15 % de ese primer retiro. Conviene Payoneer o subir el umbral.
- (h) Reembolsos, contracargos, webhooks. VERIFICADO: `transaction.completed` es el evento recomendado para confirmar el pago y entregar; verificación de firma; responder 200 en cinco segundos; en producción "up to 60 attempts in total over about two days"; "your handler may receive the same event more than once"; no se garantiza el orden; usar `event_id` para "skip events you've already processed". https://developer.paddle.com/webhooks/overview y https://developer.paddle.com/webhooks/respond-to-webhooks — Contracargos incluidos en el precio (ver b). INCIERTO: política de reembolsos al comprador y costo por contracargo (no abrí esa página hoy).

## 2. Polar

- (a) País. VERIFICADO: "Polar pays out through Stripe Connect Express to individuals and businesses in the countries below." Fila de Sudamérica: "Argentina, Bolivia, Chile, Colombia, Ecuador, Guyana, Paraguay, Peru, Uruguay". https://polar.sh/docs/merchant-of-record/supported-countries
- (b) MoR. VERIFICADO (documentación bajo "merchant-of-record"; las comisiones se calculan sobre el total que paga el cliente, impuesto incluido).
- (c) Comisión. VERIFICADO: plan Starter gratuito "5% + 50¢"; Pro "3.8% + 40¢" por USD 20 al mes; "+1.5% for cards issued outside the US"; la tarifa "4% + 40¢" es solo para organizaciones creadas antes del 27 de mayo de 2026. Disputa: USD 15 "deducted from your balance whatever the outcome". En reembolsos "The original transaction fees aren't returned to you". https://polar.sh/docs/merchant-of-record/fees — Cálculo Starter: 1,25 → **neto USD 13,74** con tarjeta de EE. UU.; con tarjeta de otro país 1,25 + 0,22 = 1,47 → **USD 13,52**.
- (d) Medios de pago. INCIERTO: la documentación que abrí solo dice que el procesador es Stripe; no encontré la lista de métodos (tarjetas es seguro; Apple Pay y Google Pay sin confirmar en página oficial).
- (e) Productos. VERIFICADO: aceptables "Software & SaaS", "Templates, eBooks, PDFs, code, ..." y, bajo contenido premium, "courses, and content requiring a subscription". Prohibidos: "Human services", "Physical products", "Standardized test prep platforms reselling real or past exam questions". Restringidos (revisión adicional, pueden rechazar): "eBooks", "AI Content Generation tools (text, image, video, voice)", "Resume, hiring, or exam tools", "Marketing services". https://polar.sh/docs/merchant-of-record/acceptable-use
  - Lectura para FUTURO: un programa de aprendizaje automatizado entra en "courses". Evitar presentarlo como herramienta de currículum, contratación o examen.
- (f) Alta. VERIFICADO: antes de cobrar o retirar hay que completar producto, checkout, verificación de identidad del titular, cuenta de retiro, descripción del producto, sitio web accesible y correo de soporte verificado; revisión automática inicial de uno a dos minutos; nuevas revisiones "as their sales grow, and when their products change"; exigen una tasa de contracargos de 0,4 %; los retiros quedan retenidos mientras dure una revisión. https://polar.sh/docs/merchant-of-record/account-reviews — No pide empresa: paga a "individuals and businesses".
- (g) Retiros. VERIFICADO: cuenta Stripe Connect Express vinculada a tu banco; "Payouts are manual"; "Payout fee: 0.25% + $0.25 per payout"; "Cross-border transfer fee: between 0% and 1.25% of the payout, depending on your payout account's country"; "Active payout account fee: $2, charged on a payout when you haven't had another payout in the previous 30 days"; mínimo USD 10 para monedas no listadas aparte. https://polar.sh/docs/features/finance/payouts — INCIERTO: en qué moneda llega el dinero a un banco argentino (probablemente pesos, a un tipo de cambio que no pude verificar) y si Stripe exige datos fiscales argentinos (CUIT) en el alta Express. Sin Payoneer, Wise ni PayPal.
- (h) Webhooks. VERIFICADO: reintentos con espera exponencial, 10 intentos; éxito solo con 2xx en 10 segundos; firma Standard Webhooks; "Make handlers idempotent on the `webhook-id` header, since retries and redeliveries reuse it"; los eventos pueden llegar desordenados. Evento `order.paid` para la entrega. Polar puede reembolsar por su cuenta hasta 60 días después de la compra para evitar una disputa. https://polar.sh/docs/integrate/webhooks/delivery

## 3. Dodo Payments

- (a) País. VERIFICADO: Argentina figura en la lista de países aceptados, con la nota "Payouts are supported only in the countries and regions listed above." y "Merchant accounts are supported only where KYC documentation is issued in the countries listed above." https://docs.dodopayments.com/miscellaneous/accepted-countries-and-territories
- (b) MoR. VERIFICADO de forma indirecta: los impuestos calculados en cada pago se descuentan y se remiten a la autoridad fiscal (página de retiros). Se presenta como merchant of record.
- (c) Comisión. VERIFICADO: "4% + 40c per domestic US transaction (cards & wallets)"; "International payments (cards and APMs outside the US) add +1.5%"; reembolso USD 1; disputa USD 30. https://dodopayments.com/pricing — Cálculo: 0,60 + 0,40 = 1,00 → **neto USD 13,99** (EE. UU.); internacional 1,22 → **USD 13,77**.
- (d) Medios de pago. VERIFICADO: Apple Pay "Global, including India"; Google Pay "Global (except India)"; Apple Pay necesita verificación de dominio solo en checkout embebido, no en el alojado; Google Pay no aparece en Safari ni en iOS. https://docs.dodopayments.com/features/payment-methods/digital-wallets
- (e) Productos. VERIFICADO: bienvenidos "SaaS & AI products", "Digital goods", "Templates, Plugins & Apps". Prohibidos: "Digital products with limited or unclear value", incluidos "AI-generated PDFs with little value"; "placeholder or pre-launch offerings"; "wealth-building courses"; afirmaciones "Miracle, Misleading, or Unverifiable"; "Manual Digital Services". Requieren revisión caso por caso: "E-books and written digital publications", "AI Content Generation tools", "Resume, hiring, or exam tools". Los cursos y el contenido educativo no figuran como categoría aceptada ni prohibida. https://docs.dodopayments.com/miscellaneous/merchant-acceptance
- (f) Alta. VERIFICADO: admite personas físicas ("You're a creator or sole proprietor"); pasos: información del producto, verificación de identidad con documento oficial emitido por un país aceptado, verificación bancaria; identificación fiscal opcional; "Publish your site before you submit"; el sitio debe mostrar sin cuenta precio, Terms of Service, Privacy Policy, Refund and Cancellation Policy y contacto; "Your live site must match what you enter in the form"; "Most reviews finish within 1–3 business days". https://docs.dodopayments.com/miscellaneous/verification-process
- (g) Retiros. VERIFICADO: ciclo por defecto "bi-monthly" (días 4 y 18); umbral USD 100, mínimo configurable USD 50; "the payout fee is $5 for payouts below $1,000"; SWIFT en USD para negocios fuera de EE. UU.: USD 25 por transferencia; transferencia bancaria local "typically credited in your local currency, with no per-wire fee"; "Payoneer is treated as a regular bank account"; la cuenta puede estar en otro país si está a tu nombre. https://docs.dodopayments.com/features/payouts/payout-structure y https://dodopayments.com/pricing — INCIERTO: qué ruta aplica a Argentina (local en pesos o SWIFT en dólares). Con SWIFT, un retiro de USD 100 costaría USD 30.
- (h) Webhooks y API. VERIFICADO que existen API de pagos, reembolsos, disputas y webhooks (índice de la documentación). INCIERTO: detalle de reintentos e idempotencia (no abrí esa página).

## 4. Lemon Squeezy — descartado

- VERIFICADO: la página oficial de países muestra el aviso "Lemon Squeezy is no longer accepting new sign-ups and will shut down on March 31, 2027", con un enlace "Start with Managed Payments" (Stripe). Argentina sí figura en "Bank payouts supported in the following countries", pero no sirve si no admite altas. https://docs.lemonsqueezy.com/help/getting-started/supported-countries

## 5. Stripe (directo y Managed Payments) — descartado sin empresa en el exterior

- VERIFICADO: Argentina no está en la lista de países donde Stripe está disponible (de Latinoamérica solo Brasil y México). Para negocios fuera de la lista la página ofrece Stripe Atlas ("Incorporate a US company from anywhere in the world") y dice "Payments not supported yet". https://stripe.com/global
- VERIFICADO: Managed Payments (Stripe como merchant of record) exige "Your business must be based in one of the supported business locations": CA, US, 31 países europeos, AU, HK, JP, SG. Argentina no está. Sí admite "Online courses and training" y exige "a fully automated digital product". https://docs.stripe.com/payments/managed-payments/eligibility
- Sirve solo si algún día se constituye una empresa en EE. UU.; eso es costo y obligaciones fiscales nuevas, fuera de este caso.

## 6. Gumroad — respaldo

- (a) y (g) VERIFICADO: "We currently support bank payouts in the following countries" incluye "Argentina ARS (min 4,600)"; "We can only pay out to a local bank account and in your local currency"; "All currency conversions happen based on the exchange rates at the time of sale"; mínimo estándar USD 100; "We do not support alternative payout modes like Payoneer, Wise, check, money order, wire transfer". PayPal solo donde no hay retiro bancario, con "2% payout fee". Verificación de identidad a través de Stripe. https://gumroad.com/help/article/13-getting-paid y https://gumroad.com/help/article/260-your-payout-settings-page
- (b) VERIFICADO: "Since January 1, 2025, Gumroad handles ALL your tax obligations" como merchant of record.
- (c) VERIFICADO: "10% + $0.50" en ventas directas; 30 % si la venta viene de Discover. https://gumroad.com/pricing — Cálculo: 1,50 + 0,50 = 2,00 → **neto USD 12,99**. INCIERTO: si además descuenta la comisión de procesamiento de tarjeta.
- (d) VERIFICADO: tarjetas, PayPal y métodos locales según el país del comprador. INCIERTO: Apple Pay y Google Pay.
- (e) a (h) INCIERTO: no abrí hoy la política de productos ni la documentación de webhooks. El checkout es de Gumroad, con menos control de marca.
- Inconveniente central para Argentina: paga en pesos a banco local, al tipo de cambio que aplique su procesador.

## 7. Otros

- **FastSpring.** VERIFICADO: merchant of record ("will process payments, deliver revenue, collect and remit sales taxes"); precio no publicado: "Our pricing works on a revenue-sharing model and our fees vary depending on the transaction volume". https://fastspring.com/pricing/ — INCIERTO: si acepta vendedores argentinos y cómo paga (la página de países dio 404). Orientado a empresas de software con volumen; no encaja con una venta única de USD 14,99 recién lanzada.
- **Creem.** VERIFICADO: Argentina aparece en la tabla de países admitidos; transferencia bancaria "Available in all 143 supported countries and territories", aunque la celda de Argentina está vacía; "Payout fee: 7 EUR/USD or 1% of the payout amount, whichever is higher." https://docs.creem.io/merchant-of-record/supported-countries — INCIERTO: comisión por venta y política de productos.
- **Freemius.** VERIFICADO: Argentina está en la lista de países con "at least one payout method"; métodos generales PayPal, Payoneer, transferencia y Wise. https://freemius.com/help/documentation/selling-with-freemius/supported-countries — La página habla solo de "software sales"; INCIERTO que acepte un producto educativo.
- **Hotmart.** INCIERTO en todo: las páginas de ayuda no devolvieron texto. Por resultados de búsqueda (no verificado) cobraría 9,9 % más un fijo de USD 0,50 o USD 1 y retiraría a banco o Payoneer con mínimos de USD 50 a 100. Está orientado a cursos y a Latinoamérica; su checkout y marca pesan mal para público de EE. UU.
- **Mercado Pago.** No es merchant of record: quien vende eres tú y los impuestos son tuyos. INCIERTO: no pude abrir la ayuda oficial sobre tarjetas emitidas en el exterior (403). No sirve como cobro principal para EE. UU.; puede sumarse después como medio local para compradores argentinos, cobrando en pesos.
- **PayPal directo.** No evaluado hoy; no es merchant of record.

## Recomendación para este caso

1. **Paddle.** Mejor cobertura de medios de pago verificada (tarjetas, Apple Pay, Google Pay, PayPal), impuestos y contracargos incluidos, retiro en dólares por Payoneer o transferencia, webhooks documentados con `event_id` para idempotencia, y FUTURO ya está planteado sobre Paddle. Lo que no está resuelto: que apruebe un producto educativo de consumo de una persona física argentina.
2. **Polar.** Único con Argentina nombrada en la lista de retiros para "individuals and businesses" y con "courses" como categoría aceptable; mínimo de retiro de USD 10, que se ajusta a un volumen chico. Contras: comisión igual a Paddle más 1,5 % en tarjetas de fuera de EE. UU., retiro por Stripe Connect Express probablemente en pesos, Apple Pay y Google Pay sin confirmar.
3. **Dodo Payments.** La comisión más baja y acepta personas físicas con documento argentino. Contras: los cursos no figuran como categoría aceptada, la revisión compara el formulario con el sitio, y el retiro en montos chicos puede costar USD 5 a 30.

Conviene pedir el alta en Paddle y en Polar a la vez: ninguna aprobación está asegurada y cada revisión lleva días.

### Pasos que debe hacer el fundador (no una IA)

1. Dejar el sitio publicado con HTTPS y, visibles desde el pie: Términos (con tu nombre legal como titular), Política de reembolsos, Política de privacidad, precio de USD 14,99, descripción clara del producto y un correo de contacto.
2. Redactar una descripción única para todos los formularios: aplicación web propia de aprendizaje, contenido propio, entrega automática, sin certificación, sin asesoría humana, sin promesa de empleo ni de ingresos.
3. Paddle: crear la cuenta como persona física, cargar el dominio para la revisión, completar la verificación de identidad con tu documento y elegir Payoneer o transferencia como retiro. Si piden más datos, responder tú mismo.
4. Polar: crear la organización, completar la verificación de identidad, abrir la cuenta Stripe Connect Express con tu banco argentino y verificar el correo de soporte.
5. Antes de anunciar: hacer una compra real de prueba y un reembolso en cada proveedor aprobado, y confirmar que el webhook entrega una sola vez.
6. Consultar con un contador cómo declarar y liquidar en Argentina los cobros del exterior (monotributo, ingreso de divisas). Ningún proveedor resuelve eso.

### Riesgos

- **Rechazo o cierre por tipo de producto.** Paddle prohíbe "no bona fide software" y "categorization of people"; Polar y Dodo revisan aparte "Resume, hiring, or exam tools". Un cambio de descripción o de producto dispara una revisión nueva.
- **Fondos retenidos.** Polar retiene los retiros mientras revisa; Paddle paga una vez por mes y desde USD 100.
- **Contracargos.** A USD 14,99, una disputa cuesta más que la venta (Polar USD 15, Dodo USD 30). Polar exige mantenerse por debajo de 0,4 %. Una política de reembolso simple y visible es la defensa.
- **Costo del retiro.** SWIFT de USD 15 en Paddle, USD 5 a 30 en Dodo: con pocas ventas se llevan una parte grande. Acumular antes de retirar.
- **Tipo de cambio.** Polar (por Stripe) y Gumroad acreditan en moneda local; no verifiqué a qué cotización.
- **Publicidad antes de la aprobación.** No lanzar anuncios de Meta hasta tener una compra real cobrada de punta a punta.

### Lo que no pude verificar

- Requisitos de identidad de Paddle para una persona física argentina y que Payoneer o la transferencia operen hacia Argentina.
- Moneda y cotización del retiro de Polar a un banco argentino; métodos de pago de su checkout.
- Ruta de retiro de Dodo para Argentina.
- Hotmart, Mercado Pago (tarjetas del exterior) y elegibilidad de vendedores en FastSpring.
- Políticas de reembolso al comprador de cada merchant of record.
