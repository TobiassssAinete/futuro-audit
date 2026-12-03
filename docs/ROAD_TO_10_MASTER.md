# ROAD TO 10 — documento maestro

Rama `road-to-10` (desde `ai-readiness` @ `0e8150f`) · 03/12/2026 · Staging `7d66234e` en
https://futuro-staging.asistente-demo.workers.dev · Producción sin tocar (`b9f5d928`).
Documentos hermanos: AUDIT_BASELINE · MASTER_BACKLOG · DECISION_LOG · EVIDENCE · HUMAN_VALIDATION_REQUIRED.

> Las notas de §6 son una **estimación técnica provisional hecha por quien hizo los cambios**. No son una auditoría
> externa ni reemplazan las validaciones humanas. Ninguna dimensión se declara 10/10.

## 1. Restricciones

| Restricción | Estado |
|---|---|
| No modificar producción · no activar producción ni pagos | Cumplida: solo staging |
| `CHECKOUT_ENABLED=false` | Cumplida en los 3 entornos (`release:check:ci`) |
| Sin pagos, gastos, campañas ni contrataciones | Cumplida |
| Sin secretos ni datos de usuarios publicados | Cumplida: el portal de auditoría solo lleva casos inventados |
| `/orientacion` separado | Cumplida: no se tocó el módulo |
| Compatibilidad de resultados y sesiones | Cumplida: air-1..air-3 congelados; air-3 conserva profiles-1; air-4 es versión nueva |
| No inventar estudios, revisores ni validaciones | Cumplida: todo el contenido sigue en «borrador»; registro de revisiones vacío; el esquema rechaza revisores que no son personas |
| Sin miedo al empleo como argumento | Cumplida y probada (`persona-matrix.test.ts`) |
| Rama independiente, commits comprensibles, rollback | Un commit por fase; volver atrás = desplegar `ai-readiness` en staging |

## 2. Registro de hallazgos

| ID | Reproducción | Causa raíz | Solución | Archivos | Prueba de regresión | Antes → después | Estado |
|---|---|---|---|---|---|---|---|
| E01 | Muestra «Analista» (contadora): práctica `accountant:t2` antes de `verify` | Cola fija; el motor salteaba verificar si la persona se autocalificaba alta | Planificador plan-3 con prerrequisitos; verificar se evita solo si está demostrado | `planner.ts`, `engine-v2.ts` | `planner.test.ts` (E01) | práctica en semana 1 antes de verificar → verificar antes de toda práctica | Cerrado |
| E02 | Muestra «Conector» (enfermera): `registered-nurse:t4` en semana 2, `verify` en semana 3 | Ídem | Ídem | Ídem | `planner.test.ts` (E02) | Ídem | Cerrado |
| E03 | Enfermera que nunca usó IA: sin `first_session` en el calendario | Decisión 01/12: «el plan no repite lo gratis» | Lo gratis se agenda una vez, rotulado | `engine-v2.ts`, `plan-pieces.tsx` | `planner.test.ts` (E03), matriz | ausente → semana 1 | Cerrado |
| E04 | 60 min/semana: 70/70/55/65 | Llenado con 17 % de tolerancia | Presupuesto estricto; dividir solo lo que no entra; semanas 5–12; diferidos con motivo | `planner.ts` | `planner.test.ts` (E04, 600 combinaciones) | 260 de 240 → ninguna semana > 60 | Cerrado |
| E05 | 15 min/semana: 15/20/20/10 y «divídelo en dos» sin descontar | Ídem; la división era solo un texto | Partes reales con tiempo descontado | `planner.ts` | `planner.test.ts` (E05) | 65 de 60 → ninguna semana > 15 | Cerrado |
| E06 | «Sabes pedir, pero empiezas de cero cada vez» | Inferencia de frecuencia desde una pregunta que no la mide | Regla reescrita: dice solo lo que las respuestas muestran | `reading.ts` | `interpretations.test.ts` | ver INTERPRETATION_AUDIT | Cerrado |
| E07 | «Eres de las pocas personas…» | Comparativas sin población de referencia | 350 interpretaciones revisadas, 110 reescritas | `profiles.ts`, `reading.ts`, `copy*.ts` | `interpretations.test.ts`, matriz | ver INTERPRETATION_AUDIT | Cerrado (falta revisión humana H-3) |
| E08 | Actividades del perfil desaparecían sin explicación | El llenado semanal descartaba sin registrar | Lista de diferidas con motivo y notas; continuación hasta semana 12 | `planner.ts`, `plan-pieces.tsx` | `planner.test.ts`, matriz (diferidas con motivo) | silencio → «queda para después porque…» | Cerrado |
| E09 | `administrative-assistant:t3`: imprimir 60 cartas y a la vez retener la incompleta | Material contradictorio | Regla de oficina inventada: 57 se imprimen, 3 se retienen con lista | `practice/administrative-assistant.json`, editorial | `exercise-audit.test.ts` | contradicción → regla única | Cerrado (falta H-1) |
| E10 | Campos vacíos dependían de una aplicación no nombrada | Supuesto de herramienta | Ejercicio independiente del programa; CSV completo | Ídem, `public/materials/` | Ídem | Ídem | Cerrado (falta H-1) |
| E11 | El explorador describía en vez de mostrar | Solo había «pregunta → resumen» | 15 ejemplos completos es/en: entrada, instrucción, resultado, ajuste, versión débil, qué comprobar | `possibilities/demos/*`, `explorer.tsx` | `possibilities-demos.test.ts` | descripción → ejemplo completo rotulado | Cerrado |
| E12 | Español con regionalismos mezclados | Textos escritos en distintos momentos | Español internacional con tú; glosario | `src/i18n/messages/*` | `editorial.test.ts` | ver EDITORIAL_REVIEW | Cerrado (falta H-4) |
| E13 | Inglés calcado del español | Traducción literal | Reescritura para adultos de EE. UU.; ortografía de EE. UU. | Ídem, contenido | `editorial.test.ts`, `interpretations.test.ts` | Ídem | Cerrado (falta H-4) |

