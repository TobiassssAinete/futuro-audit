# FUTURO AI Career Readiness · Product Excellence 5.0 (01/12/2026)

Informe consolidado de la directiva 5.0: auditoría real, qué se cambió, por qué, con qué evidencia y qué sigue pendiente.
Reúne lo que la directiva pide como AUDIT_CURRENT, PRACTICE_STUDIO, PERSONALIZATION_MATRIX (diferencias), COMPETITIVE_BENCHMARK,
HUMAN_REVIEW y LAUNCH_READINESS, para no duplicar documentos que ya existen (`AI_READINESS.md`, `AI_READINESS_METHODOLOGY.md`,
`CONVERSION.md`, `EVIDENCE.md`, `QA_MATRIX.md`).

- Rama `ai-readiness`. Punto de partida: commit `0b8cb43` (Conversion Excellence), árbol limpio, 299/299 pruebas.
- Staging: versión `951e095a` (01/12/2026). Producción **sin tocar** (sigue `fbf17463`, 0 fichas verificadas, venta cerrada).
- `CHECKOUT_ENABLED = "false"` en todos los entornos. Sin gastos, sin anuncios, sin cobros.

## 1. Fase 0 · auditoría con los tres perfiles obligatorios

Script reproducible: `node scripts/qa/personas.mjs [baseURL] [outDir] [--plan]`. Responde con las respuestas de cada persona
(no con un patrón), recorre portada → evaluación → resultado → «Encuentra el error» → «Hice el ejercicio» → vista previa →
(local) plan pago y PDF, en es/en, a 390 y 1440 px, y guarda capturas y el texto visible de cada pantalla.

| Perfil | Respuestas clave | Ocupación |
|---|---|---|
| A · Enfermera | nunca usó IA, solo celular, 15 min/semana, IA no permitida en el trabajo, objetivo «entender» | `registered-nurse` |
| B · Contador | IA casi a diario, computadora, 60 min, herramientas aprobadas, objetivo «crecer» | `accountant` |
| C · Entre trabajos | probó IA, ambos dispositivos, 120 min, permisos «No sé», objetivo «otro rol» | `administrative-assistant` |

Evidencia: `docs/evidence/ai-readiness/personas/before/*.txt` (texto completo de cada pantalla, 12 recorridos) y `after/`.
Capturas representativas a 390 px (portada, resultado, vista previa) y del ejercicio de detectar el error.

### Matriz de problemas comprobados (antes)

