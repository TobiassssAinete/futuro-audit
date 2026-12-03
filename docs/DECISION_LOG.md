# DECISION_LOG — Road to 10

Cada decisión: contexto, alternativas, elección y por qué. Fechas 02–03/12/2026.

## D-01 · Planificador nuevo en lugar de ajustar el llenado semanal
**Contexto:** E01–E05 venían del mismo lugar: una cola fija llenada semana a semana con 17 % de tolerancia.
**Alternativas:** (a) reordenar la cola y bajar la tolerancia; (b) planificador con dependencias explícitas y presupuesto estricto.
**Elección:** (b) `planner.ts` (plan-3). Cada actividad declara qué requiere, qué deja listo, si se divide y en qué
dispositivos se hace. Ninguna semana supera lo declarado; dividir solo lo que no entra en ninguna semana; continuación en
semanas 5–12; diferidos con motivo. **Por qué:** (a) seguiría rompiéndose con combinaciones no vistas; (b) se puede
probar con invariantes sobre 600 combinaciones.

## D-02 · Verificar es prerrequisito de toda práctica, aunque la persona diga que ya verifica
**Contexto:** el producto declara «comprobar va antes de cualquier práctica con tareas», pero el motor lo salteaba si la
persona se autocalificaba alta. **Elección:** solo lo demostrado (las tres actividades de comprobar del test, correctas)
evita el fundamento; lo declarado no. Instrucciones y rutinas sí aceptan lo declarado: no son seguridad.
**Costo:** 20 minutos más para quien se autocalifica alto y no lo demuestra.

## D-03 · Lo gratis va en el calendario
Revierte la decisión del 01/12 («el plan no repite lo gratis»). La primera sesión guiada y el primer ejercicio son parte
del recorrido y ocupan tiempo real: se agendan una vez, marcados «Ya abierto gratis». Resuelve E03.

## D-04 · Regla de suficiencia de evidencia para perfiles (profiles-2)
**Alternativas:** ajustar porcentajes hasta que la simulación salga bien (prohibido por la directiva); umbral de
evidencia; modelo probabilístico. **Elección:** umbral explicable: claro con ≥ 3 apariciones y 2 de ventaja en 8
situaciones; si no, 4 situaciones adaptativas y claro con ≥ 4 y 2 de ventaja; mezcla si dos estilos cumplen; si no,
perfil abierto con tendencias. **Por qué:** cambiar una respuesta mueve la diferencia como máximo 2 puntos, así que,
dentro del mismo conjunto de preguntas, un perfil claro no puede pasar a OTRO perfil claro; sí puede ocurrir cuando el
cambio cruza el umbral y suma las adaptativas: medido en 3,9 % de los perfiles claros (antes 53,8 %). Es explicable en una
frase a la persona. **Costo medido:** con preferencia marcada, 26 % queda abierto (antes 0,5 %). Preferimos decir
«abierto» antes que inventar.

## D-04b · El umbral principal también exige 5 respuestas (03/12)
La matriz de personas encontró que 4 respuestas iguales y 4 «No sé» pasaban el umbral (no se pedían las adaptativas) y
después quedaban abiertas por tener menos de 5 respuestas. Ahora el umbral exige 5 respuestas: si no, se ofrecen las
adaptativas. Mismo cambio en el navegador. Prueba en `profiles2.test.ts`.

## D-14 · Perfil abierto: el explorador ordena por tendencias, dicho como tendencia
Antes no marcaba nada y ofrecía «hacer el test» a quien ya lo había hecho.

## D-05 · Las fortalezas declaradas dejan de desempatar perfiles
Son otra dimensión (Dimensión B/D, autopercepción). Mezclarlas violaba la separación pedida en el Pilar 2.

## D-06 · Situaciones adaptativas con regla calculada `$profile`
Se reutiliza `skip_if` con un ítem calculado en servidor (`isSkipped`) y en el navegador (misma regla en
`src/client/readiness.ts`). Sin JavaScript se ven las cuatro, pero solo son obligatorias si hacen falta.

## D-07 · Habilidades demostradas con actividades de opción única y respuesta correcta
Seis actividades (dato inventado, cuenta, privacidad, afirmación sin fuente, instrucción, decisión humana) de un intento.
«No sé» = sin observar, no error. Solo la verificación se puede dar por demostrada, y solo con tres de tres. Privacidad
nunca se da por demostrada (va primero para todos). Cada observación muestra su límite.

## D-08 · Versión nueva del instrumento (air-4) en lugar de editar air-3
`registerInstrument` fija cada versión por hash; editar air-3 rompería sesiones abiertas. air-3 conserva su regla
(profiles-1) para compatibilidad.

## D-09 · Portada: «Aprende a usar la IA en tu propio trabajo»
La pregunta «¿Cuál es tu perfil de adaptación a la IA?» prometía medir adaptación y el instrumento mide preferencias de
trabajo. El perfil pasa a llamarse «Tu forma de trabajar». La portada dice qué es, para quién, qué es gratis y qué sigue.

## D-10 · Programa: «Hoy» arriba, PDF como acción secundaria
La primera acción pasa a ser la siguiente actividad no marcada (con tiempo, por qué y qué consigue). El PDF queda como
botón discreto.

## D-11 · Documentos de esta directiva en `docs/road-to-10/`
Para no sobrescribir `docs/EVIDENCE.md` y `docs/MASTER_BACKLOG.md` de la directiva 3.0, que siguen siendo historia útil.

## D-12 · Contenido simulado siempre rotulado
Los ejemplos del explorador dicen «Ejemplo preparado por FUTURO» y nunca se presentan como respuesta de IA en vivo. Las
fuentes de los ejemplos de investigación son inventadas, marcadas como tales y sin enlaces.

## D-13 · Ocupaciones de lanzamiento: Administración, Contabilidad y Ventas, con un cambio propuesto
Ver ROAD_TO_10_MASTER.md §8. Se mantienen las tres propuestas y se suma Atención al cliente como reserva.
