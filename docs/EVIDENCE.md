# EVIDENCE — Road to 10

Cada fila se puede repetir con el comando indicado. Las cifras de simulación miden propiedades del motor con respuestas
inventadas; no son resultados de usuarios ni validez psicométrica.

## 1. Pruebas

| Fecha | Qué | Comando | Antes | Después |
|---|---|---|---|---|
| 03/12 | Unitarias, integración y seguridad | `npm test` | 355/355 | **446/446** |
| 03/12 | Lint | `npm run lint` | 0 problemas | 0 problemas (708 archivos) |
| 03/12 | Tipos | `npx tsc --noEmit` | 0 errores | 0 errores |
| 03/12 | Compuerta de lanzamiento | `npm run release:check:ci` | OK | OK: venta cerrada, `CHECKOUT_ENABLED=false` en los 3 entornos |
| 03/12 | Catálogo de ejercicios | `npm run readiness:build && npm run readiness:check` | — | 24 ocupaciones, 0 problemas |
| 03/12 | Auditoría de ejercicios | `npx tsx scripts/readiness/audit-exercises.ts` | 13 errores | 0 errores, 0 advertencias abiertas, 7 aceptadas con motivo, 88 para revisión profesional |

## 2. Hallazgos E01–E05 (planificador)

`npx tsx scripts/road-to-10/reproduce.ts` sobre las muestras.

| Caso | Antes (plan-2) | Después (plan-3) |
|---|---|---|
| Contadora, 60 min/semana | 70/70/55/65 = 260 de 240; práctica antes de verificar | ninguna semana > 60; privacidad → verificar → práctica |
| Enfermera, 15 min/semana | 15/20/20/10 = 65 de 60; sin primera sesión | ninguna semana > 15; primera sesión en semana 1; lo que no entra sigue en semanas 5–12 o queda diferido con motivo |
| 600 combinaciones (ocupación × tiempo × dispositivo × uso de IA) | — | 0 violaciones de presupuesto, orden o duplicados (`tests/unit/planner.test.ts`) |

## 3. Perfiles (air-3 → air-4)

`npx tsx scripts/road-to-10/profile-sim.ts --instrument=air-3|air-4 --json` (20.000 casos por escenario, semilla 20261202).
Archivos: `docs/evidence/profile-sim-air3.json`, `docs/evidence/profile-sim-air4.json`.

| Escenario | profiles-1 (air-3) | profiles-2 (air-4) |
|---|---:|---:|
| Al azar: se nombra un perfil (claro o mezcla) | 99,6 % | 19,5 % |
| Al azar: claro | 73,3 % | 19,0 % |
| Marcado: claro | 88,6 % | 71,8 % |
| Marcado: abierto | 0,5 % | 26,2 % |
| Marcado: acierto entre los claros | 86,3 % | 98,4 % |
| Marcado: algún cambio de UNA respuesta lleva a OTRO perfil claro | 53,8 % | 3,9 % |
| Marcado: un cambio al azar cambia el perfil nombrado | 21,3 % | 0,6 % |

### Con el modelo de respuesta de la auditoría externa (reproducción exacta)

Las cifras de la auditoría salían de `scripts/methodology/profiles-sim.ts` (semilla 42, 20.000 casos, 8 situaciones).
Corrido sin cambios sobre air-3 da **exactamente** 46,7 % de perfiles claros al azar y 23,9 % de cambio del perfil
principal con una respuesta (preferencia marcada). Se le agregó `--instrument=` y la distinción entre «pasa a OTRO perfil
nombrado» y «pasa a abierto». Salida: `docs/evidence/profiles-sim-audit-model.txt`.