| # | Problema | Evidencia | Archivo | Impacto | Prioridad | Solución | Criterio de aceptación |
|---|---|---|---|---|---|---|---|
| P1 | La instrucción del ejercicio gratis tenía **corchetes para completar** («Necesito [lo que pide la tarea…]»). Una enfermera que nunca usó IA no sabe qué escribir. Es justo lo que ChatGPT gratis también exige. | `before/nurse-es-1440.txt`, «Instrucción para pegar» | `templates.json` (7 plantillas por arquetipo) | Rompe el primer valor y la diferenciación principal | Crítica | Instrucción completa por tarea, sin corchetes, con el material incluido (una sola copia) | 0 instrucciones iniciales con corchetes en las 144 tareas; prueba unitaria y de página |
| P2 | Los pasos del nivel inicial eran genéricos por arquetipo y a veces contradecían la tarea («pídele que haga el cálculo» en una tarea de detectar huecos) | idem | `templates.json` | Confusión, «contenido automático» | Alta | Pasos correctos para cualquier tarea cuando hay instrucción completa | Pasos sin instrucciones de cálculo fuera de lugar |
| P3 | La comprobación era solo una lista de autoevaluación: nada verificable | resultado gratis | `readiness-v2.tsx` | La directiva pide comprobación interactiva con respuesta correcta | Crítica | «Encuentra el error de la IA» corregido en el servidor | 144 actividades con respuesta comprobable; evento medible |
| P4 | El ejercicio gratis listaba requisitos «(en el plan completo)»: parecía que no se podía hacer sin pagar | `before/nurse-es-1440.txt`, «Haz antes» | `readiness-v2.tsx` | Sensación de bloqueo de lo gratuito | Alta | En el gratis solo queda la primera sesión (gratis, en la misma página) | Sin «(en el plan completo)» en el ejercicio gratis |
| P5 | Cuestionario igual para todos: a quien nunca usó IA se le preguntaba qué tan bien escribe instrucciones, verifica y arma rutinas con IA; a quien está entre trabajos, qué permite «tu trabajo» | 33 preguntas en los tres perfiles | `air-1.json` | Fricción y preguntas sin sentido | Alta | Omisiones adaptativas en una versión nueva del instrumento | Enfermera 30, entre trabajos 32, contador 33 |
| P6 | Entre trabajos: nada sobre lo que la persona trae a otro rol ni cómo contarlo con honestidad | `before/between-*` | motor v2 | Perfil C sin experiencia diferenciada | Alta | Sección «Lo que llevas a tu próximo rol» | Aparece solo con «entre trabajos» u «otro rol» |
| P7 | Cierre del ejercicio genérico («Bien hecho…») | `before/*` «Después del ejercicio» | `readiness-conv.ts` | La directiva pide cierre según lo practicado | Media | Qué practicó (objetivo del ejercicio) + hábito de su actividad | Texto distinto por ejercicio |
| P8 | Oferta igual para todos | resultado | `readiness-v2.tsx` | Poca personalización comercial | Media | Próximas tareas propias (solo títulos) y cuántas actividades de detectar el error trae | Lista distinta por persona |
| P9 | Errores en el material existente: 94,7 % donde la cuenta da 94,6 % (logística); «antes del 5 de noviembre» frente a «by 5 November» (supervisor) | informes de los redactores | `editorial/logistician.json`, `editorial/office-supervisor.json` | Credibilidad | Media | Corregidos | Cuentas rehechas |
| P10 | Titular y textos de la portada, el resultado y la oferta no seguían el posicionamiento pedido | portada | `readiness.ts`, `readiness-conv.ts` | Propuesta de valor | Media | Textos de la directiva, verificados contra lo que existe | Ver §3 |

Comprobado y **sin problema**: sin errores de consola ni desbordes en los 12 recorridos; la venta cerrada nunca muestra
formulario de pago; el plan pago no se abre sin derecho de acceso; «No sé» nunca omite preguntas ni cuenta como cero.

Hallazgo de arquitectura evitado: el servidor fija cada versión del instrumento con el hash de su contenido
(`registerInstrument`). Editar `air-1` habría hecho fallar el inicio de sesión en staging y producción
(`instrument_changed:air-1`, reproducido en local). Por eso las omisiones son una versión nueva, `air-2`, y `air-1` queda igual.

## 2. Qué se implementó

### 2.1 Instrucción completa y pasos correctos (fase 5)

- Contrato `practice-1`: `content/ai-readiness/practice/<ocupación>.json`, se fusiona en el `studio` de cada tarea al compilar
  el catálogo (`scripts/readiness/build-catalog.ts`). Validador: `node scripts/readiness/check-practice.mjs` (144 tareas, 24 ocupaciones, OK).
- `starter_prompt`: instrucción específica de la tarea, sin corchetes, con un único `{material}` que el motor reemplaza por el
  material inventado. Una sola copia, pensado para el celular (sin cambiar de ventana para pegar la tabla).
- Con instrucción completa, los pasos son: leer el material → abrir un asistente (versión guiada para principiantes) → copiar y
  pegar («no hay nada que completar») → comprobar cada cifra o afirmación → anotar un error y comparar con el ejemplo.
- Lo que no tiene contenido `practice-1` conserva la plantilla (no se inventa). Hoy las 144 tareas con Practice Studio lo tienen.

### 2.2 «Encuentra el error de la IA» (fase 6)

