# Plan para conseguir y evaluar los primeros 20 compradores reales

No ejecutado: requiere H05 (proveedor aprobado) y H06 (autorización de producción, pagos y presupuesto). Es un plan,
no un resultado. Objetivo: aprender qué falla (anuncio, comprensión, resultado, utilidad o precio), no escalar.

## 0. Antes de la primera venta (bloqueantes)
1. Alta de vendedor aprobada (MoR que pague a Argentina; Stripe no) y prueba de conciliación real con una compra
   propia y su reembolso.
2. Revisión profesional de los laboratorios de administración (H01) y editor nativo del idioma del mercado elegido (H03).
3. Prueba de 10 segundos con 10 personas (H04): si menos de 7 entienden qué es gratis y qué se paga, corregir antes.
4. Mercado inicial único: EE.UU. en inglés (precios en USD ya cargados) o hispanohablantes con precio en USD. No
   lanzar en todos a la vez.

## 1. Tráfico (orden de menor a mayor costo)
- Gratis primero: personas del entorno que trabajan en administración (asistentes, secretarías, back-office) y
  comunidades donde se pide ayuda con IA para tareas de oficina. Mensaje: «probá el test y la práctica gratis»;
  nunca «perdés tu trabajo si no…».
- Pago solo con autorización: una campaña chica (tope fijado por el fundador) a un solo público (administración,
  inglés) con un solo anuncio que muestre la demo real. Sin audiencias basadas en respuestas del test.

## 2. Qué oferta
Empezar con **una sola oferta** (control: programa USD 14,99) hasta tener las primeras ~10 compras, salvo que el
presupuesto permita un A/B con muestra suficiente (ECONOMICS.md). La variante de dos ofertas ya está implementada y
se activa con `EXPERIMENTS_ACTIVE=offer_tiers`; asigna por visitante y la fija al empezar el test.

## 3. Qué medir (todo ya instrumentado, sin datos sensibles)
Por visitante elegible: inicio del test, test completo, primera práctica intentada, oferta vista (con variante y SKUs),
interés/selección por SKU, inicio de checkout, compra verificada por SKU, upgrade, reembolso, retorno al programa,
unidades completadas. Métrica principal: contribución neta por visitante (con reembolsos y costos), no clics.

## 4. Cómo evaluar a cada comprador (con consentimiento)
- A los 7 días: ¿abrió el programa?, ¿completó una unidad?, ¿qué se llevó? (el progreso ya lo registra).
- Entrevista opcional de 15 minutos a quien acepte (5–8 de los 20): qué esperaba, qué encontró, qué le sobró, si lo
  recomendaría y por qué; si compró Pro, si le sirvió sin el programa.
- Registrar reembolsos y su motivo; tiempo de soporte por comprador.

## 5. Decisiones al llegar a 20 (o a un tope de gasto sin llegar)
- Si no hay compras: revisar el embudo desde el final (oferta vista → checkout → compra) antes de tocar el producto.
- Si Pro canibaliza Future sin mejorar contribución ni satisfacción: volver a oferta única.
- Si Pro aporta valor propio y suma contribución: conservar las dos.
- Si la utilidad no supera a un chat gratuito con la misma tarea: mejorar práctica y resultado antes de gastar más.
- 20 compras son una señal inicial, no una prueba de que el negocio escala.
