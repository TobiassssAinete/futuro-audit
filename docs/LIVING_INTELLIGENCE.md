# Living Intelligence — dirección creativa y estado

> Nota (03/12/2026): varias frases citadas en este documento como ejemplo fueron retiradas en Road to 10 por exceder la evidencia. Ver `docs/INTERPRETATION_AUDIT.md`.

Fecha: 01/12/2026 · Rama `ai-readiness` · Producto: FUTURO AI Career Readiness · Identidad: The Next Horizon.

Este documento es la entrada a la capa de interacción «Living Intelligence». Los detalles viven en:
[EXPERIENCE_SYSTEM.md](EXPERIENCE_SYSTEM.md) · [MOTION_SYSTEM.md](MOTION_SYSTEM.md) ·
[INTERACTION_LIBRARY.md](INTERACTION_LIBRARY.md) · [FUTURE_FIELD.md](FUTURE_FIELD.md) ·
[DESIGN_TOKENS.md](DESIGN_TOKENS.md) · [PERFORMANCE_BUDGET.md](PERFORMANCE_BUDGET.md) ·
[ACCESSIBILITY_REPORT.md](ACCESSIBILITY_REPORT.md) · [VISUAL_QA.md](VISUAL_QA.md) ·
[BEFORE_AFTER.md](BEFORE_AFTER.md) · [IMPLEMENTATION_LOG.md](IMPLEMENTATION_LOG.md) · [EVIDENCE.md](EVIDENCE.md).

## 1. Qué encontró la auditoría inicial

Capturas del estado inicial: `docs/evidence/living/before/` (portada, pregunta, resultado, ejercicio, vista previa y
plan, a 390 y 1440 px).

| # | Hallazgo | Dónde | Qué se hizo |
|---|---|---|---|
| A1 | La portada explicaba el producto con texto y una lista; no dejaba probar nada antes de la evaluación. | Portada | Demostración interactiva con contenido real del catálogo (§3, momento 1). |
| A2 | Encabezados «01 / CÓMO FUNCIONA» en todas las secciones: numeración decorativa, no una secuencia. | Portada | Quitados. Solo «cómo funciona» conserva números, porque sí es una secuencia de tres pasos. |
| A3 | Elegir la ocupación era una lista de radios: nada respondía al elegir. | Selector | La ficha elegida se abre y muestra las tareas por las que se va a preguntar. |
| A4 | El avance del cuestionario era una barra y siete mini-barras que nadie lee. | Cuestionario | Mapa del recorrido por capítulos con estados reales. |
| A5 | El resultado era una página larga de filas «clave: valor»; lo personal (las tareas declaradas) no se veía junto. | Resultado | Future Field + franjas Hoy / Con IA / Sigue siendo tuyo + entrada escalonada. |
| A6 | «Encuentra el error de la IA» mostraba la explicación en texto, sin señalar dónde estaba el error. | Ejercicio | Mesa de trabajo: material y respuesta lado a lado, y la evidencia se marca en los dos. |
| A7 | Al ajustar el plan la página se recargaba sin decir qué había cambiado. | Plan | Resumen calculado de qué cambió y por qué. |
| A8 | La vista previa del plan era una lista de títulos y una caja de precio. | Oferta | Recorrido del programa en cuatro vistas, con una muestra real del constructor. |
| A9 | Solo existían dos duraciones de movimiento y ninguna regla de cuándo usar cuál. | Sistema | Sistema de movimiento con cinco escalones y una gramática (MOTION_SYSTEM.md). |
| A10 | El PDF del plan dependía de que nada nuevo rompiera la impresión, y no se comprobaba. | Plan | La prueba de recorridos ahora falla si el PDF no se genera en 30 s. |

Lo que ya funcionaba y se conservó tal cual: la identidad (paleta, Newsreader + Manrope), el autoguardado del
cuestionario, la corrección del ejercicio en el servidor, el plan recalculable, el PDF, la analítica de primera
parte y todas las garantías de método (sin puntaje global, «No sé» nunca es cero, sin edad ni género).

## 2. El concepto

**Una interfaz que responde con datos de la persona, no con efectos.** Tres decisiones lo sostienen:

1. **Una pieza visual que acompaña todo el recorrido: las tres franjas.** Hoy → Con IA → Sigue siendo tuyo.
   La persona la ve en la portada con una tarea de ejemplo, en su resultado con su propia tarea y en su plan con
   todas. «Sigue siendo tuyo» es siempre la franja con más peso (papel sobre tinta en la portada; tinta sobre papel
   en el resultado): es el mensaje de la marca, *your experience still matters*, hecho componente.
