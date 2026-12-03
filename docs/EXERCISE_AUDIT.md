# Auditoría de ejercicios (Pilar 5.4)

Generado con `npx tsx scripts/readiness/audit-exercises.ts` el 2026-12-03. Datos completos: `docs/evidence/exercise-audit.json`. Prueba: `tests/unit/exercise-audit.test.ts` (falla con cualquier error).

Todo el contenido sigue en **borrador** (`editorial_status: draft`): esta auditoría comprueba reglas verificables, no reemplaza la revisión profesional.

## Totales

| Ocupaciones | Ejercicios | Comprobaciones | Errores | Avisos abiertos | Avisos aceptados | Informativos | Revisión profesional | Correcciones hechas |
|---|---|---|---|---|---|---|---|---|
| 24 | 144 | 26449 | 0 | 0 | 7 | 61 | 88 | 8 |

Errores: fallan la prueba. Avisos abiertos: algo que una regla no puede decidir sola y que conviene mirar. Aceptados: avisos revisados y justificados. Informativos: errores sembrados a propósito (en el material o en la respuesta simulada) que el ejemplo o la explicación sí documentan.

## Comprobaciones

| Comprobación | Veces | Errores | Avisos | Aceptados | Informativos |
|---|---|---|---|---|---|
| Cuentas escritas (a + b = c) | 416 | 0 | 0 | 0 | 8 |
| Totales de tablas y listas | 18 | 0 | 0 | 0 | 2 |
| Fechas y días de la semana | 1577 | 0 | 0 | 0 | 20 |
| Monedas y unidades | 144 | 0 | 0 | 0 | 1 |
| «Encuentra el error»: opción, evidencia, cifras | 432 | 0 | 0 | 0 | 0 |
| Paridad es/en | 4852 | 0 | 0 | 3 | 0 |
| Marcadores sin completar | 8552 | 0 | 0 | 2 | 30 |
| Instrucción que regala la solución | 576 | 0 | 0 | 0 | 0 |
| Personas, marcas y normas reales | 8840 | 0 | 0 | 0 | 0 |
| Instrucciones contradictorias | 288 | 0 | 0 | 0 | 0 |
| Largo del material en el celular | 288 | 0 | 0 | 2 | 0 |
| Material rotulado como inventado | 288 | 0 | 0 | 0 | 0 |
| Estado editorial (borrador) | 168 | 0 | 0 | 0 | 0 |
| Materiales descargables (CSV) | 10 | 0 | 0 | 0 | 0 |

## Correcciones hechas (antes → después)

- **administrative-assistant:t3** — Contradicción: «imprime las 60» junto con «retén la carta sin dirección» (hallazgos externos E09/E10).
  - Antes: Paso 5: «Imprime una prueba de 3 cartas y después las 60»; responsabilidad: «revisas varias cartas antes de imprimir las 60».
  - Después: Regla de la oficina en el material: sin dirección o ciudad la carta se retiene y va a una lista; se imprimen solo las 57 que pueden salir y se listan las 3 retenidas (filas 4, 23 y 38).
- **administrative-assistant:t3** — El comportamiento de un campo vacío depende de la aplicación y el ejercicio lo daba por sabido.
  - Antes: «La primera guía de la IA … iba a imprimir “Estimado/a  Rautio” con doble espacio» sin decir en qué aplicación.
  - Después: Ejercicio independiente de la aplicación: el material dice que lo que imprime un campo vacío varía según la aplicación y la versión, y que se mira en la vista previa; la instrucción pide a la IA que diga si no sabe qué hace la aplicación.
- **administrative-assistant:t3** — La actividad hablaba de 60 registros pero el material traía 6 filas.
  - Antes: «Primeras 6 de las 60 filas de clientes».
  - Después: Las 60 filas inventadas en CSV dentro del material (una sola copia para pegar) y como archivo: public/materials/administrative-assistant-t3-clients-{es,en}.csv; 8 filas con campos vacíos.
- **accountant:t1** — Faltaban el estado corregido, la distinción entre resultado bruto, operativo y total, la explicación de cada ajuste, una plantilla y una hoja con controles.
  - Antes: Ejemplo de 3 pasos que terminaba en «Ganancia total … = 101.500, no 93.500».
  - Después: Ejemplo con los 3 ajustes explicados, tabla original → corregido (bruta 151.200, operativa 91.700, total 101.500), variante si el alquiler queda en gastos, puente 93.500 → 101.500, plantilla reutilizable y dos CSV con filas de control (public/materials/accountant-t1-statement-*.csv y -template-*.csv). Lista inventada: «Otros ingresos» va después de la ganancia operativa.
- **registered-nurse:t1** — Regla de seguridad implícita; sin actividad de comprobación; material pensado para escritorio.
  - Antes: Responsabilidad sin regla explícita sobre lo que la IA nunca hace; 4 criterios; instrucción sin pedir respuesta corta.
  - Después: Regla de seguridad explícita en el material y en la responsabilidad (la IA nunca completa, cambia, convierte, borra, interpreta ni sugiere acciones clínicas); la instrucción pide lista corta para el celular y «para el/la enfermero/a a cargo» ante cualquier decisión clínica; comprobación de un minuto en el ejemplo y criterio nuevo de comprobación.
