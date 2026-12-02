# FUTURO · Conversion Excellence (01/12/2026)

Directiva: «FUTURO — CONVERSION EXCELLENCE». Cada fase se evalúa también por su efecto sobre la intención de compra, el
valor percibido, la confianza, la conversión y la satisfacción. Rama `ai-readiness`; staging `d703d7ab`.
**Producción no se modificó en esta directiva** (sigue en `fbf17463`, desplegada antes con OK explícito).
`CHECKOUT_ENABLED="false"` en todos los entornos. No hubo anuncios ni gastos.

**Qué no afirma este documento.** No hay datos de conversión: 0 compras, 0 personas en beta y 0 tráfico real medido.
Las puntuaciones sobre 10 son un juicio con evidencia, no una validación comercial. No hay tasas inventadas.

## 0. Punto de partida: crítica independiente

Antes de esta directiva, otro agente sin acceso para editar recorrió staging con 5 personas (enfermera principiante,
contador avanzado, persona entre trabajos, asistente administrativa en español, paralegal en español) y leyó la
producción solo con GET. Su veredicto: **«No vale USD 14,99 hoy»**. Sus scripts y capturas quedaron en el scratchpad
de la sesión (`critique/`).

| # | Hallazgo | Qué se hizo | Prueba |
|---|---|---|---|
| 1 | Con poco tiempo, el plan pago repetía el ejercicio gratis y agregaba poco: a 30 min, 1 ejercicio del oficio y era el mismo del resultado gratis | El plan ya no agenda el ejercicio gratis ni la primera sesión (las dos están en el resultado). Llenado semanal nuevo: hasta +10 min por semana, trae una actividad corta que entre y reparte parejo cuando el contenido no llena el mes. A 30 min, principiante: de 1 a **3** ejercicios nuevos del oficio | `readiness-v2-audit.test.ts` (4 pruebas nuevas), tabla del §6 |
| 2 | «10 ejercicios completos» sumaba 6 fundamentos genéricos | `preview.exercises` cuenta solo los del oficio y `preview.foundations` los generales; el texto los separa y aclara que uno ya es gratis | prueba de conteo |
| 3 | Nada tiene revisión humana | No se corrige con código: H-AI-03 y H-13 | — |
| 4 | En producción, sin fichas, la portada prometía «ejercicios para tu trabajo» y «See an example» llevaba a una sección vacía | Sin fichas publicadas: introducción, lista gratis y meta description generales; el botón y la sección de ejemplo no se muestran. **Está en staging; producción necesita tu OK** | `readiness-pages.test.ts` (configuración de producción) |
| 5 | La instrucción de datos pedía una fórmula que el ejemplo no mostraba, también en el celular | La plantilla `data` ya no pide fórmula: pide el cálculo línea por línea y las filas dudosas; en el celular, pegar la tabla en el chat y usar la calculadora | catálogo regenerado |
| 6 | Entre trabajos o cambiando de rol, el plan trata a la persona como empleada | **Pendiente (L)**: contenido para explorar roles. Documentado | — |
| 7 | Quien nunca usó IA no puede empezar: la sesión guiada era paga y los requisitos eran texto sin enlace | La **primera sesión guiada es gratis**, en el resultado, antes del ejercicio. Su requisito enlaza a ella; los demás dicen «(en el plan completo)» | prueba del motor y HTML |
| 8 | Nada para quien usa IA a diario más allá de pegar texto | **Pendiente (L)**: archivos, IA dentro de las herramientas, instrucciones guardadas | — |
| 9 | No hay pruebas de que sirva | Se agregó la medición del ejercicio (hecho, utilidad, recomendación). Faltan la beta (H-AI-02) y personas reales | eventos §4 |
| 10 | Confianza: «Operated by: pending» y «Cancel a purchase» sin nada a la venta | Negocio: datos legales (H-AI-05). El botón de arrepentimiento se mantiene: es obligatorio en AR | — |
| 11 | Fechas con el día de la semana equivocado | `paralegal`: viernes 13 de marzo de 2026. `administrative-assistant`: lunes 16 de marzo. En `project-manager` no hay año y el calendario es coherente consigo mismo («el 1 de febrero es lunes») | `weekdays.mjs` del crítico, sin hallazgos en archivos con año |
| 12 | No se puede guardar el resultado gratis | Botón «Imprimir o guardar como PDF» en el resultado | HTML |

## 1. Recorrido comercial, etapa por etapa

