# GO / NO-GO — ¿está listo para venderse?

## Decisión: **NO-GO para vender hoy. GO técnico para un piloto en cuanto se cierren las compuertas humanas.**

### Lo que SÍ está listo (verificado)
- Test de exposición rápido y estable: un toque, una pregunta, avance local (p50 ~160 ms), sin saltos ni retrocesos
  perdidos en 3 motores, cola recuperable, 0 respuestas perdidas con 50 personas simultáneas en local.
- Resultado honesto: «Tu informe está listo» con el precio exacto que se cobraría, salida gratis visible, sin urgencia,
  sin porcentajes de despido; no se ofrece el informe si no hay evidencia suficiente.
- Informe pago de 10 capítulos con mapa de tareas trazable, límites explícitos, PDF y ampliación con crédito real.
- Cobro de prueba completo: cotización, webhook, entrega, reembolso, contracargo, cuarentena por importe, recuperación.
- Panel de rentabilidad con compradores distintos, comisiones (estimadas), reembolsos y contribución por visitante.

### Lo que bloquea vender (no se cierra con código)
1. **Proveedor de pagos aprobado** (Paddle u otro MoR que pague a Argentina), con producto, país, impuestos,
   microcomisiones y conciliación real probados (H05). `CHECKOUT_ENABLED` sigue en `false`.
2. **Revisión profesional y metodológica** de la clasificación de tareas (exposure-1), de las preguntas de air-7 y
   de los textos (H01–H03). Hoy todo es borrador; se vendería un informe cuya clasificación nadie revisó.
3. **Catálogo**: producción tiene 0 fichas verificadas; la compuerta exige 12 (y las aprobaciones de
   `docs/approvals-ai-readiness.json`). Sin cambiar esa regla (no lo hice), no se puede vender en producción. Opciones
   para el fundador: verificar fichas, o aprobar formalmente un alcance reducido (informe sin profesión del catálogo).
4. **Prueba con personas** (H04): 10 segundos de comprensión del aviso, 10–15 personas haciendo el test (duración
   real p50/p90, abandono, si entienden qué es gratis y qué se paga, utilidad del informe).
5. **Legal y fiscal**: términos y política de reembolso para el informe, consentimiento de la cookie de visitante en
   mercados que lo exijan, recibos.
6. **Autorización explícita** para desplegar esta rama en producción y, por separado, para abrir pagos y gastar en
   publicidad (H06).

### Riesgos comerciales abiertos (sin datos todavía)
- A USD 4,99 el margen por compra es muy chico (neto ≈ 4,24 antes de devoluciones): con CPC 0,25 hace falta ~5,9 % de
  conversión de visita a compra solo para cubrir la publicidad. 7,99 necesita ~3,5 %. Ninguna tasa se midió.
- Existen alternativas gratuitas que dan un número de riesgo (CareerGuard, JobRoute, Replaceability Index, Job
  Exposure Index): el valor tiene que estar en el informe por tareas y las acciones, no en un puntaje.
