# FUTURO — YOUR AI FUTURE
## Documento maestro de transformación del producto · Directiva de implementación
**Edición 1.0 | 4 de diciembre de 2026 | Documento de trabajo para Claude Code**

> Propósito: transformar FUTURO de una herramienta de evaluación y planificación en una experiencia visual, emocionalmente relevante, interactiva y realmente educativa, capaz de justificar un pago único de USD 14,99. Este documento define requisitos, decisiones de producto, secuencia de ejecución, pruebas y criterios de aceptación. Es una especificación propuesta, no una afirmación de que sus funcionalidades ya existen o de que su eficacia esté demostrada.

---

## 00. Cómo ejecutar este documento

Leerlo completo antes de modificar código. Es la directiva de producto vigente para esta ronda; no sustituye los controles de seguridad, las decisiones legales ni las restricciones de lanzamiento existentes. Trabajar sobre el repositorio original de FUTURO, no sobre el repositorio público de auditoría. Conservar lo que funciona. Si el código local es más reciente que el ZIP de referencia, comprobar cada supuesto y actualizar el baseline, sin volver a versiones antiguas.

El agente debe convertir cada fase en tareas identificadas, implementarlas, ejecutar pruebas, revisar visualmente el producto y registrar evidencia. No basta con una propuesta de arquitectura, capturas de mockups o una reescritura de documentación. Los cambios deben funcionar en la aplicación. No declarar completada una fase por contar archivos, animaciones o tests sin probar su experiencia de uso.

**Restricciones:** staging/local exclusivamente; producción intacta; `CHECKOUT_ENABLED=false`; no compras, gastos, campañas ni nuevas cuentas de servicios sin autorización; no exponer secretos ni datos personales; no cambiar el módulo `/orientacion`; mantener los resultados y derechos de acceso existentes; no inventar validaciones, testimonios o cifras. El temor al cambio laboral puede explicar por qué existe FUTURO, pero nunca debe convertirse en presión de venta, puntuación de vulnerabilidad, diagnóstico o pronóstico de despido. La emoción no determina el precio, los límites gratuitos ni la urgencia comercial. No marcar contenido como revisado por especialistas sin revisión real.

## 01. Punto de partida verificado en el paquete de referencia

Fuente de trabajo: `FUTURO_road-to-10_2026-12-03.zip`, carpeta `futuro/`. El documento `docs/road-to-10/ROAD_TO_10_MASTER.md` identifica rama `road-to-10`, staging `7d66234e` y producción `b9f5d928`. Son referencias reportadas en esa entrega, no comprobaciones actuales de los servidores. `package.json` describe una aplicación TypeScript con Hono, Cloudflare Workers/D1, Zod, Vitest y Playwright. Confirmar versiones y rutas reales en el checkout antes de intervenir.

| Activo existente | Acción obligatoria |
|---|---|
| `content/ai-readiness/instrument/air-4.json`: 44 ítems definidos, incluidas cuatro situaciones adicionales y seis checks de desempeño | Extender por versión; preservar air-1…air-4 y los resultados históricos. No diseñar otro test desde cero sin comparar. |
| `profiles-2` y planificador `plan-3` | Reutilizar reglas de evidencia, resultados abiertos, dependencias, división real y tiempo semanal estricto. |
| `content/ai-readiness/catalog/occupations/` y `editorial/`, `practice/` | Reutilizar 24 ocupaciones; auditar calidad y cobertura, no duplicar cursos. |
| `content/ai-readiness/possibilities/demos/` | Hay 15 archivos de demostración. Conservarlos y añadir representaciones visuales/actividades reales donde falten. |
| `docs/road-to-10/EVIDENCE.md` | Reporta 446/446 tests; volver a ejecutarlos, no tratarlos como resultado independiente de esta nueva ronda. |
| `docs/road-to-10/MASTER_BACKLOG.md` | B-05 devolución, B-06 preview pago, B-07 motivos, B-08 navegación, B-11 e2e completa, entre otros pendientes: integrarlos al plan. |
| `docs/road-to-10/HUMAN_VALIDATION_REQUIRED.md` | Mantener sus bloqueos humanos, especialmente revisión profesional, editorial, psicométrica y usuarios. |
| `docs/road-to-10/ROAD_TO_10_MASTER.md` | E01–E13 figuran como corregidos técnicamente. Confirmar regresiones, no repetir trabajo automáticamente. |
| Portal `https://github.com/TobiassssAinete/futuro-audit` | Publicar una nueva versión sanitizada, con evidencia verificable y capturas reales, al terminar. |

La revisión anterior detectó que la experiencia puede seguir pareciendo un formulario y un informe demasiado extenso aun cuando se hayan resuelto problemas del motor. La nueva directiva añade una capa de producto distinta: identidad, motivaciones, aprendizaje con o sin profesión, lenguaje visual, práctica guiada y una oferta que muestra resultados. Las capturas del paquete son un baseline visual; no son un criterio único de éxito. No confundir las notas de autoauditoría de Road to 10 con una validación externa.

## 02. Visión, público y promesa

FUTURO es una aplicación para adultos que desean prepararse para un mundo laboral donde la IA cambia tareas y herramientas. El segmento inicial son personas que trabajan, en especial adultos con poco tiempo y distinta alfabetización tecnológica. Incluir personas en transición, independientes y sin profesión definida. No exigir edad exacta, cargo, cuenta o información sensible para empezar. La identidad profesional es una puerta de entrada, no un diagnóstico psicológico.

**Propuesta a probar (ES):** «El trabajo está cambiando. Descubre cómo la IA puede ayudarte a aprender, trabajar y crear nuevas posibilidades.» Subtítulo: «Conoce tu forma de trabajar, prueba la IA con un caso realista y construye un camino de aprendizaje a tu medida.» CTA: «Descubrir mi camino con IA». Versión EN a revisar nativamente: “Work is changing. Find your way forward with AI.” / “Discover how you work, try a practical AI challenge, and build a learning path that fits your life.”

No asumir que estas frases son las mejores. Probar comprensión con personas. No afirmar que el test calcula riesgo de perder el empleo; comunicar que la exposición ocupacional no equivale a reemplazo. No presentar habilidades como garantías de trabajo, ingresos o éxito. Sustituir «perfil de adaptación» cuando implique una capacidad no medida por «tu estilo de trabajo con IA» o «tu perfil de aprendizaje con IA», especificando que es una descripción inicial basada en respuestas.

### 02.1. Producto que debe existir al final

Un recorrido coherente de adquisición, descubrimiento, aprendizaje y retorno:

1. Portada inmersiva: problema real, acción útil, demostración visual y vista previa del resultado.
2. Evaluación adaptativa: motivaciones, preferencias, habilidades declaradas/demostradas y condiciones.
3. Revelación: identidad visual, explicaciones trazables, posibilidades relevantes, primera actividad.
4. Rama elegible: aplicar a una profesión conocida, describir tareas, explorar intereses o cambiar de rumbo.
5. Muestra gratuita: primera victoria real, con resultado observable y explicación.
6. Oferta: adelanto específico de roadmap, proyectos y prompts personalizados; precio previsto y alcance exacto cuando se habilite su comunicación comercial.
7. Producto premium: pantalla Hoy, mapa visual, AI Control Center, Practice Studio, Prompt Studio, biblioteca, progreso y proyecto final.
8. Continuidad: guardar resultados, reanudar aprendizaje, recalcular ruta y recuperar acceso sin depender del fundador.

El contenido gratuito debe ser útil por sí mismo. La compra ofrece una experiencia más completa y continuada, no elimina artificialmente información necesaria de seguridad ni oculta el significado de las respuestas.

### 02.2. Definición de valor diferencial

Un asistente gratuito puede generar un roadmap y prompts. FUTURO debe hacer que el usuario no tenga que saber pedirlos, seleccionar fuentes, preparar casos o decidir cómo comprobarlos. El valor está en secuencia, materiales, variantes, corrección, evidencia de avance y continuidad. La experiencia no puede ser un PDF con botones; debe convertir cada capacidad en una actividad con resultado concreto. Comparar con ChatGPT gratuito y recursos de Google, Microsoft, OpenAI y Anthropic mediante tareas equivalentes y fuentes oficiales verificadas. No atribuir resultados superiores hasta probarlos.

## 03. Fases y dependencias

Las duraciones no son compromisos ni plazos de entrega. La complejidad depende del estado real del repositorio. La prioridad es un corte vertical funcional antes de construir todos los módulos. Las fases pueden dividirse en PRs pequeños; no saltar gates. P0 = bloqueo de experiencia/seguridad; P1 = indispensable para producto comercial; P2 = ampliación después de validar.

