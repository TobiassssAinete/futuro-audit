# EXECUTION — punto de control de Your AI Future

Rama `your-ai-future` (desde `road-to-10` @ `4b393b2`). Servidor local: `npm run dev` (puerto 8787; aplicar
`npx --no-install wrangler d1 migrations apply futuro --local` para la 0006). Producción y checkout sin tocar.

## Hecho (cada fila con commit en la rama)

| Corte | Qué | Prueba |
|---|---|---|
| F00 | Línea de base, directiva copiada, BASELINE | 446/446, capturas `baseline/` |
| F02 | air-5 | `future.test.ts` |
| Contenido | 33 unidades, 45 laboratorios (incl. 3 proyectos por ocupación), 20 plantillas, 9 modos | `npm run future:check` |
| F03/F05 | discovery, roadmap sobre plan-3, personalización, corrección, Prompt Studio | `future.test.ts` (29) |
| F04/F06/F07/F08/F09 | Revelación, mapa, Control Center (+4 mini experiencias), Prompt Studio, laboratorios, app por rutas | `tests/security/future-pages.test.ts` (8) |
| F01 | Portada nueva, camino con pictogramas, vocacional fuera del menú | `http.test.ts`, capturas |
| Suite | Pruebas existentes adaptadas sin perder intención | `npm test` 473+ |

## Cómo seguir

1. QA: `node scripts/qa/future-journey.mjs http://127.0.0.1:8787 <salida> --locales=es --widths=390 --axe --html`
   (escribe `summary.json` parcial por persona; `--plan` recorre el programa concediendo acceso SOLO en la D1 local).
2. Portal: `npx tsx scripts/audit/future-data.ts <dir>/data` y `node scripts/audit/future-portal.mjs <dir> <dir>/data <recorridos…>`;
   copiar a `%TEMP%/audit-gh/your-ai-future/` y publicar (la versión anterior queda en la raíz del portal).
3. Staging: `RELEASE_CHECKLIST.md`.

## Trampas de esta ronda

- El Bash tool cuelga con `python -I -` sin heredoc cerrado: escribir scripts con Write.
- Archivos CRLF: editar con Edit o con un ayudante de reemplazo exacto; los JSON con `\n` dentro de heredocs se rompen.
- Editar `src`/`public`/`content` recarga `wrangler dev` y rompe la QA en curso: no editar mientras corre.
- Personas ficticias: cada situación ofrece 4 de 8 estilos; elegir solo opciones existentes (`style` + `personaAnswers`).
- Sin JavaScript, Playwright no puede hacer clic en radios/casillas tapados por su etiqueta: `check({ force: true })`.
- El validador de contenido marcaba «todo» (español) como pendiente: ahora busca `\bTODO\b`.
