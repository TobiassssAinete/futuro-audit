# FUTURO Evolution — estado de la plataforma

Fecha: 02/12/2026 · Rama `ai-readiness` · Directiva: «AI Identity, Personal Learning & Digital Business Platform».
Este documento es la entrada: qué se construyó en esta ronda, qué no, y cómo está pensada la arquitectura comercial.

Relacionados: [PROFILES_METHODOLOGY.md](PROFILES_METHODOLOGY.md) · [LIVING_INTELLIGENCE.md](LIVING_INTELLIGENCE.md) ·
[research/labor-ai-statistics-2026-12-02.md](research/labor-ai-statistics-2026-12-02.md) ·
[research/checkout-providers-2026-12-02.md](research/checkout-providers-2026-12-02.md).

## 1. El recorrido

Anuncio → Portada («¿Cuál es tu perfil de adaptación a la IA?») → Test (ocupación, 8 situaciones, tareas, práctica,
condiciones) → Revelación del perfil → Informe (perfil, lectura, mapa, primera oportunidad, ejercicio gratis) →
Explorador de posibilidades → Programa a la vista con el contenido cerrado → Checkout (apagado) → Espacio personal →
Programa (perfil completo, lectura completa, herramientas, plan de 4 semanas, ejercicios, ruta de 90 días, PDF).

## 2. Qué se construyó en esta ronda (con código y pruebas)

| Fase de la directiva | Hecho | Dónde | Verificación |
|---|---|---|---|
| 0 · Auditoría | Se partió del estado documentado en LIVING_INTELLIGENCE.md. Se encontró y corrigió un defecto que estaba en producción (§6). | — | `personas.mjs` con movimiento |
| 1 · Metodología de perfiles | Ocho perfiles como hipótesis educativas, separados de habilidad y de experiencia con IA. | PROFILES_METHODOLOGY.md | — |
| 2 · Preguntas y motor | Instrumento `air-3`: 8 situaciones en diseño equilibrado. Motor explicable: principal, secundario, mezcla, perfil abierto, trazabilidad. | `profiles.ts`, `air-3.json` | 13 pruebas + simulación de 60 000 casos |
| 3 · Identidad visual | Un símbolo por perfil, generado en el servidor, único por persona; el anillo exterior depende del secundario. | `profile-symbol.tsx` | Capturas |
| 4 · App shell, portada, cuestionario | Navegación de aplicación (pestañas en escritorio, barra inferior en celular), portada con la pregunta de entrada, los ocho perfiles y un dato con fuente; manifest instalable. | `layout.tsx`, `readiness-landing.tsx`, `manifest.webmanifest` | `personas.mjs`, axe |
| 5 · Revelación | El perfil es el título del informe; capítulo «Tu perfil» con las respuestas que lo sostienen. | `identity.tsx` | Capturas, axe |
| 6 · Explorador de posibilidades | 15 capacidades, 47 herramientas verificadas en páginas oficiales (3 con precio sin confirmar, marcadas). Catálogo versionado que se actualiza sin tocar la aplicación. | `possibilities/part-*.json`, `build-possibilities.mjs`, `explorer.tsx` | Validador + recorrido |
| 7 · Personal AI Blueprint | El programa suma perfil completo, lectura completa y «Tus herramientas» según perfil y presupuesto. | `readiness-v2.tsx`, `BlueprintTools` | Recorrido con plan |
| 9 · Dashboard | Espacio personal: identidad, siguiente paso, avance real del programa, posibilidades para el perfil, configuración. | `space.tsx`, ruta `/mi-espacio` | Recorrido, axe |
| 10 · Checkout | Investigación de proveedores para un vendedor individual en Argentina. Sin integración nueva; la venta sigue apagada. | research/checkout-providers | — |
| 11 · Analítica | Sin eventos nuevos en esta ronda (los de la demo y la exploración ya existían). | — | — |

## 3. Qué NO se hizo, dicho sin vueltas

- **Fase 8 (Learning Engine y Practice Lab), hecha en parte.** El perfil ya cambia el plan: agrega una actividad de
  exploración por el perfil principal y otra por el secundario, tomadas del catálogo de posibilidades (dos personas con
  la misma ocupación y distinto perfil reciben planes distintos; con perfil abierto no se agrega nada). Hay un tercer
  laboratorio, «elige la instrucción adecuada» (la versión vaga contra la completa). **Falta:** que el perfil cambie
  el orden o el tipo de los ejercicios del oficio, y los laboratorios de comparar respuestas, ordenar pasos, revisar
  documentos e identificar privacidad, que necesitan contenido nuevo por tarea.
