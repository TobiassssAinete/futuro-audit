# AUDIT_BASELINE — estado inicial de Road to 10

Fecha: 02/12/2026 (noche) · Rama de partida `ai-readiness` @ `0e8150f` · Producto auditado por la auditoría externa: `9bccc1b`
(entre `9bccc1b` y `0e8150f` solo cambió el portal de auditoría: el producto es el mismo).
Rama de trabajo: `road-to-10`. Producción: `b9f5d928` (sin tocar). Staging: `29721a3b` al inicio.

## 1. Auditoría externa de referencia (portal `TobiassssAinete/futuro-audit`)

| Dimensión | Nota |
|---|---:|
| A. Propuesta de valor | 7 |
| B. Test y perfiles | 4 |
| C. Informe gratuito | 7 |
| D. Oferta comercial | 6 |
| E. Programa pago | 6 |
| F. Ejercicios | 7 |
| G. Explorador | 6 |
| H. Honestidad | 7 |
| I. Diseño y experiencia | 6 |
| J. Método y arquitectura | 4 |
| K. Redacción ES/EN | 5 |
| **Promedio** | **5,9** |

## 2. Pruebas al inicio

| Suite | Resultado | Cómo |
|---|---|---|
| Lint | 0 problemas | `npm run lint` |
| Tipos | 0 errores | `npm run typecheck` |
| Unitarias + integración + seguridad | 355/355 | `npm test` (salida en `%TEMP%/futuro-baseline-tests.txt`) |
| E2E | 36/36 (último registro, 01/12) | `npx playwright test` en tandas |

## 3. Reproducción de los hallazgos sobre el código actual

Script: `scripts/road-to-10/reproduce.ts` (personas de ejemplo de `samples.ts`, español).

| ID | Hallazgo | ¿Se reproduce? | Evidencia |
|---|---|---|---|
| E01 | Práctica contable antes del fundamento de verificación | **Sí** | Analista (contadora): `w1-b exercise:accountant:t2` antes de `w1-c foundation:verify` |
| E02 | Práctica de enfermería antes de verificar | **Sí** | Conector (enfermera): `w2-a exercise:registered-nurse:t4` antes de `w3-a verify` |
| E03 | Primera sesión guiada ausente del calendario de una principiante | **Sí** | Enfermera `ai_use=never`: `first_session` no aparece en ningún paso |
| E04 | Exceso temporal en contabilidad (60 min/semana) | **Sí, exacto** | 70 / 70 / 55 / 65 = 260 de 240 |
| E05 | Exceso en enfermería (15 min/semana) | **Sí, exacto** | 15 / 20 / 20 / 10 = 65 de 60; «divídelo en dos» sin descontar |
| E06 | «Sabes pedir, pero empiezas de cero cada vez» | Sí | `reading.ts:232` |
| E07 | Comparativas sin evidencia en perfiles | Sí | `profiles.ts:142` «You are one of the few who can tell when it is wrong» |
| E08 | Actividades de perfil omitidas sin explicación | Sí | `buildPlanV2`: el llenado semanal descartaba actividades sin decirlo (no había lista de diferidas) |
| E09 | Imprimir 60 cartas vs retener la incompleta | Sí | `administrative-assistant:t3` |
| E10 | Campos vacíos dependen de una aplicación no especificada | Sí | `administrative-assistant:t3` |
| E11 | Demostraciones que describen en vez de mostrar | Sí | `possibilities/part-*.json`: «Ilustración simulada: una respuesta de cuatro o cinco frases…» |
| E12 | Inconsistencias regionales del español | Sí | mezcla de términos regionales en mensajes (ver EDITORIAL_REVIEW.md) |
| E13 | Inglés artificial | Sí | «Your reading», «Your field», «What’s your AI adaptation profile?» |

### Perfiles (B, J)

La auditoría informa 46,7 % de perfiles claros con respuestas al azar y 23,9 % de cambio de perfil con una respuesta
(escenario de preferencia marcada). **Se reproducen exactas** con `scripts/methodology/profiles-sim.ts` (el script del
repositorio que usó la auditoría; ver EVIDENCE §3). Además, nuestra simulación (`scripts/road-to-10/profile-sim.ts`, semilla 20261202, 20.000
casos por escenario, 10 % de «No sé») no usa el mismo modelo de respuesta que la auditoría, así que las cifras exactas
difieren, pero confirma el defecto con más fuerza: el motor vigente nombra un perfil (claro o mezcla) en el **99,6 %** de
las respuestas al azar (73,3 % claro), y en el escenario marcado **53,8 %** de los perfiles claros pasan a OTRO perfil
claro con algún cambio de una sola respuesta (20.000 casos por escenario). Datos: `docs/evidence/profile-sim-air3.json`.

Causas raíz encontradas:
- Ninguna regla de suficiencia: con 8 preguntas, el que más suma gana aunque sume 2.
- Desempates con fortalezas declaradas (otra dimensión) y, como último recurso, una clave determinista: un empate
  se convertía en un perfil «claro».
- Ítems que miden reputación («¿por qué te suelen buscar?»), aspiración («si pudieras sumar una cosa…»), situaciones
  hipotéticas («una tarde libre») y una opción socialmente deseable («lo explico con precisión»).
- No existía ninguna observación de habilidad demostrada en el test (el único desafío estaba en el ejercicio y no se guardaba).

## 4. Recorrido, dispositivos e idiomas

Revisado con las herramientas existentes (`scripts/qa/personas.mjs`, `shot.mjs`, capturas del portal). Observaciones:
- Portada a 390 px: la demostración queda debajo de un bloque largo de texto (titular + frase emocional + bajada + precio).
- Programa a 390 px: la primera acción destacada es «Imprimir o guardar como PDF».
- El programa es un documento largo; no hay «qué hago ahora».

## 5. Restricciones verificadas al inicio

`CHECKOUT_ENABLED="false"` en los tres entornos (`wrangler.toml`), exigido por `release-check --ci`. Producción con 0
fichas verificadas. `/orientacion` (vocacional) separado.
