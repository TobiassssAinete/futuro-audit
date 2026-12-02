# AI Career Readiness: metodología (instrumento air-1, motor air-engine-1)

Estado: **borrador de FUTURO, sin validación psicométrica ni revisión profesional** (pendiente H-AI-02). Separado del
test vocacional: no comparte preguntas, escalas ni puntajes. La fórmula vocacional (interés = 25 × promedio 0–4 sin
«No sé») sigue intacta en `src/domain/quiz/scoring.ts` y no se usa acá.

## 1. Qué es y qué no es

| Es | No es |
|---|---|
| Un autoinforme descriptivo de punto de partida: qué tareas hace la persona, cuánta práctica declara con herramientas digitales y de IA, en qué cuentan con ella en su trabajo, cuánto tiempo y qué permisos tiene | Un test validado, una medida de capacidad, una predicción de conservar o perder el empleo, una certificación |
| Un plan de práctica con datos inventados, ordenado por lo que la persona dijo hacer y quiso mejorar | Una recomendación de cambiar de trabajo (solo se habla de otros roles si la persona elige explorarlos) |
| Una lectura de evidencia externa con su fuente (O\*NET 31.0, OIT 2025) | Un puntaje global, un porcentaje de «riesgo» o un ranking de personas |

## 2. Constructos y preguntas

| Bloque | Qué recoge | Se puntúa | Uso |
|---|---|---|---|
| Contexto | Ocupación (búsqueda), antigüedad, situación, país de trabajo | No | Elegir tareas; redactar; avisos de jurisdicción y permisos |
| Tareas | Frecuencia de 4–8 tareas de O\*NET de su ocupación; tarea a mejorar primero | No (ordinal descriptivo) | Prioridad de práctica |
| Digital | 4 prácticas (documentos, planillas, comprobar fuentes, aprender herramientas) | Promedio 0–3 descriptivo | Detalle de los pasos |
| IA | Frecuencia de uso + 4 prácticas (instrucciones, verificar, privacidad, rutinas) | Promedio 0–3 descriptivo (sin la frecuencia) | Qué fundamentos van primero |
| Fortalezas | 5 cosas en las que cuentan con la persona en su trabajo | Promedio 0–3 descriptivo | Punto de partida, redacción |
| Condiciones | Tiempo semanal, permiso, dispositivo, formato, presupuesto | No | Tamaño y forma del plan |
| Objetivos | Para los 3 meses y para el mes | No | Ruta de 90 días y repaso |

Escalas:
- **Práctica** (digital e IA): Todavía no · Con algo de ayuda · Por mi cuenta · Podría enseñarlo, cada una con una
  aclaración conductual («lo hago sin ayuda», «otras personas me preguntan cómo hacerlo»).
- **Confianza de otros** (fortalezas): Casi nunca · A veces · Seguido · Es una parte central de mi rol, ante «¿con qué
  frecuencia en tu trabajo cuentan contigo para esto?».
- **Frecuencia de tareas**: No es parte de mi trabajo · De vez en cuando (algunas veces al mes o menos) · Todas las
  semanas · Casi todos los días.
- **«No sé / no aplica»** en todas menos la ocupación. Se guarda como NULL; nunca cuenta como 0.

## 3. Auditoría de las preguntas de referencia (`reference/…/data/questions.json`)

Criterios: comprensión, traducción, carga, sesgos y representatividad para adultos de 18 a 70+ años.