| Fase | Resultado | Depende de | Prioridad |
|---|---|---|---|
| F00 | Baseline, rama y mapa de arquitectura | — | P0 |
| F01 | Dirección artística y shell visual, recorrido prototipo | F00 | P1 |
| F02 | Nuevo instrumento de descubrimiento, profesión opcional | F00 | P0 |
| F03 | Motor de perfil, evidencias y personalización | F02 | P0 |
| F04 | Revelación, informe y primera victoria | F01–03 | P1 |
| F05 | Roadmap modular, planificador y variantes | F03 | P0 |
| F06 | AI Control Center y explorador práctico | F01, F05 | P1 |
| F07 | Prompt Studio | F03, F05 | P1 |
| F08 | Practice Studio, proyectos y feedback | F05–07 | P1 |
| F09 | Experiencia premium y oferta | F04–08 | P1 |
| F10 | Calidad, privacidad, rendimiento y release gates | Continuo; cierre tras F09 | P0 |
| F11 | Validación humana y preparación comercial | F10 | P0 humano |
| F12 | Exportación y auditoría externa | F10; F11 si disponible | P1 |

**Corte vertical obligatorio:** completar primero una experiencia de principio a fin en administración y otra sin profesión (perfil abierto o mixto incluido), en ambos idiomas, móvil y escritorio. Después incorporar contabilidad y ventas, y ampliar al resto según revisión. No abandonar los casos existentes de enfermería; conservarlos en staging con sus límites, no autorizarlos para venta por inferencia. No abrir venta en esta ronda.

---

# F00 · Baseline, protección del proyecto y decisiones

**Objetivo:** comprobar qué existe, qué falta y qué ya funciona, antes de reestructurar.

- Localizar raíz, `git status`, rama, commit, remotos y cambios no comprometidos. No hacer reset, clean destructivo, force push ni sobrescribir trabajo ajeno. Si hay cambios, protegerlos en una estrategia no destructiva y documentarla. Crear una rama `your-ai-future` o nombre coherente con el flujo vigente.
- Leer README, ROAD_TO_10_MASTER, EVIDENCE, MASTER_BACKLOG, HUMAN_VALIDATION_REQUIRED, PROFILES_METHODOLOGY, AI_READINESS_METHODOLOGY, EVOLUTION, DESIGN_SYSTEM, SECURITY, EVENTS y RELEASE_GATES. Revisar código y datos reales; verificar supuestos contra `package.json` y `wrangler.toml` sin copiar secretos.
- Identificar rutas, SSR, módulos Hono, cliente, estados, D1, migraciones, publicación de catálogo, recuperación de sesión, acceso premium, analytics y configuración por entorno. Confirmar que `/orientacion` permanece separado.
- Ejecutar baseline con los scripts disponibles; registrar comandos, fecha, commit, entorno y resultados. No maquillar tests preexistentes fallidos. Capturar landing, cuestionario, resultado, oferta, Hoy, práctica, biblioteca y explorador a 390 y 1440 px. Medir recorrido hasta primer valor, longitud/estados, no solo número de píxeles.
- Crear `docs/your-ai-future/` con `MASTER_PLAN.md`, `BASELINE.md`, `BACKLOG.md`, `DECISIONS.md`, `EVIDENCE.md`, `HUMAN_GATES.md`, `RELEASE_CHECKLIST.md`. Copiar el contenido de esta directiva sin eliminar contexto. Cada tarea tendrá ID, causa, prioridad, dependencias, criterios, archivos, prueba, resultado y estado.

**Gate F00:** baseline reproducible; límites de producción y pagos confirmados; casos anteriores conservados; plan de migración no destructivo; backlog trazable. No ejecutar cambios de infraestructura o despliegue sin verificar permisos y entorno.

# F01 · Dirección artística y experiencia de aplicación

**Problema:** sitio vacío no significa falta de contenido. Puede significar que el contenido no tiene jerarquía, ritmo, identidad, demostraciones ni respuestas a las acciones. No rellenar con imágenes de stock decorativas o tarjetas repetidas.

## F01.1. Sistema visual

Conservar identidad reconocible: verde oscuro, marfil, lima, tipografía editorial donde aporte autoridad. Evolucionar hacia un estilo editorial tecnológico humano, con contraste alto, superficies claras para lectura y superficies oscuras para descubrimiento, mapas y revelaciones. Definir tokens (color, contraste, tipografía, escala, espaciado, radio, elevación, movimiento, iconos, estados, data viz). Crear componentes accesibles reutilizables: `HeroExperience`, `ProfileArtwork`, `CapabilityTile`, `EvidenceBadge` semántico, `StepCard`, `BeforeAfter`, `RoadmapNode`, `ActionBar`, `ExerciseFeedback`, `OfferPreview`. Son nombres orientativos, no imponer duplicados sobre los existentes.

Producir una biblioteca visual propia y consistente: ocho símbolos/perfiles distinguibles, ilustraciones de capacidades, escenas profesionales relevantes, recursos para demos, visuales para estados vacíos. Para personas, usar materiales con licencia o generación autorizada sin gastos, sin afirmar que son clientes. Si no hay herramienta/permiso de generación, emplear ilustraciones SVG originales, iconografía y datos de demos reales; documentar assets pendientes. Nada de enlaces frágiles a imágenes de stock, imágenes que simulen datos validados o logotipos que impliquen afiliación. Servir WebP/AVIF o SVG optimizados, alt apropiado, tamaños reservados, lazy loading debajo del fold. No añadir vídeo pesado al hero sin evidencia de mejora.

## F01.2. Portada nueva, sección por sección

- **Primer viewport:** marca discreta, titular humano, una frase de explicación, CTA principal, acceso directo a una práctica de 30–60 s, microtexto de gratuidad. En 390 px debe aparecer la acción o preview de la demo sin desplazamiento excesivo. Avisos de staging no forman parte del diseño de producción.
- **Demostración de capacidades:** selector de área o interés, caso ficticio, resultado visible antes/después, una acción (corregir, comparar o cambiar instrucción). No usar una descripción de lo que saldría como sustituto de la salida.
- **Identidades:** ocho ilustraciones con ejemplos de preferencias, no jerarquías ni porcentajes psicológicos. Mostrar mezcla y perfil abierto como resultados válidos. Dejar claro que es educativo.
- **Mapa de posibilidades:** grupos visuales por objetivo (pensar, investigar, crear, trabajar con datos, organizar, automatizar); no una lista de marcas.
- **Así funciona:** evaluación, descubrimiento, primera práctica, roadmap, programa. Mostrar un ejemplo de cada uno en vez de repetir eslóganes.
- **Adelanto de roadmap:** visual de 30/60/90 días con resultados de ejemplo y tareas observables. Aclarar que tiempos dependen de dedicación.
- **Confianza:** qué medimos y qué no, fuentes y privacidad; respuestas a dudas reales; sin testimonios inventados, contadores de usuarios o sellos de validación falsos.
- **CTA final:** la misma acción principal; conservar acceso a muestra, método y ayuda. Separar rutas vocacionales antiguas de la navegación principal sin romperlas.

## F01.3. Cuestionario y navegación

Una pregunta por pantalla como modo preferido; alternativa sin JS accesible. Barra de avance por etapa que no mienta si aparecen preguntas adaptativas. En móvil, opciones táctiles amplias, acción inferior visible sin cubrir contenido, atrás/continuar, guardado de borrador, resumen de progreso; imágenes solo cuando ayudan a entender. Animaciones cortas para transición, sin demora artificial, con `prefers-reduced-motion`. Sin scroll horizontal accidental. La navegación de aprendizaje debe priorizar Hoy, Mi plan, Práctica y Explorar, con Perfil/Biblioteca/Progreso accesibles de manera predecible. Probar teclado, lectores de pantalla, zoom y foco.

**Gate F01:** prototipo integrado de portada → pregunta → resultado, en ES/EN; 320/360/390/430/768/1024/1440 px sin desbordes; captura y evaluación de jerarquía; demostración accesible en ≤2 acciones; no aumentar innecesariamente peso inicial; preparar prueba de comprensión de diez segundos (no declarar aprobada sin personas).

# F02 · Instrumento profundo y adaptativo

**Objetivo:** descubrir suficiente información para orientar de manera relevante, sin forzar un test largo ni convertir emociones en una evaluación clínica. Extender `air-4` con un instrumento versionado nuevo (nombre provisional `air-5`). No alterar los resultados de versiones anteriores.

## F02.1. Modelo de dimensiones

