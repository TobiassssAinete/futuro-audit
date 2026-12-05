# PRICING — precios, cotizaciones y ampliaciones

## Productos (hipótesis comerciales; venta apagada en todos los entornos)
| Producto | SKU | Control | Variantes preparadas (precio en `price_versions`) | Experimento |
|---|---|---|---|---|
| Informe completo de exposición y preparación | `identity_pro` | USD 4,99 | USD 7,99 (`p0799`), USD 9,99 (`p0999`) | `report_price`, `report_price_999` |
| Programa AI Future | `ai_future` | USD 14,99 | USD 19,99 (`p1999`) | `program_price` |
| Ampliación informe → programa | `ai_future_upgrade` | precio del programa − lo pagado por el informe | — | — |

Mercados con precio: `us` e `intl` (USD). Sin precio en el mercado (p. ej. Argentina): no se muestra un precio cobrable
y no hay checkout; el aviso dice que el informe no está disponible en ese país (R11).

## Cómo se experimenta sin tocar código
- Activar UN experimento por variable de entorno: `EXPERIMENTS_ACTIVE=report_price` (o `report_price_999`, o
  `program_price`; si hay dos de precio activos, ninguno se usa: falla cerrada a control) y/o `paywall_preview`.
- La asignación es estable por visitante (cookie propia) y se FIJA en la sesión al empezar (`sessions.price_cohort`,
  `sessions.paywall_variant`): el precio que vio en el aviso es el que se cotiza y se cobra.
- Precios nuevos = filas nuevas en `price_versions` (inmutables por trigger). Fuera de producción, `?precio=p0799` y
  `?paywall=B` fijan la cohorte para QA y auditoría; en producción se ignoran.

## Cotización inmutable (tabla `quotes`, migración 0008)
Al mostrar una oferta, el servidor arma una cotización: SKU, mercado, moneda, versión de precio, cohorte, precio de
lista, crédito y total (`amount = list − credit`, verificado por CHECK). El checkout solo acepta una cotización vigente
(2 h) de la misma sesión y resultado y vuelve a validarla: si cambió el nivel de acceso o el crédito (otra compra,
un reembolso), la rechaza (`quote_stale`) y se vuelve a cotizar. El cliente nunca envía importes.

## Ampliación con crédito real (R10)
Crédito = importe efectivamente pagado por una compra del informe del mismo resultado, **vigente** (no reembolsada ni
revocada), en la misma moneda y mercado. Ejemplos probados: 1499 − 499 = 1000; 1499 − 799 = 700. Sin crédito elegible
no se cotiza una ampliación (ni se inventa un 10 por defecto). Pedir el programa con el informe ya comprado produce una
ampliación, nunca un segundo cobro del informe. Una sola orden abierta por resultado (índice único).

## Orden de la oferta (report-first, air-7)
Antes del informe solo se vende el informe. El programa se ofrece después de entregar el informe, dentro del informe
(ampliación). Para air-6 y anteriores siguen las ofertas de Identity & Future.

## Economía (simulador del paquete, `package/economics.py`; supuestos, no datos)
Con los supuestos por defecto del paquete (CPC 0,25, conversión 5 %, 5 % + 0,50 de comisión, 5 % de devoluciones):
contribución por visita 0,026 (4,99), 0,134 (7,99), 0,206 (9,99), 0,391 (14,99). Con conversión 2 % y CPC 0,30, todas
dan negativo. No hay ninguna conversión medida: estos números solo dicen que a 4,99 el margen por compra es muy chico y
que el resultado depende de una tasa que todavía no conocemos.
