# MASTER_PLAN — Your AI Future: estado de las 13 fases

Directiva: `DIRECTIVE.md` (copia íntegra). Rama `your-ai-future` desde `road-to-10` @ `4b393b2`. Producción sin tocar,
`CHECKOUT_ENABLED=false` en los tres entornos, sin gastos ni cuentas nuevas.

Estados: **Completa técnicamente** (funciona en la app, con pruebas) · **Parcial** · **Pendiente humano**.

| Fase | Estado | Qué quedó funcionando | Lo que falta |
|---|---|---|---|
| F00 Baseline y protección | Completa técnicamente | `BASELINE.md`: 446/446 re-ejecutadas, capturas, alturas medidas, límites confirmados | — |
| F01 Dirección artística y app | Completa técnicamente | `future.css` (tinta para descubrir, papel para practicar), 24 pictogramas SVG originales, portada nueva con demo de 60 s, camino como primera pantalla, app con navegación propia | Prueba de 10 segundos con personas (H-5) |
| F02 Instrumento profundo | Completa técnicamente | air-5: profesión opcional, breve/completo, intereses, proyecto, motivaciones voluntarias, herramientas; air-1…4 intactos | Revisión psicométrica (H-2), tiempos reales (H-6) |
| F03 Motor de perfil y personalización | Completa técnicamente | `discovery` separado por función, roadmap con razones trazables por nodo, contrafactuales F03.3 probados | Validación con personas reales |
| F04 Revelación | Completa técnicamente | 7 capítulos con índice fijo, primera práctica gratis completa, informe anterior en `?vista=informe` | Revisión H-3; compactar más en 390 px (N-04) |
| F05 Personal AI Roadmap | Completa técnicamente | 33 unidades en 11 familias, plan-3 como motor de tiempo, mapa SVG + lista accesible, hitos 30/60/90, replanificación | — |
| F06 AI Control Center | Completa técnicamente | 9 modos con documentación oficial verificada (04/12), 5 comparaciones, 4 mini experiencias, orden personalizado en el programa | Reverificar antes de campañas (H-8) |
| F07 Prompt Studio | Completa técnicamente | 20 plantillas (5 semillas), constructor sin JS, vista previa en vivo, copiar, guardar, aviso de datos personales | Revisión editorial (H-4) |
| F08 Practice Studio | Completa técnicamente | 45 laboratorios en 8 tipos con devolución específica, reintento, evidencia, lección, transferencia y lo que se conserva; 9 aplicados + 3 proyectos integradores para las 3 ocupaciones; 5 proyectos que sirven sin profesión; casos históricos de Road to 10 intactos | Revisión profesional (H-1) |
| F09 Premium y oferta | Completa técnicamente | Hoy, Mi camino, unidad, Práctica, Modos, Prompt Studio, Biblioteca, Perfil; oferta con mapa propio y una unidad por dentro; 6 eventos nuevos; `ECONOMICS.md` | Cobro (H-7) |
| F10 Calidad | Parcial | Suite completa en verde, pruebas nuevas (T01–T20), recorridos con axe, sin desbordes | e2e histórica completa de Playwright no re-ejecutada en todos los navegadores (ver EVIDENCE) |
| F11 Validación humana | Pendiente humano | Protocolos y criterios previos al estudio (`HUMAN_GATES.md`) | Todo lo que exige personas |
| F12 Auditoría externa | Ver EVIDENCE | Datos reconstruibles, HTML real, capturas, documentos | — |

## Reauditoría A–K (técnica, provisional, hecha por quien implementó; NO es una auditoría externa)

Notas de partida = las provisionales de Road to 10 (`docs/road-to-10/ROAD_TO_10_MASTER.md` §6). Ninguna dimensión llega a
10: lo que falta es, sobre todo, validación con personas y revisión profesional.

| Dim. | Antes | Cambio de esta ronda | Evidencia | Ahora | Qué impide subir |
|---|---:|---|---|---:|---|
| A Propuesta | 8 | Portada con problema real, demo operable en el primer viewport, profesión opcional dicha arriba | Capturas `landing-*`; HTTP | 8,5 | Sin prueba de 10 s (H-5) |
| B Test y perfiles | 7 | air-5 con motivaciones que no tocan nada más, intereses, proyecto, breve/completo; personas con elecciones posibles | `future.test.ts` (matriz, T15) | 7,5 | Ítems sin revisión psicométrica (H-2), sin test-retest |
| C Informe | 8 | Revelación en capítulos, observado vs declarado separados, primera práctica dentro del resultado | HTTP + recorridos | 8,5 | Revisión H-3; todavía larga en celular |
| D Oferta | 7 | Oferta atada al mapa propio, una unidad por dentro, gratis vs pago honesto, precio «previsto» | HTTP (sin contenido pago) | 7,5 | No se puede comprar; precio sin probar (H-6, H-7) |
| E Programa | 7,5 | App por rutas con Hoy, unidad como lección completa, progreso, proyecto | HTTP (todas las pantallas) | 8,5 | Sin uso real medido |
| F Ejercicios | 8 | 42 laboratorios corregibles (B-05 cerrado), proyectos sin profesión | `future.test.ts` (cada lab) | 8,5 | 0 revisiones profesionales (H-1) |
| G Explorador / Control Center | 8 | 9 modos con fuentes oficiales verificadas, comparaciones, mini experiencias | `modes.json`, HTTP | 8,5 | Disponibilidad por país/plan cambia (H-8) |
| H Honestidad | 8,5 | Motivación sin efecto en precio/acceso/nivel (probado), sin precios inventados, borrador rotulado en cada lab | T15, HTTP | 8,5 | H-1…H-4 |
| I Diseño y UX | 7,5 | Identidad visual propia, app navegable, demo, mapa | Capturas antes/después | 8 | Sin prueba de usabilidad; revelación larga en 390 px |
| J Método y arquitectura | 7,5 | Contratos versionados, migración aditiva con reversa, roadmap sobre plan-3, 2.000+ combinaciones | `future.test.ts` | 8 | Sin datos reales |
| K Redacción | 7,5 | ~150 KB de contenido nuevo bilingüe con reglas editoriales y validador | `future:check` | 7 | Contenido nuevo sin editor nativo (baja: más texto sin revisar) |

Promedio provisional: **8,1** (Road to 10: 7,7). La nota de K baja a propósito: hay mucho texto nuevo sin revisión nativa.
