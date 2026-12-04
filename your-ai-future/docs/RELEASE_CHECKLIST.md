# RELEASE_CHECKLIST — antes de cualquier despliegue

## Staging (autorizado por la directiva: «staging/local exclusivamente»)

1. `npm run ci` en verde (incluye `future:check`).
2. Migración 0006 en la D1 de staging: `npx --no-install wrangler d1 migrations apply futuro-staging --remote --env staging`
   (aditiva; reversa en `scripts/db/rollback/0006_your_ai_future.down.sql`). Anotar el marcador de D1 previo.
3. `npx --no-install wrangler deploy --env staging`.
4. Recorrido de calentamiento (la primera petición tras un instrumento nuevo dio 500 una vez en Road to 10).
5. `node scripts/qa/future-journey.mjs https://futuro-staging.asistente-demo.workers.dev <salida> --only=T11,T01 --widths=390`
   (sin `--plan`: el acceso pago solo se concede en la D1 local).

## Producción — NO en esta ronda

Requiere OK escrito del fundador, revisiones H-1…H-4 registradas para lo que se publique, `release:check` sin
bloqueos y la migración 0006 en `futuro-prod`. `CHECKOUT_ENABLED` sigue en `false` en los tres entornos.

## Rollback

- Código: desplegar en staging la versión anterior (`road-to-10` @ `4b393b2`).
- Datos: la reversa de 0006 borra solo las tablas nuevas (intentos, instrucciones guardadas, proyecto elegido).
- Resultados air-5 creados en staging siguen legibles con la versión anterior? **No**: el código anterior no conoce
  air-5. Por eso el rollback de código en staging debe ir acompañado de aviso; producción no tiene resultados air-5.
