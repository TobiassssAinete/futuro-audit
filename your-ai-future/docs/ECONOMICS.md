# ECONOMICS — modelo por venta (F09.3)

Todas las entradas marcadas **[E]** son estimaciones o supuestos, no datos observados. No hay ventas: la venta está
cerrada y no se registró ninguna compra real.

## Costo variable de Your AI Future por persona

| Componente | Costo | Por qué |
|---|---|---|
| Corrección de laboratorios | USD 0 | Determinista en el Worker; no llama a ningún modelo (YD-12) |
| Prompt Studio | USD 0 | Render local; no envía texto a ninguna IA |
| Almacenamiento D1 | ≈ 0 | Filas cortas (entregas ≤ 2 KB, instrucciones ≤ 4 KB) dentro del plan gratuito actual **[E]** |
| Herramientas de IA externas | 0 para FUTURO | Las usa la persona, con opción gratuita en cada modo |

## Contribución por venta

`contribución = precio − comisión del proveedor − impuestos aplicables − reembolsos esperados − costo variable`

Con precio previsto USD 14,99 y, **[E]**, comisión de un comerciante de registro ≈ 5 % + USD 0,50, impuestos absorbidos
por el comerciante de registro, reembolsos 5 % y costo variable ≈ 0:
`14,99 − (0,75 + 0,50) − 0,75 ≈ USD 12,99` **[E]**.

## Equilibrio de anuncios

`conversión mínima por clic = CPC / contribución neta antes de publicidad`

Con el CPC registrado en la ronda Global (USD 1,18 **[E]**, no medido para este producto):
`1,18 / 12,99 ≈ 9,1 %` de compra por visita pagada — muy alto para una venta en frío. Conclusión: no escalar publicidad
hasta medir compra real con tráfico orgánico o de bajo costo; medir primero `demo_completed`, `practice_attempted` y
`presale_interest` (eventos ya instrumentados, sin datos personales).

## Eventos (F09.3) instrumentados en esta ronda

`demo_started`, `demo_completed` (portada), `report_viewed` (revelación), `practice_attempted` (gratis/plan, tipo de lab,
acierto), `artifact_saved` (instrucción guardada), `path_resumed` (Hoy). Ya existían `quiz_start`, `quiz_complete`,
`offer_view`, `presale_interest`, `premium_cta_click`. Ninguno lleva respuestas, motivaciones ni ocupación.