Separar: contexto, preocupaciones voluntarias, aspiraciones, preferencias de trabajo, experiencia tecnológica declarada, uso de IA declarado, desempeño observado, intereses, restricciones, profesión/tareas opcionales. No sumar en una nota global ni usar intensidad de preocupación como señal de habilidad. Cada respuesta debe tener un uso definido: cambiar una recomendación, explicar el contexto, activar una pregunta o adaptar la experiencia. Eliminar preguntas redundantes que no tengan consecuencias útiles.

El banco propuesto tiene un núcleo de ~55 ítems (objetivo de contenido, no número obligatorio de pantallas), además de preguntas condicionales por tareas. Reutilizar lo válido de air-4. Definir recorrido corto orientativo de 20–28 ítems y recorrido profundo de 35–55 según suficiencia, experiencia y preferencias. Probar duración real en beta; mostrar estimación honesta, no imponer exactamente diez minutos. El usuario puede saltar preguntas sensibles y detenerse con resultado parcial. Nunca convertir desconocidos en cero. No exigir profesión para revelar el perfil.

## F02.2. Banco de diseño: 55 ítems de referencia

Los textos son semillas editoriales, no ítems psicométricos validados. Implementar ES/EN completos, 4–6 opciones plausibles cuando corresponda, respuesta «No sé/no aplica» y «Prefiero no responder» en motivaciones. Validar equivalencia de traducciones. Utilizar rangos y ejemplos concretos, evitar doble pregunta y respuestas moralmente superiores. Cada ítem necesita `id`, versión, dimensión, tipo, opciones/valores, regla de activación, propósito, efecto, política de no respuesta y evidencia. No inventar ponderaciones con apariencia científica.

| Bloque | IDs propuestos y contenido | Uso |
|---|---|---|
| Contexto (4) | C01 situación laboral; C02 experiencia en años opcional; C03 relación con el trabajo actual (continuar/cambiar/explorar); C04 entorno/mercado cuando sea relevante | Contextualizar, permisos y localización |
| Motivaciones (5) | M01 qué cambio preocupa; M02 qué dificulta empezar; M03 cómo se siente ante herramientas nuevas; M04 qué le daría confianza; M05 qué quiere preservar de su experiencia | Tono y prioridad educativa; nunca precio/presión |
| Aspiraciones (5) | A01 objetivo próximo; A02 qué desea conseguir en 30 días; A03 qué proyecto le interesa; A04 qué resultado sería útil; A05 qué desea explorar a medio plazo | Metas y proyecto final |
| Forma de pensar (8) | P01 problema ambiguo; P02 evidencia contradictoria; P03 aprender una herramienta; P04 plazo corto; P05 elegir entre alternativas; P06 explicar algo; P07 corregir un error; P08 mejorar un procedimiento | Preferencias, patrones e incertidumbre |
| Forma de trabajar (7) | W01 proyecto satisfactorio; W02 tareas repetidas; W03 colaboración; W04 creación; W05 experiencia en una especialidad; W06 planificación; W07 exploración con recursos limitados | Preferencias adicionales, rutas |
| Tecnología (5) | T01 documentos; T02 tablas; T03 localizar fuentes; T04 aprender software; T05 dispositivo/autonomía | Apoyo y dificultad inicial |
| IA declarada (5) | I01 frecuencia; I02 calidad de instrucciones; I03 verificación; I04 privacidad; I05 rutinas reutilizables | Necesidades de formación |
| Desempeño (6) | D01 dato inventado; D02 cálculo; D03 privacidad; D04 fuente; D05 instrucción; D06 supervisión humana | Evidencia específica, no aptitud general |
| Intereses (5) | N01 investigación/datos; N02 comunicación/creación; N03 organización/automatización; N04 herramientas/proyectos; N05 aprendizaje/enseñanza | Preferencias de capacidades |
| Condiciones (5) | R01 tiempo semanal; R02 dispositivo y conexión; R03 herramientas disponibles; R04 permisos; R05 presupuesto | Restricciones duras del roadmap |

Total 55 semillas. Los bloques de habilidades y tareas deben reutilizar air-4 donde coincidan, no duplicar preguntas. Las cinco de intereses pueden ser selección múltiple/ranking accesible si el esquema lo soporta; implementar migración/serialización versionada si hoy solo acepta una opción.

### Preguntas emocionales que sí aportan información

**M01 — «Cuando piensas en cómo la IA está cambiando el trabajo, ¿qué te gustaría poder manejar mejor?»** Opciones: comprender qué cambia en mis tareas; aprender herramientas sin sentirme perdido; mantener mi autonomía y criterio; explorar nuevas responsabilidades; descubrir posibilidades sin una preocupación concreta; prefiero no responder. Salida: relevancia del tema y sugerencia educativa, no clasificación del riesgo laboral.

**M02 — «¿Qué ha hecho más difícil empezar hasta ahora?»** Falta de tiempo; no sé qué herramienta elegir; no sé qué hacer con ella; restricciones del trabajo/privacidad; ya empecé pero no sé cómo profundizar; otro/no aplica. Salida: apoyo inicial, longitud del paso, herramientas permitidas.

**A02 — «¿Qué tendría que pasar este mes para que sientas que aprender IA valió la pena?»** Producir un resultado útil; revisar información con más seguridad; ahorrar pasos repetidos; descubrir una capacidad nueva; iniciar un proyecto; todavía no lo sé. Salida: objetivo concreto, actividad de demostración y proyecto. No prometer ahorro antes de medirlo.

**P02 — «Dos fuentes dan respuestas diferentes a una pregunta de trabajo. Antes de decidir, ¿qué haces primero?»** Revisar de dónde sale cada dato; definir qué decisión necesito tomar; consultar a alguien que conozca el tema; preparar una prueba pequeña que permita comparar. Opciones son acciones iniciales plausibles, no correctas/incorrectas; contrastar en otra situación. El comportamiento seguro en ejercicios de verificación sí se evalúa aparte.

**P03 — «Recibes una herramienta nueva y tienes 20 minutos para conocerla. ¿Qué prefieres probar?»** Resolver una tarea concreta; explorar funciones y límites; organizar un proceso repetitivo; estudiar una guía y entender requisitos. Contextualizar sin sugerir que un estilo sea mejor.

## F02.3. Lógica de conversación y profesión opcional

Entrada común: situación, objetivos, motivación opcional, estilo, tecnología y checks. Dar elección de profundizar en una ocupación **ahora, al final o más tarde**. Si selecciona ocupación conocida, preguntar frecuencia de tareas y foco; si no está, ofrecer familias, tareas descritas por el usuario o selección de actividades universales; si elige sin profesión, recoger intereses y proyecto. No etiquetar a nadie como desempleado si solo omite la ocupación. No mandar texto libre sensible a modelos externos. Limitar y sanitizar campos; advertir no incluir nombres de clientes, pacientes, documentos o secretos. No pedir currículo, salario ni edad exacta para esta versión.

Adaptativas: si la evidencia de preferencias es ambigua, presentar una situación adicional con alternativas equilibradas y relevantes; si el usuario desconoce IA, reducir preguntas avanzadas y ofrecer una microdemo; si demuestra dominio en una habilidad, adaptar dificultad, no inferir otras. Si no hay respuesta suficiente, mostrar «Aún no hay un patrón claro» y permitir un roadmap funcional. Guardar borrador y progreso de forma segura con mecanismos actuales; test sin JavaScript y recuperación de red; consentimiento y borrado de datos conforme al producto.

**Gate F02:** todas las ramas finalizan; el test sin profesión no queda bloqueado; retorno y cambio de respuesta no corrompen datos; progreso honesto; opciones y traducciones revisadas; ninguna pregunta emocional afecta precio ni paywall; compatibilidad con sesiones anteriores y rutas de evaluación antigua.

# F03 · Motor de perfil, evidencia y personalización

No convertir el instrumento en otro horóscopo. Los ocho perfiles actuales (Analista, Constructor, Creador, Optimizador, Conector, Estratega, Especialista y Explorador) son hipótesis útiles para orientar descubrimiento; no son rasgos innatos, categorías psicológicas o niveles de valor. Mantener resultados mixtos y abiertos. Evitar perfiles compuestos ilimitados escritos a mano; generar denominaciones claras a partir de combinaciones autorizadas y mostrar qué respuestas sustentan cada tendencia.

## F03.1. Contrato lógico propuesto

Separar y versionar `DiscoveryAnswers`, `PreferenceEvidence`, `DeclaredSkill`, `ObservedSkillCheck`, `ContextAndConstraints`, `MotivationAndGoals`, `ProfileResult`, `RecommendationReason` y `LearningPath`. Son contratos conceptuales; mapearlos a las entidades reales y migraciones mínimas, no imponer arquitectura paralela.

