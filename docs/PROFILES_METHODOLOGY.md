# FUTURO AI Profiles — metodología

Fecha: 02/12/2026 · Instrumento `air-3` · Código: `src/domain/readiness/profiles.ts` · Pruebas: `tests/unit/profiles.test.ts`
· Simulación: `scripts/methodology/profiles-sim.ts`.

**Estado: hipótesis educativa en borrador. Sin revisión de especialistas y sin validación con personas.**

## 1. Qué es un perfil y qué no

Un perfil describe **por dónde tiende a empezar una persona cuando resuelve algo en su trabajo**. Sirve para una sola
cosa: elegir qué ejemplos y qué posibilidades de IA mostrarle primero.

| Es | No es |
|---|---|
| Estilo de trabajo declarado en ocho situaciones | Un tipo de personalidad ni un rasgo psicológico validado |
| Una descripción inicial que puede cambiar | Un diagnóstico, un puntaje o un percentil |
| Independiente del nivel técnico | Conocimiento de tecnología, experiencia con IA o habilidad demostrada |

Esas otras tres cosas existen en el producto, separadas a propósito: niveles por habilidad (`skills`), «tu relación
actual con la IA» (`reading.profile`) y las actividades resueltas. Una prueba verifica que un principiante y un experto
con las mismas ocho respuestas obtienen el mismo perfil.

## 2. Los ocho perfiles

Analista (empieza por la evidencia) · Constructor (entiende haciendo funcionar) · Creador (busca la versión que no
existía) · Optimizador (ve el paso que sobra) · Conector (trabaja a través de las personas) · Estratega (pregunta hacia
dónde va) · Especialista (va a fondo) · Explorador (aprende yendo a ver).

Los ocho nombres vienen del pedido del fundador. No salen de un análisis factorial ni de una taxonomía publicada: son
una partición razonable de estilos de trabajo, **no demostrada**. Es posible que dos se superpongan (Analista y
Especialista; Constructor y Explorador) o que falte alguno; eso solo se sabe con datos de personas reales.

## 3. El instrumento

Ocho preguntas situacionales (bloque `style`, justo después del contexto). Cada una describe una situación de trabajo
y ofrece cuatro respuestas naturales, de largo parecido y todas deseables, más «No sé».

**Diseño equilibrado:** cada perfil aparece exactamente en 4 de las 8 preguntas, y nunca dos veces en la misma.
Ningún perfil tiene más oportunidades de sumar.

| Pregunta | Perfiles que ofrece |
|---|---|
| `ws_problem` — llega un problema que nadie sabe resolver | Analista · Constructor · Conector · Estratega |
| `ws_afternoon` — una tarde libre para mejorar algo | Creador · Optimizador · Especialista · Explorador |
| `ws_explain` — explicar algo complicado | Analista · Creador · Conector · Especialista |
| `ws_tool` — te dan una herramienta nueva | Constructor · Optimizador · Estratega · Explorador |
| `ws_enjoy` — qué disfrutaste de un proyecto | Analista · Explorador · Creador · Estratega |
| `ws_team` — por qué te buscan en un equipo | Constructor · Conector · Optimizador · Especialista |
| `ws_setback` — algo no salió como esperabas | Analista · Constructor · Creador · Optimizador |
| `ws_add` — qué sumarías a tu trabajo | Conector · Estratega · Especialista · Explorador |

No se pregunta edad ni género. No hay ítems de personalidad genéricos («soy una persona ordenada»).

## 4. El motor (matriz y reglas)

- **Ponderación:** cada respuesta vale 1 punto para un perfil. «No sé» no suma a ninguno.
- **Perfil abierto:** con menos de 5 situaciones respondidas no se nombra ningún perfil, y se dice.
- **Principal:** el de más puntos.
- **Secundario:** el segundo, solo si tiene al menos 2 puntos y al menos la mitad que el principal.
- **Mezcla:** si los dos primeros empatan y nada los separa, se presentan los dos con el mismo peso.
- **Desempate:** una fortaleza declarada «seguido» o más que apunta en la misma dirección (detectar errores → Analista,
  resolver en el momento → Constructor, organizar el trabajo → Optimizador, explicar y convencer → Conector, entender
  el contexto → Estratega, aprender herramientas → Explorador). Solo ordena empates: nunca agrega puntos, porque
  Creador y Especialista no tienen fortaleza equivalente y sumar los perjudicaría. Si se usó, la pantalla lo dice.
- **Último criterio:** una clave derivada de todas las respuestas (neutral respecto del orden de las preguntas).