- **office-clerk:t3** — Encontrado por esta auditoría (fiction_label): el material que se pega en el chat no decía que los correos son inventados.
  - Antes: «Email 1 — From: Dana Ruiz. …» / «Correo 1 — De: Dana Ruiz. …»
  - Después: «Three invented emails (practice only):» / «Tres correos inventados (solo práctica):» como primera línea del material.
- **graphic-designer:t6** — Encontrado por esta auditoría (parity): el ejemplo en español no decía el grosor del filete que la IA omitió (en inglés, «0.1 pt»).
  - Antes: «la lista de la IA omitía el filete y daba 151 × 213 mm»
  - Después: «la lista de la IA omitía el filete de 0,1 pt y daba 151 × 213 mm»
- **customer-service-rep:t6** — Encontrado por esta auditoría (parity): en la respuesta simulada en español, la cita de la dirección nueva no incluía el número de calle que sí cita la versión en inglés.
  - Antes: Dirección nueva: Harbor Street 220, unidad de planta baja, portero B («el portero eléctrico dice B»)
  - Después: Dirección nueva: Harbor Street 220, unidad de planta baja, portero B («a Harbor Street 220. Es la unidad de planta baja, el portero eléctrico dice B»)

## Errores (0)

Ninguno.

## Avisos abiertos (0)

Ninguno.

## Avisos aceptados (7)

| Ejercicio | Comprobación | Idioma | Campo | Detalle |
|---|---|---|---|---|
| administrative-assistant:t3 | placeholders | en | practice_data | marcador sin completar «[Title]» — Los marcadores [Tratamiento] [Apellido] son los campos de combinación de la carta: el ejercicio trata de reemplazarlos. |
| administrative-assistant:t3 | mobile | en | practice_data | material largo para el celular: 4492 caracteres, 65 líneas; instrucción completa 5271 caracteres — El ejercicio pide las 60 filas completas (hallazgo externo E10); en el celular se copian de una vez con el botón de copiar. |
| administrative-assistant:t3 | placeholders | es | practice_data | marcador sin completar «[Tratamiento]» — Los marcadores [Tratamiento] [Apellido] son los campos de combinación de la carta: el ejercicio trata de reemplazarlos. |
| administrative-assistant:t3 | mobile | es | practice_data | material largo para el celular: 4666 caracteres, 65 líneas; instrucción completa 5474 caracteres — El ejercicio pide las 60 filas completas (hallazgo externo E10); en el celular se copian de una vez con el botón de copiar. |
| graphic-designer:t1 | parity | both | worked_example | números distintos entre inglés y español: 19 (solo en); 25 (solo es) — Conteo de palabras de la descripción en cada idioma («19 words» / «25 palabras»): la cifra cambia con la traducción. |
| graphic-designer:t1 | parity | both | drill.ai_answer | números distintos entre inglés y español: 19 (solo en); 23 (solo es) — Conteo de palabras de la descripción en cada idioma («19 words» / «25 palabras»): la cifra cambia con la traducción. |
| marketing-specialist:t7 | parity | both | practice_data | números distintos entre inglés y español: 4.2 (solo es) — Error sembrado: una puntuación escrita con otro separador decimal («4.2» frente a «4,1»); el ejercicio es detectarlo. |

## Necesita revisión profesional

Nada de esta lista se da por correcto. Para cada ocupación: realismo del caso, otras respuestas defendibles y corrección clínica, legal, contable o fiscal, además de lo que se indica.

### accountant

- accountant:t1 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- accountant:t2 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.
- accountant:t5 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- accountant:t6 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- accountant:t7 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- accountant:t7 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.
- accountant:t8 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- accountant:t1 · Formato del estado corregido: El estado corregido, la ubicación de «Otros ingresos» y la plantilla usan un formato inventado de práctica; un contador habilitado debe confirmar que no induce a error sobre cómo se presenta un estado real.

### administrative-assistant

- administrative-assistant:t3 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.
- administrative-assistant:t4 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.
- administrative-assistant:t4 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.
- administrative-assistant:t3 · Regla de la oficina inventada: Qué hace cada aplicación con un campo de combinación vacío se dejó a la vista previa a propósito; confirmar con alguien del oficio que la regla (retener sin dirección o ciudad, saludo con nombre y apellido sin tratamiento) es la práctica habitual.
- administrative-assistant:t4 · Fechas MM/DD en el material en español: El error sembrado son formatos de fecha mezclados; en español «03/18/2026» se lee como imposible. Confirmar con un traductor que la consigna se entiende igual.

### bookkeeping-clerk

- bookkeeping-clerk:t7 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.
- bookkeeping-clerk:t8 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.

### claims-adjuster

- claims-adjuster:t1 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- claims-adjuster:t2 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- claims-adjuster:t3 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- claims-adjuster:t3 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.
- claims-adjuster:t5 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- claims-adjuster:t6 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- claims-adjuster:t8 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.