`ProfileResult`: status (`clear`, `blend`, `open` o equivalentes existentes), tendencias, evidencia por situación, cantidad válida y cobertura, regla utilizada, explicaciones y límites. No mostrar «93 % Analista» ni probabilidad de adaptación si no hay escala validada. Se pueden visualizar recuentos de respuestas con denominador y leyenda. Evaluar sensibilidad a cambios de una respuesta, orden, no respuestas y distribución por ocupación. Reusar simulaciones de profiles-2 como baseline, añadir escenarios y contrastar con personas reales; no ajustar umbrales solo para obtener buenas cifras. Revisión psicométrica pendiente.

`ObservedSkillCheck`: ID/versión, respuesta, correcto/incorrecto/no evaluado, criterio, explicación, reintentos, alcance de la observación. Una respuesta correcta significa que resolvió ese caso, no que domina una competencia completa. El usuario puede cuestionar una opción y ver el material de respaldo. No elevar o reducir la capacidad por su preocupación emocional.

`RecommendationReason`: señales específicas (respuestas, evidencia, preferencias, meta y restricciones), regla de prioridad, razones de exclusión, alternativa. Debe permitir una explicación como «Elegiste comprobar fuentes y fallaste en una cita que no respaldaba la conclusión; por eso practicarás contraste de fuentes antes de investigar». No usar «eres mejor que la mayoría» ni «sabemos que tu miedo es…».

## F03.2. Cómo cambian las rutas según el perfil

| Tendencia | Modalidad de entrada | Habilidad a explorar (no exclusiva) | Resultado práctico |
|---|---|---|---|
| Analista | Evidencia y casos comparados | Investigación, datos, verificación | Matriz de fuentes/controles |
| Constructor | Prototipo y prueba | Diseño de herramientas, iteración | Microherramienta de demostración |
| Creador | Variaciones y composición | Texto, imagen, presentación | Pieza con brief y revisión |
| Optimizador | Antes/después de un proceso | Rutinas, automatización | Checklist o flujo probado |
| Conector | Caso de comunicación | Preparación de conversaciones, enseñanza | Guía o respuesta revisada |
| Estratega | Alternativas y restricciones | Escenarios y decisiones | Matriz de decisión |
| Especialista | Caso del área con fuentes | Precisión y revisión | Informe verificado |
| Explorador | Muestra de varias capacidades | Experimentación y selección | Comparativa y mini proyecto |

Si el perfil es mixto, ofrecer elección y combinar actividades; si abierto, priorizar objetivos, checks y restricciones. No impedir que un Analista aprenda creatividad ni asumir que un Creador es malo con números. Personalización por motivación: ajustar orden, lenguaje y objetivos voluntarios, nunca explotar miedo. El usuario puede corregir su perfil o seleccionar otra prioridad sin repetir todo el test.

## F03.3. Pruebas contrafactuales obligatorias

Misma profesión y habilidades, diferente estilo → variantes relevantes, no cambio solo de título. Mismo estilo y profesión, diferente nivel → dificultad y apoyo diferentes. Mismo estilo, ocupación distinta → tareas/materiales distintos. Mismo perfil, distinta motivación → objetivos o modalidad de apoyo distintos sin cambiar precio ni calificación. Mismo caso con IA prohibida → solo material ficticio fuera del entorno laboral; con presupuesto cero → herramientas gratuitas verificadas; móvil → actividades compatibles. Sin profesión → ruta completa de habilidades e intereses. Sin suficientes datos → perfil abierto, no asignación arbitraria. Documentar qué partes no cambian deliberadamente (seguridad y criterios de exactitud).

**Gate F03:** matriz reproducible y explicable; simulaciones con semilla y límites; no puntuaciones psicológicas falsas; trazabilidad por insight y recomendación; perfiles mixtos/abiertos; comparación de resultados con el instrumento anterior; ningún cálculo depende de preocupación emocional.

# F04 · La revelación: convertir el resultado en una experiencia personal

**Objetivo:** el resultado debe ser memorable y útil, no una página de veinte mil píxeles de altura ni una colección de halagos. La pantalla debe conducir a un descubrimiento real y a una acción.

Diseñar una revelación en capítulos breves, con acceso directo y posibilidad de leer todo sin animaciones. No bloquear contenido detrás de una animación obligatoria. Mantener el informe completo imprimible como recurso secundario.

| Capítulo | Contenido y acción |
|---|---|
| 1. Tu identidad | Ilustración propia, nombre de tendencia o mezcla, frase breve basada en respuestas, posibilidad de editar/confirmar. |
| 2. Lo que muestran tus respuestas | Tres hallazgos concretos: observación, inferencia prudente, evidencia y acción. Mostrar límites. |
| 3. Tu punto de partida | Habilidades declaradas y checks realizados por separado; qué se observó, no porcentajes inventados. |
| 4. Tus objetivos | Prioridad escogida, inquietud opcional contextualizada sin diagnosticar, barrera y forma de empezar. |
| 5. Tus posibilidades | Tres capacidades recomendadas, cada una con demostración, requisito y motivo. Acceso a otras capacidades. |
| 6. Tu primera experiencia | Caso profesional o personal, material, instrucción, resultado y desafío corregible. |
| 7. Tu camino | Mapa gratuito de prioridades, vista previa del plan completo, resultados educativos esperados y precio/alcance cuando corresponda. |

Ejemplo ficticio de buena redacción: «Elegiste comparar fuentes en dos situaciones. En el desafío de citas, encontraste el dato correcto pero no verificaste su origen. Esto sugiere que la investigación con IA puede interesarte y que contrastar fuentes es una buena primera práctica.» Evitar «tienes una mente excepcional», «tu trabajo está en riesgo» y «si no actúas ahora será tarde».

La experiencia gratuita debe incluir al menos un caso completo, explicación del resultado y un recurso que pueda copiarse o conservarse. La vista previa del premium puede mostrar una actividad adicional y su objetivo sin presentar beneficios inexistentes. No exponer contenido privado ni contenido pago de otras sesiones. No publicar una muestra que implique una compra real. Un usuario sin profesión debe recibir una experiencia equivalente en calidad, adaptada a un proyecto/interés propio.

**Gate F04:** el perfil no es una etiqueta aislada; cualquier hallazgo importante puede rastrearse a evidencia; el recorrido móvil permite identificar el siguiente paso sin recorrer todo el documento; la primera práctica está disponible sin pago; contenido de seguridad siempre visible; captura antes/después y prueba con cuatro personas ficticias históricas más dos sin ocupación.

# F05 · Personal AI Roadmap: ruta modular y personalizada

**Objetivo:** crear un programa real de aprendizaje, no un conjunto de consejos. Conservar `plan-3` como motor de restricciones y dependencias, extendiéndolo solo donde sea necesario. El roadmap es un mapa dirigido de capacidades y objetivos; la ruta concreta depende de evidencia, restricciones, intereses y preferencias. No es una escalera rígida común a todos.

## F05.1. Currículo modular

| Familia | Competencias | Evidencia/resultado |
|---|---|---|
| Fundamentos | Abrir un asistente, distinguir límites, proteger información, pedir aclaraciones | Checklist de privacidad y primer intercambio |
| Instrucciones | Objetivo, contexto, material, formato, límites, criterios | Instrucción probada y corregida |
| Pensamiento asistido | Descomponer problemas, comparar alternativas, revisar supuestos | Matriz de decisión con incertidumbres |
| Investigación | Preguntas, fuentes primarias, citas, verificación | Resumen con fuentes contrastadas |
| Documentos | Extraer, resumir, comparar, localizar evidencias | Documento anotado o tabla de hallazgos |
| Datos | Tipos de datos, cálculos, fórmulas, gráficos, control | Hoja de práctica con controles |
| Creación | Brief, variaciones, revisión de texto/imagen/presentación | Pieza o presentación con criterio de calidad |
| Productividad | Repetición, plantillas, procedimientos, control | Rutina reutilizable |
| Automatización | Disparador, acción, condiciones, errores, permisos | Flujo simulado o de prueba sin datos reales |
| Agentes y construcción | Prototipo, alcance, revisión humana, pruebas, permisos | Demo pequeña y lista de comprobación |
| Proyecto | Integrar competencias para un propósito elegido | Entregable verificable, reflexión y próximos pasos |

No todos deben recorrer todas las familias. Las capacidades pueden agruparse en esenciales, recomendadas y electivas. Seguridad, permisos y verificación preceden a acciones de riesgo. Un principiante recibe instrucciones paso a paso y un usuario experto recibe un desafío diagnóstico y práctica más exigente, evitando repetir fundamentos ya demostrados cuando sea seguro. No inferir dominio a partir de frecuencia de uso únicamente.

