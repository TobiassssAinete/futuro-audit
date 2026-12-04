# EVIDENCE — Your AI Future

Todo se puede repetir con el comando indicado, en la rama `your-ai-future`, con el servidor local (`npm run dev`) y la
D1 local con la migración 0006. Personas = ficticias. Nada de esto es un resultado de usuarios reales.

## 1. Pruebas automáticas

| Fecha | Qué | Comando | Antes (Road to 10) | Ahora |
|---|---|---|---|---|
| 04/12 | Unitarias, integración y seguridad | `npm test` | 446/446 | ver §5 (cierre) |
| 04/12 | Pruebas nuevas de dominio (air-5, roadmap, contrafactuales, laboratorios, Prompt Studio, matriz, regresiones) | `npx vitest run tests/unit/future.test.ts` | — | 32/32 |
| 04/12 | Pruebas HTTP nuevas (sin profesión, laboratorio gratis, T18, T19, T20, Control Center, producción sin fichas, regresiones #2 #3 #13) | `npx vitest run tests/security/future-pages.test.ts` | — | 11/11 |
| 04/12 | Contenido (esquema, referencias, ciclos, corchetes, es/en) | `npm run future:check` | — | 33 unidades, 45 labs, 20 plantillas, 9 modos, 0 errores, 0 avisos |
| 04/12 | Lint (incluye promesas prohibidas, estilos y scripts en línea) | `npm run lint` | 0 | 0 problemas |
| 04/12 | Tipos | `npm run typecheck` | 0 | 0 errores |

Pruebas existentes adaptadas (no borradas): el informe anterior se verifica en `?vista=informe`, el plan anterior en
`?vista=completo`, la fixture común agrega las respuestas nuevas de air-5 y la versión esperada pasa de air-4 a air-5.

## 2. Invariantes y contrafactuales (F03.3, F05)

| Propiedad | Cómo se prueba | Resultado |
|---|---|---|
| Ninguna semana supera el tiempo; ningún paso antes de su prerrequisito | 2.000+ combinaciones (persona × tiempo × dispositivo × uso de IA × proyecto) | 0 violaciones |
| Seguridad y comprobación siempre, salvo lo demostrado | Todas las personas | Siempre; lo demostrado queda «observado» y no se agenda |
| T01 vs T02 (misma profesión y nivel, distinta tendencia) | Conjunto de unidades y proyecto | Proyecto distinto (decisión vs organización) y ≥ 3 unidades distintas |
| Mismo perfil, distinto nivel | `ai_use` never vs daily | El principiante recibe primer intercambio y menos avanzadas |
| Misma tendencia, distinta ocupación | Laboratorios aplicados | Contabilidad → `lab-acc-*`; ventas → `lab-sal-*` |
| La motivación solo ordena (YF-05) | 6 motivaciones × personas × tiempo × uso de IA | Mismo conjunto de unidades y mismo proyecto en todas (corregido tras la auditoría #5) |
| Sin profesión | T11 vs T12 | Rutas completas y distintas (comunicación vs decisión) |
| Replanificación (T16) | 60 → 15 min con 3 unidades hechas | Lo hecho sigue hecho; ninguna semana > 15 |
| Solo celular (T14) | Unidades de computadora | En espera con motivo; nada desaparece |

Datos reconstruibles: `npx tsx scripts/audit/future-data.ts <carpeta>` → `personas-results.json`, `counterfactuals.json`.

## 3. Auditoría adversarial independiente (subagente, solo lectura, 04/12)

0 problemas P0 (sin bypass de autorización, CSRF, XSS ni SQL). 4 P1 y 10 P2, todos corregidos salvo #11 (los resultados
anteriores a air-5 sin compra deducen un camino aproximado; documentado en el BACKLOG). Regresiones en
`future.test.ts` y `future-pages.test.ts`.

## 4. Recorridos reales (Playwright contra la app local)

`node scripts/qa/future-journey.mjs http://127.0.0.1:8787 <salida> --locales=<es|en> --widths=<390|1440> --axe --html [--plan]`.
Cada recorrido: portada del test → camino → (ocupación) → cuestionario → resultado; con `--plan`, además Hoy, Mi camino,
Práctica, Modos, Prompt Studio, Biblioteca, Perfil, una unidad y la devolución de su laboratorio. Falla ante errores
de consola, desbordes horizontales, texto con opacidad < 0,99 y violaciones de axe (WCAG 2.2 A/AA automatizable).

Primera tanda (antes de las correcciones): 15 personas en es/390, 0 errores de consola, 0 desbordes, 0 texto
invisible; axe encontró 2 problemas en la revelación (contraste de los numerales de capítulo en cobre, enlace suelto con
área < 24 px), ambos corregidos. Resultados de la tanda final: ver `evidence/journeys/*/summary.json` y §5.

## 5. Cierre

### Tandas finales (04/12, después de todas las correcciones)

| Tanda | Personas | Resultado |
|---|---|---|
| `journeys/en-1440` (inglés, 1440 px, axe, HTML) | 16 (T01–T15, T17) | **0 errores**: sin errores de consola, sin desbordes, sin texto invisible, axe sin violaciones |
| `journeys/es-390-confirm` (español, 390 px, axe) | T01, T09, T11 | 0 errores (confirma el arreglo de contraste) |
| `journeys/es-390` (español, 390 px) | 15 + T17 | Sin errores de consola, desbordes ni texto invisible; axe: solo los numerales en cobre (corregidos y re-verificados arriba). T17 sin JavaScript completa el recorrido (49 preguntas en una página) |
| `journeys/program` y `program-en` (programa con acceso concedido en la D1 local, axe) | T02, T03 (es/390); T05, T11 (en/1440) | 0 errores en Hoy, Mi camino, Práctica, Modos, Prompt Studio, Biblioteca, Perfil, unidad y devolución del laboratorio |
| `journeys/staging` (contra staging real, axe) | T01, T11 (es/390) | 0 errores |

Longitud medida del cuestionario: breve sin profesión 28 (T09: 32 con adaptativas), completo sin profesión 45–51,
con profesión y 8 tareas 37 (breve) a 59 (completo).

### CI completo

`npm run ci` (04/12): lint 0 problemas (775 archivos) · tipos 0 errores · **489/489 pruebas** (35 archivos) ·
`catalog:validate` y `readiness:check` sin errores · `future:check` 0 errores · `release:check:ci` OK («venta cerrada en
producción y compuerta sana»; `CHECKOUT_ENABLED=false` en los tres entornos) · build OK (bundle 7,8 MB, 1,8 MB gzip).

### Staging

Versión `6ebf8fb5-de31-4099-a15c-5697bc93b10f` en https://futuro-staging.asistente-demo.workers.dev, migración 0006
aplicada (marcador D1 previo `00000685-00000000-00005137-3fb224dab643de0b8909cb9b2f450d5e`). `/health` responde
`checkout:false`. Producción NO se tocó (sigue en la versión de Road to 10 o anterior; no se consultó ni se desplegó).

### Lo que no se ejecutó (declarado, no maquillado)

- La e2e histórica de Playwright (`npm run test:e2e`, 4 navegadores) no se re-ejecutó completa: los recorridos de esta
  ronda la reemplazan para las pantallas nuevas, pero Firefox y WebKit no se probaron (B-11 sigue abierto).
- Medición de rendimiento de laboratorio (LCP/CLS) de las pantallas nuevas: no se midió en esta ronda.
- Ninguna validación con personas (F11).
