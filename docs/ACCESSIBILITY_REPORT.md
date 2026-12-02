# Informe de accesibilidad (Living Intelligence, 01/12/2026)

Objetivo: WCAG 2.2 AA. **Estado: verificación automática y por construcción. No hubo prueba con lector de pantalla
real ni con personas con discapacidad**; hasta entonces no se declara conformidad.

## 1. Qué se ejecutó

| Comprobación | Alcance | Resultado |
|---|---|---|
| axe-core (reglas wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa) | Portada, cuestionario, resultado y vista previa: 3 personas × es/en × 390 y 1440 px, en staging (12 recorridos). Plan pago: 1 persona × es/en × 390 y 1440, en local. | 0 infracciones. En la ronda apareció 1 y se corrigió (abajo). |
| Suite e2e `a11y.spec.ts` y `readiness.spec.ts` (axe en cada pantalla, cuestionario solo con teclado, foco visible), con movimiento activado | Móvil 18/18; escritorio: 1 falla de contraste durante la revelación del resultado, corregida (la revelación ya no usa opacidad) y verificada. |
| Sin JavaScript | Demostración de la portada y selector de ocupación a 8 anchos × 2 idiomas; recorrido completo en las pruebas del servidor (`tests/security/readiness-pages.test.ts`). | Funciona. |
| Movimiento reducido | Todos los recorridos de `personas.mjs` corren con `prefers-reduced-motion: reduce`. | Mismo contenido y estados; sin errores. |
| Áreas táctiles | `elementFromPoint` en el centro de cada control nuevo, de 320 a 1920 px: campos, opciones, nodos del mapa, botones. | Ninguno tapado; ninguno de menos de 40 px de alto. |
| Desborde horizontal | Todas las pantallas, 320 a 1920 px. | Ninguno. |
| Contraste | Calculado para los pares nuevos (tabla §3). | Todos ≥ 4,5:1. |

Hallazgo corregido: `scrollable-region-focusable` en el constructor (el material tenía una caja con scroll que el
teclado no alcanzaba). Se quitó el scroll interno: el material se muestra entero.

## 2. Cómo se construyó cada pieza

| Pieza | Semántica | Teclado | Alternativa |
|---|---|---|---|
| Campos de la demostración | `fieldset` + radios con `label` | Flechas entre campos, foco visible | — |
| Laboratorio (portada) | `fieldset` con la pregunta como `legend`; explicación en `role="status"` | Radios nativos | La evidencia se explica también en texto («Qué estaba mal», «Cómo comprobarlo») |
| Franjas | Lista ordenada con el nombre de cada franja en texto | No interactiva | — |
| Mapa del recorrido | `aria-hidden` (duplica la barra y el contador, que sí se anuncian) | No interactivo | Barra de progreso con `aria-label` y texto «N de M» |
| Future Field | Enlaces reales; SVG de líneas `aria-hidden`; panel `aria-live="polite"`; `aria-current` en el elegido | Tab por cada punto, Enter lo elige | Lista completa de explicaciones (sin JavaScript es la vista por defecto) |
| Mesa de trabajo | Formulario con `fieldset`/`legend`; resultado en `role="status"` | Radios y botón nativos | Leyenda en texto de qué marca cada color |
| Evidencia | Color + subrayado de otro color + leyenda | — | No depende solo del color |
| Qué cambió en el plan | `role="status"`; «antes → después» con texto oculto «a» para lectores | — | Todo es texto |
| Riel de semanas | `nav` con `aria-label`, enlaces a cada semana | Enlaces | Encabezados de semana |
| Constructor | `fieldset` por decisión, radios y casillas nativos, salida `aria-live="polite"` | Nativo | Sin JavaScript: formulario GET |
| Recorrido del programa | `fieldset` de radios (pestañas) | Flechas | Sin `:has`: las cuatro vistas apiladas |

## 3. Contraste de los pares nuevos (calculado)

| Texto | Fondo | Razón |
|---|---|---|
| Musgo `#C9DF83` | Tinta `#142F32` / luz `#1B3B3E` | 9,7 / 8,3 |
| Texto secundario `#C3D1C9` | Tinta / luz | 9,0 / 7,6 |
| Rótulos tenues `#99B4A8` | Tinta / luz | 6,4 / 5,4 |
| Papel `#F7F5EF` | Luz `#1B3B3E` | 11,1 |
| Musgo oscuro `#55651F` | Papel / blanco / verde de evidencia | 5,9 / 6,4 / 5,1 |
| Tinta | Rojo de evidencia `#F3D9D4` / verde `#DDEBB0` | 10,6 / 11,2 |
| Teal `#35675E` | Papel / papel hundido / blanco | 5,9 / 5,5 / 6,5 |
| Texto atenuado `#52655F` | Papel hundido / blanco | 5,3 / 6,2 |
| Rojo `#923D36` | Blanco / rosado `#F6E7E4` | 7,1 / 5,9 |

## 4. Riesgos conocidos, sin resolver

1. **Lector de pantalla real**: no se probó (NVDA, VoiceOver, TalkBack). Dudas concretas: si la explicación del
   laboratorio de la portada se anuncia al aparecer por CSS, y cómo se lee el panel del Future Field al cambiar.
2. **Zoom 200 % y 400 %**: no se probó aparte; 320 px equivale a 400 % de un ancho de 1280 px y pasa sin desborde.
3. **Estados solo con `:has()`**: en navegadores sin `:has` (anteriores a 2023) la demostración muestra un solo campo
   y el recorrido muestra todo apilado. No se pierde contenido, sí interacción.
4. **Texto cortado a dos líneas** en los nodos del mapa: el enunciado completo está en la explicación.
5. **Orden de lectura del resultado**: el mapa viene antes de la primera oportunidad; quien navega por encabezados
   llega igual, pero no se validó con usuarios.
6. Las pantallas heredadas no se volvieron a auditar más allá de axe en los recorridos.