## F05.2. Contrato de cada unidad

```text
id, version, locales, status(editorial), outcomes[], skillIds[], prerequisites[],
level, estimatedMinutes, splitPolicy, deviceSupport[], toolRequirements[],
permissionConstraints[], costTier, variants[], materialRefs[], expectedArtifact,
assessmentRubric[], feedbackRules[], completionEvidence, nextCandidates[], sources[]
```

La unidad define qué se aprende, cómo se demuestra y qué artefacto se conserva. El planificador selecciona módulos elegibles, satisface dependencias, prioriza necesidades, aplica el presupuesto temporal semanal, coloca variantes compatibles y registra motivos y diferidos. Si ninguna unidad cabe, ofrecer microactividad válida o extender horizonte sin mentir. El calendario no debe exceder silenciosamente la disponibilidad. Mantener `plan-3` y pruebas de E01–E05/E08; extender pruebas combinatorias.

## F05.3. Tres rutas sin duplicar cursos

**Profesión conocida:** enlazar las tareas declaradas a capacidades y seleccionar materiales específicos. Ejemplo contabilidad → verificar subtotales, comparar facturas, rutinas de revisión. El perfil modifica modalidad/prioridades y el nivel modifica complejidad.

**Profesión no catalogada:** permitir describir tareas en categorías seguras (organizar, comunicar, investigar, crear, comparar, coordinar, resolver). Aplicar módulos generales con variables controladas, sin fabricar normas o ejercicios especializados. Mostrar límites de cobertura.

**Sin profesión / transición:** seleccionar intereses y proyecto personal; ejemplos: aprender a investigar, crear una presentación, planificar un pequeño proyecto, organizar información. No presentar rutas de carrera como predicción laboral ni prometer un empleo nuevo. Ofrecer cambio de foco posterior.

## F05.4. Roadmap visual

Construir un mapa accesible de nodos con estados semánticos: por explorar, recomendado, disponible, en práctica, completado, evidencia observada. El bloqueo por prerrequisito debe explicar qué falta y ofrecer cómo resolverlo; no aplicar bloqueos artificiales para aumentar engagement. Las dependencias pueden representarse con SVG/CSS liviano, y debe existir lista equivalente navegable por teclado/lector de pantalla. Mostrar Hoy, semana actual, hitos flexibles 30/60/90 días y electivas. Recalcular al cambiar objetivos, tiempo y dispositivo preservando evidencia compatible; no borrar progreso histórico. No mostrar metas cronológicas como garantías.

## F05.5. Ejemplo completo de rutas distintas

- **Contadora Analista, uso frecuente, 60 min/semana:** verificación si no demostrada → revisar estado contable ficticio → contraste de fuentes → controles de hoja de cálculo → procedimiento reutilizable → proyecto de revisión. Caso: no alterar criterios de precisión por preferencia.
- **Contador Optimizador, mismas habilidades:** mismos fundamentos necesarios, primero rutina de facturas y checklist de proceso, luego controles y automatización de prueba; conservar verificación obligatoria. Diferencia medible en material/orden/proyecto.
- **Persona sin profesión, Creadora, 30 min/semana:** privacidad → brief → comparar versiones de un texto → crear una presentación personal → revisar imágenes y derechos → proyecto de comunicación. No exigir ocupación.
- **Enfermera Conectora, nunca usó IA, móvil, 15 min/semana y prohibida en trabajo:** primera sesión, privacidad y verificación, luego comunicación no clínica o revisión ficticia compatible; no datos reales, no instrucciones de diagnóstico o tratamiento. Si no cabe en cuatro semanas, continuar. Mostrar todas las razones.

**Gate F05:** planificador supera regresiones E01–E05/E08; rutas distintas sin duplicación de contenido; ninguna semana supera presupuesto ni incumple dependencias; rutas completas para casos sin profesión; replanificación preserva progreso; el mapa es accesible y usable en móvil.

# F06 · AI Control Center y explorador de posibilidades

Enseñar a elegir la forma adecuada de usar IA. No vender acceso a modelos ni implicar que FUTURO integra todos los proveedores. Diferenciar un flujo conceptual de trabajo de los nombres comerciales que cambian. Todo modo específico debe referenciar documentación oficial vigente, proveedor, plan, dispositivo, disponibilidad por país y fecha de verificación. Si no se confirma, indicar «por verificar», ofrecer alternativa y no prometer la función.

| Modo de trabajo | Cuándo utilizarlo | Qué demostrar | Qué verificar |
|---|---|---|---|
| Consulta rápida | Redactar y explicar tareas simples | Iteraciones cortas de un mensaje | Hechos y tono |
| Razonamiento profundo | Comparar opciones con varias restricciones | Respuesta estructurada con supuestos y criterios | Cálculos, supuestos, límites; no exigir razonamiento privado |
| Investigación | Preguntas actuales o que necesitan fuentes | Abrir fuentes y contrastar afirmaciones | Fecha, autor, respaldo real |
| Archivos/documentos | Comparar o extraer información autorizada | PDF/tabla ficticia y resultado | Datos omitidos, confidencialidad |
| Datos | Cálculos, análisis y visualizaciones | Dataset pequeño y gráfico | Recalcular, unidades, valores faltantes |
| Creación visual | Comunicar y explorar conceptos | Brief, variaciones y resultado | Derechos, representación y exactitud |
| Programación/construcción | Prototipar herramienta de bajo riesgo | Demo funcional, pruebas sencillas | Seguridad, persistencia y errores |
| Automatización/agentes | Procesos repetibles o de varios pasos | Flujo con revisión y confirmación | Permisos, efectos, costo, fallos |
| Asistente especializado | Tarea frecuente con reglas claras | Configuración de ejemplo y prueba | Alcance, instrucciones, privacidad |

Enseñar cuándo un modelo/modo de mayor esfuerzo puede ser útil y cuándo una consulta simple basta; no garantizar que «pensamiento alto» sea siempre más exacto. Explicar alternativas accesibles si el plan gratis no permite una modalidad. La comparación debe mostrar tarea, salida, diferencias observables, costo/tiempo si se verifican y limitaciones. No mostrar cadenas privadas de razonamiento: enseñar explicaciones, pasos comprobables, criterios y fuentes.

Reutilizar las 15 demos de `content/ai-readiness/possibilities/demos/` y el catálogo actual. Auditar si cada demostración posee salida tangible. Añadir mini experiencias: selector de objetivo, ejemplo de documento, tabla con errores, comparación de mensajes, flujo formulario → fila, vista de aplicación de prueba. Indicar «simulación» cuando corresponda, y separar automatización clásica de aquella que usa IA. No introducir API de pago ni ejecutar acciones externas por defecto. Incluir herramientas gratuitas verificadas, instrucciones de acceso, limitaciones y seguridad.

**Gate F06:** las 15 capacidades muestran qué se produce, no solo descripción; al menos cuatro mini experiencias interactivas operativas y accesibles; cuatro capacidades comparadas por modos; ficha de verificación de herramientas sin precios inventados; recomendaciones compatibles con dispositivo/presupuesto/permisos.

# F07 · Prompt Studio: biblioteca que se adapta a la persona

No ofrecer un catálogo enorme de prompts estáticos ni cambiar solamente el nombre de profesión. Cada prompt debe tener finalidad, variables relevantes, contexto, material, restricciones, formato, criterios de comprobación y ejemplo. El usuario comprende cómo modificarlo y cuándo utilizarlo. Debe haber prompts tanto profesionales como personales y variantes por objetivo, experiencia y preferencias.

Diseñar un contrato `PromptTemplate` versionado con: `id`, `skillId`, `taskId` opcional, objetivos, contexto seguro, variables tipadas, alternativas ES/EN, modos compatibles, `constraints`, salida esperada, ejemplo, `checks`, status editorial, fuente si aplica. Construir render determinista y previsualización, copiar, guardar, editar y recuperar. No almacenar datos sensibles ni enviarlos al backend de IA por defecto. Proteger entradas, límites y salida HTML. Etiquetar variables faltantes. Permitir restablecer plantilla; no sobreescribir personalizaciones al cambiar versión sin aviso.

**Constructor guiado:** el usuario selecciona tarea/interés → objetivo → material autorizado/ficticio → nivel de detalle → formato → criterio de revisión → modo sugerido. Mostrar la instrucción que cambia, por qué existe cada sección y una respuesta de ejemplo rotulada. Ofrecer ejemplo completo y botón de copia funcional, además de sugerencia de aplicación externa. Cuando no haya acceso a una herramienta, mantener la práctica simulada dentro de FUTURO.

