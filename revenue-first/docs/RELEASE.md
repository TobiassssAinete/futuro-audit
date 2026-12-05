# RELEASE — Revenue First

## Staging (hecho, 04/12/2026)
- Versión `8628e4a2-cb79-41b4-8ec7-967c83dbd505` (antes `5a424624`) en https://futuro-staging.asistente-demo.workers.dev, commit
  `cf317dc`. Migración 0008 aplicada (marcador D1 previo `00000760-00000000-00005138-88c02f03c7891e24ca826b4230114318`).
- `/health`: `checkout:false`. Recorridos contra staging: 3 personas (es/390 con profesión; en/390 trabajo presencial; en/1440 sin profesión,
  paywall B, precio 7,99) en 0 errores con axe; estrés: cambio p95 172 ms, LCP 2,09 s / 2,44 s con red y CPU lentas.
- Ver variantes: `/es/evaluacion?paywall=B&precio=p0799` (solo fuera de producción).

## Producción — NO desplegado (restricción: sin modificar producción sin autorización explícita)
Producción sigue en `0e58c818` (Identity & Future, air-6). Para llevar esta rama:
1. Autorización explícita del fundador (H06).
2. `npm run ci` en verde; marcador D1 de `futuro-prod`.
3. `npx --no-install wrangler d1 migrations apply futuro-prod --remote --env production` (0008, aditiva).
4. `npx --no-install wrangler deploy --env production`. `CHECKOUT_ENABLED` sigue en `false`.
5. Humo de solo lectura (aviso ES/EN, `/health`), sin crear resultados.

## Rollback
- Código: `wrangler rollback <versión anterior> --env production`.
- Pausar air-7 sin redesplegar: variable `INSTRUMENT_VERSION=air-6` (las sesiones nuevas vuelven al recorrido
  anterior; las de air-7 ya empezadas siguen leyéndose).
- Datos: `scripts/db/rollback/0008_revenue_first.down.sql` (probado ida y vuelta, Q55).
