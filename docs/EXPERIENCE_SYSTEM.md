# Experience system

Cómo se arma una pantalla de FUTURO con la capa Living Intelligence. Complementa [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)
(marca y componentes base) e [INTERACTION_LIBRARY.md](INTERACTION_LIBRARY.md) (cada pieza en detalle).

## Principios

1. **Primero el dato de la persona.** Si una pieza no puede mostrar algo que salió de sus respuestas o del catálogo,
   no se construye. Si falta el dato, se dice que falta.
2. **Una pieza con peso por pantalla.** Portada: la demostración. Cuestionario: la pregunta. Resultado: el mapa.
   Ejercicio: la mesa de trabajo. Plan: la cronología. Lo demás se queda quieto y en papel.
3. **Tinta para lo que se explora, papel para lo que se lee.** Las superficies de tinta marcan dónde se puede tocar
   y descubrir (demostración, mapa, plan recalculado); el texto largo va siempre sobre papel.
4. **Lo que sigue siendo de la persona pesa más que lo que hace la IA.** En cada tarea, «Sigue siendo tuyo» es la
   franja de mayor contraste.
5. **HTML primero.** Cada interacción es un enlace, un radio, una casilla o un formulario. JavaScript acelera, nunca
   habilita.

## Arquitectura

| Capa | Dónde | Regla |
|---|---|---|
| Datos | `src/domain/readiness/*` (`demo.ts`, `plan-change.ts`, `prompt-builder.ts`, `engine-v2.ts → field`) | Funciones puras con pruebas (`tests/unit/living.test.ts`). |
| Vista | `src/ui/living/*.tsx` (Hono JSX, servidor) | Sin `style=""` ni `<script>` en línea. Posiciones de gráficos como atributos SVG. |
| Estado sin JS | Radios + `:has()`, `:target`, formularios GET/POST | Con `@supports` para navegadores sin `:has`. |
| Mejora | `src/client/living.ts` → `public/assets/living.js` | Solo agrega: selección instantánea, medición, completar la revelación. |
| Texto | `src/i18n/messages/living.ts` (en / es) | Español neutro con tú. Un validador rechaza voseo en el contenido. |

## Emoción buscada por etapa y con qué se sostiene

| Etapa | Se busca | Lo sostiene |
|---|---|---|
| Portada | Comprender y querer probar | Demostración usable sin registrarse |
| Ocupación | Reconocerse | Sus tareas oficiales al elegir |
| Cuestionario | Concentración | Una pregunta por pantalla; mapa lateral discreto |
| Resultado | Descubrimiento | Su mapa y su tarea en tres franjas |
| Ejercicio | Capacidad | Encontrar un error y ver la evidencia |
| Oferta | Confianza | Ver el programa por dentro, con lo gratis marcado |
| Plan | Control | El plan dice qué cambió cuando lo ajusta |

Nada de esto está validado con personas: son intenciones de diseño.

## Adaptación por dispositivo

| | Celular (≤ 640 px) | Tableta | Escritorio (≥ 1000–1100 px) |
|---|---|---|---|
| Portada | Texto, después la demostración; laboratorio apilado | Igual | Texto fijo a la izquierda, demostración a la derecha; material y respuesta lado a lado |
| Cuestionario | Mapa como fila de nodos bajo la barra | Igual | Mapa como riel lateral con nombres y contadores |
| Future Field | Dos columnas compactas, explicación debajo | Igual, más aire | Mapa y explicación lado a lado, explicación fija |
| Mesa de trabajo | Material, respuesta y opciones apilados | Lado a lado desde 900 px | Opciones en tres columnas |
| Constructor | Opciones y, debajo, la instrucción | Igual | Instrucción fija a la derecha |
| Riel del plan | Vertical | Horizontal | Horizontal |

## Qué no cambió

Arquitectura (Hono JSX, Workers, D1), rutas, pagos, sesiones, persistencia, CSP, el explorador vocacional y el
contenido editorial salvo el campo nuevo `evidence` de cada actividad.
