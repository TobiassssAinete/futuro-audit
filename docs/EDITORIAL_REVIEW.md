# Revisión editorial bilingüe (Road to 10 · Pilar 10.4)

Fecha: 03/12/2026. Hallazgos que atiende: **E12** (español con regionalismos e inconsistencias) y **E13** (inglés artificial).
Alcance: todos los archivos de `src/i18n/messages/` salvo `landing.ts`, `brand.ts` y `road10.ts`, que se reescriben aparte.
No se tocaron claves, firmas de funciones, marcadores ni números; tampoco el sentido de los textos legales.

Prueba que lo sostiene: `tests/unit/editorial.test.ts` recorre todos los textos del alcance (llama a cada plantilla con
argumentos de ejemplo) y falla si aparece voseo, «usted», ortografía británica en inglés o un texto vacío.

## Decisiones de nombre

| Antes | Después (es) | Después (en) | Por qué |
|---|---|---|---|
| «Tu lectura» / "Your reading" | **Lo que muestran tus respuestas** | **What your answers show** | «Lectura» no se entiende como sección; el nombre nuevo dice qué hay dentro: observaciones que cruzan dos respuestas. |
| «Tu lectura completa» / "Your full reading" | Todo lo que muestran tus respuestas | Everything your answers show | Coherente con el anterior. |
| «Tu perfil de adaptación a la IA» / "Your AI adaptation profile" | **Tu forma de trabajar** (mezcla: «Tu forma de trabajar: entre dos») | **How you work** (mix: "How you work: a mix of two") | El perfil mide preferencias de trabajo, no capacidad de adaptarse a la IA (decisión del coordinador). |
| «¿Cuál es tu perfil de adaptación a la IA?» / "What’s your AI adaptation profile?" | Aprende a usar la IA en tu propio trabajo | Learn to use AI in the work you already do | Misma razón; deja de prometer una medición. |
| «Tu plan personal de adaptación a la IA» / "Your Personal AI Adaptation Plan" | Tu plan para usar la IA en tu trabajo | Your plan for using AI at work | Misma razón; además, mayúsculas de oración. |
| "Your field" (es: «Tu mapa») | Tu mapa | **Your map** | "Your field" sonaba a «tu área profesional»; ahora los dos idiomas nombran lo mismo. |
| «Ocho formas de trabajar con IA» / "Eight ways of working with AI" | Ocho formas de trabajar | Eight ways of working | Los perfiles describen formas de trabajar; lo que la IA hace por cada una viene después. |

## Glosario elegido

| Concepto | Español | Inglés |
|---|---|---|
| Tratamiento | tú (nunca vos ni usted) | you |
| Programa pago | programa / plan completo; «de pago» como adjetivo | program (US) |
| Practicar | practicar | practice (verbo y sustantivo, US) |
| Catálogo | catálogo | catalog (US) |
| Estado de revisión | en revisión | under review |
| Pedido de compra | pedido («número de pedido») | order |
| Solicitud a soporte | solicitud | request |
| Correo electrónico | correo | email |
| Teléfono | celular | phone |
| Ordenador | computadora | computer |
| Aquí | aquí (no «acá») | here |
| Fuera | fuera (no «afuera») | out / outside |
| A menudo | a menudo (no «seguido») | often |
| Bastar | basta con (no «alcanza con») | is enough |
| Página de pago | al pagar / página de pago (no «checkout») | checkout |
| Plan de una herramienta | plan pagado / sin pagar | paid plan / without paying |
| Desviación estándar | desviación estándar, DE (no «desvío») | standard deviation, SD |
| Formación superior no universitaria | técnica superior (no «terciaria») | technical or vocational college |
| Hábito | un hábito para conservar | a habit to keep |
| Para adultos que trabajan | para quienes ya trabajan | for working adults |

Se mantienen a propósito, porque son términos legales del régimen argentino (`legal.ts`, régimen `ar`, y los rótulos
que lo enlazan): «botón de arrepentimiento», «días corridos», «CUIT», «título habilitante», «Ley 24.240», «Ley 25.326».
«Armar» y «puntaje» se dejan: se usan en toda América Latina.

## Regionalismos normalizados (E12)

