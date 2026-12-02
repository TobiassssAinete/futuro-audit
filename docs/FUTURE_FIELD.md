# Future Field

El mapa de la persona en su resultado. Código: `src/ui/living/future-field.tsx` (vista), `engine-v2.ts` → `public.field`
(datos), `src/client/living.ts` → `initField` (selección), bloque «Future Field» de `app.css`.

## Qué muestra

| Elemento | Dato | Origen |
|---|---|---|
| Nodo de tarea (izquierda) | Enunciado de la tarea | O*NET 31.0, del catálogo |
| Tres puntos del nodo | Frecuencia que la persona declaró (1 a 3) | Su respuesta |
| Nodo con borde punteado | La tarea todavía no tiene ejercicio | Catálogo (sin Practice Studio) |
| Nodo de habilidad (derecha) | Una de las seis habilidades para trabajar con IA y su nivel | Niveles calculados de sus respuestas |
| «Todavía no sabes» | La persona respondió «No sé» | Nunca se convierte en un nivel |
| Línea tarea → habilidad | El ejercicio de esa tarea practica esa habilidad | Campo `studio.skills` del catálogo |
| Panel | Por qué está ese punto y qué actividad tiene (gratis, en el programa, ninguna) | Todo lo anterior |

## Qué no muestra, a propósito

- Ningún puntaje, porcentaje ni «nivel de preparación» global.
- Ninguna relación estimada: sin ejercicio no hay línea. Una habilidad sin líneas dice «ningún ejercicio de tus
  tareas la practica; la cubren los fundamentos generales».
- Nada sobre riesgo, exposición o futuro del puesto.
- Tareas que la persona dijo que no hace.
- Durante el cuestionario no existe: aparece recién con el resultado, para no condicionar las respuestas. En el
  cuestionario solo está el mapa del recorrido, que cuenta respuestas guardadas.

## Por qué dos columnas y no una constelación

Se evaluó un mapa radial (arcos concéntricos). A 360 px, ocho tareas en un arco dejan nodos de unos 20 px y no hay
lugar para el enunciado, que es lo que la persona reconoce. Dos columnas de filas dan nodos de 60 px de alto con el
texto real, líneas legibles y la misma estructura en celular y escritorio.

## Geometría sin estilos en línea

La CSP no permite `style=""`. Las dos listas son columnas flex con filas de igual alto dentro de la misma fila de
una grilla, así que el centro de la fila *i* de *n* está siempre en `(i + 0,5) / n` del alto. El servidor dibuja las
curvas en un SVG con `viewBox="0 0 100 1000"` y `preserveAspectRatio="none"` usando esas fracciones; el SVG se
estira a la celda (posición absoluta dentro de una celda relativa: con alto intrínseco el SVG inflaba la fila) y
`vector-effect: non-scaling-stroke` mantiene el grosor.

## Interacción

- Con JavaScript: un toque selecciona el punto (`aria-current`), resalta sus líneas y los puntos conectados, y
  muestra su explicación (`aria-live="polite"`). En pantallas angostas la explicación se acerca a la vista.
- Sin JavaScript: cada punto es un enlace a su explicación; todas están en una lista debajo del mapa y la elegida
  se resalta con `:target`. Esa lista es también la alternativa accesible al gráfico (el SVG es `aria-hidden`).
- Al imprimir: el diagrama se oculta y queda la lista.

## Límites conocidos

- El enunciado se corta a dos líneas en el nodo; completo está en el panel.
- Con menos de dos tareas declaradas no se muestra.
- Los resultados calculados antes del 01/12/2026 no tienen `field` y no muestran el mapa.
- No se probó con lector de pantalla real ni con personas (ACCESSIBILITY_REPORT.md).
