# HUMAN_VALIDATION_REQUIRED — lo que solo personas pueden cerrar

Nada de esta lista se simuló ni se dio por hecho. Ninguna dimensión llega a 10/10 sin estas validaciones.
Cada revisión profesional se registra con `npx tsx scripts/reviews/add-review.ts` (quién, rol, alcance, versión, fecha,
veredicto, observaciones) en `content/reviews/register.json`. El esquema rechaza revisores que no sean personas.

## 1. Bloqueantes para lanzar (por orden)

| # | Qué | Quién | Para qué dimensión | Cómo se registra |
|---|---|---|---|---|
| H-1 | Revisión profesional de los ejercicios de las 3 ocupaciones de lanzamiento (Administración, Contabilidad, Ventas): cálculos, realismo, respuestas alternativas defendibles, seguridad | Un profesional en ejercicio por ocupación | F, E | `scope exercises`, ids `<ocupación>:tN` |
| H-2 | Revisión del instrumento air-4 y de la regla de perfiles (situaciones, opciones, deseabilidad social, adaptativas) | Psicometrista o especialista en evaluación educativa | B, J | `scope instrument` + `profiles` |
| H-3 | Revisión de las interpretaciones del informe (docs/INTERPRETATION_AUDIT.md) | Especialista en aprendizaje de adultos u orientación | C, H | `scope interpretations` |
| H-4 | Revisión bilingüe (docs/EDITORIAL_REVIEW.md): un editor nativo de cada idioma | Editor/a es y en | K | `scope translation` |
| H-5 | Prueba de comprensión de 10 segundos (§2) con 10 personas | Fundador | A | Planilla de §2 |
| H-6 | Estudio con 15 adultos (§3), incluida la comparación con alternativas gratuitas (§4) | Fundador + moderador | A–K | Informe con datos crudos |
| H-7 | Alta en proveedor de pagos (Paddle y Polar en paralelo) y entidad legal | Fundador | D | Fuera del repo |
| H-8 | Revisión de precios y planes del explorador antes de cada campaña (3 precios sin confirmar: Make, DeepL, CapCut) | Fundador o revisor | G | `scope tools` |
| H-9 | Revisión de seguridad clínica de `registered-nurse` si se ofrece Enfermería | Enfermero/a | F, H | `scope safety` |

## 2. Prueba de comprensión de 10 segundos (portada)

**Objetivo:** que alguien que no conoce FUTURO identifique qué problema resuelve, qué aprenderá, para quién es, qué
recibe gratis y qué tiene que hacer.
**Participantes:** 10 adultos de 30 a 60 años que trabajan, sin relación con el proyecto; al menos 4 con poco uso de IA.
**Materiales:** captura de la portada en celular (390 px) y en escritorio (1440 px), en el idioma del participante.
**Procedimiento:** mostrar la captura 10 segundos, ocultarla y preguntar, sin ayudar:
1. ¿Qué es esto? ¿Para qué sirve?
2. ¿Para quién está hecho?
3. ¿Qué aprenderías?
4. ¿Qué te dan gratis?
5. ¿Qué harías ahora si te interesara?
6. ¿Es un curso, un chat, un test u otra cosa?
**Criterio de éxito:** ≥ 8 de 10 responden bien 1, 2 y 5; ≥ 7 de 10 responden bien 3 y 4; nadie lo describe como
«test de personalidad». **Registro:** planilla con respuesta literal por pregunta y codificación correcta/parcial/incorrecta
hecha por dos personas por separado. **No** se reemplaza por respuestas de una IA.

## 3. Estudio con 15 adultos (lanzamiento controlado)

**Muestra:** 15 personas que trabajan en Administración, Contabilidad o Ventas (5 por ocupación): 6 que nunca usaron IA,
5 que la usan a veces, 4 que la usan a diario. Edad 30–60. Al menos 5 que usen solo el celular.
**Sesión (60–75 min, remota o presencial, grabación con consentimiento):**
1. Portada → evaluación completa, pensando en voz alta (tiempo y abandonos por bloque).
2. Lectura del informe: «¿qué te dice?, ¿qué te sorprendió?, ¿qué no te creés?» (anotar cada afirmación cuestionada).
3. Práctica gratuita completa con su material, sin ayuda (tiempo, errores, si detecta el error sembrado).
4. Tarea de transferencia: misma habilidad sobre un caso nuevo, sin el material de FUTURO (capacidad de transferencia).
5. Vista del programa: «¿qué harías ahora?» (¿encuentra «Hoy»?).
6. Disposición a pagar: Van Westendorp (4 preguntas) + «¿lo comprarías hoy por USD 14,99?».
**Métricas:** comprensión (preguntas abiertas codificadas), autonomía (pedidos de ayuda), tiempo, calidad del resultado
(rúbrica de 4 criterios por ejercicio, puntuada por un profesional ciego a la condición), errores, transferencia,
satisfacción (1–7), disposición a pagar. **Datos:** sin nombres en el repositorio; códigos P01–P15.

## 4. Comparación con alternativas gratuitas (dentro del estudio)

Con 6 de los 15 participantes, misma tarea profesional en dos condiciones, orden contrabalanceado:
A) FUTURO (práctica gratuita) · B) ChatGPT gratuito con la consigna «enseñame a usar la IA para <tarea>».
Medir: tiempo hasta un resultado utilizable, calidad (rúbrica ciega), errores detectados, confianza declarada y cuál
elegirían. Hipótesis a contrastar (no resultados): con FUTURO se prepara menos y se detectan más errores.
Ver `docs/research/competitive-2026-12-02.md` para la comparación documental.

## 5. Qué NO se afirmará hasta tener estos datos

- Que el instrumento es válido o fiable (solo hay simulaciones de propiedades del motor).
- Que algún ejercicio fue revisado por un profesional.
- Que FUTURO mejora el desempeño laboral o la empleabilidad.
- Cualquier tasa de comprensión, conversión o satisfacción.