- **«Conocimientos demostrados mediante pequeñas actividades» dentro del test:** no existe. El único conocimiento
  demostrado es el desafío del ejercicio, que no se guarda en el resultado.
- **Selección múltiple en el test:** no. El almacenamiento es una respuesta por pregunta.
- **Biblioteca, progreso y roadmap como pantallas propias:** viven dentro del programa, no como secciones separadas
  de la aplicación.
- **PWA:** solo el manifest (instalable donde el navegador lo permite sin service worker). No hay modo sin conexión;
  a propósito no se cachea nada privado.
- **Express checkout:** no se integró ningún proveedor nuevo ni Apple Pay / Google Pay.
- **Productos adicionales:** no se construyó ninguno (correcto según la directiva: primero validar la primera venta).
- **Validación con personas:** ninguna. No hubo participantes; no se inventó ninguno.
- **Comparación competitiva nueva:** se mantiene la del 01/12 (`research/competitive-2026-12-01.md`).

## 4. Arquitectura comercial (diseño, no implementado salvo lo indicado)

**Hoy existe:** precios versionados por mercado, órdenes, y un derecho de acceso (`entitlements`) atado a un
resultado. El producto se distingue por `product` (`ai_readiness` / vocacional) y cada uno se entrega por su ruta.

**Para vender más de un producto** hace falta, en este orden:

| Paso | Cambio | Por qué |
|---|---|---|
| 1 | Tabla `products` (`sku`, nombre, tipo, versión de contenido, activo) y `sku` en precios y órdenes | Hoy el producto es un texto libre en dos tablas. |
| 2 | `entitlements` por `sku` + sesión, además del resultado | Un curso no pertenece a un resultado. |
| 3 | Contenido por unidad versionada (objetivo, requisitos, duración, pasos, material, ejemplo, práctica, comprobación, siguiente) | Ya existe para los ejercicios por tarea (`studio-1`, `practice-1`); falta para unidades sin ocupación. |
| 4 | Catálogo visible solo de lo que existe | Regla: no se ofrece contenido que todavía no existe. |

| Producto | Estado | Qué sería |
|---|---|---|
| **Personal AI Blueprint** (USD 14.99, pago único) | Construido; venta apagada | Lo descrito en §5. |
| AI Foundations | No existe | Los fundamentos generales como curso corto independiente. |
| Professional AI Skills | No existe | Bibliotecas por ocupación más profundas que las 8 tareas del Blueprint. |
| AI Mastery Tracks | No existe | Rutas por capacidad (automatización, datos, creación). |
| FUTURO Academy | No existe | Acceso al conjunto. |

Reglas que el diseño respeta: el primer pago da todo lo anunciado; lo posterior es compra voluntaria con valor propio;
no hay suscripción ni cobro recurrente; nada de esto se construye antes de validar la primera oferta.

## 5. Qué incluye el Personal AI Blueprint (definición exacta, todo existe hoy)

Perfil completo con las respuestas que lo sostienen · lectura completa (todas las observaciones con qué hacer) · mapa
de tareas y habilidades · una tarjeta por cada tarea propia (hoy / con IA / sigue siendo tuyo) · un ejercicio completo
por cada tarea con Practice Studio (material inventado, instrucción lista, ejemplo resuelto, autocomprobación, desafío
«Encuentra el error» con evidencia), en dos niveles cuando corresponde · fundamentos generales · constructor de
instrucciones · «Tus herramientas» según perfil y presupuesto · plan de 4 semanas ajustable que explica qué cambió ·
ruta de 90 días con bifurcaciones · seguimiento de pasos · PDF.

Gratis, sin pagar: el perfil, dos observaciones de la lectura más las de seguridad, el mapa, la primera oportunidad,
un ejercicio completo, el explorador de posibilidades entero y la estructura del programa.

## 6. Defecto encontrado en producción

Las clases de entrada del informe se llamaban `.rv`, igual que unas del explorador vocacional que las deja en
`opacity:0` hasta que su propio código las revela. Resultado: **con las animaciones del sistema activadas, la cabecera
del resultado (ocupación, titular y bajada) quedaba invisible**. Está en producción desde `b8ab40c3` (01/12). No se
detectó porque las pruebas visuales corrían con movimiento reducido y axe ignora el texto invisible. Corregido en la
rama (clases `.rise`) y `personas.mjs` ahora mide la opacidad efectiva de los textos del informe con movimiento
activado. Corregido en producción el 02/12/2026 con la versión `7654394e` (verificado con `prod-smoke.mjs`, que ahora mide la opacidad con animaciones activadas).

## 7. Checkout: recomendación (detalle en research/checkout-providers-2026-12-02.md)

