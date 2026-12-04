# QUESTION_MAP — banco del paquete (spec 03 §2) contra el instrumento real

Regla aplicada: «no añadir si ya existe equivalente» y «cada pregunta necesita un efecto permitido». Resultado: **air-6 =
air-5 + 2 preguntas** (`concern`, `avoid`). Ninguna puntúa el perfil. Instrumento generado por
`scripts/future/build-air6.mjs`; air-1…air-5 siguen congelados por hash para las sesiones que los fijaron.

| ID paquete | Pregunta | Decisión | Ítem real | Efecto que tiene hoy |
|---|---|---|---|---|
| M01 | ¿Qué te trae hoy? | Ya existía | `motive` (air-5) | Solo el orden de unidades (peso 0,5, probado en T15) |
| M02 | ¿Qué te cuesta al aprender IA? | Ya existía | `barrier` | Estrategia práctica en Identity Pro; tono |
| M03 | ¿Qué te preocupa del cambio, si algo? | **Nuevo** | `concern` (voluntaria, «Prefiero no responder») | Solo elige una nota de apoyo informativa en «Tus objetivos». No toca perfil, unidades, precio, oferta ni textos de venta (T10, 6 valores × todo idéntico) |
| M04 | ¿Qué resultado mostrar en un mes? | Ya existía | `project` | Proyecto final del camino |
| M05 | ¿Qué te haría volver? | No se agrega | — | No hay hoy un formato de continuidad que cambie con la respuesta; agregarla sería pedir datos sin efecto |
| M06 | ¿Qué preferirías evitar al empezar? | **Nuevo** | `avoid` (múltiple, «Nada de eso» excluyente; solo en el recorrido completo) | Deja para después (solo orden, con su motivo) automatización y construcción, cuentas complejas o documentos largos. No saca unidades (prueba M06) |
| C01 | ¿Ligar la práctica a una profesión? | Ya existía | `path` (job/tasks/explore/later) | Rama de catálogo |
| C02 | ¿Qué tareas quieres hacer mejor? | Ya existía | `task_areas` (hasta 3) | Unidades por área |
| C03 | Aprender una herramienta sin ayuda | Equivalente | `style` (doing/reading/watching) | Formato del ejemplo |
| C04 | Última vez que comprobaste una respuesta de IA | Equivalente | `ai_verify` + actividades `ck_*` | Se prefiere la evidencia observada a la declarada |
| C05 | Resultado útil para guardar | Equivalente | `project` | Proyecto y material |
| C06 | Si una herramienta es paga | Ya existía | `budget` | Herramientas compatibles |
| S01–S04 | Situaciones de preferencia nuevas | **No se puntúan** | — | La spec exige revisar equilibrio de opciones antes de puntuar; sin prueba de equilibrio ni especialista (H02) no entran. S04 queda cubierta por `interests` en la ruta sin profesión |

Longitud medida con las personas ficticias (recorridos de esta ronda): administración completo 41 preguntas (T04),
sin profesión completo 45–47 (T11, T12). El paquete apunta a 7–12 minutos en la ruta básica: el recorrido breve
existe desde air-5; los tiempos reales son un gate humano (H04).