| Etapa | Estado | Qué aporta a la compra | Medición |
|---|---|---|---|
| Publicidad | No hay (prohibido gastar). Ángulos y UTM listos (`captureUtm`) | — | `utm_*` en todos los eventos |
| Primera impresión y portada | Promesa general; sin fichas publicadas, no promete «tu trabajo» | Claridad: qué es gratis, qué es pago, que no es un test | `landing_view` |
| Selección de profesión | Buscador con 24 fichas en borrador (en producción, 0) | «¿Sirve para mi profesión?» | `quiz_start` |
| Cuestionario | Sin interrupciones comerciales; «No sé» ≠ 0 | Personalización real (matriz: ninguna pregunta sin efecto) | `question_answered`, abandono por pregunta |
| Resultado gratis | Oportunidad concreta, tarjeta y ejercicio completo | Valor demostrado antes de pedir dinero | `preview_view` |
| Primera sesión (principiantes) | **Nueva, gratis** | Elimina «nunca usé IA, no voy a poder» | — |
| Primer ejercicio | Material inventado, instrucción para copiar, ejemplo resuelto plegado | El momento de valor real | `exercise_start` (copiar la instrucción) |
| Ejemplo resuelto | Muestra un error típico de la IA | Diferencia frente a «usar ChatGPT y ya» | — |
| Fin del ejercicio | **Nuevo:** «Hice el ejercicio / Ahora no» → utilidad y recomendación → «Tu plan tiene N ejercicios más como este» | Momento natural de compra, después del valor | `exercise_complete`, `satisfaction_submitted`, `recommend_intent` |
| Vista previa del plan | **Nueva:** su semana 1, su biblioteca (títulos), su ruta de 90 días, fundamentos, instrucciones reutilizables, fuentes y 12 objeciones | Responde «¿qué recibo exactamente?» con su propio contenido | `premium_cta_click` por lugar, `plan_preview_view` |
| Oferta | Mismo precio y el mismo acceso desde todos los lugares; con la venta cerrada, «Me interesaría» sin correo | Mide la intención sin vender | `offer_view` (solo con venta abierta), `presale_interest` |
| Checkout, confirmación y entrega | Construidos y probados en sandbox; **cerrados** | — | `checkout_start`, órdenes pagadas |
| Aprendizaje | Plan ajustable, progreso guardado | Valor que se usa | `exercise_complete` con `source=plan` |
| Recomendación voluntaria | Pregunta anónima después del ejercicio | Señal de boca a boca, sin testimonios inventados | `recommend_intent` |

**Lugares de compra.** Portada (`desde=landing`, solo con fichas publicadas), resultado (`result`), fin del ejercicio
(`after_exercise`) y la vista previa, que incluye la biblioteca (`library`). Todos llevan a la misma vista previa y al
mismo formulario de compra, con el mismo precio y el mismo derecho de acceso. Si ya compró: la vista previa redirige al
plan, el resultado muestra «Abrir mi plan» y desaparecen las ofertas (probado). Nada de lo gratis se bloqueó: el
resultado y el ejercicio siguen completos, y ahora también la primera sesión.

## 2. La oferta frente a lo que pide la directiva

| Pedido | Dónde está | Estado |
|---|---|---|
| Análisis de tareas profesionales | Tarjetas de transformación (O*NET 31.0 + propuesta editorial) | Borrador sin revisión profesional |
| Recomendaciones específicas | Motivos por tarea y foco | ✓ |
| Ejercicios completos, datos ficticios, ejemplos resueltos | 144 ejercicios, Practice Studio | Borrador; los errores de la IA están escritos a mano, no observados |
| Plantillas reutilizables | Kits de instrucciones | ✓ |
| Actividades por nivel | Inicial y avanzado por habilidad | ✓ |
| Plan de 4 semanas | Ajustable y persistente | ✓ (llenado mejorado, §0.1) |
| Ruta de 90 días | Según permisos y objetivo | Débil para «entre trabajos» y «cambiar de rol» (§0.6) |
| Seguimiento | Progreso por paso y por criterio | ✓ |
| Informe descargable | Imprimir o PDF desde el navegador (plan y, desde hoy, resultado) | ✓ |

No hay valoraciones monetarias para simular descuentos ni promesas de empleo. Las pruebas de la portada rechazan
«guaranteed job», «future-proof» y similares.

## 3. Objeciones y dónde se responden