2. **El momento memorable es encontrar un error, no ver una animación.** La portada deja detectar un error real de
   una respuesta simulada en menos de un minuto, sin registrarse. Al responder, la cita equivocada y la línea del
   material que la desmiente se marcan juntas.
3. **Lo que se mueve, se mueve porque pasó algo.** No hay bucles, partículas ni fondos animados. Cada animación
   corresponde a una acción (elegir, responder, ajustar) o a la llegada de un dato real.

Lo que deliberadamente no se hizo: escenas 3D, WebGL, cursores propios, «IA pensando», pantallas de carga,
porcentajes, confeti, rachas, View Transitions entre documentos (se probó y se descartó, MOTION_SYSTEM.md §5).

## 3. Los ocho momentos

| # | Momento | Qué hace | Para qué sirve | Sin JavaScript |
|---|---|---|---|---|
| 1 | Demostración de la portada | Elegir un campo cambia la tarea, sus tres franjas y el laboratorio con su error. | Entender el producto usándolo. | Funciona entera (radios + CSS). |
| 2 | Selección de la profesión | La ficha elegida crece y muestra tres tareas oficiales por las que se va a preguntar; la búsqueda resalta coincidencias. | Reconocerse y saber qué viene. | La ficha se abre igual; sin resaltado. |
| 3 | Mapa del recorrido | Siete capítulos con estado (pendiente, actual, hecho) y contador real. | Saber dónde se está sin interpretar nada. | Se ve el estado guardado. |
| 4 | Revelación del resultado | Profesión → titular → mapa (tareas, habilidades, líneas) → oportunidad, en ~1,2 s. | Leer el resultado en orden. | Todo visible de inmediato. |
| 5 | Exploración de tareas | Future Field: tocar una tarea o habilidad resalta sus conexiones y la explica. | Ver qué practica cada tarea propia. | Cada punto enlaza a su explicación en una lista. |
| 6 | Primer error detectado | Material y respuesta lado a lado; al responder se marca la evidencia en ambos. | Aprender a comprobar, no a creer. | Corrige el servidor; se marca igual. |
| 7 | Presentación del programa | Cuatro vistas con el contenido real de la persona y una muestra del constructor con su material gratis. | Decidir con el producto a la vista. | Pestañas con radios + CSS. |
| 8 | El plan cambia | Al ajustar tiempo, dispositivo, formato o tarea: antes → después, actividades agregadas, quitadas y movidas. | Confiar en que el plan es suyo. | Es una redirección con el resumen. |

## 4. Qué no se promete

- Las mejoras de conversión, comprensión o satisfacción son **hipótesis**: no hubo usuarios reales.
- Los indicadores de rendimiento son de laboratorio (LCP mediana 2,3 s, CLS 0; PERFORMANCE_BUDGET.md); no hay datos de campo.
- El contenido de los ejercicios y las 144 citas de evidencia son borrador, sin revisión profesional (H-AI-03).
- Sin fichas publicadas, producción no muestra la demostración: la portada conserva la versión anterior.

## 5. Estado

Implementado y probado en local y en staging, y desplegado en producción el 01/12/2026 con OK explícito (versión `b8ab40c3`, ver EVIDENCE.md). `CHECKOUT_ENABLED=false`. En producción no hay fichas publicadas: no se ven la demostración ni las piezas que dependen de una ocupación.

## 6. Pendiente (no hecho en esta ronda)

- Secciones de la portada debajo de la demostración (cómo funciona, tres modos, precio, preguntas): se les quitó la
  numeración decorativa, pero conservan su composición anterior.
- Ejercicios con más formas de interacción que elegir entre tres opciones (ordenar pasos, marcar en el texto).
- Estados secundarios (errores, vacíos, recuperación): sin rediseño.
- Grabaciones en video: hay capturas por paso, no video.
- Pantallas del explorador vocacional (`/orientacion`): fuera del alcance, no se tocaron.

## 7. El resultado como informe personal (02/12/2026)

Pedido del fundador: que el resultado se sienta profesional y personal, que dé un adelanto y que lo que hay detrás
del pago se vea lo bastante bien como para querer pagarlo.

Código: `src/ui/living/report.tsx`. La página de resultado ahora se lee como un informe:

1. **Portada** — tipo de documento, fecha y referencia, ocupación, titular, y cuatro cifras contadas de sus
   respuestas y de su plan (tareas declaradas, cuántas tienen ejercicio, habilidades con nivel, actividades del plan).
   Ninguna es un puntaje.
2. **Índice fijo** con los capítulos: Tu mapa · Tu primera oportunidad · Tu ejercicio · Tu punto de partida · Tu
   programa (con candado mientras no se compró).