| Término | Reemplazo | Dónde |
|---|---|---|
| acá | aquí | readiness.ts (planNotOnSale), readiness-conv.ts (firstSession.title, preview.lead, preview.notOnSale) |
| afuera | fuera | living.ts (change.removed, choice.points) |
| por vez | a la vez | living.ts (builder.groups.goal.hint) |
| seguido | a menudo | readiness-conv.ts (transfer.tasks) |
| alcanza con | basta(n) con | readiness-conv.ts (after.laterText, objeción de herramientas), static.ts (support.commentHint) |
| igual (= de todos modos) | de todos modos / aun así | readiness.ts (faq), readiness-conv.ts (preview.notOnSale), report.ts (path.noDiff) |
| pago / pagas (adjetivo) | de pago / completo / pagado | living.ts, readiness.ts, readiness-conv.ts, domain.ts, static.ts, legal.ts |
| orden (de compra) | pedido | result.ts (estado del pago), static.ts (support.orderRef), emails.ts (delivery.paid), legal.ts |
| pedido (= solicitud) | solicitud | static.ts (kinds.refund), emails.ts (recovery.body), legal.ts (botones y textos de reembolso) |
| checkout | página de pago / al pagar | result.ts (paymentOnce, taxesAtCheckout) |
| débito | cargo | result.ts (status.failedBody) |
| flojas | débiles | result.ts (ineligible.no_clear_match) |
| entra en el tiempo | cabe en el tiempo | result.ts, report.ts, domain.ts |
| de corrido | de principio a fin | report.ts (annex.intro) |
| terciaria | técnica superior | report.ts, components.ts (pathType.technical) |
| de a poco | poco a poco | domain.ts (plan.ai.gradual) |
| trayecto | programa | domain.ts (long.shortTrack, long.introTrack) |
| portfolio | portafolio | domain.ts (long.shortTrack) |
| desvío | desviación estándar / DE | catalog.ts (aiMethod) |
| manda el nivel | decide el nivel | static.ts (calc) |
| La venta está apagada | La venta está desactivada | living.ts (sample.status) |
| Has completado… has aprendido (perfecto peninsular) | Completaste… | readiness-conv.ts (after.doneTitle) |
| EE.UU. | EE. UU. | domain.ts (limitations) |
| «en qué confían en ti» (variante) | «en qué cuentan contigo» (la forma usada en el resto) | readiness.ts (noCatalog.freeItems) |

No había voseo ni «usted» en el alcance; la prueba nueva impide que entren.

## Cambios notables por archivo (antes → después)

### living.ts
- Ortografía británica → estadounidense en 39 textos: programme → program, practise → practice, catalogue → catalog.
- "in review" → "under review" (4 textos: notas de fuente, método de perfiles, explorador).
- reading.title: "Your reading" / «Tu lectura» → "What your answers show" / «Lo que muestran tus respuestas»; también en `report.nav.reading` y `reading.fullTitle`.
- reading.lead: "…when they are read together. Each observation shows the answers it comes from." → "…when read together. Each observation shows the answers it is based on." (es: «…leídas en conjunto. Cada observación muestra en qué respuestas se basa.»)
- reading.fromLabel / lockedFrom: "It comes from what you answered" / "Comes from" → "Based on what you answered" / "Based on" (es: «Sale de…» → «Se basa en…»).
- identity.label / labelBlend → "How you work" / "How you work: a mix of two"; «Tu forma de trabajar» / «Tu forma de trabajar: entre dos».
- landing.question → "Learn to use AI in the work you already do" / «Aprende a usar la IA en tu propio trabajo».
- landing.profilesTitle: "Eight ways of working with AI" → "Eight ways of working" (es igual).
- field.title: "Your field: what you do and what it builds" → "Your map: your tasks and the skills they practice"; «Tu mapa: lo que haces y lo que eso practica» → «Tu mapa: tus tareas y lo que practican». "Your field" → "Your map" también en reveal.steps, report.nav y report.unlockNote.
- field.activityFree: "This is your free exercise. Go to it" → "…Open it"; «Ir al ejercicio» → «Ábrelo».
- demo.right: "That’s it." → "That’s the one."
- demo.lessonLabel (es): «Un hábito para quedarte» → «Un hábito para conservar» (calco).
- explorer.paid (es): «Plan pago» → «Plan pagado».
- sample.samplesLead (es): «el producto pago completo» → «el producto completo, de pago».
- landing.statSource: se agrega la sigla (ILO / OIT), porque el texto de la cifra la usa.