Ejemplos que el agente debe desarrollar y probar:

- Contabilidad + Analista: «Revisa únicamente la tabla ficticia. Recalcula cada subtotal, distingue hallazgos de dudas, cita fila y operación, no inventes normas». Salida tabla de hallazgos; control aritmético.
- Contabilidad + Optimizador: «Organiza el proceso de revisión de facturas ficticias en pasos verificables, identifica repeticiones y puntos de control, no autorices pagos». Salida procedimiento y checklist.
- Ventas + Conector: «Prepara tres respuestas a esta objeción ficticia, mantén las condiciones de la oferta, pregunta por datos faltantes y evita promesas inventadas». Salida mensajes y criterios de tono/precisión.
- Sin profesión + Estratega: «Ayúdame a comparar opciones para este proyecto ficticio. Usa mis criterios y presupuesto, señala incertidumbres, no inventes precios». Salida matriz de decisión.
- Sin profesión + Creador: «Propón tres conceptos de presentación con el brief y la audiencia dados. Mantén los hechos, diferencia ideas y citas». Salida conceptos y revisión.

Los cinco ejemplos anteriores son semillas; implementar plantillas con variables, material de demostración y feedback, no simplemente textos finales. Priorizar un conjunto pequeño de alto valor y reutilizar kits existentes. La personalización debe ser demostrable mediante pruebas contrafactuales F03.3.

**Gate F07:** construir y copiar prompts reales en móvil/escritorio; al menos cinco casos contrastados incluyendo sin profesión; ejemplos y verificación; sin interpolaciones vacías ni exposición de datos; variantes reproducibles y guardado/recuperación compatibles con acceso existente.

# F08 · Practice Studio: aprender haciendo y demostrar progreso

Reutilizar el banco de ejercicios, la auditoría previa y materiales de `public/materials/` cuando corresponda. Resolver B-05: la práctica debe ofrecer devolución sobre lo que la persona produce, no solo permitir marcar «hecho». No exigir IA generativa de servidor para lograrlo. Combinar validadores deterministas, rúbricas, ejercicios con respuesta conocida y autocomprobación honesta. Si se propone evaluación externa por IA, documentar costo, privacidad, consentimiento y falsos positivos; no integrarla con gasto sin autorización.

## F08.1. Anatomía de una práctica

1. Problema y propósito comprensibles.
2. Material ficticio completo y descargable si aporta valor.
3. Instrucción ajustable o procedimiento.
4. Acción dentro de FUTURO o en una herramienta externa gratuita.
5. Resultado esperado, revelado después del intento cuando convenga.
6. Desafío: detectar, corregir, comparar, completar, ordenar o producir.
7. Devolución específica: qué falló, evidencia, cómo corregirlo y posibilidad de reintentar.
8. Rúbrica: criterios obligatorios y opcionales, validación de lo verificable; distinguir autoevaluación.
9. Transferencia: nuevo caso o mini proyecto, evitando datos reales no permitidos.
10. Artefacto guardable y siguiente actividad.

## F08.2. Tipos de laboratorio y prueba

| Laboratorio | Interacción | Evaluación |
|---|---|---|
| Encuentra el error | Selección y evidencia | Respuesta única o varias explícitas, explicación de distractores |
| Compara resultados | Seleccionar mejor salida según criterio | Rúbrica y fuente/caso de referencia |
| Ordena pasos | Reordenar con alternativa teclado | Dependencias válidas, no único orden si hay equivalentes |
| Privacidad | Clasificar qué compartir | Regla del caso, cautela ante ambigüedad |
| Cálculo/datos | Completar resultado o detectar discrepancia | Tolerancias, unidades, operaciones comprobadas |
| Documento | Marcar evidencia y faltantes | Referencia a fila/página, no inferencias fabricadas |
| Prompt | Completar/ajustar campos | Criterios observables y respuesta de ejemplo |
| Proyecto | Crear un artefacto | Rúbrica y autoevaluación etiquetada, no «certificado» automático |

Probar respuestas alternativas defendibles. Si existen dos correctas, reformular pregunta, permitir selección múltiple o explicar el supuesto. Mantener distinción entre desafío simulado y salida real de un asistente. Prohibido afirmar que un registro es evidencia de competencia certificada.

## F08.3. Profundidad de lanzamiento

Administración, contabilidad y ventas son candidatos iniciales según Road to 10, sujetos a revisión humana. Crear primero un corte completo de tres módulos reutilizables y al menos un proyecto integrador por ocupación. Para el recorrido sin profesión, crear al menos tres proyectos elegibles (investigación, comunicación/creación, organización/productividad) con materiales completos. Reutilizar 24 fichas existentes sin marcarlas como publicables si no están revisadas. Las actividades sensibles se limitan a simulaciones y deben tener gate específico profesional.

Volver a comprobar casos históricos `accountant:t1`, `registered-nurse:t1`, `administrative-assistant:t3`: cálculos (resultado total 101.500 en supuesto ficticio), integridad documental (no rellenar horas), correspondencia (57 cartas se imprimen, 3 se retienen según la regla corregida reportada). Confirmar contra contenido vigente. No cambiar una regla profesional solo para pasar tests. Revisar también el resto de correcciones del `EXERCISE_AUDIT` y los 144 ejercicios en lo verificable automáticamente.

**Gate F08:** una práctica gratuita completa, una ruta premium completa en corte vertical, material descargable y feedback de errores/criterios que persiste; proyecto final; revisión de cálculos; criterios de autoevaluación distinguidos de evaluación objetiva; sin falsa validación profesional.

# F09 · La aplicación premium y la oferta

## F09.1. Arquitectura de pantallas

| Pantalla | Acción primaria | Contenido secundario |
|---|---|---|
| Hoy | Continuar la siguiente actividad | Objetivo, tiempo, por qué ahora, progreso reciente |
| Mi camino | Ver mapa y seleccionar paso disponible | Hitos, condiciones y recalcular |
| Practicar | Hacer caso o continuar intento | Bibliotecas y filtros |
| AI Control Center / Explorar | Probar modo o capacidad | Herramientas verificadas y siguientes pasos |
| Prompt Studio | Construir/editar una instrucción | Plantillas guardadas y ejemplos |
| Mi biblioteca | Recuperar material/artefacto | Descarga, búsqueda, PDF secundario |
| Perfil y progreso | Revisar evidencia y ajustar prioridades | Preferencias, privacidad, historial y reanudar |

Usar rutas o vistas reales y enlaces con estado, no siete pestañas que abren la misma página gigantesca. Reutilizar el shell y el componente Hoy existente, resolver B-08. No convertir navegación móvil en siete iconos diminutos: 3–4 destinos principales y acceso claro a secundarios. Desde Hoy cualquier sección clave debe alcanzarse en ≤2 acciones. Guardar última actividad y avance; manejar casos sin programa, con sesión vencida, cambios de idioma, acceso recuperado y cambios de plan. Mantener PDF como exportación secundaria.

## F09.2. Oferta que demuestra valor

Momento: después de un resultado útil y una práctica gratis; ofrecer acceso al preview antes si la persona quiere inspeccionar. No bloquear el perfil ni la interpretación básica detrás del precio, ni cobrar por la inquietud. Explicar el alcance exacto por persona, qué herramientas externas pueden requerir cuenta/pago y alternativas gratuitas. La oferta debe mostrar:

- La meta elegida y por qué estas habilidades fueron recomendadas.
- Un mapa con nodos, primer mes y extensión opcional; duración según tiempo real.
- Dos o tres resultados concretos del propio plan (p. ej. hoja de controles, matriz de fuentes, prompt reutilizable, procedimiento).
- Una actividad premium por dentro, con objetivo, enunciado, pasos y un ejemplo que permita entender el valor sin filtrar contenido privado de otros usuarios. Resolver B-06 con decisión de alcance documentada; mantener acceso gratuito útil.
- Comparación clara: gratis = perfil, evidencia, prioridades, primer ejercicio, explorador; pago = plan completo, variantes y actividades adicionales, materiales, Prompt Studio, proyectos y progreso según funcionalidades realmente implementadas.
- Precio previsto USD 14,99, pago único, sin suscripción obligatoria; mientras venta apagada, comunicación de estado coherente y CTA de interés sin simular cobro. No prometer acceso perpetuo si no existe esa política definida. Sin descuentos falsos, cuenta regresiva, amenaza de empleo o testimonios inventados.

La oferta de una persona sin profesión no debe limitarse a consejos genéricos; solo permitir su elegibilidad futura si tiene ruta, actividades, materiales y valor verificables, además de cumplir las mismas revisiones/gates. Conservar reglas actuales de elegibilidad hasta que el nuevo criterio esté probado y aprobado. No activar venta.

