# DECISIONS — Revenue First

| ID | Decisión | Por qué | Alternativa descartada |
|---|---|---|---|
| RF-01 | Rama `revenue-first` desde `identity-future-commercial` @ `ffa6093` (= producción `0e58c818`) | No reconstruir; reutilizar cobro, derechos, recuperación, programa e identidad | Rehacer desde Road to 10 |
| RF-02 | Test nuevo = air-7 versionado; las suites anteriores fijan air-6 con `INSTRUMENT_VERSION` | Preservar sesiones y resultados de air-1…6 y sus pruebas; además permite pausar air-7 por configuración | Migrar sesiones viejas |
| RF-03 | Reutilizar con el mismo id 27 ítems de air-6 y agregar 9 | El motor, el perfil, las actividades y el camino siguen funcionando sin un motor nuevo | Banco del paquete con ids nuevos y motor nuevo |
| RF-04 | Cliente nuevo (`test.js`) en vez de parchear `readiness.js` | La navegación por épocas y la cola persistida cambian la estructura; air-6 conserva su cliente | Parche incremental del cliente viejo |
| RF-05 | Descubrimientos calculados en el servidor y entregados con la confirmación del guardado | Las respuestas correctas de los desafíos nunca viajan en la página; no frena el avance | Reglas en el cliente (exponían la clave) |
| RF-06 | Mapa de exposición sin índice agregado; categoría descriptiva por conteos de tareas frecuentes | Spec 03: sin pesos arbitrarios ni «% del empleo» hasta revisión | Índice ponderado 0–100 |
| RF-07 | El mapa se fija al completar (payload pago); el gratis lleva solo el resumen | Un informe comprado no cambia con el catálogo; nada pago viaja en el HTML gratis | Calcular al mostrar |
| RF-08 | Report-first por versión del test (air-7), no por cohorte | Las sesiones air-6 tenían cohorte de paywall por defecto y heredaban la regla por error (detectado por pruebas) | Regla por `paywall_variant` |
| RF-09 | Cotizaciones inmutables con validación al pagar (`quote_stale`) | Precio visible = cotizado = cobrado; un reembolso o una compra en otra pestaña invalida la cotización | Precio recalculado en el checkout |
| RF-10 | Crédito = lo realmente pagado por el informe vigente, misma moneda y mercado | R10; sin conversión de moneda | Importes fijos 499/1000 |
| RF-11 | Sin precio en el mercado: «no disponible en tu país», sin checkout | R11 (reemplaza ID-10 de Identity & Future, que mostraba el precio internacional como referencia) | Mostrar precio de referencia |
| RF-12 | Un experimento de precio a la vez (falla cerrada a control) | Spec 04: experimentos secuenciales | Varios simultáneos |
| RF-13 | Compuertas de venta sin cambios | Spec 05 F6: no relajar el mínimo de fichas ni aprobaciones; una propuesta de alcance reducido es decisión humana | Gate específico más laxo para el informe |
| RF-14 | Visitante pseudónimo por cookie propia (hash) para contar visitantes únicos | Contribución por visitante; nunca se envía a plataformas de publicidad | Contar sesiones como visitantes |
| RF-15 | Comisiones estimadas (5 % + USD 0,50) rotuladas como tales hasta que el proveedor informe las reales (`order_costs`) | Spec 04; no inventar costos reales | Ignorar comisiones |
| RF-16 | Avisos del test como franja bajo el progreso, no flotando abajo | Preferencia del fundador registrada | Toast inferior |
| RF-17 | El aviso de CSP de WebKit en los recorridos es del harness (estilo que Playwright inyecta al capturar) y se filtra solo ese | Comprobado con `scripts/qa/csp-screenshot-probe.mjs`; la CSP hace lo correcto | Relajar la CSP |
| RF-18 | Prueba de carga nueva en `test-load.mjs`; la original `load.mjs` (vocacional, documentada en OPERATIONS) queda intacta | La sobrescribí por error y la restauré antes de commitear | — |
