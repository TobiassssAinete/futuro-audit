# ECONOMICS — economía unitaria (ejemplos, no pronóstico)

Fórmula de la spec 06 §4, calculada con `package/qa/economics.py` (sin dependencias). **Ninguna tasa es un dato**:
no hay visitantes, compras ni CPC reales. Los valores por defecto son brutos (sin comisiones, impuestos, reembolsos
ni soporte). Un comprador Pro que amplía paga USD 14,99 en total, no 19,98: el script ya lo modela así.

| Escenario (N = 1.000 visitantes) | Pro | Future directo | Upgrades | Ingreso | Publicidad | Contribución |
|---|---:|---:|---:|---:|---:|---:|
| Ejemplo del paquete: CPC 0,25; 4 % Pro, 2 % Future, 20 % amplía; brutos | 40 | 20 | 8 | 579,40 | 250,00 | 329,40 |
| Control (solo programa): CPC 0,25; 2 %; bruto | 0 | 20 | 0 | 299,80 | 250,00 | 49,80 |
| Control en equilibrio: CPC 0,30; 2,3 %; neto 13 | 0 | 23 | 0 | 299,00 | 300,00 | −1,00 |
| Dos ofertas con netos supuestos (−12 % aprox.): CPC 0,30; 3 % Pro, 1,5 % Future, 20 % amplía | 30 | 15 | 6 | 379,80 | 300,00 | 79,80 |

Lectura honesta: con oferta única el equilibrio está cerca de 0,30 / 13 ≈ 2,3 % de conversión por visitante, una
tasa que nadie midió todavía. Que la variante de dos ofertas «gane» en la tabla depende solo de las tasas supuestas.
Antes de comprar tráfico: verificar comisiones reales del proveedor (H05), definir el tamaño mínimo de muestra con una
diferencia económicamente relevante, y si el presupuesto no alcanza para un A/B concluyente, hacer un piloto de
viabilidad con una sola oferta (spec 06 §2).

Costo variable por sesión: USD 0 en API de IA (los laboratorios se corrigen sin IA; no hay llamadas pagas por sesión).
Infraestructura: Workers + D1 en el plan actual. Soporte: no medido (medir horas reales en la beta).
