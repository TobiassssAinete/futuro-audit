# Biblioteca de interacciones (Living Intelligence)

Cada pieza: dónde vive, qué datos usa, cómo responde y cómo funciona sin JavaScript. Estilos en el bloque
«LIVING INTELLIGENCE» de `public/assets/app.css`; mejora progresiva en `src/client/living.ts` (4,1 kB, 1,7 kB gzip).

## 1. Franjas Hoy / Con IA / Sigue siendo tuyo — `Lanes`

`src/ui/living/career-preview.tsx`. Clases `.lanes`, `.lane-today|ai|yours`; variantes `.lanes-paper` (sobre papel)
y `.lanes-wide` (tres columnas desde 1000 px). Usos: demo de la portada, primera oportunidad del resultado y cada
tarjeta de tarea del plan. Datos: enunciado O*NET, `studio.assist`, `studio.human_responsibility` (propuestas
editoriales, rotuladas como tales). Es HTML estático: una lista ordenada.

## 2. Live Career Preview — `CareerPreview` + `CareerLab`

Portada. Siete campos (lista cerrada en `src/domain/readiness/demo.ts`) que corresponden a siete ocupaciones del
catálogo; para cada una se elige la tarea con el material más corto. Elegir un campo cambia la tarea, las franjas,
el material, la respuesta simulada y las opciones. Radios + `body:has(#lcp-N:checked)`; sin `:has` se muestra solo
el primer campo y se ocultan los demás. La respuesta se corrige con CSS (`.lab-q:has(.lab-r:checked)`): es una
demostración, no guarda nada. `living.js` solo registra `demo_interaction` (campo de la lista cerrada y si acertó).
Rotulada como demostración con material inventado. Sin fichas publicadas no se renderiza.

## 3. Selector de ocupación

`OccupationPicker` en `readiness.tsx`. La ficha elegida ocupa el ancho, cambia el título a serif y despliega
`.occ-peek`: tres tareas oficiales y el código O*NET (`.air-occ:has(input:checked)`). Con JavaScript, la búsqueda
resalta en el título el comienzo de cada palabra que coincide (`<mark>`), sin alterar el nombre oficial.

## 4. Mapa del recorrido — `.jmap`

Cuestionario. Un nodo por capítulo con `data-state` = `todo | current | done` y contador `hechas/total`. Estados
iniciales del servidor (respuestas guardadas); `readiness.js` los actualiza al responder. En escritorio (≥1100 px)
es un riel lateral fijo con nombres; en celular, una fila compacta de nodos bajo la barra. `aria-hidden`: la barra de
progreso y el texto «N de M respondidas» ya lo comunican.

## 5. Future Field

Ver [FUTURE_FIELD.md](FUTURE_FIELD.md).

## 6. Mesa de trabajo «Encuentra el error de la IA» — `.air-lab`

`Drill` en `readiness-v2.tsx`. Material y respuesta simulada lado a lado (apilados en celular), tres opciones y
botón. Formulario POST: corrige el servidor y vuelve con la respuesta. Al responder, si el ejercicio trae
`evidence`, se marca la cita del error (rojo) y la línea del material que lo desmiente (verde) con el barrido
`ev-sweep`, y una leyenda lo explica en texto. Las 144 actividades tienen evidencia; 3 no tienen línea de material
porque el error es un dato inventado sin correspondencia. El validador (`check-practice.mjs --evidence`) exige que
cada cita sea una subcadena exacta y única.

## 7. Plan vivo

- **Qué cambió** — `PlanChangeView` + `src/domain/readiness/plan-change.ts`. Al guardar los ajustes, el servidor
  redirige con la configuración anterior (`?antes=`), recalcula el plan anterior y el nuevo con el mismo motor y
  muestra: ajustes antes → después, actividades y tiempo total antes → después, agregadas, quitadas y movidas. Los
  pasos nuevos o movidos llevan etiqueta en la cronología.
- **Riel de semanas** — `PlanRail`: Hoy, Practicar, Mejorar, Aplicar y Próximo horizonte, con «N de M hechos» por
  semana. Cuenta solo casillas que marcó la persona; `living.js` lo refresca al marcar.

## 8. Constructor de instrucciones — `PromptBuilder`

Plan, sección Fundamentos. Cinco decisiones (objetivo, material, límites, formato, comprobación); cada opción aporta
una frase fija definida en `src/domain/readiness/prompt-builder.ts`. No llama a ningún modelo. El material es
siempre el material inventado de uno de los ejercicios de la persona: la instrucción sale completa, sin corchetes.
Con JavaScript cambia al instante y la parte modificada destella; sin JavaScript es un formulario GET y el servidor
la arma (las opciones desconocidas de la URL se descartan). Botón de copiar existente.

## 9. Recorrido del programa — `ProgramTour`

Vista previa del plan. Cuatro vistas (primera semana, ejercicios, herramientas, 90 días) con los títulos reales de
la persona, cada ejercicio marcado «Ya es tuyo, gratis» o «En el programa», y una muestra del constructor armada con
el material de su ejercicio gratis. Radios + `:has`; sin `:has` se ven las cuatro apiladas. Con la venta cerrada la
caja dice que todavía no está a la venta y solo ofrece «Me interesaría este plan».

## Medición

Eventos nuevos del diccionario cerrado (`src/services/events.ts`): `demo_interaction` (`step`, `field`, `correct`) y
`explore_interaction` (`piece` = `field` | `builder`). Ninguno lleva contenido, respuestas ni la ocupación de nadie.