| Referencia | Decisión | Motivo |
|---|---|---|
| `role` (6 familias + otra) | **Reemplazada** por búsqueda de ocupación (24 ocupaciones O\*NET con sinónimos en/es) + «otro tipo de trabajo» | Seis familias no permiten preguntar por tareas reales; con «otra» la referencia preguntaba por tareas inventadas genéricas |
| `experience` | Conservada como `years`, **no se puntúa** | La referencia no la usaba en el motor pero podía leerse como criterio. Acá solo redacta («traes más de 20 años…»); prueba: cambiarla no cambia plan ni prioridad |
| `country` (6) | Ampliada a `work_country` (8) | Solo sirve para avisar que O\*NET describe EE. UU.; agregar UE, España y América Latina evita «otro país» masivo |
| `status` | Conservada como `situation` | Define quién decide los permisos (empleado vs. independiente) |
| `digital_*` (4, «¿qué tan cómodo te sentís…?») | Conservadas como prácticas con **escala conductual** | «Comodidad» mezcla confianza con habilidad y se traduce distinto; anclas observables («lo hago sin ayuda») son más comparables entre idiomas |
| `ai_prompt` | → `ai_brief` (objetivo, contexto, formato) | Nombra la conducta concreta en lugar de «instrucciones claras» |
| `ai_verify`, `ai_privacy` | Conservadas, con ejemplos | `ai_privacy` agrega qué datos son («personales, de clientes o confidenciales») |
| `ai_workflow` («usar IA en un flujo aprobado») | → `ai_routine` (convertir lo que funcionó en una rutina) | La original mezclaba habilidad con permiso; el permiso se pregunta aparte |
| — | **Nueva** `ai_use` (frecuencia de uso) | Conducta, no autoevaluación; decide si el plan empieza con una sesión guiada. No entra en el promedio |
| `strength_*` (5, comodidad) | Conservadas con escala de **confianza de otros** | Preguntar «en qué cuentan contigo» ancla la respuesta en algo observable. No está validado que reduzca el sesgo de autoevaluación; es una decisión de diseño a revisar en la beta |
| `minutes` (30/60/120/240) | 15/30/60/120 | Adultos con poco tiempo: 15 minutos es un plan real; 240 no cambiaba el plan |
| `permission` | 4 opciones, con «lo decido yo» | Independientes no tienen «empleador que autorice» |
| `device` | Conservada | Variante para celular en cada ejercicio |
| `style` (práctica/lectura/video) | Conservada **solo como preferencia de formato** | La hipótesis de que adaptar a «estilos de aprendizaje» mejora el aprendizaje no tiene respaldo (Pashler, McDaniel, Rohrer y Bjork, 2008, *Psychological Science in the Public Interest* 9(3)). Solo decide qué va primero; todos los planes incluyen práctica |
| `goal` | Conservada + «primero entender qué cambia» | Cuarta ruta de 90 días |
| `budget` | free / hasta USD 20 / lo que da el trabajo | Nada del plan exige pagar; «solo gratuitas» nunca recibe una herramienta paga |
| `priority` | → `win` | Define qué mide el repaso de la semana 4 |
| Tareas «How often do you: …» (Never…) | «No es parte de mi trabajo» en vez de «Nunca» y aclaración de «de vez en cuando» | «Nunca» sonaba a juicio; la aclaración reduce interpretaciones distintas de «ocasionalmente» |
| — | **Nueva** `focus`: tarea a mejorar primero | Solo aparece con 2+ tareas marcadas y solo ofrece esas: personaliza sin preguntar de más |

Sesgos evitados: no se pregunta edad ni género; la antigüedad no se puntúa; ninguna pregunta asume empleo formal,
computadora propia ni presupuesto; «No sé» está siempre disponible y no penaliza.

Carga: 25 preguntas comunes + 4–8 de tareas + foco = 30 a 34. Cada enunciado ≤ 150 caracteres (prueba automática);
cada pregunta tiene un «para qué se usa» visible.

## 4. Cuestionario adaptativo

1. Ocupación primero: define cuántas preguntas hay. El progreso se recalcula en cuanto se elige.
2. Las preguntas de tareas salen de la ficha de esa ocupación (textos de O\*NET con fuente).
3. El foco solo existe si la persona marcó al menos dos tareas, y ofrece solo esas.
4. Cambiar de ocupación borra en el servidor, en el mismo lote, las respuestas de tareas y el foco; el resto se conserva.
5. Si una tarea pasa a «no es parte de mi trabajo», el foco que la elegía se borra.
6. **No se muestran resultados parciales** durante el cuestionario (ni bandas, ni tareas priorizadas): los mensajes de
   avance solo dicen en qué bloque está la persona y para qué sirve. Mostrar un «nivel» a mitad de camino podría sesgar
   las respuestas siguientes.

## 5. Motor (air-engine-1)

- **Dimensiones** (digital, IA, fortalezas): promedio 0–3 de las respuestas válidas, con mínimo de 3 válidas; si no
  alcanza, la dimensión no se describe y el resultado lo dice. Bandas descriptivas: < 0,75 «Primeros pasos»,
  < 1,5 «En construcción», < 2,25 «Afianzado», resto «Avanzado». **Los cortes son una convención de FUTURO**, no normas
  de una población: no hay datos normativos.
- **Fortalezas**: las que la persona marcó «seguido» o más, en orden de valor y luego del instrumento.
- **Prioridad de práctica de una tarea**: frecuencia (1–3) × peso del modo (assist 3, verify 2) + 10 si es el foco + 1 si
  coincide con lo que quiere del mes (ahorrar tiempo → assist; calidad → verify) − 1 si es de planillas y solo tiene
  celular. Las tareas de presencia se listan con su nota pero **no** se programan como práctica con IA. La exposición de
  la ocupación (OIT) **no** entra en la prioridad: se muestra como contexto, no decide nada sobre la persona.
- **Habilidades**: orden fijo de seguridad primero (sesión guiada si nunca usó IA; reglas del trabajo si son dudosas;
  privacidad; verificación; instrucciones; rutinas). Privacidad y verificación están en todo plan; las otras, solo si la
  persona declaró ≤ «con algo de ayuda» o «No sé».