Las 12 objeciones de la directiva están en la vista previa del plan (`READINESS_CONV.objections`, en/es), y las
principales también en las preguntas frecuentes de la portada. Cada respuesta se verificó contra el producto:

- **«Por qué no ChatGPT gratis».** FUTURO no lo reemplaza: se usa con él. Aporta qué practicar, material inventado,
  el error típico, la autocomprobación y el plan.
- **Primera vez con IA.** La sesión guiada gratis existe; no es solo una promesa.
- **Herramientas pagas.** `TOOLS_NOTE` del motor: alcanza con un asistente gratuito.
- **Datos de la empresa.** Todo el material es inventado. Los datos reales solo se sugieren con permiso declarado.
- **Fuentes.** O*NET 31.0 (USDOL/ETA) y el índice de la OIT 2025 (ILO WP 140), mostrados en la página.
- **Suscripción.** Pago único.
- **Reembolso.** Los días del mercado (`refundGuaranteeDays`).
- **Recuperar el acceso.** Enlace por correo y `/recuperar` (existen, `access.ts`).

## 4. Diccionario de métricas (sin datos personales)

Eventos nuevos, en `src/services/events.ts`. Las propiedades están en una lista cerrada y todo lo demás se descarta.

| Evento | Propiedades | Quién lo registra |
|---|---|---|
| `exercise_start` | `source` = free \| plan | el navegador, la primera vez que copia la instrucción |
| `exercise_complete` | `source` = free \| plan | el servidor: «Hice el ejercicio» o un paso del plan marcado |
| `premium_cta_click` | `placement` = landing \| result \| after_exercise \| library | el servidor (lista cerrada; un valor inventado se descarta) |
| `plan_preview_view` | — | el servidor |
| `presale_interest` | `placement` | el servidor, solo con la venta cerrada |
| `recommend_intent` | `answer` = yes \| maybe \| no | el servidor |
| `satisfaction_submitted` | `rating` 1–3 (utilidad del ejercicio) | el servidor (`product='ai_readiness'`) |

En el panel (`/admin`), la tabla «Recorrido AI Readiness, etapa por etapa» muestra:

- cada etapa, contra la anterior;
- la utilidad y la recomendación;
- los clics al plan por lugar;
- la última pregunta respondida por quienes no terminaron (abandono por pregunta).

Las compras y los reembolsos salen de las órdenes, nunca de eventos. El panel avisa que, con menos de 100 sesiones por
etapa, los porcentajes no son concluyentes.

## 5. Experimentos listos para cuando haya tráfico (no se lanzó ninguno)

| # | Hipótesis | Métrica | Mínimo antes de leer |
|---|---|---|---|
| E1 | Ofrecer el plan después del ejercicio convierte más que ofrecerlo solo al pie del resultado | `premium_cta_click` (after_exercise frente a result) / `preview_view` | 200 resultados por variante |
| E2 | Mostrar la semana 1 en la vista previa aumenta el interés | `presale_interest` u `offer_view → checkout_start` | 150 vistas previas por variante |
| E3 | Mostrar «El ejemplo» antes de intentar (`example_first`) aumenta los ejercicios terminados en principiantes | `exercise_complete` / `exercise_start` | 100 inicios por variante |
| E4 | Una sesión guiada más corta (10 min) aumenta el inicio del primer ejercicio | `exercise_start` / `preview_view` en principiantes | 100 principiantes por variante |
| E5 | Mostrar el precio en la portada frente a mostrarlo solo en la vista previa | `quiz_start` / `landing_view` y la compra | solo con la venta abierta |

La infraestructura de experimentos existe (`EXPERIMENTS_ACTIVE`, `experiment_exposure`). Ninguno está activo.

## 6. El plan pago después de los cambios

Medido con el motor real (`scratchpad/audit10/planmin.ts`, todas las tareas «a diario»). Cada celda muestra los minutos
agendados sobre los declarados × 4, y cuántos ejercicios **nuevos** del oficio trae.

| Ficha · principiante | 15 min | 30 min | 60 min | 120 min |
|---|---|---|---|---|
| accountant | 60/60 · 1 | 135/120 · 3 | 260/240 · 6 | 510/480 · 15 |
| registered-nurse | 60/60 · 1 | 135/120 · 3 | 280/240 · 7 | 360/480 · 11 |
| administrative-assistant | 60/60 · 1 | 130/120 · 3 | 270/240 · 7 | 435/480 · 14 |

En la fase 10, a 30 min: 95/120 y 2 ejercicios, y uno era el mismo del resultado gratis.