- Por tarea: una respuesta **simulada** de una IA a esa misma instrucción y material, con un error comprobable contra el material
  (en general el mismo error que documenta el ejemplo resuelto), una pregunta, 3 opciones, la correcta y la explicación en cinco
  partes: qué estaba mal, por qué importa, cómo comprobarlo, cómo corregirlo, un hábito para quedarse.
- Funciona sin JavaScript: formulario `POST /evaluacion/error` (`/en/assessment/mistake`); el servidor valida que el ejercicio
  sea del resultado propio o del plan comprado, registra `verification_attempted {correct, source, error_type, difficulty}` (sin
  contenido ni respuestas) y vuelve con la explicación. La respuesta correcta no está en la página antes de responder.
- Ubicación: primera actividad del ejercicio, antes de usar una IA real (modalidad A de la directiva: práctica sin IA externa).
  Después: «Ahora practica con un asistente de IA» (modalidad B). La transferencia (modalidad C) ya existía según permisos.
- Rotulado honesto: «Respuesta simulada escrita por FUTURO para practicar…» y «Acertar es práctica, no una certificación».
- Distribución: dificultad 1/2/3 = 30/96/18; respuesta correcta en posición 0/1/2 = 48/48/48; 12 tipos de error (más
  frecuentes: mala interpretación 26, regla ignorada 26, conclusión sin respaldo 23, cálculo 17, dato inventado 16).
- Redactado por seis agentes con un brief común (scratchpad), cada uno rehízo las cuentas y revisó cada actividad contra el
  material. **Borrador**: igual que el resto del contenido, requiere revisión humana (§6).

### 2.3 Cuestionario adaptativo (fase 2)

- `content/ai-readiness/instrument/air-2.json` = air-1 + `skip_if`: `ai_brief`, `ai_verify`, `ai_routine` se omiten si
  `ai_use = never`; `permission` se omite si `situation = between`.
- Omitida = no obligatoria (sigue aceptando respuesta: sin JavaScript se ve y es opcional). Con JavaScript, el navegador la
  oculta según la respuesta (`data-skip-item`/`data-skip-values`).
- El motor deduce «empezando» en instrucciones, verificación y rutinas **solo** de «nunca usé IA» y lo explica con esa respuesta
  (`from: ['ai_use']`). Un «No sé» nunca omite nada ni se convierte en cero.

### 2.4 Entre trabajos o hacia otro rol (fase 12)

- `public.transfer`: tareas que la persona dijo hacer semanalmente o más (enunciado O*NET), fortalezas que declaró y dos formas
  honestas de contar la práctica («Estoy practicando… con datos inventados y comprobando yo cada resultado»; «Antes de usar una
  herramienta de IA en un trabajo, pregunto cuáles están aprobadas…»). Tiempo verbal según el caso (hacías/haces).
- No predice roles ni porcentajes de «traslado»; no mezcla con /orientacion.

### 2.5 Resultado, cierre y oferta (fases 8, 9, 15)

- Portada: «Aprende a usar la IA desde tu propia profesión» / «Learn AI through the work you already know», bajada de la
  directiva con el mensaje emocional, CTA «Encontrar mi punto de partida» / «Find my starting point».
  Sin fichas publicadas (producción hoy), la bajada sigue siendo la honesta de `noCatalog`.
- Resultado: «Tu experiencia es tu punto de partida» / «Your experience is your starting point».
- Cierre: «Has completado tu primera práctica…» + «Lo que practicaste: {objetivo del ejercicio}» + «Un hábito para quedarte:
  {lección de su actividad}». No declara conocimientos adquiridos.
- Oferta: «Un programa de aprendizaje diseñado alrededor de tu profesión», «Pago único, sin suscripción», próximas tareas
  propias (títulos O*NET, sin contenido) y «N actividades “Encuentra el error de la IA”». Con la venta cerrada el CTA es
  «Explorar mi plan completo» (vista previa). La vista previa cuenta las actividades también.

### 2.6 Analítica (fase 18)

- Evento nuevo `verification_attempted` en el diccionario cerrado de `events.ts`; etapa nueva en el embudo de /admin
  («verification_attempted (free)») y aciertos/errores agregados. Nada de contenido, respuestas ni ocupación.

