# EVIDENCE — Revenue First (04/12/2026)

Todo se repite con el comando indicado. Personas y datos ficticios; las compras son de la pasarela de PRUEBA local
(servidor con `--var CHECKOUT_ENABLED:true`, solo en esta máquina). Nada de esto es un resultado de usuarios reales.

## Pruebas automáticas
| Qué | Comando | Antes (`ffa6093`) | Ahora |
|---|---|---|---|
| CI completo | `npm run ci` | 527/527, código 0 | **553/553 (38 archivos), código 0** |
| Matriz del paquete | `npx vitest run tests/security/revenue-first.test.ts` | — | 26/26 |
| Contenido | `npm run future:check` | 0 errores | 0 errores |

## Navegador (`evidence/`)
| Carpeta | Qué | Resultado |
|---|---|---|
| `baseline/quiz-stress-{chromium,webkit,firefox}.json` | Estado inicial | Doble toque avanzó 2; «Anterior» durante la transición falló; cambio p50 241–293 ms |
| `after/quiz-stress-*.json` | Después | Doble toque y retroceso OK en los 3; cambio p50 161–169 ms |
| `after/load-25.json`, `load-50.json` | Carga local | 25/25 y 50/50 terminadas, resultados únicos, 0 respuestas perdidas |
| `journeys/` | 7 recorridos: admin es/390 con compra; sin profesión en/1440 paywall B 7,99 con compra; enfermería es/390 WebKit; todo «No sé» en/390 Firefox; sin JS es/390; admin en/320; sin profesión es/768 WebKit | 0 errores de consola, desborde, texto invisible y axe (WCAG 2.2 AA automatizable) |
| `staging/` | 2 recorridos + estrés contra staging | 0 errores; cambio p95 172 ms; LCP 2,09 / 2,44 s |
| `dev/` | Corridas de desarrollo | Incluye las fallidas mientras se corregía (se conservan) |

## Hallazgos durante la ronda (corregidos, con prueba)
1. CLS 0,81 en el test (todas las preguntas visibles hasta que llegaba el script) → pregunta actual marcada en el
   servidor y vista sin JavaScript solo dentro de `<noscript>`: CLS 0,003.
2. La protección de versiones bloqueó un cambio de air-7 en la base local (hash): funcionó como debía; se limpió solo el
   registro local de un instrumento no publicado.
3. La regla «primero el informe» se aplicaba a sesiones air-6 (tenían cohorte de paywall por defecto) → depende de la
   versión del test (RF-08).
4. Ruta con profesión de 40 preguntas → 4 tareas del catálogo y sin la pregunta genérica de decisiones: 35.
5. Etiqueta de la OIT en inglés en el informe en español y fuente demasiado larga → traducida y abreviada.
6. Pedir el programa con el informe comprado se rechazaba → ahora es una ampliación con crédito real (R10).
7. Sobrescribí por error `scripts/qa/load.mjs` (prueba de carga vocacional documentada) → restaurada desde git antes de
   commitear; la nueva es `test-load.mjs`.

## Ejemplos de informes (personas ficticias)
- Gratis y «Tu informe está listo»: `journeys/admin-es-390-chromium-06-result.png` y `.txt`;
  `journeys/none-en-1440-chromium-06-result-full.png` (paywall B).
- Informe completo pagado (compra de prueba): `journeys/admin-es-390-chromium-08-report.png` y la sección `# INFORME`
  de `journeys/admin-es-390-chromium.txt`; `journeys/none-en-1440-chromium-08-report.png` (7,99).
- Sin evidencia suficiente: `journeys/unknown-en-390-firefox-06-result.png` (no se ofrece el informe).

## Lo que no se ejecutó (declarado)
- Teléfono real (gama media) para el p95 de interacción; Safari en iPhone (WebKit de Playwright no es igual).
- Prueba humana (Q56) y revisiones (H01–H03).
- Carga contra staging (crearía 50 sesiones de prueba en staging: pendiente de autorizar).
- Publicación de la auditoría en GitHub (preparada localmente, sin autorización explícita para publicar).
