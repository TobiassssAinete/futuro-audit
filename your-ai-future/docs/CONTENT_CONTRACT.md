# CONTENT_CONTRACT — contenido de Your AI Future

Esquemas: `src/domain/future/schema.ts` · vocabulario: `src/domain/future/vocab.ts` · validador:
`npx tsx scripts/future/check-content.ts` (tiene que terminar con `errors: 0`).

Archivos:
- `content/ai-future/units.json` — `{ version: "curriculum-1", status: "draft", units: [...] }`
- `content/ai-future/labs/<parte>.json` — `{ version: "labs-1", status: "draft", labs: [...] }` (varias partes, mínimo 5 por parte)
- `content/ai-future/prompts.json` — `{ version: "prompts-1", status: "draft", templates: [...] }`
- `content/ai-future/modes.json` — `{ version: "modes-1", status: "draft", checked_at, modes: [9], comparisons: [≥4] }`

## 1. Reglas editoriales (obligatorias, todo el contenido)

1. **Bilingüe completo.** Cada texto es `{ "en": "...", "es": "..." }`. Español internacional neutro con «tú»
   (nada de voseo ni regionalismos: «computadora» sí, «ordenador» no; «celular» sí). Inglés natural de EE. UU. para
   adultos que trabajan, ortografía de EE. UU.; NO calcar la sintaxis española.
2. **Material ficticio y rotulado.** Empresas, personas, cifras y documentos inventados, con nombres inventados
   (nada de marcas reales como clientes ni personas reales). Decirlo: «(datos inventados)» / «(invented data)».
3. **Sin miedo ni promesas.** Nada de «tu trabajo está en riesgo», «si no actúas ahora», «ahorrarás X horas»,
   «conseguirás empleo», estadísticas de reemplazo. No prometer resultados laborales, ingresos ni ahorro medido.
4. **Sin halagos ni Barnum.** Nada de «eres excepcional», «pocas personas», «sabemos cómo eres».
5. **Seguridad primero.** Nunca pedir pegar datos reales de clientes, pacientes, salarios o documentos internos.
   Nada de diagnóstico, tratamiento, asesoría legal o fiscal real. Decisiones que afectan a personas las toma una persona.
6. **Instrucciones completas.** Los prompts de ejemplo no tienen corchetes por completar («[tu tema]»): traen el caso
   ficticio completo. Las variables de Prompt Studio usan `{{clave}}` y siempre tienen un `example` ficticio.
7. **Corrección comprobable.** Toda respuesta correcta tiene que poder comprobarse con el material del propio
   ejercicio. Cálculos exactos (revisarlos dos veces). Si dos respuestas son defendibles, usar `multiple: true`,
   `swappable` o `alsoOk`, o reescribir la pregunta.
8. **Salidas «de IA» simuladas.** Lo que se muestra como respuesta de un asistente es un ejemplo preparado por FUTURO;
   la interfaz lo rotula. No afirmar que una herramienta concreta produjo ese texto.
9. **Longitud.** Frases cortas. Escenario ≤ 70 palabras. Materiales completos pero legibles en un celular.
10. **Todo nace en `draft`.** Nadie marca nada como revisado: lo hace una persona con `scripts/reviews/add-review.ts`.

## 2. Ids acordados (las partes se escriben en paralelo; no inventar otros ids sin actualizar esta tabla)

Formato: `unidad` · familia · nivel · minutos · `laboratorio` (tipo) · `plantilla` o — · fundamento reutilizado.