Hallazgos propios de esta rama: D-04b (umbral de perfiles sin mínimo de respuestas, encontrado por la matriz), tres
defectos de ejercicios encontrados por la auditoría automática (office-clerk:t3, graphic-designer:t6,
customer-service-rep:t6), explorador vacío para perfiles abiertos (D-14). Todos cerrados con prueba.

## 3. Pilares

| Pilar | Hecho | Pendiente (backlog) |
|---|---|---|
| 1 Propuesta / portada | Promesa = lo que se mide («Aprende a usar la IA en tu propio trabajo»); qué es gratis y qué sigue arriba; ejemplo a un toque en 390 px | Prueba de 10 segundos (H-5) |
| 2 Evaluación | air-4: situaciones de hábito, adaptativas, regla de evidencia explicable, perfil abierto con tendencias, 6 actividades demostradas con límite declarado | Revisión psicométrica (H-2), test-retest (B-16), métricas agregadas (B-04) |
| 3 Informe gratis | Observación → inferencia → acción con las respuestas citadas; «Lo que muestran tus respuestas»; actividades demostradas visibles | Revisión H-3 |
| 4 Planificador | plan-3 (ver E01–E05, E08) | Motivos por actividad (B-07) |
| 5 Práctica | 144 ejercicios auditados, 0 errores; materiales descargables; seguridad clínica explícita | Devolución sobre lo producido (B-05), revisión H-1 |
| 6 Programa como app | «Hoy» arriba: siguiente actividad, tiempo, por qué, qué consigues; PDF secundario | Secciones navegables (B-08) |
| 7 Explorador | Ejemplos completos; orden por perfil o tendencia | Precios a reconfirmar antes de campañas (H-8) |
| 8 Oferta | Transformación: tareas, habilidades, entregables, tiempo real, lo que conservas, lo que no es, programa de ejemplo; comparación competitiva documentada | Vista de una tarea paga (B-06), cobro (B-02) |
| 9 Diseño y accesibilidad | 320–1440 px sin desbordes; axe sin violaciones en los recorridos probados | e2e completa (B-11) |
| 10 Honestidad y método | Registro de revisiones humanas; nada marcado como revisado; límites en cada observación | Revisiones H-1..H-4 |
| 11 Arquitectura, seguridad, rendimiento | Encabezados de seguridad vigentes; compuerta de venta OK; LCP de laboratorio 2,1–2,4 s | Métricas del instrumento (B-04) |

## 4. Fases 0–10