## 3. Benchmark contra alternativas gratuitas (fase 19)

Investigación completa con fuentes y fechas: `docs/research/competitive-2026-12-01.md` (verificado el 01/12/2026; seis páginas
no cargaron y se dice cuáles). Lo que cambia decisiones:

- ChatGPT gratis hace más de lo que se suponía (memoria con cuenta, modo estudio). **No** se puede afirmar «ChatGPT no recuerda» ni
  «no puede armar ejercicios con errores»: lo hace si se lo piden bien.
- Verificar respuestas de IA ya se enseña gratis (Anthropic «Discernment», OpenAI «reviewing output»). No decir que nadie lo enseña.
- Gratis con certificado: Microsoft Learn, LinkedIn Learning (gratis hasta 2027 según su página), IBM SkillsBuild, Anthropic
  Academy. Google AI Essentials **no** es gratis (Coursera, USD 49/mes tras 7 días de prueba). Ninguno personaliza por ocupación.
- Ventaja defendible de FUTURO, y solo esa: la persona no necesita saber escribir la instrucción (P1 resuelto); el error sembrado y
  su respuesta están escritos y comprobados antes (válido solo con revisión humana); el mismo ejercicio base para todos en la misma
  ocupación; tareas O*NET textuales con fuente; permisos del trabajo incorporados; el plan existe fuera de un chat.
- Donde lo gratis gana: certificados reconocidos, costo cero, horas de profundidad, entrenamiento en una herramienta concreta.
- El documento incluye el prompt de benchmark (en y es) escrito para darle a ChatGPT su mejor oportunidad, y una guía de puntaje.
  **Pendiente humano**: correrlo y la beta de 15 adultos (H-AI-02). No hay participantes inventados ni resultados declarados.

## 4. Pruebas y verificación ejecutadas

| Qué | Resultado |
|---|---|
| `npm run lint` | 0 problemas (607 archivos) |
| `npm run typecheck` | OK |
| `npx vitest run` | **314/314** (299 anteriores + 15 nuevas: `tests/unit/readiness-excellence5.test.ts` y 2 de páginas) |
| `npm run readiness:check` · `catalog:validate` · `release:check:ci` · `build` | OK; venta cerrada en producción |
| `node scripts/readiness/check-practice.mjs` | OK: 144 tareas en 24 ocupaciones |
| `scripts/qa/personas.mjs` local con `--plan` | 12 recorridos (3 perfiles × es/en × 390/1440), responde «Encuentra el error», plan pago local y PDF: sin errores de consola ni desbordes |
| `scripts/qa/personas.mjs` contra staging `951e095a` | 12 recorridos OK |
| `scripts/qa/readiness.mjs --conversion` contra staging | OK (regresión del recorrido comercial) |
| Sin JavaScript | la corrección de «Encuentra el error» es un formulario POST probado de punta a punta en `tests/security/readiness-pages.test.ts`; las preguntas omitidas siguen visibles y opcionales |

Pruebas nuevas destacadas: omisiones adaptativas y «No sé» nunca omite; se puede terminar sin las omitidas; la deducción viene
de «nunca usé IA»; instrucción completa sin corchetes con el material; las tareas sin contenido conservan la plantilla;
actividad en el idioma de la persona; modo entre trabajos / cambio / ninguno; air-1 intacto y air-2 con las mismas preguntas;
corrección en el servidor, evento sin contenido, nadie registra intentos ajenos ni de ejercicios u opciones inventados, ni del
plan pago sin compra.

No se ejecutaron en esta ronda: Playwright `tests/e2e` (solo se actualizaron sus textos), auditoría de anchos 320–1920 completa
(se probaron 390 y 1440), Lighthouse/axe. Quedan como siguiente acción.

## 5. Estado por pilar (antes → después)

Valoraciones cualitativas sobre 10, justificadas; no son resultados demostrados con usuarios.