- **Plan de 4 semanas**: una cola pedagógica (seguridad → primera tarea → verificar → instrucciones → segunda tarea →
  segunda vuelta de la primera → tercera tarea → rutina) que llena cada semana sin pasarse del tiempo declarado, deja
  siempre el repaso al final y no se infla. Hay un plan para cada tiempo (15/30/60/120): la persona reajusta sin volver
  a responder. Una actividad más larga que el tiempo semanal va sola y avisa que se puede partir.
- **Ruta de 90 días**: tres etapas según el objetivo (mejorar, crecer, cambiar, entender), cada una con un «si funciona…»
  y un «si no…». Son escenarios, no garantías.
- **Cobro**: el plan pago solo se ofrece si hay ocupación del catálogo, 2+ tareas practicables, 2 de 3 dimensiones
  descritas y la ficha está verificada (o es una vista previa fuera de producción). Si no, la persona recibe su
  resultado y un ejercicio de fundamentos gratis, sin oferta.

## 6. Comparación con el motor de referencia (`reference/…/engine/readiness.mjs`)

| Aspecto | Referencia | air-engine-1 | Por qué |
|---|---|---|---|
| Ocupación | 6 familias, tareas inventadas | 24 ocupaciones O\*NET, tareas textuales | Datos con fuente en lugar de ejemplos |
| «No sé» | null excluido del promedio, mínimo 3 | Igual | Correcto; se conserva |
| Oportunidades | modos assist/review por frecuencia | Prioridad con foco, objetivo del mes y dispositivo | Usa más de lo que la persona dijo |
| Fundamentos | Ordenados por respuesta (null como el más bajo) | Orden fijo de seguridad; null = hace falta | Privacidad antes que productividad, siempre |
| Plan | 4 pasos fijos, 1 por semana, tope 30 min | Un plan por tiempo semanal, cola pedagógica, segunda vuelta, repaso | Respeta el tiempo declarado y practica con repetición |
| Ruta 90 días | 3 frases fijas | 3 etapas por objetivo con escenarios | Personalización real |
| Elegibilidad | `commercialEligible: false` siempre | Compuerta por catálogo, tareas y cobertura | No cobrar lo que no se puede entregar |
| Puntaje global | No | No | Se conserva |
| Determinismo | Sí | Sí (orden estable en todos los empates) | Probado |

## 7. Pruebas (`tests/unit/readiness-engine.test.ts`, `readiness-instrument.test.ts`)

Determinismo; «No sé» ≠ 0; abstención por debajo del mínimo; bandas en los bordes; sin claves de puntaje, riesgo ni
probabilidad en el snapshot; foco primero; empates por modo; presencia sin práctica; «No sé» en tareas listado como
desconocido; **sensibilidad** (perfil novato vs. experto: habilidades, tiempo, ruta, primera tarea y plan distintos);
perfiles equivalentes iguales; extremos (todo «No sé», todo máximo); la antigüedad no cambia plan ni prioridad; sin
permiso en el trabajo; jurisdicción; ficha en borrador; idioma sin mezclas; alto impacto; plan dentro del tiempo y con
repaso; más tiempo nunca da menos práctica; seguridad antes que tareas; paridad en/es; español neutro; sin preguntas
de edad ni género; carga; adaptatividad; progreso; validación.

## 8. Límites

- Autoinforme: sujeto a sobre y subestimación. No hay evidencia de validez ni de confiabilidad; la beta (fase 8) mide
  comprensión, no validez.
- Las tareas describen ocupaciones de EE. UU.; en otros países son una aproximación y el informe lo dice.
- La exposición de la OIT es por grupo ocupacional y por tarea ISCO, no por persona; la correspondencia SOC→ISCO es del
  cruce del BLS, y en 5 ocupaciones FUTURO eligió entre varios candidatos (`occupations.config.json`).
- Modo, arquetipo, notas, insumos y ejercicios son **propuesta editorial de FUTURO** en borrador hasta la revisión H-AI-03.
- Las traducciones al español son de FUTURO y no tienen revisión nativa (H-13).

## 9. Comparación medida con el motor de referencia

`docs/evidence/ai-readiness/engine-comparison.json`: sobre 300 perfiles sintéticos (semilla 20261130), la referencia
produce 17 planes distintos y air-engine-1, 171; el plan de la referencia supera el tiempo semanal declarado en el
29,3 % de los perfiles (no tiene opción de 15 minutos) y air-engine-1 en el 0 %; ambos ponen la privacidad antes de la
primera tarea. Mide comportamiento, no validez.

## «Tu lectura» (02/12/2026)

Observaciones deterministas que cruzan las respuestas de la persona entre sí (`src/domain/readiness/reading.ts`; tabla
de reglas en `docs/LIVING_INTELLIGENCE.md` §8). No son un instrumento psicológico ni se presentan como tal: cada una
cita las respuestas de las que sale, «No sé» nunca dispara una regla como si fuera un cero, no hay puntajes ni tipos
de personalidad, y sin respuesta sobre el uso de IA no se asigna retrato. Texto en borrador, sin revisión profesional.
