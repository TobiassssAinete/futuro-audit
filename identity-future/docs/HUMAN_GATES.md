# HUMAN_GATES — lo que no se cierra con código (spec 07 §3 y spec 06 §1)

Estado al 04/12/2026: **todos pendientes**. Ningún contenido está marcado como revisado; nada de esto se simuló.

| Gate | Responsable | Qué hay preparado | Qué falta (evidencia exigida) |
|---|---|---|---|
| H01 | Profesional por ocupación (administración primero; luego contabilidad y ventas) | 48 laboratorios con material, respuesta, evidencia y lección; los de administración (`lab-adm-*`) y el caso R03/R04 | Registro real de revisión con nombre, fecha y versión en `content/reviews/register.json` |
| H02 | Especialista en evaluación y aprendizaje adulto | `QUESTION_MAP.md`, air-6, reglas de profiles-2, protocolo test-retest abajo | Revisión de ítems, opciones (equilibrio de S01–S04 antes de puntuarlas), limitaciones y protocolo |
| H03 | Editor nativo ES y EN | Todo el texto nuevo en `src/i18n/messages/identity.ts` y los 3 laboratorios nuevos | Correcciones y visto bueno por idioma |
| H04 | Participantes reales con consentimiento | Protocolos abajo (10 s, beta de 15, test-retest) | Resultados reales; ninguno inventado |
| H05 | Fundador + proveedor de pagos | Cobro por SKU, upgrade, reembolso y conciliación probados en sandbox (`TEST_MATRIX.md` T19–T29) | Alta de vendedor aprobada (Paddle u otro MoR), política de acceso y reembolso escrita (incluida la del reembolso de Pro con upgrade vigente, ID-05), impuestos, prueba de conciliación real |
| H06 | Fundador | — | Autorización explícita y separada para: desplegar esta rama en producción, abrir pagos, presupuesto de adquisición |

## Protocolo de la prueba de 10 segundos (10 adultos)
Mostrar la portada 10 s en el dispositivo de la persona. Preguntar, sin sugerir: ¿qué es?, ¿para quién?, ¿qué es
gratis?, ¿qué se paga y cuánto?, ¿qué harías ahora? Criterio previo: ≥ 7 de 10 dicen que es gratis empezar y que hay
algo pago con precio; ≥ 7 de 10 identifican la acción principal. Registrar respuestas literales.

## Beta cualitativa (15 adultos, incluidos 5 sin profesión definida)
Recorrido completo sin ayuda en su dispositivo: aviso → test → resultado → primera práctica → oferta. Medir
duración real del test, abandono por pantalla, si entienden qué es gratis y qué pagarían, utilidad percibida de la
práctica (escala 1–5 + por qué), y si eligen Pro, Future o seguir gratis (sin cobro). 15 personas no validan
estadísticamente nada: es señal cualitativa.

## Test-retest (separado)
Mismas personas, 10–14 días después, mismo idioma y recorrido. Comparar estado del perfil (claro/mixto/abierto),
principal, primera oportunidad y unidades del camino. Reportar acuerdo, sin umbral inventado; decidir umbral con H02.

## Comparación con ChatGPT gratis (spec 05 §8)
Misma tarea (el caso R03/R04 o el de los tres espacios), mismo tiempo, misma herramienta. Grupo A con FUTURO, grupo B
con un chat gratuito y la consigna «armá tu propio plan». Medir: si detectan los dos errores, tiempo de preparación
y qué se llevan. Sin esto no se puede afirmar que FUTURO aporte más que el chat gratuito.