1. **Paddle** — comerciante registrado (se ocupa de impuestos), tarjetas, Apple Pay, Google Pay y PayPal; USD 13,74
   netos por venta de USD 14,99; Argentina no figura como país excluido. Riesgo principal: su política está pensada
   para software y prohíbe la «categorización automatizada de personas»; la evaluación podría leerse así. Solo se
   resuelve solicitando el alta.
2. **Polar** — nombra a Argentina para cobros de individuos y acepta cursos; mismo neto. Apple Pay / Google Pay sin
   confirmar.
3. **Dodo Payments** — la comisión más baja; los cursos no figuran como categoría listada.

Descartados: Lemon Squeezy (deja de aceptar altas y cierra en marzo de 2027), Stripe (no disponible para un negocio
radicado en Argentina), Gumroad (neto menor y paga en pesos). Conviene solicitar Paddle y Polar en paralelo: ninguna
aprobación está asegurada. **El alta la tiene que hacer el fundador.** El código ya tiene la integración de Paddle
de rondas anteriores; no se tocó.

## 8. Mensajes de adquisición: qué se puede decir

Detalle y 16 estadísticas con su fuente en research/labor-ai-statistics-2026-12-02.md. La portada usa una sola:
«cerca de 1 de cada 4 trabajadores está en una ocupación con algún grado de exposición a la IA generativa, y la OIT
concluye que tiende más a cambiar los empleos que a reemplazarlos», con la aclaración de que exposición no es pérdida
de empleo y el enlace a la OIT. Ninguna fuente respalda un porcentaje de empleos que «va a desaparecer».

## 9. Revisiones humanas pendientes

Metodología de perfiles (psicometría/orientación) · contenido de ejercicios y evidencias (H-AI-03) · textos de perfiles
y de la lectura · catálogo de posibilidades (precios cambian: revisar antes de cada campaña; 3 precios sin confirmar:
Make, DeepL, CapCut) · traducciones (H-13) · prueba con adultos principiantes, experimentados y en cambio de rol
(H-AI-02) · alta del proveedor de pagos y entidad legal (H-AI-01, H-AI-05).

## 10. Hoja de ruta comercial sugerida

1. Revisión profesional del contenido de 3 a 5 ocupaciones y publicarlas (hoy producción no tiene ninguna).
2. Alta en Paddle y Polar; primer cobro de prueba en sandbox de punta a punta.
3. Prueba con 15 personas de los tres tipos; corregir preguntas y textos con lo que salga.
4. Abrir la venta del Blueprint en un mercado; medir conversión real y reembolsos.
5. Recién entonces: hacer que el perfil cambie el plan, más tipos de laboratorio, y el segundo producto.

## 11. Riesgo observado al desplegar

En staging, las primeras peticiones después de desplegar esta versión devolvieron 500 a una persona de prueba (dos
errores, recorrido contadora, español, 390 px). Al repetir el recorrido completo pasó sin errores, y las otras dos
personas pasaron a la primera. Causa no confirmada; la hipótesis es el primer registro de la versión `air-3` del
instrumento con peticiones simultáneas. Antes de un despliegue a producción: abrir la evaluación una vez y completar un
recorrido antes de enviar tráfico, y revisar los registros si vuelve a aparecer.

## 12. Muestras públicas para revisión externa (02/12/2026)

Pedido del fundador: un enlace desde el que una IA externa pueda verlo todo desde el navegador. El informe y el
programa son privados de cada sesión, así que se agregaron páginas de **solo lectura con personas de ejemplo**
(`src/domain/readiness/samples.ts`, `src/ui/living/sample.tsx`):

- `/muestra` (`/en/sample`): índice con las muestras, las páginas públicas, las quince capacidades y lo que conviene
  saber al revisar (venta apagada, perfiles como hipótesis, contenido en borrador, nada probado con personas).
- `/muestra/<id>`: el informe gratis de esa persona. `/muestra/<id>/programa`: su programa completo.
- Cuatro personas: contadora que usa IA a diario, enfermera que nunca la usó, alguien entre trabajos con dos perfiles
  empatados, y alguien cuyo trabajo no está en el catálogo.

Cada página lleva un cartel: «Ejemplo · respuestas inventadas. Nadie real respondió esto». Se calculan con el mismo
motor e instrumento que un resultado real. Son `noindex` y no abren nada privado.

**La regla de producción no se tocó:** una muestra con ocupación solo existe si el catálogo del entorno publica esa
ocupación. En producción (0 fichas verificadas) solo existe la muestra general; las otras tres y sus programas se ven
en staging. El índice lo dice.