| Unidad | Familia | Nivel | Lab (tipo) | Plantilla | Fund. |
|---|---|---|---|---|---|
| `f-first` Primer intercambio con un asistente | foundations | starter | `lab-first-chat` (compare) | `pr-first-explain` | first_session |
| `f-privacy` Qué compartir y qué no | foundations | starter | `lab-privacy-sort` (classify) | — | privacy |
| `f-limits` Cuándo no confiar en una respuesta | foundations | starter | `lab-spot-invented` (find_error) | — | — |
| `f-verify` Comprobar antes de usar | foundations | starter | `lab-verify-figures` (find_error) | — | verify |
| `i-brief` Instrucción completa: objetivo, contexto, formato, límites | instructions | starter | `lab-fix-brief` (prompt) | `pr-brief-general` | brief |
| `i-iterate` Pedir aclaraciones y mejorar en dos vueltas | instructions | practitioner | `lab-iterate-order` (order) | — | — |
| `i-reuse` Convertir lo que funcionó en una instrucción reutilizable | instructions | practitioner | `lab-routine-template` (prompt) | `pr-routine-reusable` | routine |
| `t-decompose` Descomponer un problema ambiguo | thinking | practitioner | `lab-decompose-order` (order) | `pr-decompose-problem` | — |
| `t-compare` Comparar alternativas con criterios | thinking | practitioner | `lab-decision-matrix` (calc) | `pr-none-strategist-decision` | — |
| `t-assumptions` Revisar los supuestos de una respuesta | thinking | advanced | `lab-assumptions` (find_error) | — | — |
| `r-question` Formular la pregunta de investigación | research | starter | `lab-research-question` (compare) | — | — |
| `r-sources` Fuente primaria, autor y fecha | research | practitioner | `lab-source-check` (document) | `pr-research-sources` | — |
| `r-contrast` Contrastar fuentes que no coinciden | research | advanced | `lab-contrast-sources` (document) | — | — |
| `d-extract` Extraer datos de un documento sin inventar | documents | starter | `lab-extract-doc` (document) | `pr-doc-extract` | — |
| `d-compare` Comparar dos versiones de un documento | documents | practitioner | `lab-compare-versions` (find_error) | — | — |
| `a-calc` Cálculos con control: recalcular lo que dice la IA | data | starter | `lab-recalc-table` (calc) | `pr-data-check` | — |
| `a-missing` Datos faltantes, unidades y totales engañosos | data | practitioner | `lab-missing-data` (find_error) | — | — |
| `a-chart` De una tabla a un gráfico honesto | data | practitioner | `lab-chart-honest` (compare) | — | — |
| `c-brief` Brief creativo y variaciones | creation | starter | `lab-creative-brief` (compare) | `pr-creative-variations` | — |
| `c-review` Revisar un texto: hechos, tono y promesas | creation | practitioner | `lab-fact-tone` (find_error) | `pr-feedback-text` | — |
| `c-visual` Imágenes generadas: derechos y representación | creation | practitioner | `lab-image-rights` (classify) | — | — |
| `p-routine` Rutina para una tarea que se repite | productivity | practitioner | `lab-routine-steps` (order) | — | — |
| `p-checklist` Lista de control antes de entregar | productivity | starter | `lab-checklist` (compare) | — | — |
| `m-flow` Diseñar un flujo: disparador, condición, acción | automation | practitioner | `lab-flow-build` (order) | `pr-automation-design` | — |
| `m-risks` Qué automatizar, qué confirmar, qué nunca | automation | practitioner | `lab-automation-risks` (classify) | — | — |
| `b-scope` Alcance de una mini herramienta | building | advanced | `lab-tool-scope` (compare) | `pr-tool-scope` | — |
| `b-test` Probar una herramienta hecha con IA | building | advanced | `lab-tool-test` (find_error) | — | — |
| `l-learn` Aprender un tema nuevo con IA sin quedarte con errores | thinking | starter | `lab-learn-check` (find_error) | `pr-learning-plan` | — |
| `x-research` Proyecto: informe corto con fuentes contrastadas | project | practitioner | `lab-project-research` (project) | `pr-research-sources` | — |
| `x-communication` Proyecto: presentación o pieza con brief | project | practitioner | `lab-project-communication` (project) | `pr-none-creator-presentation` | — |
| `x-organize` Proyecto: sistema para organizar información o una rutina | project | practitioner | `lab-project-organize` (project) | `pr-routine-reusable` | — |
| `x-decision` Proyecto: decisión con matriz y supuestos | project | practitioner | `lab-project-decision` (project) | `pr-none-strategist-decision` | — |
| `x-tool` Proyecto: mini herramienta de prueba | project | advanced | `lab-project-tool` (project) | `pr-tool-scope` | — |