**Trazabilidad:** el resultado guarda las respuestas que sostienen el perfil principal y el secundario, con las
palabras de la persona, y la pantalla las muestra («Por qué este perfil: 4 de tus 8 respuestas») junto con hacia dónde
apuntó cada una de las ocho.

## 5. Sesgos considerados

| Sesgo | Estado |
|---|---|
| Orden de las preguntas | **Encontrado y corregido.** El primer desempate usaba el orden de aparición y favorecía a los perfiles de la primera pregunta (15 % contra 10 %). Ahora es neutral (12,2–12,7 %). |
| Orden de las opciones dentro de cada pregunta | **Atenuado.** Las cuatro respuestas rotan por sesión y por pregunta (estable para la misma persona); «No sé» queda siempre última. Quien elige la primera sin leer ya no favorece siempre a los mismos perfiles. Sin JavaScript también rota (lo hace el servidor). |
| Deseabilidad | Atenuado por redacción (todas las opciones son elogiables). No medido. |
| Idioma | Las dos versiones las escribió el mismo autor; el matiz puede diferir. Sin revisión nativa (H-13). |
| Ocupación | Las situaciones son de oficina en su mayoría («una herramienta nueva», «un proyecto»). En oficios manuales o de cuidado pueden sonar ajenas. No medido. |
| Alfabetización tecnológica | Ninguna pregunta exige saber de tecnología; `ws_tool` supone haber recibido alguna herramienta nueva. |
| Estilo de respuesta | Quien elige siempre «No sé» queda con perfil abierto en vez de recibir uno al azar. |

## 6. Simulación (reproducible: `npx tsx scripts/methodology/profiles-sim.ts`, N = 20 000 por escenario)

| Escenario | Reparto del principal | Claro / mezcla / abierto | Al cambiar una respuesta |
|---|---|---|---|
| Respuestas al azar (nadie responde así) | 12,2 % – 12,7 % por perfil | 46,7 % / 53,3 % / 0 % | mismo principal 52,7 %; sigue entre los dos primeros 77,2 % |
| Azar con 20 % de «No sé» | 11,3 % – 12,1 % | 59,2 % / 35,2 % / 5,6 % | 54,2 %; 74,5 % |
| Preferencia marcada (elige su perfil el 70 % de las veces) | 12,4 % – 12,7 % | 80,3 % / 19,7 % / 0 % | 76,1 %; 91,4 % |

Lectura honesta: el diseño está equilibrado, pero **ocho preguntas son pocas**. Con una preferencia real, una de cada
cuatro personas cambiaría de perfil principal al cambiar una sola respuesta, y una de cada cinco recibe una mezcla.
Por eso la pantalla muestra el secundario, las mezclas y la frase «léelo como una descripción inicial, no como un
veredicto». La simulación mide el mecanismo, no a las personas: no dice nada sobre validez.

## 7. Lo que necesita revisión humana

1. **Especialista en psicometría u orientación:** si ocho estilos son la partición correcta, redacción de las 32
   opciones, y si conviene pasar a 12 situaciones (cada perfil 6 veces) para ganar estabilidad.
2. **Datos reales:** distribución de perfiles, proporción de mezclas, test-retest a dos semanas, si la gente se
   reconoce en su perfil («identificación») y si el perfil cambia qué posibilidades prueba.
3. **Revisión por ocupación:** que las situaciones se entiendan en enfermería, mantenimiento, docencia.
4. **Revisión de idioma** de las dos versiones.
5. **Los textos de cada perfil** (fortalezas que «suele traer», qué puede hacer la IA, «para tener presente»): los
   escribió un modelo, son afirmaciones generales sin fuente y están rotulados como tendencias, no como hechos.

No se afirma en ningún lugar del producto que los perfiles estén validados.

## 8. Qué cambia el perfil en el producto (02/12/2026)

1. Qué posibilidades de IA se marcan y se muestran primero en el explorador y en el espacio personal.
2. «Tus herramientas» dentro del programa.
3. **El plan de 4 semanas:** una actividad de exploración por el perfil principal y otra por el secundario
   (`kind: 'explore'`, tomadas del catálogo; la pantalla dice para qué perfil se eligió). Con perfil abierto no se
   agrega ninguna: no se inventa un perfil para llenar el plan.

No cambia: qué tareas se practican, en qué nivel, ni ninguna recomendación de seguridad. Eso sigue dependiendo de la
ocupación, las tareas declaradas, las habilidades, los permisos, el tiempo y el dispositivo.
