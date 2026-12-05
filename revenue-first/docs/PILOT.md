# PILOT — plan para conseguir y evaluar los primeros compradores (preparado, NO lanzado)

Requisitos previos: los 6 bloqueos de `GO_NO_GO.md`. Sin anuncios ni gasto sin autorización explícita.

## 1. Un mercado, un producto, un precio
- Mercado: EE.UU. en inglés (precios USD cargados; mayor tráfico de búsqueda sobre «AI and my job»). Alternativa:
  hispanohablantes con precio en USD si el proveedor y la revisión nativa lo permiten.
- Producto: informe completo a USD 4,99 (control) con paywall A. Sin A/B hasta tener una línea base (el paquete lo
  pide: piloto de viabilidad antes de experimentos).
- El programa (USD 14,99 total, ampliación por la diferencia) se ofrece solo dentro del informe entregado.

## 2. Tráfico (de menor a mayor costo)
1. Orgánico y propio: enlace directo a `/en/assessment` en comunidades de trabajo administrativo y de oficina, sin
   mensajes de miedo; tarjeta compartible (opt-in) cuando exista.
2. Pago, solo con presupuesto aprobado: una campaña chica con los tres ángulos honestos del paquete («¿Qué tareas de tu
   trabajo puede transformar la IA?»…), mostrando el mini test y el precio. Sin audiencias por respuestas; sin pixel
   con datos del test.

## 3. Qué medir (ya instrumentado; panel `/admin/rentabilidad`)
Visitantes únicos → inicio → abandono por pregunta → terminado → oferta vista → interés/checkout → compradores únicos
→ entregado → ampliaciones → reembolsos y contracargos → comisiones → publicidad → **contribución neta por visitante**.
Cargar el gasto diario en `ad_spend` y las comisiones reales en `order_costs` cuando el proveedor las informe.

## 4. Cómo evaluar a los primeros 20 compradores (con consentimiento)
- A los 7 días: ¿abrió el informe?, ¿lo guardó como PDF?, ¿amplió?, ¿pidió reembolso y por qué?
- Entrevista opcional de 15 minutos a 5–8 compradores: qué esperaban, qué encontraron, qué cambiarían, si lo
  recomendarían. Registrar minutos de soporte por comprador.

## 5. Reglas de corte (propuestas; calibrar con datos)
- Detener la venta ante: error de entrega, precio distinto al cobrado, acceso ajeno, doble cobro, compuerta abierta
  sin aprobación, informe insuficiente vendido.
- Pausar el tráfico pago si la contribución por visitante es claramente negativa con una muestra y ventana definidas
  antes de empezar. 20 compras sirven para aprender, no para declarar un ganador.
- Siguiente experimento (solo después): 4,99 vs 7,99 con asignación estable y tamaño de muestra calculado sobre la
  conversión observada.
