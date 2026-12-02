# INTERNATIONALIZATION: auditoría de dependencias argentinas y arquitectura i18n

Fecha: 29/11/2026. Directiva: «FUTURO Global». Decisión de arquitectura: ADR-016 en `docs/DECISIONS.md`.

## 1. Auditoría: qué dependía de Argentina (antes de esta etapa, commit `bfb1662`)

| Elemento | Dónde estaba | Qué se hizo | Estado |
|---|---|---|---|
| Idioma único es-AR, con voseo, en toda la interfaz | `src/ui/**`, `src/http/app.tsx`, `src/client/quiz.ts`, correos | Los textos pasan a recursos por sección (`src/i18n/messages/*.ts`, en + es) con una interfaz común: si un idioma no tiene una clave, no compila. El español se neutraliza (tú). | IMPLEMENTADO |
| `<html lang="es-AR">`, `og:locale es_AR` | `src/ui/layout.tsx` | `lang`, `og:locale` y sus alternativas según el idioma, con `hreflang` y `x-default` | VERIFICADO (pruebas) |
| URLs sin idioma y con nombres en español (`/test`, `/informe`) | `src/http/app.tsx` | `/en/...` y `/es/...` con segmentos traducidos (`/en/quiz/result`). El router sigue trabajando con las rutas internas (`src/i18n/routes.ts`, Hono `getPath`). Lo que no tiene prefijo redirige (302) al idioma preferido. | VERIFICADO (pruebas ida y vuelta) |
| Moneda fija ARS | `price_versions`/`orders` con `CHECK (currency = 'ARS')`, `formatArs`, `CheckoutInput.currency: 'ARS'` | Migración `0003_global_markets.sql`: cualquier ISO 4217, más `market` y `variant`. Formato con `Intl` según el idioma. | VERIFICADO (local) · falta aplicar en staging y prod |
| Precio único ARS 9.990 | `price_versions` | Precio por mercado y variante: USD 14.99 para `us` e `intl`; ARS 9.990 para `ar`. Las variantes de experimento (7.99, 9.99, 19.99, 24.99) existen, pero solo se usan con un experimento activo. | IMPLEMENTADO |
| Mercado Pago como único proveedor | `src/services/context.ts`, `orders.ts`, `webhooks.ts`, `admin.ts` | Registro de proveedores y proveedor por mercado. Webhooks, reembolsos y conciliación usan el proveedor de cada orden. Se agregan adaptadores de Paddle y Dodo. | IMPLEMENTADO · Paddle y Dodo sin verificar contra el proveedor |
| Compuerta comercial pensada para Argentina | `src/domain/launch-gate.ts` | `marketGate` por mercado, con lanzamiento en código, aprobaciones humanas por mercado (`docs/approvals-markets.json`), catálogo verificado del país y proveedor configurado | VERIFICADO (pruebas) |
| Provincias argentinas en Q35 | `content/quiz/v1.json` | `content/quiz/regions.json` por país (AR, US). Si el país no tiene lista, Q35 no se muestra. | VERIFICADO (pruebas) |
| Niveles educativos argentinos («terciario») | Q31 | Rótulos internacionales | IMPLEMENTADO · REQUIERE VALIDACIÓN HUMANA |
| Catálogo es-AR monolítico: rutas UNC/UBA, leyes argentinas, «no específico de Argentina» en el texto de IA | `content/catalog/occupations/*.json` | Tres capas (sección 3). Las leyes, títulos y rutas argentinas van a `markets/AR`. El texto de IA se genera según el idioma y no nombra un país. | IMPLEMENTADO |
| Legales argentinos: Ley 24.240, botón de arrepentimiento, Ley 25.326 | `src/ui/pages/static.tsx`, pie | Se muestran según `market.legalRegime`. Fuera de Argentina hay un borrador rotulado «pendiente de revisión legal» y un aviso de que no se vende. | IMPLEMENTADO (agente) · REQUIERE VALIDACIÓN HUMANA |
| `cf-ipcountry` sin uso | — | El país inferido es solo una sugerencia visible y editable (`/mercado`) | VERIFICADO |
| Fechas y números con formato argentino | Varias | `Intl` por idioma (`src/i18n/format.ts`): moneda, plurales, listas y nombres de países | VERIFICADO |
| Correos en español con enlaces sin idioma | `src/services/emails.ts` | Cada plantilla recibe el idioma; los enlaces llevan prefijo | IMPLEMENTADO (agente) |
| Documentación comercial argentina | `docs/*.md` | Este documento y los 12 documentos globales; los argentinos quedan como el mercado `ar` | IMPLEMENTADO |