### readiness.ts
- landing.metaTitle / eyebrow: "…for people who already work" → "…for working adults"; "AI Career Readiness" en el título pasa a mayúsculas de oración.
- modes.verify.title: "AI can speed part of it, if you verify" → "AI can speed up part of it, if you verify".
- intro.facts: "Your answers save as you go." → "Your answers are saved as you go."
- "in review" → "under review" (5 textos, incluido el rótulo "Profile under review").
- planTitle (es): «Qué es gratis y qué es pago» → «…qué es de pago»; offerNotEligible (es): «el plan pago» → «el plan completo».
- leadLive (es): «armado desde tu profesión» → «hecho a partir de tu profesión».
- acá → aquí; «igual recibes» → «de todos modos recibes»; «en qué confían en ti» → «en qué cuentan contigo».

### readiness-conv.ts
- practise/practised/practising → practice/practiced/practicing (6 textos).
- after.doneTitle: "You’ve completed your first practice activity. Keep building on what you’ve learned." → "You’ve finished your first practice activity. Keep building on it."; «Has completado tu primera práctica. Continúa desarrollando lo que has aprendido.» → «Completaste tu primera práctica. Sigue construyendo a partir de ella.»
- preview.freeTag: "Already free" / «Ya es gratis» → "Included free" / «Incluido gratis».
- preview.interestNote: "Tells us there is interest." → "It tells us you’re interested."
- sourcesNote: marked “in review” → marked “under review”.
- Regionalismos: acá, alcanza con, seguido, igual, herramientas pagas, «Un hábito para quedarte» (×2).

### readiness-v2.ts
- plan.title: "Your Personal AI Adaptation Plan" → "Your plan for using AI at work"; «Tu plan personal de adaptación a la IA» → «Tu plan para usar la IA en tu trabajo».
- plan.libraryLead: "Complete exercises in your level" → "…at your level".
- "in review" → "under review" (2).

### report.ts
- pathType.technical (es): «Técnica o terciaria» → «Técnica superior».
- path.noDiff (es): «igual conviene probarlo» → «aun así conviene probarlo».
- comparator.sort.feasibility (es): «que entra en tu tiempo» → «que cabe en tu tiempo».
- annex.intro (es): «de corrido» → «de principio a fin»; annex.source: concordancia «Consultada».

### result.ts
- Estado del pago (es): «orden» → «pedido» (5 textos), «débito» → «cargo», «checkout» → «página de pago» / «al pagar».
- ineligible.no_clear_match (es): «opciones flojas» → «opciones débiles».
- exploreLead (es): «Cuando todo interesa parecido» → «Cuando todo te interesa casi por igual».
- timeFit (es): «entran / entre en el tiempo» → «caben / quepa en el tiempo».

### domain.ts
- limitations (en): "US Department of Labor" / "in the US" → "U.S." como en el resto del producto.
- constraint (es): «entra en el tiempo» → «cabe en el tiempo» (2).
- methodology (es): «el informe pago» → «el informe de pago».
- long (es): «trayecto» → «programa», «Cursar una materia…» → «Hacer una materia, un curso o un programa…», «portfolio» → «portafolio».
- ai.gradual (es): «de a poco» → «poco a poco»; limitations: «EE.UU.» → «EE. UU.».

### static.ts
- calc (es): «el informe pago» → «el informe de pago»; «manda el nivel» → «decide el nivel».
- support (es): «Número de orden» → «Número de pedido»; «Pedido de devolución» → «Solicitud de devolución»; «Con tu correo alcanza» → «Con tu correo basta».

### legal.ts (sin cambiar ninguna afirmación legal)
- withdrawal.ar (en): "refunds the same payment method" → "refunds to the same payment method".
- arIncomplete (es): «el informe pago» → «el informe de pago».
- withdrawal (es): «número de orden» → «número de pedido»; «revisa el pedido» → «revisa la solicitud»; botones «Enviar pedido de…» → «Enviar solicitud de…».