Prerrequisitos de referencia (el redactor de unidades puede afinarlos sin crear ciclos): `f-privacy` y `f-limits` no
tienen; `f-first` no tiene; `f-verify` ← `f-limits`; `i-brief` ← `f-privacy`; `i-iterate` ← `i-brief`; `i-reuse` ←
`i-iterate`; `t-*` ← `i-brief` (y `t-assumptions` ← `f-verify`); `r-question` ← `i-brief`; `r-sources` ← `f-verify`,
`r-question`; `r-contrast` ← `r-sources`; `d-extract` ← `f-privacy`, `f-verify`; `d-compare` ← `d-extract`; `a-calc` ←
`f-verify`; `a-missing` ← `a-calc`; `a-chart` ← `a-calc`; `c-brief` ← `i-brief`; `c-review` ← `c-brief`, `f-verify`;
`c-visual` ← `c-brief`; `p-checklist` ← `f-verify`; `p-routine` ← `i-brief`, `p-checklist`; `m-flow` ← `p-routine`;
`m-risks` ← `m-flow`; `b-scope` ← `i-iterate`; `b-test` ← `b-scope`, `f-verify`; `l-learn` ← `f-limits`; proyectos ←
dos o tres unidades de su familia principal (`x-research` ← `r-sources`; `x-communication` ← `c-review`; `x-organize` ←
`p-routine`; `x-decision` ← `t-compare`; `x-tool` ← `b-test`).

### Laboratorios aplicados del corte vertical (ocupaciones de lanzamiento)

| Lab | Ocupación | Unidad | Tipo | Qué practica |
|---|---|---|---|---|
| `lab-acc-subtotals` | accountant | `a-calc` | calc | Recalcular subtotales de un estado ficticio que la IA sumó mal |
| `lab-acc-invoices` | accountant | `d-compare` | find_error | Comparar dos facturas ficticias; la IA omitió una diferencia |
| `lab-acc-routine` | accountant | `p-routine` | order | Rutina de revisión de facturas con puntos de control (no autoriza pagos) |
| `lab-adm-inbox` | administrative-assistant | `f-privacy` | classify | Qué de una bandeja de entrada ficticia puede ir a un asistente |
| `lab-adm-minutes` | administrative-assistant | `d-extract` | document | Acta de reunión: qué dijo cada uno y qué NO se acordó |
| `lab-adm-schedule` | administrative-assistant | `f-verify` | find_error | Agenda armada por la IA con un choque de horarios |
| `lab-sal-objection` | sales-rep | `c-review` | compare | Tres respuestas a una objeción; una promete lo que la oferta no dice |
| `lab-sal-promise` | sales-rep | `f-verify` | find_error | Correo de seguimiento con un compromiso inventado |
| `lab-sal-followup` | sales-rep | `p-routine` | order | Secuencia de seguimiento sin presión ni promesas |

### Plantillas de Prompt Studio

`pr-first-explain`, `pr-brief-general`, `pr-routine-reusable`, `pr-decompose-problem`, `pr-none-strategist-decision`,
`pr-research-sources`, `pr-doc-extract`, `pr-data-check`, `pr-creative-variations`, `pr-feedback-text`,
`pr-automation-design`, `pr-tool-scope`, `pr-learning-plan`, `pr-none-creator-presentation`,
`pr-acc-analyst-review` (accountant, Analista), `pr-acc-optimizer-invoices` (accountant, Optimizador),
`pr-sal-connector-objection` (sales-rep, Conector), `pr-sal-followup` (sales-rep), `pr-adm-email-triage`
(administrative-assistant), `pr-adm-minutes` (administrative-assistant).

## 3. Vocabulario (copiar exacto)

- Perfiles (`profileFit`): analyst, builder, creator, optimizer, connector, strategist, specialist, explorer.
- Intereses (`interestFit`): research_data, communication_creation, organization_automation, tools_building, learning_teaching.
- Proyectos (`projectFit`): research_summary, presentation, organize_info, analyze_table, small_tool, automate_step.
- Áreas de tareas (`areaFit`): organize, communicate, research, create, compare, coordinate, resolve.
- Modos (`modes`): quick, deep, research, files, data, visual, build, automate, specialist.
- Capacidades (`skills`): privacy, verify, brief, iterate, decide, research, documents, data, create, routine, automate, build, communicate.

Mapa de modalidad por perfil (F03.2) que las unidades tienen que reflejar en `profileFit`: Analista → evidencia y
comparación (research, data, verify); Constructor → prototipo y prueba (building, iterate); Creador → variaciones
(creation); Optimizador → antes/después de un proceso (productivity, automation); Conector → comunicación (c-review,
communication, aprender/enseñar); Estratega → alternativas y restricciones (thinking t-compare, decision); Especialista →
caso del área con fuentes y precisión (documents, r-sources, verify); Explorador → muestra de varias capacidades
(l-learn, r-question, c-brief, a-chart).