3. **Capítulos gratis**: el mapa, la tarea en tres franjas y el ejercicio completo, como antes.
4. **«Tu programa ya está armado»** — el adelanto. Muestra la estructura real: cada una de sus otras tareas con
   ejercicio (enunciado, frecuencia declarada, minutos), su semana 1 con los títulos reales, las semanas 2 a 4 con la
   cantidad de actividades, y qué más trae. El contenido está cerrado.

**Regla del adelanto: lo cerrado no viaja en el HTML.** No hay texto real difuminado ni oculto con CSS: las franjas
cerradas son barras vacías decorativas y un texto que dice qué hay adentro («Cómo podría ayudarte un asistente en esta
tarea»). Una prueba lo comprueba: en el resultado gratis solo una tarea trae las franjas «Con IA» y «Sigue siendo
tuyo», y no aparecen pasos del plan ni entregables. Todo lo que sí se ve ya era gratis en la vista previa del plan.

Sin urgencia, sin escasez, sin descuentos. Con la venta cerrada, el botón lleva a la vista previa y dice que el
programa todavía no está a la venta. Que esto aumente la intención de compra es una hipótesis sin probar.

## 8. «Tu lectura»: el resultado que se siente personal sin inventar nada (02/12/2026)

Pedido del fundador: un resultado «psicológico» que aporte valor y que la persona quiera pagar para verlo entero.

**Qué se decidió no hacer.** Lo que más vende en este género es el efecto Forer: frases que le calzan a cualquiera
presentadas como un diagnóstico. No se hizo. Tampoco hay tipo de personalidad, puntaje, percentil ni predicción.

**Qué se hizo.** Lo que de verdad produce «me leyó» es ver juntas dos cosas que uno mismo dijo por separado. «Tu
lectura» (`src/domain/readiness/reading.ts`) son diez reglas escritas; cada una se dispara solo si las respuestas la
cumplen, y cada observación muestra debajo las respuestas de las que sale, con las palabras que la persona eligió.

| Regla | Se dispara cuando | Dice |
|---|---|---|
| `overtrust` | Usa IA todas las semanas o más y comprobar todavía no es un hábito | Usas la IA más de lo que la compruebas |
| `judgment_first` | Casi no la usó y cuentan con ella para detectar errores | Ya traes la parte que más tarda en aprenderse |
| `privacy_first` | Ya la usó y todavía no distingue qué no pegar | Antes de la velocidad, una regla |
| `work_mix` | Tiene 3 o más tareas frecuentes | Cómo se reparte su trabajo, con las cantidades reales |
| `permission` | En su trabajo no se permite o las reglas no están claras | Eso define dónde practica, no si aprende |
| `no_routine` | Da instrucciones claras y no reutiliza lo que funcionó | Sabes pedir, pero empiezas de cero cada vez |
| `learning_fit` | Respondió cómo aprende y cuánto tiempo tiene | Qué formato encaja con eso |
| `motive` | Respondió objetivo y qué haría valer el mes | Qué busca de verdad y qué implica |
| `not_delegated` | Tiene una fortaleza marcada | Por qué eso sigue siendo suyo |
| `unknowns` | Respondió «No sé» en algo | Qué no sabe todavía, sin contarlo como cero |

El **retrato** («Practicante con criterio», «Uso rápido», «En marcha», «Criterio primero», «Comienzo limpio») resume
dos respuestas: cuánto usa IA y si la comprueba o trae criterio. Se rotula como descripción de lo respondido hoy, no
como tipo de personalidad. Sin respuesta sobre el uso de IA no hay retrato: no se adivina.

**Qué es gratis y qué es pago.** Gratis: el retrato, las dos primeras observaciones completas con su origen y,
siempre, las dos de seguridad (qué no pegar y las reglas de su trabajo): lo que protege a la persona o a terceros
no queda detrás del pago. En el
programa: todas, y cada una con «qué hacer con esto». De las cerradas se ve el **tema** («Lo que buscas en realidad»,
«Lo que no se delega») y de qué preguntas sale, nunca la conclusión. El texto cerrado no viaja en la página; hay
pruebas que lo exigen (`tests/unit/reading.test.ts`).

**Límites, dichos sin vueltas.**
- Es una descripción basada en autoinforme. No está validada como instrumento psicológico y no se presenta como tal;
  la página lo dice.
- Las frases las escribió un modelo y no las revisó ningún profesional (H-AI-03). Algunas afirman cosas generales
  sobre cómo se aprende o qué hace un asistente: son razonables, no citadas.
- La mezcla del trabajo usa la clasificación editorial de tareas, que también está en revisión, y lo dice.
- Que esto aumente el deseo de pagar es una hipótesis. No lo vio ninguna persona real.