### components.ts
- practise → practice (2); pathType.exploratory: "Taster course" (británico) → "Exploratory course", como en report.ts.
- pathType.technical (es): «Técnica o terciaria» → «Técnica superior».

### quiz.ts
- underage.body: "talk to the careers or guidance service at your school…" (británico) → "talk to a counselor at your school, or at a college or university near you."

### emails.ts
- delivery.paid (es): «(orden …)» → «(pedido …)»; recovery.body: «Recibimos un pedido» → «Recibimos una solicitud».

### catalog.ts
- aiMethod (es): «Media y desvío … (desvío …)» → «Media y desviación estándar … (DE …)».

### Pruebas tocadas
- `tests/security/readiness-pages.test.ts`: las aserciones de frases exactas pasan a los textos nuevos ("Your map: your tasks and the skills they practice", "Your program is already built", "What your answers show", "Everything your answers show"), con un comentario que remite a este documento.
- `tests/unit/editorial.test.ts`: nueva.

## Fuera de alcance: necesita atención

**`src/i18n/messages/brand.ts`** (lo reescribe otra persona)
- brand.ts:104 — `footerTag: 'Practical AI readiness for people who already work.'` → sugerido "Practical AI readiness for working adults."
- brand.ts:177 — "a useful first thing to practise" → "practice".
- brand.ts:194 — «para quienes ya trabajan» está bien; mantener en línea con el inglés.

**`src/i18n/messages/landing.ts`**
- landing.ts:393 — «Qué es gratis y qué se paga»: correcto; en el resto del producto quedó «qué es de pago».
- No aparecen "What’s your AI adaptation profile?", "Your field" ni "For people who already work" en landing.ts: estaban en living.ts (corregidos).

**`src/i18n/messages/road10.ts`**
- road10.ts:237 — "before practising with your tasks" → "practicing".

**`src/domain/readiness/profiles.ts`** (textos de perfiles)
- profiles.ts:116 — tagline «Sueles trabajar a través de las personas.» / "You tend to work through people." Sigue siendo un calco. Sugerido: «Logras las cosas apoyándote en las personas.» / "You get things done through people."
- profiles.ts:153 — «Sueles aprender yendo a ver qué hay.» / "You tend to learn by going to see what is there." Sugerido: «Aprendes explorando.» / "You learn by exploring."
- profiles.ts:75 — "summarise" → "summarize"; profiles.ts:97 — "recognisable" → "recognizable".

**`src/domain/readiness/reading.ts`** (observaciones de «Lo que muestran tus respuestas»): ortografía británica en inglés
- reading.ts:134, 149, 169, 194, 197, 218, 230, 234, 238, 271, 296, 323, 358 — programme, practise, recognising, summarising → program, practice, recognizing, summarizing.
- reading.ts:214 — "FUTURO’s editorial proposal, in review." → "under review".
- reading.ts:2 y comentarios de engine-v2.ts:334, report-types-v2.ts:180/229 y ui/living/reading.tsx:2 siguen llamando a la sección «Tu lectura» (solo comentarios).

**Otros textos en inglés con ortografía británica**
- src/domain/readiness/copy-v2.ts:113 — "I’m practising with AI assistants…" → "practicing".
- src/domain/readiness/prompt-builder.ts:38–39 — "I am practising with invented material" → "practicing" (lo copia la persona en su asistente).
- src/domain/readiness/samples.ts:51 — "not in the catalogue yet" → "catalog".

**Scripts de auditoría que buscan textos viejos**
- scripts/audit/browser-check.mjs:18 — espera "AI adaptation profile" en `/visual/en/landing`: va a fallar con el texto nuevo.
- scripts/audit/build.mjs:391 — describe el recorrido como «perfil de adaptación a la IA»; también usa "programme" en títulos en inglés (líneas 64, 138, 143, 145, 164, 197, 215, 216, 275, 374).

**Honestidad del mensaje (no se cambió: decisión de marca)**
- common.ts (siteTitle, en y es): "Discover your talent…" / «Descubre tu talento…» choca con el pie de página, que dice que FUTURO no mide talento. Conviene revisarlo junto con brand.ts.