| Fase | Estado |
|---|---|
| 0 Línea de base | Hecha (AUDIT_BASELINE) |
| 1 Planificador | Hecha |
| 2 Evaluación y perfiles | Hecha (técnica); validación humana pendiente |
| 3 Informe | Hecha (técnica) |
| 4 Ejercicios | Hecha (técnica); revisión profesional pendiente |
| 5 Explorador | Hecha |
| 6 Portada, programa y oferta | Hecha en lo esencial; secciones del programa pendientes (B-08) |
| 7 Redacción ES/EN | Hecha (técnica); editor nativo pendiente |
| 8 QA, matriz de personas, rendimiento | Hecha salvo e2e completa (B-11) |
| 9 Staging y portal de auditoría | Hecha |
| 10 Reauditoría A–K | §6 (provisional) |

## 5. Ocupaciones de lanzamiento

Se mantiene **Administración (`administrative-assistant`), Contabilidad (`accountant`) y Ventas (`sales-rep`)**.
Motivos verificables en el repositorio:
- Sus tareas se practican con texto y tablas inventadas, en computadora o celular, sin riesgo clínico ni legal para
  terceros (a diferencia de Enfermería o Asistente legal, que exigen revisión de seguridad H-9).
- Administración y Contabilidad ya tuvieron correcciones dirigidas (E09, E10, accountant:t1); la auditoría automática da
  0 errores en las tres.
- Comparten habilidades base (verificar cifras, privacidad, instrucciones con contexto), lo que permite un solo estudio de 15
  adultos (5 por ocupación).

Riesgo: en Contabilidad un error numérico daña la confianza más que en otras; por eso su revisión profesional va primero.
Reserva: **Atención al cliente** (`customer-service-rep`), tareas de texto, mismo perfil de riesgo bajo. No se citan
cifras de mercado: no se verificaron en esta sesión.

## 6. Reauditoría A–K (provisional, técnica, no externa)

| Dim. | Inicial | Problemas principales | Cambios | Evidencia | Provisional | Límites | Validación que falta |
|---|---:|---|---|---|---:|---|---|
| A Propuesta | 7 | Promesa de «perfil de adaptación» que no se medía; demo lejos | Portada nueva; perfil = forma de trabajar | Capturas 320–1440 | 8 | Sin prueba con personas | H-5 |
| B Test y perfiles | 4 | Modelo de la auditoría: 46,7 % claros al azar, 23,9 % saltaba a otro perfil (reproducido exacto) → 21,5 % y 0,9 % | profiles-2, adaptativas, actividades demostradas | EVIDENCE §3 | 7 | Simulación ≠ validez; ítems sin revisar | H-2, B-16 |
| C Informe | 7 | Barnum, comparativas, predicciones | 110 interpretaciones reescritas, trazables | INTERPRETATION_AUDIT | 8 | Sin revisión humana | H-3 |
| D Oferta | 6 | Lista de contenidos; sin límites dichos | Transformación, tiempo real, límites, ejemplo | `readiness-conv.tsx` | 7 | No se puede comprar; precio sin probar | B-02, H-6 (§3.6) |
| E Programa | 6 | Documento largo; plan que excedía el tiempo | plan-3; «Hoy» | EVIDENCE §2, §4 | 7,5 | Sin secciones tipo app | B-08 |
| F Ejercicios | 7 | E09, E10, ejemplo contable incompleto | 144 auditados; 8 correcciones | EXERCISE_AUDIT | 8 | 88 puntos esperan a un profesional | H-1 |
| G Explorador | 6 | Describía | 15 ejemplos completos | demos + prueba | 8 | 3 precios sin confirmar | H-8 |
| H Honestidad | 7 | Afirmaciones sin evidencia | Reglas probadas; registro de revisiones; límites visibles | `persona-matrix.test.ts`, `reviews.test.ts` | 8,5 | — | H-1..H-4 |
| I Diseño y UX | 6 | «Qué hago ahora» ausente; PDF primero | «Hoy»; jerarquía de portada | Recorridos y capturas | 7,5 | e2e completa pendiente; sin prueba de usabilidad | B-11, H-6 |
| J Método y arquitectura | 4 | Plan sin dependencias; perfiles sin suficiencia | Planificador con invariantes; regla explicable; versionado | 600 combinaciones; matriz | 7,5 | Sin datos reales | H-2, B-04 |
| K Redacción | 5 | Regionalismos; calcos | ~160 cambios; glosario; pruebas | EDITORIAL_REVIEW | 7,5 | Sin editor nativo | H-4 |

Promedio provisional: **7,7** (inicial 5,9). Lo que separa estas notas de 10 es, sobre todo, validación humana: no se
puede cerrar con más código.