### customer-service-rep

- customer-service-rep:t4 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- customer-service-rep:t7 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.

### executive-assistant

- executive-assistant:t1 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.

### graphic-designer

- graphic-designer:t2 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.
- graphic-designer:t3 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.
- graphic-designer:t3 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.
- graphic-designer:t1 · Separador decimal en la versión en español: La lista de precios en español usa punto decimal («4.20») como formato de la casa y el error sembrado es «3,10», que es el formato correcto en español. Un traductor debería decidir si se invierte en la versión en español.

### hr-specialist

- hr-specialist:t1 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- hr-specialist:t1 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.
- hr-specialist:t2 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- hr-specialist:t3 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- hr-specialist:t4 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- hr-specialist:t7 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- hr-specialist:t8 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.

### it-support

- it-support:t3 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.
- it-support:t4 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.

### logistician

- logistician:t3 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.
- logistician:t5 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.

### maintenance-worker

- maintenance-worker:t6 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- maintenance-worker:t6 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.
- maintenance-worker:t7 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.

### marketing-specialist

- marketing-specialist:t5 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.
- marketing-specialist:t5 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.
- marketing-specialist:t7 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.

### medical-secretary

- medical-secretary:t2 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- medical-secretary:t2 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.
- medical-secretary:t3 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- medical-secretary:t5 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- medical-secretary:t6 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- medical-secretary:t7 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- medical-secretary:t7 · Fechas MM/DD en el material en español: La columna declara MM/DD/AAAA y el error sembrado es una fecha en DD/MM; para lectores en español conviene confirmarlo con un traductor.

### office-clerk

- office-clerk:t3 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.
- office-clerk:t4 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.

### office-supervisor

- office-supervisor:t4 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.
- office-supervisor:t7 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- office-supervisor:t8 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.

### operations-manager

- operations-manager:t5 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- operations-manager:t5 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.
- operations-manager:t5 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.

### paralegal

- paralegal:t1 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- paralegal:t2 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- paralegal:t3 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- paralegal:t4 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- paralegal:t4 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.
- paralegal:t6 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.

### project-manager

- project-manager:t7 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.
- project-manager:t8 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.

### purchasing-agent

- purchasing-agent:t5 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.
- purchasing-agent:t5 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.

### real-estate-agent

- real-estate-agent:t2 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- real-estate-agent:t4 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- real-estate-agent:t5 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- real-estate-agent:t6 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.

### registered-nurse

- registered-nurse:t1 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- registered-nurse:t3 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- registered-nurse:t4 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- registered-nurse:t6 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.
- registered-nurse:t1 · Regla de seguridad: Confirmar con enfermería que la regla (solo señalar, nunca completar ni interpretar) y la frase «para el/la enfermero/a a cargo» son adecuadas para la práctica.

### sales-rep

- sales-rep:t8 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.

### secondary-teacher

- secondary-teacher:t4 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.
- secondary-teacher:t5 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.
- secondary-teacher:t6 · Tarea de alto impacto: Salud, legal, finanzas de terceros o seguridad: la regla inventada, el ejemplo y la respuesta correcta necesitan a alguien del oficio.

### training-specialist

- training-specialist:t3 · Respuesta discutible: Los redactores marcaron «Encuentra el error» como discutible (PRODUCT_EXCELLENCE_5 §6): puede haber otra opción defendible.
- training-specialist:t3 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.
- training-specialist:t6 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.
- training-specialist:t8 · Dificultad 3: Error sutil: confirmar que la opción correcta es la única defendible y que las incorrectas no lo son.

## Lo que no se pudo comprobar automáticamente

- Realismo profesional de cada caso, cifras plausibles para el oficio y si la respuesta «correcta» es la única defendible: requiere a alguien del oficio.
- Corrección clínica, legal, contable, fiscal o de seguridad laboral: el contenido usa reglas inventadas y no se contrasta con normas reales.
- Cuentas escritas en palabras («tres de cada cinco») o repartidas en varias oraciones sin «=»: solo se recalculan expresiones con «=» y totales de tablas con «|» o listas con «·».
- Tablas en formatos libres (sin «|» ni «·») y totales que no se llaman «Total»: no se suman.
- Fechas sin año: el día de la semana se contrasta con los años 2024–2030; si ninguno cuadra es un error, si alguno cuadra no se sabe cuál quiso el autor.
- Fechas numéricas sin año (3/11): no se interpretan como fecha salvo para la paridad es/en (pueden ser puntajes o proporciones).
- Personas y marcas reales: se buscan contra una lista fija; un nombre real que no esté en la lista no se detecta.
- Contradicciones: solo los pares de patrones conocidos (imprimir/enviar todo frente a retener; hacer frente a «no hagas» con los mismos verbos de edición). Una contradicción redactada de otra forma no se detecta.
- Traducción: la paridad compara cantidades de pasos, opciones, criterios, números y fechas; no juzga si la traducción es fiel o natural.

Hallazgos informativos (errores sembrados documentados y similares): 61, listados en el JSON.