| Escenario (modelo de la auditoría) | air-3 | air-4 |
|---|---:|---:|
| Al azar: claro | 46,7 % | 21,5 % |
| Al azar: se nombra un perfil (claro o mezcla) | 100 % | 22,4 % |
| Al azar: un cambio lleva a OTRO perfil nombrado | 47,3 % | 0,2 % |
| Marcado (70 %): claro | 80,3 % | 73,4 % |
| Marcado: abierto | 0 % | 23,2 % |
| Marcado: un cambio lleva a OTRO perfil nombrado | **23,9 %** | **0,9 %** |
| Marcado: un cambio lleva de claro a abierto | 0 % | 14,3 % |

Lectura honesta: con air-4 cambiar una respuesta casi nunca hace que FUTURO afirme otro perfil, pero sí puede hacer que
deje de afirmar uno (14,3 %). Es el costo elegido en D-04: preferir «abierto» a una afirmación inestable. Si con datos
reales ese 14 % molesta a las personas, la alternativa es mostrar la estabilidad («tu perfil depende de 1 respuesta»)
en lugar de bajar el umbral.

## 4. Matriz de 15 personas ficticias

`npx tsx scripts/road-to-10/matrix.ts` → `docs/evidence/persona-matrix.json`; prueba `tests/unit/persona-matrix.test.ts`.
30/30 (15 personas × es/en) cumplen: presupuesto semanal, privacidad primero, verificar antes de practicar salvo
verificación demostrada, primera sesión para principiantes, sin actividades repetidas, diferidas con motivo y ningún texto
con comparaciones, promesas de futuro, voseo o miedo al empleo. La matriz encontró un defecto real (D-04b), corregido.

## 5. Textos

| Qué | Resultado | Documento |
|---|---|---|
| Interpretaciones del informe (E06, E07) | 350 revisadas, 110 reescritas; prueba sobre 680 informes generados | `docs/INTERPRETATION_AUDIT.md`, `tests/unit/interpretations.test.ts` |
| Revisión bilingüe (E12, E13) | ~160 cambios en 13 archivos; glosario es/en | `docs/EDITORIAL_REVIEW.md`, `tests/unit/editorial.test.ts` |
| Explorador (E11) | 15 ejemplos completos es/en que muestran entrada, instrucción, resultado, ajuste, versión débil y qué comprobar | `content/ai-readiness/possibilities/demos/`, `tests/unit/possibilities-demos.test.ts` |

## 6. Staging

| Fecha | Versión | Comprobación |
|---|---|---|
| 03/12 | `b5d123c2-a5b5-4112-b997-f4215987d4d9` | primer despliegue de la rama |
| 03/12 | `7d66234e-a221-41ea-80fa-14771e174c60` | vigente; sin migraciones nuevas; portada, muestras, explorador, materiales y robots responden; textos nuevos presentes |

Producción sin tocar (`b9f5d928`).

## 7. Recorridos en navegador (contra staging)

`node scripts/qa/personas.mjs <staging> docs/evidence/road-to-10/personas --widths=… --locales=… --only=…`

| Persona | Idioma | Anchos | Preguntas | Resultado |
|---|---|---|---:|---|
| enfermera principiante | es | 320, 390 | 48 (con adaptativas) | sin errores de consola, desbordes ni violaciones de axe |
| contadora | en | 390, 1440 | 47 | ídem |

Capturas en `docs/evidence/road-to-10/screens/` (portada 320/390/768/1440 en/es, programa de ejemplo 320/390/1440): sin
desborde horizontal en ningún ancho.

## 8. Rendimiento (laboratorio, móvil emulado, CPU 4×, 4G lento)

`MSYS_NO_PATHCONV=1 VITALS_PATHS=/ node scripts/qa/vitals.mjs <base>`, dos medidas por entorno, mismo momento:

| Entorno | LCP | CLS | Transferido |
|---|---|---|---|
| Producción (versión anterior) | 1.936 / 2.216 ms | 0 | 194,3 KB |
| Staging (Road to 10) | 2.380 / 2.112 ms | 0 | 206,5 KB |

Una primera medida de 4,3 s fue la caché fría del primer recorrido; no se repitió.