| Pilar | Antes | Después | Por qué / evidencia | Siguiente acción |
|---|---|---|---|---|
| Propuesta de valor | 6 | 7 | Titular y oferta con el posicionamiento; la diferencia principal (no hace falta escribir la instrucción) ahora es real | Beta: ¿se entiende en 5 s? |
| Diferenciación | 6 | 7 | Instrucción completa + error sembrado con respuesta comprobable; benchmark honesto | Correr el benchmark con personas |
| Personalización | 8 | 8 | Cuestionario adaptativo, sección de cambio de rol, oferta con tareas propias | Ruta 90 días por rol objetivo |
| Cuestionario | 7 | 8 | 3 preguntas menos para principiantes, 1 menos entre trabajos | Medir abandono por pregunta |
| Practice Studio / ejercicios iniciales | 6 | 8 | 144 instrucciones sin corchetes; pasos correctos | Revisión profesional |
| Verificación | 5 | 8 | 144 actividades con respuesta y explicación | Revisar las 15 dudosas (§6) |
| Resultado gratis | 7 | 8 | Primer valor en ~3 min sin abrir otra app; cierre según lo practicado | Medir tiempo al primer valor |
| Cambio profesional | 4 | 6 | Lo que trae y cómo contarlo, sin prometer | Rol objetivo y proyecto final |
| Experiencia móvil | 7 | 8 | Una sola copia con el material; opciones táctiles ≥ 44 px | 320 px y elementFromPoint |
| Credibilidad | 4 | 5 | Respuestas simuladas rotuladas; dos errores del material corregidos | Revisión humana y fichas verificadas |
| Oferta comercial | 5 | 6 | Oferta con tareas propias y conteo real; mismo producto en todos los puntos | Proveedor de pago y entidad legal |
| Analítica | 8 | 8 | Evento de aprendizaje sin contenido | Datos reales (no hay) |
| Arquitectura / seguridad | 8 | 8 | Versión nueva del instrumento en vez de editar la fijada; rutas con dueño y límite | — |
| Preparación comercial | no | **no** | Sin fichas verificadas, sin pago, sin beta | §6 |

Pilares sin cambios en esta ronda (siguen como en `docs/CONVERSION.md` y `AI_READINESS.md`): plan de 4 semanas (ya recalcula
contenido real por tiempo), ruta de 90 días, recursos descargables, catálogo, accesibilidad, rendimiento, automatización.

## 6. Revisión humana pendiente (no marcada como hecha)

- **H-AI-03 · revisión profesional del contenido**, ahora también de las 144 actividades «Encuentra el error». Los redactores
  señalaron estas como discutibles: marketing 5443, 5435; office-clerk 826, 832; office-supervisor 9712; administrative-assistant
  20280, 20281; accountant 21505; bookkeeping 2497; it-support 1282; hr 18861 (fechas del material no cierran del todo);
  logistician 8937; executive-assistant 2770 («antes del viernes»); graphic-designer 300, 304; purchasing 1157 (juicio, no
  cuenta); operations 20703; paralegal 18492; project-manager 21462; training 19559; sales 8124; teacher 6643, 6644.
- **H-AI-02 · beta con 15 adultos y benchmark contra ChatGPT gratis** (protocolo y prompt listos en `docs/research/competitive-2026-12-01.md`).
- **H-13 · traducciones** revisadas por hablantes nativos (incluye el contenido nuevo).
- **H-AI-05 / H-AI-01 · entidad legal y proveedor de pago**: sin eso no hay venta.
- Decisión del fundador: desplegar en producción (requiere OK explícito; producción hoy no tiene fichas publicadas, así que el
  cambio visible allí sería solo portada y textos).

## 7. Riesgos y límites

- Todo el contenido nuevo es borrador editorial de FUTURO (no de O*NET ni de la OIT) y está rotulado como tal.
- La respuesta simulada no es de una IA real; se dice en la página. Acertar no certifica nada; se dice en la página.
- `verification_attempted` mide aciertos agregados, no competencia individual; no hay datos reales todavía.
