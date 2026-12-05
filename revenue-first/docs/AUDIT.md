# AUDIT — los 20 hallazgos del paquete contra el código real (F0)

Base: rama `revenue-first` desde `identity-future-commercial` @ `ffa6093` (= producción `0e58c818`). El paquete se
escribió leyendo el ZIP; acá cada hallazgo se comprobó contra el HEAD. «Reproducido» = lo vimos fallar en un navegador
o en una prueba antes de cambiar nada. «Confirmado por lectura» = el código hace lo que dice el hallazgo, sin necesidad
de reproducirlo. Estado inicial medido: `evidence/baseline/` (Chromium, WebKit, Firefox).

| ID | Hallazgo | Estado inicial | Qué se hizo | Verificación después |
|---|---|---|---|---|
| R01 | Landing → intro → camino → ocupación antes del test | Confirmado por lectura | `/evaluacion` es la entrada de anuncios: un aviso (precio exacto, pago único, 18+, sinceridad) y una acción; la profesión es una pregunta dentro del test | Q01 (HTTP), recorridos |
| R02 | air-6 con selección múltiple; 56 ítems | Confirmado | air-7: 37 ítems en el banco, 0 de selección múltiple; con profesión, 4 tareas del catálogo (no 8); se muestran 33–35 | Q04, recorridos (35 con profesión) |
| R03 | Doble toque y retroceso durante la transición | **Reproducido en 3 navegadores**: doble toque avanzó 2; «Anterior» a los 60 ms terminó en +0 | Cliente nuevo por «épocas»: un avance por pregunta; cualquier acción invalida el avance pendiente | quiz-stress: OK en Chromium, WebKit y Firefox |
| R04 | Lote vaciado, 400 recarga, cola solo en memoria | Confirmado por lectura; la recarga sin red NO perdió respuestas en el escenario probado | Cola persistida en el dispositivo hasta la confirmación, un envío a la vez, 409 concilia por pregunta, 400 identifica la pregunta (sin recargar), espera creciente, envío al salir | Q11/Q12 (HTTP), quiz-stress (sin red + recarga) |
| R05 | Terminar sin confirmar el guardado | Confirmado por lectura | Terminar espera la cola vacía y confirmada y envía la revisión exacta; 409 si no coincide | Q14 |
| R06 | API reenvía todas las preguntas; evento solo de la primera clave | Confirmado | air-7 recibe solo revisión, invalidaciones, avance y descubrimientos; un evento `question_answered` por pregunta aceptada (sin valor) | Q43; respuesta ~10× más chica |
| R07 | Progreso por bloques, sin descubrimientos personales | Confirmado | Progreso real (respondidas / las que corresponden + cierre) y descubrimientos calculados en el servidor desde respuestas guardadas; se retiran si la respuesta cambia | Q17/Q18 |
| R08 | Motor live RIASEC vocacional | Confirmado | No se reutiliza para exposición (módulo vocacional intacto) | — |
| R09 | Oferta al final de la revelación | Confirmado | Pantalla «Tu informe está listo» como principal post-test; la revelación gratis sigue a un clic | Q26 |
| R10 | Upgrade rígido 499/1499/1000 | Confirmado | Crédito REAL de la compra del informe (vigente, mismo mercado y moneda): 1499 − 799 = 700 | Q30, T19 actualizada |
| R11 | Precio de referencia si falta precio local; divergencias | Confirmado (lo habíamos introducido en Identity & Future, ID-10) | Cotización inmutable por SKU/mercado/moneda/cohorte; precio mostrado = cotizado = cobrado; sin precio local: «no disponible en tu país» y sin checkout | Q28, Q29 |
| R12 | Compuertas: 12 fichas verificadas + todas las aprobaciones | Confirmado | Se mantienen sin cambios (no se relaja nada); propuesta de alcance reducido documentada como decisión humana (H06) | Q53 |
| R13 | Órdenes vs compradores | Confirmado | Panel nuevo: compradores distintos, órdenes, ampliaciones como importe incremental | Q41 |
| R14 | Exposición ISCO de grupo, no individual | Confirmado | Método exposure-1: mapa por tareas con bandas declaradas y clasificación editorial; el dato OIT se muestra aparte como dato del grupo, con límites; sin índice agregado | Q21–Q25 |
| R15 | identity.ts reutilizable | Confirmado | Reutilizado en el informe (oportunidades, plan, lista); umbral de situaciones adaptado a air-7 | Q24 |
| R16 | Sin medición de rendimiento; Firefox/WebKit no corridos | Confirmado | Medido antes y después en los 3 motores; recorridos en WebKit y Firefox | `PERFORMANCE.md` |
| R17 | Gates humanos pendientes | Confirmado | Siguen pendientes; ver `HUMAN_GATES.md` | — |
| R18 | Experimentos de precio del programa | Confirmado | Experimentos `report_price` (4,99/7,99), `report_price_999`, `program_price` y `paywall_preview`; uno de precio a la vez (falla cerrada) | Q02, Q28 |
| R19 | Atomicidad de snapshot y edición concurrente | Riesgo confirmado por lectura | El snapshot se escribe solo si la revisión no cambió; si cambió, 409 | Q15 |
| R20 | Economía con supuestos brutos | Confirmado | Panel con comisiones (estimadas o del proveedor), reembolsos, contracargos, soporte, infraestructura y publicidad por período | Q41/Q42 |