Límites:

- **Con 15 min por semana**, el mes alcanza para un ejercicio nuevo y los fundamentos. Toda la biblioteca queda
  disponible igual, y la vista previa lo dice.
- **Avanzados en fichas chicas** (enfermería, docente, mantenimiento): 165 a 265 minutos de 480 a 120 min por semana.
  Falta contenido, no se rellena.

## 7. Auditoría sobre 10 (juicio con evidencia; no reemplaza datos)

| Criterio | Nota | Evidencia |
|---|---|---|
| Valor real | 6 | El ejercicio gratis es bueno, según la crítica independiente. El plan ahora agrega práctica nueva. Sin revisión profesional ni prueba con un asistente real |
| Valor percibido | 6 | La vista previa muestra contenido propio y concreto. Todo figura «en revisión» |
| Personalización | 8 | Matriz v2: ninguna pregunta sin efecto. Nivel por habilidad, foco y permisos. Entre trabajos y cambio de rol, todavía débil |
| Diferenciación | 6 | Práctica por oficio con errores sembrados y autocomprobación frente a cursos gratis (OpenAI Academy, Microsoft/LinkedIn). Parte de ese valor ya entra en el gratis |
| Claridad | 7 | Qué es gratis, qué es pago y qué recibo exactamente, con objeciones respondidas. El resultado es largo en el celular |
| Credibilidad | 4 | Fuentes citadas y honestidad sobre los límites. Contenido sin revisión humana, sin identidad comercial publicada, 0 usuarios |
| Calidad visual | 7 | Sin desbordes ni errores de consola a 390 y 1440 px en/es (`readiness.mjs --conversion`) |
| Facilidad de uso | 7 | Funciona sin JavaScript y en el celular. Enunciados O*NET largos |
| Potencial comercial | 5 | La oferta es coherente. No se puede vender: falta revisión, proveedor de pago y datos legales |
| Capacidad de medición | 8 | Embudo completo de la portada a la recomendación, abandono por pregunta y clics por lugar. Sin datos todavía |

## 8. Criterios de aceptación comerciales (para dar una fase por terminada)

Una fase no se cierra solo porque pasan las pruebas técnicas. Para esta directiva:

1. **Ninguna oferta antes de mostrar valor.** Cumplido: el cuestionario no tiene oferta; la primera está después del
   resultado, y la principal después del ejercicio.
2. **«¿Qué recibo exactamente?» se responde con el contenido de la persona.** Cumplido: la vista previa.
3. **El plan pago no repite lo gratis.** Cumplido: prueba de regresión.
4. **Las 12 objeciones tienen respuesta verificable.** Cumplido.
5. **Cada etapa es medible sin datos personales.** Cumplido.
6. **Al menos 10 adultos reales completan el ejercicio gratis y lo califican.** **Pendiente** (H-AI-02): ningún número
   de este documento es una tasa real.
7. **Una ficha revisada por un profesional publicada en producción.** **Pendiente** (H-AI-03).

## 9. Verificación (01/12)

- `npm run lint`: 0 problemas. `npm run typecheck`: OK.
- `npx vitest run`: **299/299**. Pruebas nuevas:
  - `tests/security/readiness-pages.test.ts`: recorrido comercial (5) y portada sin fichas;
  - `tests/unit/readiness-v2-audit.test.ts`: plan (4).
- `readiness:check` OK; `release-check --ci` OK, venta cerrada; `verify-sources`: 24 fichas, 0 fallas; matriz v2:
  ninguna pregunta sin efecto.
- Staging `d703d7ab` (antes `76d31453`), con `rate_limits` vaciada antes: `readiness.mjs --conversion` en en/es a 390 y 1440 px sin
  errores de consola ni desbordes. Recorre resultado → hice el ejercicio → opinión → vista previa → «me interesaría».
  Capturas en `docs/evidence/ai-readiness/conversion/`.

## 10. Estado

- **Technical ready:** sí en local y staging.
- **Commercial ready:** **no**.
  - Contenido sin revisión profesional.
  - Sin proveedor de pago aprobado.
  - Sin identidad comercial publicada.
  - `CHECKOUT_ENABLED=false`.
- **Commercially validated:** **no**. Hay 0 compras, 0 personas en beta y 0 tráfico medido.
- **Producción:** sin cambios en esta directiva. Para llevar la portada honesta y el embudo nuevo hace falta tu OK.
