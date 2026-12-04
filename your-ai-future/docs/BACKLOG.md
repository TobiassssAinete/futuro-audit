# BACKLOG — Your AI Future (YF-01 … YF-22) y pendientes de Road to 10

Estado: **Hecho** (funciona en la app y tiene prueba) · **Parcial** (funciona, falta una parte dicha) · **Humano**
(no se cierra con código) · **Pendiente**. «Prueba» = comando o archivo que lo verifica.

| ID | Entrega | Estado | Evidencia / archivos | Prueba |
|---|---|---|---|---|
| YF-01 | Línea de base y rama segura | Hecho | `BASELINE.md`, rama `your-ai-future`, capturas `baseline/` | 446/446 re-ejecutadas antes de tocar código |
| YF-02 | Portada con primera acción visible | Hecho | `src/ui/future/landing.tsx`; demo con 3 laboratorios reales en el primer viewport (1440) y al pie del primero (390) | `future-pages.test.ts`, `http.test.ts`, capturas `evidence/landing-*` |
| YF-03 | Arte visual de perfiles y capacidades | Hecho | `src/ui/future/art.tsx` (4 caminos, 11 familias, 9 modos, SVG original) + símbolos de perfil existentes; `aria-hidden`, sin imágenes de stock | Capturas |
| YF-04 | Test versionado adaptativo | Hecho | air-5 (`INSTRUMENT_AIR5.md`), breve/completo, adaptativas de profiles-2 | `future.test.ts` (air-5) |
| YF-05 | Motivación voluntaria | Hecho | `motive/barrier/confidence/preserve`; peso de orden 0,5 | T15/T15b en `future.test.ts` |
| YF-06 | Profesión opcional | Hecho | Camino job/tasks/explore/later; «Aplicarlo a una profesión» después | `future-pages.test.ts` (sin profesión, T18, producción sin fichas) |
| YF-07 | Evidencia y perfiles abiertos/mixtos | Hecho | profiles-2 reutilizado; razones por nodo; matriz con claros, mezclas y abierto | `future.test.ts` (matriz, razones trazables) |
| YF-08 | Revelación interactiva | Hecho | 7 capítulos con índice fijo, primera práctica gratis, oferta | `future-pages.test.ts`, recorridos |
| YF-09 | Roadmap visual y modular | Hecho | 33 unidades, mapa SVG + lista accesible, hitos 30/60/90 | 2.000+ combinaciones sin violaciones |
| YF-10 | Replanificación persistente | Hecho | Tiempo/dispositivo (ajustes), proyecto, progreso por unidad | T16 en `future.test.ts`; HTTP (proyecto) |
| YF-11 | AI Control Center | Hecho | `/modos` y en el programa; 9 modos con documentación oficial verificada 04/12; sin precios | HTTP (9 modos, sin «$») |
| YF-12 | Explorador demostrativo | Hecho | 15 demos de Road to 10 conservadas en `/posibilidades`; 4 mini experiencias interactivas en `/modos`; 5 comparaciones por modo | Capturas |
| YF-13 | Prompt Studio | Hecho | 20 plantillas, 5 semillas de la directiva, constructor sin JS + vista previa en vivo, copiar, guardar | `future.test.ts` (render), HTTP T19 |
| YF-14 | Feedback de práctica | Hecho | 42 laboratorios, 8 tipos, intento/corrección/reintento, evidencia, transferencia | `future.test.ts` (cada lab acepta su respuesta y rechaza otra) |
| YF-15 | Materiales y proyectos | Hecho | 9 labs aplicados (3 por ocupación de lanzamiento) + 3 proyectos integradores por ocupación (reemplazan al general en su camino) + 5 proyectos que sirven sin profesión. Material completo dentro de cada lab; los CSV descargables de Road to 10 siguen en la biblioteca | `future.test.ts` (proyecto integrador por ocupación) |
| YF-16 | App premium por pantallas | Hecho | Hoy, Mi camino, unidad, Práctica, Modos, Prompt Studio, Biblioteca, Perfil | HTTP (todas 200 con acceso) |
| YF-17 | Oferta personalizada | Hecho | Capítulo 7: mapa propio, hitos con artefactos, gratis/pago, una unidad paga por dentro (B-06), precio previsto, interés sin datos | HTTP (sin contenido pago, sin correo) |
| YF-18 | Analítica y modelo de costos | Hecho | 6 eventos nuevos sin datos personales; `ECONOMICS.md` con supuestos rotulados | — |
| YF-19 | Seguridad y regresiones | Hecho | T18–T20; suite completa | `npm test` |
| YF-20 | ES/EN, accesibilidad y rendimiento | Parcial | Todo bilingüe; axe en recorridos; falta medición de rendimiento de laboratorio de esta ronda (ver EVIDENCE) | `future-journey.mjs --axe` |
| YF-21 | Validación humana | Humano | `HUMAN_GATES.md` (H-1…H-11, criterios previos al estudio) | — |
| YF-22 | Portal de auditoría actualizado | Ver EVIDENCE | `scripts/audit/*` | — |

## Pendientes de Road to 10 integrados

| ID | Qué | Estado ahora |
|---|---|---|
| B-05 | Devolución sobre lo que la persona produce | **Cerrado** por YF-14 (respuesta conocida/tolerancia/rúbrica, sin IA) |
| B-06 | Ver una tarea paga por dentro | **Cerrado** por YD-18 (objetivo y pasos de una unidad, sin material) |
| B-07 | «Por qué ahora» circular | **Cerrado** en el programa nuevo: cada nodo dice su razón trazable (`road.reasons`); el plan anterior conserva el suyo |
| B-08 | Programa como app | **Cerrado** por YF-16 |
| B-11 | e2e completa | Recorridos de `future-journey.mjs` en tandas; Playwright e2e histórica no re-ejecutada completa (ver EVIDENCE) |
| B-04 | Métricas agregadas del instrumento | Pendiente (sin datos reales no aporta) |
| B-01, B-02, B-03, B-09, B-10, B-12, B-16 | Humanos | Siguen humanos |

## Pendientes nuevos

| ID | Qué | Prioridad |
|---|---|---|
| N-01 | ~~Proyecto integrador por ocupación~~ **Hecho** (`lab-acc-project`, `lab-adm-project`, `lab-sal-project`); falta exportar su material como archivo descargable | P3 |
| N-05 | Resultados anteriores a air-5 sin compra deducen un camino aproximado (auditoría #11): decir «aproximado» o guardar más campos públicos | P2 |
| N-02 | Muestra pública del programa nuevo (`/muestra/:id/programa`) con respuestas inventadas | P2 |
| N-03 | Vista en `/admin` de los eventos nuevos | P2 |
| N-04 | La revelación a 390 px mide ~14–16 mil px: compactar capítulos 6 y 7 en celular | P1 |