**Queda en español a propósito:** el panel `/admin` (lo usan solo los fundadores), las alertas al operador y los registros técnicos.

## 2. Arquitectura

- **El idioma no es el país.** `Locale` (`en`, `es`) y `Market` (`us`, `gb`, `ca`, `au`, `ie`, `nz`, `es`, `mx`, `ar`, `intl`) se resuelven por separado en cada petición (`c.get('L')`):
  - El idioma sale del prefijo de la URL; si no hay, de la cookie `futuro_lang` y después de `Accept-Language`.
  - El mercado sale de la cookie `futuro_market` (elección explícita) y después de `cf-ipcountry` (solo sugerencia).
  - Una persona puede usar inglés desde México o español desde EE.UU.
- **La sesión fija idioma y mercado al empezar el cuestionario.** El resultado se arma en ese idioma, con la capa local de ese país, y la compra se cobra en la moneda de ese mercado. Cambiar de país después no altera un resultado ya calculado.
- **Mensajes:** un archivo por sección en `src/i18n/messages/`, con una interfaz y `Record<Locale, …>`.
  - Versión de los recursos: `MESSAGES_VERSION` en `src/i18n/index.ts`, más git.
  - Plurales con `Intl.PluralRules` (`fmt.plural`).
  - Los componentes leen el idioma con `useL()` (contexto JSX), sin pasarlo por props.
- **Cuestionario:**
  - Estructura canónica (ids y valores) en `content/quiz/v1.json`; textos por idioma en `content/quiz/i18n/<locale>.json` con `status` y `reviewer`.
  - El puntaje usa siempre la estructura canónica (`getQuiz`); la presentación usa `localizeQuiz(quiz, locale, country)`.
- **Cliente:** `src/client/quiz.ts` elige su diccionario según `document.documentElement.lang`.
- **SEO:**
  - `canonical`, `hreflang` por idioma y `x-default` (inglés).
  - Sitemap multilingüe con `xhtml:link`.
  - `robots.txt` excluye las rutas privadas en todos los idiomas.
- **No hay redirecciones geográficas irreversibles.** Solo una 302 a la versión con idioma, y el selector de idioma y de país aparece en todas las páginas.

## 3. Cómo agregar un idioma (pt, de, fr, it)

1. Agregar el código en `LOCALES` y `LOCALE_META` (`src/i18n/locales.ts`), con `status: 'preview'`.
2. El compilador marca cada archivo de `src/i18n/messages/` al que le falta el idioma. Completarlos.
3. Agregar `content/quiz/i18n/<locale>.json` y `content/catalog/text/<locale>/`. Quedan en borrador hasta la revisión humana (`docs/methodology-review/QUIZ_REVIEW_PROTOCOL.md`).
4. Agregar los segmentos de URL del idioma en `src/i18n/routes.ts`.
5. Correr `npm run ci` y las pruebas E2E con el prefijo nuevo.

Una traducción hecha con IA nunca cuenta como revisada.

## 4. Estado y bloqueos

- **Técnico:** el idioma, el mercado, el catálogo en capas, los precios por mercado, los proveedores, la compuerta y el SEO multilingüe están implementados y probados (`tests/unit/global.test.ts` y las pruebas de seguridad en `/es`).
- **Pendiente técnico:**
  - Aplicar la migración 0003 en staging y producción.
  - Pruebas E2E completas en `/en`.
- **Humano:** todos los textos en inglés (cuestionario, catálogo e interfaz) son **borradores** hasta que los revise una persona con formación en orientación y un hablante nativo (H-12 y H-13 en `docs/HUMAN_ACTIONS.md`).