## F09.3. Métricas y economía

Instrumentar embudo por eventos versionados, evitando respuestas individuales de motivación en analítica. Medir `demo_started`, `demo_completed`, `assessment_started`, bloque completado/abandono, `report_viewed`, `practice_attempted`, `practice_completed`, `offer_viewed`, `interest_clicked`, `path_resumed`, `artifact_saved`, progreso y errores de navegación. No enviar datos privados a herramientas de terceros. Agregados por idioma, dispositivo y versión; mínimos de grupo para evitar reidentificación. Separar eventos de prueba de datos reales. No crear resultados hipotéticos como datos observados.

Preparar modelo económico: ingreso por venta menos comisiones, impuestos aplicables, costo variable, reembolsos y adquisición. Fórmula de equilibrio de anuncios: conversión mínima = CPC / contribución neta antes de publicidad. Todas las entradas estimadas deben rotularse. Mantener arquitectura determinista y assets estáticos donde sea viable, sin incorporar dependencia de una API costosa por usuario sin justificación. No escalar publicidad hasta validar compra y aprendizaje.

**Gate F09:** aplicación navegable y reanudable; oferta vinculada al plan real sin beneficios inexistentes; precio y límites transparentes; acceso gratuito/premium verificado por pruebas de autorización; CTA de interés no realiza cobro; no se filtra material privado ni se habilita venta.

# F10 · Calidad técnica, editorial y experiencia de extremo a extremo

## F10.1. Arquitectura y migraciones

Mantener TypeScript/Hono/Workers/D1 y motores existentes salvo necesidad demostrada. Cambios incrementales, contratos versionados, migraciones aditivas y rollback probado. No reescribir en otro framework por moda. Los resultados antiguos mantienen versión y significado; si el usuario elige revaluar, crear nuevo resultado. Preservar entitlements y progreso asociado; no migrar silenciosamente una respuesta de motivación a habilidad. No almacenar más datos de los necesarios.

Seguridad: validar inputs con esquemas, proteger sesiones y rutas privadas, prevenir XSS/CSRF según arquitectura, rate limits razonables, protección de recuperación/borrado, aislamiento y autorización server-side, no exponer tokens por HTML, logs, capturas o portal. Revisar dependencias y headers. Pruebas negativas de acceso cruzado. Mantener configuración local/staging separada de producción y secretos fuera de Git. No ejecutar migraciones remotas de producción.

## F10.2. QA obligatorio

Utilizar scripts reales verificados en `package.json`: `npm run lint`, `npm run typecheck`, `npm test`, `npm run catalog:validate`, `npm run readiness:check`, `npm run release:check:ci`, `npm run build`, `npm run test:e2e`. Si el entorno lo permite, `npm run ci`, `qa:screens`, `qa:samples`, `qa:vitals`, `qa:print`. Leer requisitos antes de ejecutar, utilizar D1 local y datos ficticios. No ejecutar comandos de despliegue de producción. Si e2e falla por recursos, correr tandas y documentar límites; no marcar verde sin ejecutar. Mantener reporte exacto de fallos y regresiones, no eliminar pruebas para pasar.

Pruebas adicionales: instrumento y migración, ramas con/sin profesión, no respuesta, perfiles mixtos/abiertos, contrafactuales, asignación de rutas y motivos, dependencias, presupuesto semanal, herramientas compatibles, modos, validación de prompts, protección de datos, feedback, guardado/reanudación, acceso, navegación, traducciones, regresiones visuales con animación normal y reducida, 320–1440 px, teclado, foco y lector de pantalla. Evitar la regresión histórica de clases `.rv` y contenido invisible. Objetivo WCAG 2.2 AA aplicable; pruebas automatizadas no equivalen a certificación. Objetivos de performance orientativos: LCP ≤2,5 s, CLS ≤0,1, INP ≤200 ms en condiciones de referencia apropiadas; medir laboratorio y distinguir datos reales, no inventar INP si no se mide. Controlar peso de assets y JS por ruta.

## F10.3. Matriz de personas y pruebas adversariales

| Caso | Condición principal | Qué debe comprobarse |
|---|---|---|
| T01 | Contadora, Analista, usuaria diaria | No repetir lo demostrado; revisión y proyecto concreto |
| T02 | Contador, Optimizador, mismo nivel | Cambio real de orden, modalidad y materiales |
| T03 | Enfermera, principiante, celular, IA prohibida, 15 min | Secuencia, permisos, solo ficticio, presupuesto |
| T04 | Administrativo, principiante, 30 min | Primera sesión guiada y prácticas simples |
| T05 | Vendedor, perfil Conector, 60 min | Comunicación y comprobación de promesas |
| T06 | Docente, poco tiempo | Material ficticio, revisión y límites sobre evaluación |
| T07 | Mantenimiento, alfabetización baja | Lenguaje sencillo, seguridad física y móvil |
| T08 | Perfil mixto | Ambas tendencias justificadas sin forzar ganadora |
| T09 | Respuestas desconocidas | Resultado abierto, plan útil |
| T10 | Profesión fuera del catálogo | Selección de tareas generales, límites explícitos |
| T11 | Sin profesión, Creador | Ruta personal, proyecto y oferta elegible solo tras revisión |
| T12 | Sin profesión, Estratega | Ruta distinta, decisiones/investigación |
| T13 | En transición laboral | Objetivo sin prometer empleo ni inventar ocupación |
| T14 | Presupuesto cero y solo móvil | Herramientas y demos compatibles |
| T15 | Preocupación alta vs baja con resto idéntico | Mismo precio, acceso, habilidad y respeto; cambia apoyo si procede |
| T16 | Cambia de 60 a 15 min | Replanifica sin perder evidencia ni exceder tiempo |
| T17 | Sin JS / movimiento reducido | Recorrido accesible sin estados invisibles |
| T18 | Recuperación de sesión y acceso antiguo | Compatibilidad y aislamiento |
| T19 | Entradas libres con HTML y datos sensibles | Sanitización y aviso, no exposición |
| T20 | Sesión sin derecho de acceso | No fuga premium; muestra pública ficticia independiente |

Ejecutar en ES/EN donde aplique. Agregar pruebas combinatorias reproducibles de restricciones; verificar resultado y material, no solo status 200. Registrar cada persona como ficticia. No inventar testimonios de usuarios.

## F10.4. Revisión editorial y claims

Revisar todo ES/EN nuevo, traducir de forma natural; español internacional consistente, inglés idiomático para adultos. Evitar frases como «tu lectura» si resultan ambiguas, «sabemos cómo eres» y promesas excesivas. Mantener terminología por función (tendencia, habilidad declarada, check observado, plan, ejercicio). Revisar los títulos de tareas largas: nombre corto en tarjeta, cita completa O*NET en detalle. No simplificar referencias de forma que cambie su significado. Afirmaciones de IA, planes, precios y mercado con fecha/fuente oficial; si no se pueden verificar, mostrar incertidumbre o retirar. La OIT mide exposición ocupacional, no probabilidad personal de desempleo. No mostrar estadísticas de reemplazo masivo sin fuente adecuada. No usar miedo, urgencia artificial ni presión como CTA.

**Gate F10:** CI y regresiones verificadas (o fallos explícitos con causa); cero bloqueos técnicos críticos abiertos para el corte vertical; evidencia visual antes/después; e2e completas o bloqueo declarado; release gate preservado; producción y checkout intactos.

# F11 · Validación humana y decisión comercial

No puede completarse autónomamente con código. Preparar protocolos, materiales de revisión y decisión de lanzamiento; ejecutar únicamente lo autorizado. Mantener `HUMAN_VALIDATION_REQUIRED.md`, H-1… y bloqueos del proyecto. No declarar lanzamiento apto ni perfil validado hasta disponer de revisiones y pruebas pertinentes.

**Revisión editorial/profesional:** preparar paquetes por ocupación, métodos, tareas, escenarios, materiales, cálculos, respuestas, distractores, privacidad, idiomas y fuentes. Registrar revisor real, rol, versión, alcance, fecha y aprobación/cambios. Revisión de metodología por especialista de evaluación/aprendizaje; evaluar sesgo por idioma, alfabetización, ocupación, contexto, deseabilidad, respuesta forzada y estabilidad. No convertir similitud subjetiva con el perfil en validación psicométrica. Realizar test-retest con consentimiento y diseño adecuado; usar el protocolo existente como base.

