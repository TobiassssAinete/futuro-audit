# STATUS — fases F0–F9 de Revenue First

Rama `revenue-first` (desde `identity-future-commercial` @ `ffa6093`). Producción intacta (`0e58c818`),
`CHECKOUT_ENABLED=false` en producción y staging, sin gastos, anuncios ni cobros reales.

| Fase | Estado | Qué quedó funcionando y verificado | Lo que falta |
|---|---|---|---|
| F0 Base y decisión | Hecha | Paquete copiado; R01–R20 comprobados contra el HEAD (`AUDIT.md`); estado inicial medido en 3 motores (`evidence/baseline/`) | — |
| F1 Entrada | Hecha | `/evaluacion` = aviso con precio exacto de su cohorte, pago único, 18+, sinceridad, una acción; profesión dentro del test; UTM conservadas; sin precio de referencia | Prueba de 10 s (H04) |
| F2 air-7 y exposición | Hecha (técnica) | air-7 de opción única (33–35 preguntas), exposure-1 trazable, elegibilidad, descubrimientos; invariancias probadas | Revisión H01/H02 |
| F3 Cliente rápido | Hecha | Épocas, cola persistida, 409/400/reintentos, cierre con revisión exacta, snapshot atómico, API delta | Medir en teléfono real |
| F4 Experiencia gráfica | Hecha (alcance acotado) | Pantalla del test oscura y liviana (4,2 KB de JS), progreso real, descubrimientos sin mover el diseño, CLS ≈ 0 | Mapa en vivo de escritorio más rico; ilustraciones propias nuevas (no agregadas: se priorizó velocidad) |
| F5 Informe y oferta | Hecha | «Tu informe está listo» A/B; informe de 10 capítulos con PDF; programa solo tras el informe | Revisión de contenido (H01–H03) |
| F6 Checkout y gates | Hecha (sandbox) | Cotizaciones, crédito real, experimentos de precio por configuración, compuertas intactas | Proveedor (H05), aprobaciones (H06/H08) |
| F7 Métricas | Hecha | Panel `/admin/rentabilidad`: visitantes únicos, abandono por pregunta, compradores vs órdenes, ampliaciones, reembolsos, contracargos, comisiones, publicidad, contribución por visitante y por cohorte | Comisiones reales del proveedor; carga de `ad_spend` |
| F8 QA | Hecha con límites | CI 553/553; 26 pruebas Q nuevas; estrés y recorridos en Chromium, WebKit y Firefox; 320–1440; sin JS; carga 25/50; staging | Q49 p95 > 200 ms en WebKit/Firefox local; teléfono real; prueba humana (Q56) |
| F9 Preparación de ventas | Preparada | `GO_NO_GO.md` (NO-GO hoy), `PILOT.md`, auditoría sanitizada lista localmente | Publicar la auditoría (requiere autorización); piloto |
