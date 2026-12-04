# RELEASE_CHECKLIST — Identity & Future

## Staging (autorizado por el paquete: «Local/staging autorizado»)
1. `npm run ci` en verde.
2. Marcador de D1 de staging anotado; `npx --no-install wrangler d1 migrations apply futuro-staging --remote --env staging`
   (0007 aditiva; reversa en `scripts/db/rollback/0007_identity_offers.down.sql`).
3. `npx --no-install wrangler deploy --env staging` (venta apagada: `CHECKOUT_ENABLED=false`).
4. Humo: aviso con `?oferta=control` y `?oferta=tiers`, resultado, `/health` con `checkout:false`.
5. Recorrido de una persona por variante con `scripts/qa/future-journey.mjs` (sin `--buy`: en staging no hay compras).

## Producción — NO en esta ronda (restricción del paquete: «producción intacta», «no ejecutar migraciones de producción»)
Producción sigue en `21e3296a` (Your AI Future, 04/12). Para llevar esta rama hace falta, en este orden y con
responsable humano:

| Paso | Responsable | Estado |
|---|---|---|
| H06 autorización explícita para desplegar esta rama | Fundador | Pendiente |
| Migración 0007 en `futuro-prod` con marcador previo | Fundador autoriza; agente ejecuta | Pendiente |
| H01/H03 revisión del contenido que se publique (al menos administración y textos de oferta) | Profesional, editor | Pendiente |
| Venta: H05 proveedor + políticas; `CHECKOUT_ENABLED` sigue en `false` hasta entonces | Fundador | Pendiente |
| Experimento `offer_tiers`: activar solo si hay tráfico suficiente (ver FIRST_20_BUYERS.md) | Fundador | No activado |

## Rollback
- Código: volver a desplegar la versión anterior del entorno.
- Datos: la reversa de 0007 quita columnas y precios nuevos; los datos anteriores quedan iguales (probado en
  `tests/integration/migration-0007.test.ts`). Las sesiones air-6 abiertas no serían legibles por el código anterior.