**Prueba de uso:** reclutar 15 adultos como beta cualitativa orientativa (5 por cada ocupación candidata, más pruebas separadas del recorrido sin profesión si se dispone). Diversidad de experiencia, idioma y dispositivo. Probar comprensión en 10 segundos, primera acción útil, tiempo real del test, interpretación de perfil, autonomía, práctica, comprensión de la oferta y voluntad de pagar. No orientar durante el recorrido; registrar obstáculos y correcciones. Comparar con ChatGPT gratuito y al menos un curso gratuito en tareas equivalentes, controlar ayuda y evaluar calidad del resultado con rúbrica. Estos tamaños sirven para descubrir problemas, no demostrar estadísticamente superioridad ni validez.

**Criterios de decisión propuestos (no resultados):** cero incidentes de seguridad o consejos graves; la mayoría de participantes comprende propuesta y siguiente acción sin explicación; los participantes pueden identificar qué hicieron y comprobar su salida; la oferta se entiende; rutas respetan condiciones; problemas graves corregidos y vueltos a probar. Definir umbrales numéricos definitivos antes del estudio, documentar incertidumbre, no ajustar después para declarar éxito. Medir compra real solo cuando pagos y lanzamiento estén autorizados. Revisar alta de proveedor de cobro, entidad legal, privacidad y términos con responsables. No activar `CHECKOUT_ENABLED` en esta ronda.

# F12 · Entrega, documentación y auditoría externa

Actualizar el portal/repo `TobiassssAinete/futuro-audit` si hay permisos y autorización de publicación sanitizada; en caso contrario generar paquete local y dejar instrucciones. Mantener historial, commit de referencia y fecha. No publicar código privado completo, secretos o datos reales. La web puede fallar para herramientas externas: GitHub debe permitir consultar directamente HTML, JSON, MD y capturas; probar lectura de archivos con permisos disponibles. No afirmar acceso de ChatGPT sin comprobación.

Incluir:

- Índice y manifiesto de rutas/versiones, contenido ES/EN, estados de implementación y limitaciones.
- Portada, test completo por secciones, nuevo instrumento y reglas; matriz de 20 personas y resultados reconstructibles, incluyendo sin profesión.
- Informes, revelación, mapas, rutas, Prompt Studio, AI Control Center, prácticas, materiales y oferta; capturas de estados reales a 390 y 1440 px, además de resoluciones de QA.
- JSON de entradas/salidas, versión de algoritmos, reglas de recomendación, tests contrafactuales y ejemplos de corrección.
- Lista E01–E13 de regresiones, backlog B-05/B-06/B-07/B-08/B-11 y pendientes de Road to 10, indicando qué se cerró y por qué.
- Comparación antes/después, comandos ejecutados, fallos, cambios, commit por fase, mediciones de laboratorio, límites, gates humanos.
- Reauditoría A–K: evidencia, nota técnica provisional, defectos restantes y validación necesaria. No autoasignar 10/10 por implementación.

---

## 04. Backlog prioritario de aceptación (usar como índice de trabajo)

| ID | Entrega | Gate/prueba mínima |
|---|---|---|
| YF-01 | Baseline y rama segura | F00, status/commit/QA inicial |
| YF-02 | Portada con primera acción visible | F01, 390 px y demo operativa |
| YF-03 | Arte visual de perfiles y capacidades | F01, SVG/asset optimizado, licencias/alt |
| YF-04 | Test versionado adaptativo | F02, ramas y no respuestas |
| YF-05 | Motivación voluntaria | F02, no afecta precio/capacidad |
| YF-06 | Profesión opcional | F02, ruta conocida/fuera/sin |
| YF-07 | Evidencia y perfiles abiertos/mixtos | F03, trazabilidad/contrafactual |
| YF-08 | Revelación interactiva | F04, capítulos y primer valor |
| YF-09 | Roadmap visual y modular | F05, dependencias y tiempos |
| YF-10 | Replanificación persistente | F05, progreso conservado |
| YF-11 | AI Control Center | F06, modos y verificación oficial |
| YF-12 | Explorador demostrativo | F06, 15 capacidades, ≥4 experiencias |
| YF-13 | Prompt Studio | F07, 5 casos y copia/guardado |
| YF-14 | Feedback de práctica | F08, intento/corrección/reintento |
| YF-15 | Materiales y proyectos | F08, 3 ocupaciones + ruta personal |
| YF-16 | App premium por pantallas | F09, navegación y reanudación |
| YF-17 | Oferta personalizada | F09, vista previa y alcance exacto |
| YF-18 | Analítica y modelo de costos | F09, eventos no sensibles, sin cifras ficticias |
| YF-19 | Seguridad y regresiones | F10, E01–E13 y acceso/privacidad |
| YF-20 | ES/EN, accesibilidad y rendimiento | F10, capturas/mediciones |
| YF-21 | Validación humana | F11, protocolos y revisión real pendiente si no realizada |
| YF-22 | Portal de auditoría actualizado | F12, manifiesto, commit y evidencia |

## 05. Definition of Done global

Una tarea está terminada solo cuando funciona en aplicación real, respeta restricciones, está probada, es accesible en dispositivos relevantes, tiene textos ES/EN, evidencia reproducible, revisión de regresiones y documentación. Una funcionalidad sin validación externa puede estar técnicamente terminada, no validada. Una ocupación en borrador no se vuelve publicable porque sus tests pasan. El producto no está listo para venta si faltan revisión profesional, seguridad, pago autorizado y validación básica de comprensión y valor.

Cada fase concluye con: (1) evidencia de recorrido, (2) pruebas y resultado exacto, (3) cambios y commit, (4) pendientes, (5) siguiente fase y dependencias. Si aparece un bloqueo humano, no inventar una solución: registrar, avanzar en tareas independientes, y pedir solo la autorización indispensable. No hacer trabajo destructivo ni gastar recursos externos sin permiso. No afirmar que se trabajará en segundo plano si no existe ejecución real; conservar checkpoint para retomar.

## 06. Entregable ejecutivo que debe producir Claude Code

1. Resumen del punto de partida y delta contra la rama actual.
2. Tabla F00–F12 con estado real: completo técnicamente, parcial, bloqueado o pendiente humano.
3. Backlog YF-01–22 con evidencia y archivos.
4. Recorridos ficticios comparados, capturas y enlaces de staging si existe despliegue autorizado.
5. Resultado de pruebas, regresiones, fallos y riesgos.
6. Costos y dependencias externas nuevos (si existen) con supuestos.
7. Commit/ramas, estrategia de rollback y confirmación de que producción no fue modificada.
8. Estado de checkout, catálogo publicable y revisiones humanas.
9. Reauditoría A–K contra la auditoría anterior sin notas ficticias de usuarios.
10. Enlace al nuevo portal de auditoría y lista de acciones mínimas del fundador para validar y lanzar.

## 07. Criterio final de éxito

FUTURO debe producir tres cambios: la persona comprende qué quiere aprender y por qué; obtiene un resultado útil que antes no sabía producir; y puede continuar de forma autónoma con una ruta que respeta sus condiciones. La estética debe ayudar a estos objetivos, no encubrir su ausencia. El precio debe justificarse por el valor del aprendizaje preparado y verificable. La curiosidad atrae, la primera práctica demuestra, la experiencia premium enseña y la evidencia permite mejorar.

No añadir Academy, suscripciones, apps nativas, expansión masiva de ocupaciones o nuevos productos hasta validar el primer programa. No optimizar para una demo al fundador; optimizar para adultos que llegan sin conocer la plataforma.

---

## Anexo · Referencias internas para verificar durante la implementación

- Paquete original `FUTURO_road-to-10_2026-12-03.zip`: `futuro/docs/road-to-10/{ROAD_TO_10_MASTER,EVIDENCE,MASTER_BACKLOG,HUMAN_VALIDATION_REQUIRED}.md` y `futuro/content/ai-readiness/instrument/air-4.json`.
- `futuro/package.json`: scripts de prueba y arquitectura de la entrega.
- `futuro/docs/{AI_READINESS_METHODOLOGY,PROFILES_METHODOLOGY,EVOLUTION,EXERCISE_AUDIT,INTERPRETATION_AUDIT,DESIGN_SYSTEM,EVENTS,RELEASE_GATES,SECURITY}.md`.
- `https://github.com/TobiassssAinete/futuro-audit` — portal de auditoría, comprobar commit actualizado antes de usarlo como evidencia.
- `https://futuro-staging.asistente-demo.workers.dev` — entorno de pruebas; acceso externo no garantizado.
- Fuentes para contraste competitivo y catálogo: páginas oficiales de los proveedores, documentación O*NET y OIT según versiones registradas en el repositorio. No se realizó una nueva verificación de precios en la elaboración de esta especificación.

**Fin de la directiva.**
