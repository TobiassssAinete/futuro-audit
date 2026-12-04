# DECISIONS — Your AI Future

Cada decisión dice qué se eligió, por qué y qué se descartó. Cuando la directiva pedía algo que el código ya resolvía, se
reutilizó en vez de duplicar.

| ID | Decisión | Motivo | Descartado |
|---|---|---|---|
| YD-01 | Sin framework nuevo. Capa `src/domain/future/` + contenido `content/ai-future/` sobre Hono/Workers/D1 | La arquitectura actual sirve; F10.1 lo pide | Reescribir en React/SPA |
| YD-02 | **air-5** como versión nueva del instrumento, generada desde air-4 con un script (`scripts/future/build-air5.mjs`) | air-1…air-4 quedan fijos por hash; resultados anteriores intactos | Editar air-4 (rompe sesiones: `instrument_changed`) |
| YD-03 | Profesión opcional con una pregunta de **camino** en su propia pantalla (job / tasks / explore / later). Fuera de «job» la ocupación pasa a «other» y sus respuestas de tareas se borran en el mismo lote | Reutiliza la invalidación existente; ninguna ruta queda bloqueada | Pedir la ocupación al final del cuestionario (reordenar bloques con estado). «Más tarde» se resuelve con «Aplicarlo a una profesión» desde el resultado |
| YD-04 | «Aplicarlo a una profesión» reutiliza **la misma sesión**: cambia el camino a «job», pide ocupación y tareas, y crea un resultado nuevo | Los snapshots son por revisión: el resultado anterior sigue abriendo (T18) | Sesión nueva (cambiaría la cookie y dejaría el resultado viejo inaccesible) |
| YD-05 | Selección múltiple (`kind: multi`) serializada como ids ordenados separados por coma; máximo y opciones exclusivas validados en el servidor | Cambio mínimo y versionado en el esquema; la tabla `ai_answers` no cambia | Tabla de respuestas múltiple |
| YD-06 | Recorrido **breve o completo** elegido por la persona (`depth`). El breve omite autodeclaraciones (no los checks): lo no preguntado queda «sin medir», nunca cero | «No inferir dominio por frecuencia de uso»: el breve se apoya en lo observado | Corte automático por suficiencia (opaco para la persona) |
| YD-07 | Motivaciones (M01, M02, M04, M05) con «Prefiero no responder»: solo cambian orden (peso 0,5, menor que cualquier otra señal), tono y primera actividad | YF-05; probado en T15/T15b | Usarlas como señal de nivel o de oferta |
| YD-08 | M03 eliminada (redundante con `dg_learn` y `barrier`); A01/A02/A05 y C03 reutilizan `goal` y `win` | F02.1: «eliminar preguntas redundantes sin consecuencias» | Duplicar preguntas |
| YD-09 | **Roadmap = currículo modular** (33 unidades en 11 familias) agendado con **plan-3** (`planActivities`) | Reutiliza presupuesto estricto, dependencias y diferidos; invariantes probados en 2.000+ combinaciones | Un segundo planificador |
| YD-10 | El roadmap se calcula al renderizar desde `discovery` (guardado en el snapshot público desde air-5; deducido en resultados anteriores) + ajustes + progreso | Recalcular sin migrar snapshots; replanificación preserva progreso (T16) | Guardar el roadmap en el snapshot |
| YD-11 | Ocupaciones del corte vertical: sus unidades con laboratorio aplicado entran primero (hasta tres) | F08.3: «tres módulos por ocupación»; contrafactual por ocupación | Mezclar ejercicios de plan-2 en el calendario nuevo (dos calendarios) |
| YD-12 | **Laboratorios corregidos sin IA** (8 tipos): respuesta conocida, tolerancia, orden con intercambios válidos, rúbrica. Proyectos = autoevaluación rotulada | B-05 sin costo por usuario ni datos enviados a terceros | Corrección con un modelo (costo, privacidad, falsos positivos; requiere autorización) |
| YD-13 | Se guarda la **entrega** (ids, orden, número, criterios), nunca texto libre; la devolución se recalcula desde ella | Privacidad y repetibilidad | Guardar la devolución renderizada |
| YD-14 | Prompt Studio: plantillas con secciones que explican su porqué y variables tipadas; render determinista igual en servidor y navegador; ejemplos solo como placeholder | F07; regla de memoria «un valor de ejemplo no se guarda» | Catálogo de prompts estáticos |
| YD-15 | El programa es una **app por rutas** (`/plan/:id/{camino,practicar,modos,instrucciones,biblioteca,perfil,unidad/:u}`); el plan anterior queda en `?vista=completo` (PDF) | B-08; nada se borra | Pestañas sobre la misma página |
| YD-16 | La revelación (7 capítulos) reemplaza la vista por defecto del resultado; el informe anterior sigue en `?vista=informe` | F04; las pruebas del informe anterior siguen valiendo ahí | Borrar el informe |
| YD-17 | Gratis: revelación, mapa completo (estructura), un laboratorio completo, Control Center, una plantilla para copiar. Pago: contenido de cada unidad, todos los laboratorios, guardar en Prompt Studio, proyecto, Hoy y progreso | F09.2; el perfil y la interpretación nunca quedan detrás del precio | Ocultar el perfil |
| YD-18 | B-06: la oferta muestra **objetivo y pasos** de UNA unidad paga, sin material ni instrucción | Muestra valor sin entregar contenido pago (probado: el HTML gratis no trae instrucciones de otras unidades) | Mostrar un laboratorio pago completo |
| YD-19 | Precio comunicado como **«previsto»**, venta cerrada, CTA «Me interesaría» sin datos | `CHECKOUT_ENABLED=false`; sin simular cobro | Botón de compra |
| YD-20 | Elegibilidad para venta **sin cambios** (`eligibleForSale` de Road to 10) | F09.2: «conservar reglas actuales hasta que el nuevo criterio esté probado y aprobado» | Habilitar sin profesión |
| YD-21 | Producción sin fichas publicadas: «Mi profesión» deshabilitado en la pantalla de camino (y rechazado en el servidor); la portada no muestra el camino de ejemplo | Regla de Road to 10: sin contenido verificado no se promete «tu trabajo» | — |
| YD-22 | Estilos nuevos en `future.css`, que no carga el módulo vocacional | `/orientacion` intacto; no crece `app.css` | Agregar a `app.css` |
| YD-23 | Biblioteca visual en SVG original (pictogramas por camino, familia y modo; símbolos de perfil existentes) | Sin gasto, sin stock, sin licencias dudosas; F01.1 | Imágenes de stock o generadas con gasto |
| YD-24 | Modos de IA con referencias a documentación oficial verificada el 04/12/2026 (21 páginas abiertas); sin precios | F06: «no prometer la función»; precios cambian | Tabla de precios |
| YD-25 | El módulo vocacional sale de la navegación principal (sigue en pie de página y portada) | F01.2 | Borrarlo |
