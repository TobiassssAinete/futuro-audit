# Portal de auditoría externa

Fecha: 02/12/2026. Objetivo: que un auditor externo (por ejemplo ChatGPT con navegación) pueda inspeccionar todo
FUTURO desde una sola URL, sin cuenta, sin cookies y sin JavaScript.

## Por qué hizo falta (diagnóstico verificado)

ChatGPT no pudo abrir `https://futuro-staging.asistente-demo.workers.dev/es/muestra`. Se comprobó con `curl`:

| Comprobación | Resultado |
|---|---|
| DNS y TLS | Resuelve y el certificado es válido. |
| Código HTTP sin cookies ni JavaScript | 200, con el contenido completo renderizado en el servidor. |
| Agentes de usuario `ChatGPT-User`, `GPTBot`, `OAI-SearchBot`, `python-requests` | 200 y el mismo contenido en todos: no hay bloqueo por agente. |
| Desafíos de navegador, Cloudflare Access, Bot Management | Ninguno (`cf-mitigated` ausente). |
| Cookies obligatorias | No: la única cookie que se envía es la de idioma, opcional. |
| Redirecciones | Solo la raíz (`/` → `/en/` según el idioma). `/es/muestra` no redirige. |
| **`robots.txt`** | **`User-agent: *` / `Disallow: /`** en staging. |
| **Cabecera `X-Robots-Tag`** | **`noindex, nofollow`** en todas las respuestas de staging. |

**Causa:** el navegador de ChatGPT respeta `robots.txt`, y el de staging prohíbe todo. Es deliberado (staging no debe
aparecer en buscadores) y no se cambió. No se puede comprobar desde acá cómo decide ChatGPT por dentro; lo verificado
es que esa prohibición existe y que es el único obstáculo encontrado.

## Qué es el portal

Un sitio **estático** generado a partir de la aplicación corriendo en local con datos ficticios. No es el producto:
es una fotografía. No tiene base de datos, sesiones, formularios que guarden, ni acceso a nada de producción.

| Representación | Qué es |
|---|---|
| A. Visual (`/visual/<idioma>/<página>.html`) | El HTML real de cada página con sus estilos y scripts. Funcionan las interacciones resueltas con CSS; los formularios no. |
| B. Solo texto (`/text/...`) | El mismo HTML del servidor sin estilos ni scripts, con todos los desplegables abiertos y lo oculto a la vista. |
| C. Datos (`/data/...`) | JSON: instrumento, matriz y reglas de perfiles, las cuatro personas con respuestas y resultados calculados, 24 bancos de ejercicios con respuestas correctas, catálogo de posibilidades, fundamentos, fuentes, resultados de pruebas. |
| Capturas (`/shots/...`, `/gallery.html`) | PNG reales tomados con Playwright a 390 y 1440 px. |
| Documentación (`/docs/...`) | Documentos del repositorio en HTML y Markdown. |
| Para herramientas | `/audit/master.html` (todo el texto necesario en una página), `/audit/manifest.json`, `/audit/llms.txt`. |

## Qué NO se publica

El repositorio, el código fuente, secretos, credenciales, datos de usuarios (no hay), ni documentos con datos
operativos (`EVIDENCE.md`, aprobaciones, finanzas, acciones humanas). El constructor aborta si un documento contiene
algo con forma de secreto, correo personal o punto de restauración de base.

## Cómo se regenera

```
npm run dev                                   # aplicación local, catálogo de vista previa
npx tsx scripts/audit/data.ts                 # datos estructurados → dist-audit/data
node scripts/qa/personas.mjs http://127.0.0.1:8787 <carpeta> --widths=390,1440 --locales=es,en --only=accountant --plan
node scripts/audit/build.mjs --base=<URL del portal> --journey=<carpeta>
```

`dist-audit/` no se versiona.

## Cómo se apaga

Borrar el despliegue del portal en Cloudflare (es un proyecto aparte, sin base de datos ni vínculos con producción):
con eso todas las URL dejan de responder. No hay nada que revertir en el producto.

## Límites del portal

Listados en la portada del propio portal y en `/audit/master.html` (copia estática, formularios inertes, checkout
apagado sin pantalla que mostrar, contenido en borrador, sin pruebas con personas).

## Despliegue y verificación (02/12/2026)

- **URL:** https://futuro-audit.asistente-demo.workers.dev/ — un Worker de Cloudflare que solo sirve archivos
  estáticos (sin código, base de datos ni variables), distinto de `futuro` y `futuro-staging`. Su configuración vive
  fuera del repositorio. Se apaga con `wrangler delete --name futuro-audit`.
- **Versión auditada:** commit `b38dbb6` (el mismo código que staging y producción más los guiones del portal).
- **Contenido:** 72 páginas × 2 representaciones, 88 secciones de programa y 5 partes del documento maestro en
  páginas propias, 98 capturas, 23 documentos (HTML y Markdown), 38 archivos de datos: 426 recursos en el manifiesto.

| Prueba | Resultado |
|---|---|
| `scripts/audit/verify.mjs` con el agente de usuario de ChatGPT | 426 recursos: todos 200 sin redirección, tipo MIME correcto, sin cookies, sin `X-Robots-Tag`, sin desafíos; cada HTML con texto útil sin JavaScript y enlaces absolutos; ningún enlace interno roto. |
| Lo mismo con `python-requests` | Igual. |
| `robots.txt` | `Allow: /`. |
| Servicio externo independiente 1 (lector de páginas de Anthropic) | Abrió el índice, el documento maestro y un programa completo, y citó bien preguntas, perfil calculado, herramientas y un desafío con sus tres opciones. |
| Servicio externo independiente 2 (r.jina.ai) | Abrió el índice y una parte del documento maestro (200). |
| Navegador limpio sin JavaScript ni cookies (`browser-check.mjs`) | Las siete páginas clave muestran su contenido; la versión visual carga sus estilos; una captura abre como `image/png`; 0 cookies; 0 solicitudes fallidas. |

**No se pudo comprobar:** que ChatGPT en particular lo abra. Solo él puede confirmarlo. Lo verificado es que la única
causa encontrada del fallo anterior (robots.txt) no existe en el portal, y que dos servicios externos lo leen.

**Límites encontrados al probar:**
- Los lectores automáticos cortan las páginas largas (el primero cortó a los 100.000 caracteres). Por eso el documento
  maestro y cada programa están también partidos. Queda una sección que sigue siendo larga: la biblioteca de
  ejercicios de un programa (unos 200.000 caracteres con sus 8 ejercicios); el mismo contenido está en los JSON por
  ocupación.
- En las páginas de solo texto, las tablas anchas desbordan en pantallas angostas (no tienen estilos, a propósito).
- El dominio es `workers.dev`, el mismo que staging. Si alguna herramienta bloqueara ese dominio entero, haría falta
  otro alojamiento; no hay indicio de que pase.

### Generación en tandas (máquinas con poca memoria)

```
node scripts/audit/build.mjs --base=<URL> --stage=public            # servidor local, sin navegador
node scripts/audit/build.mjs --base=<URL> --stage=session --lang=es # y después --lang=en
node scripts/audit/build.mjs --base=<URL> --stage=shots --lang=es --width=390   # una combinación por vez
node scripts/audit/build.mjs --base=<URL> --stage=site              # sin servidor ni navegador
node scripts/audit/verify.mjs <URL> && node scripts/audit/browser-check.mjs <URL>
```

## Copias en otros proveedores (02/12/2026, tarde)

ChatGPT no pudo abrir `futuro-audit.asistente-demo.workers.dev`: su navegador devolvió «URL is not accessible via this
tool» y su `curl`, «Could not resolve host». Desde DNS público (8.8.8.8) el dominio resuelve, así que es una
restricción del entorno de ChatGPT sobre ese dominio, no una falla del portal. Se publicó la misma copia en dos
proveedores distintos, sin gasto y con cuentas ya existentes.

| Copia | URL | Alojamiento | Cómo se apaga |
|---|---|---|---|
| Principal | https://tobiassssainete.github.io/futuro-audit/ | GitHub Pages, repositorio público `TobiassssAinete/futuro-audit` que contiene SOLO el portal generado (nada del código) | Borrar el repositorio |
| Alternativa | https://futuro-audit.vercel.app/ | Vercel, proyecto `futuro-audit` (despliegue de archivos, sin repositorio conectado) | Borrar el proyecto |
| Original | https://futuro-audit.asistente-demo.workers.dev/ | Cloudflare (Worker de solo archivos) | `wrangler delete --name futuro-audit` |

Mismo contenido en las tres (72 páginas en dos representaciones, 93 partes, 98 capturas, 23 documentos, 38 archivos
de datos: 426 recursos). Lo único que cambia son las direcciones de los enlaces, que son absolutas y apuntan a la
propia copia. Para que funcione bajo la subcarpeta de GitHub Pages, los recursos (`/assets/…`) también se volvieron
absolutos y las hojas de estilo referencian las fuentes de forma relativa.

Verificación de cada copia: DNS público resuelve; `verify.mjs` 426 recursos, 0 errores (200 directo, tipo correcto,
sin cookies, sin `X-Robots-Tag`); `robots.txt` con `Allow: /`; `browser-check.mjs` sin JavaScript ni cookies, 0
solicitudes fallidas; lector de Anthropic y r.jina.ai abren el contenido. Vercel no muestra protección de acceso en
el dominio de producción. **Sigue sin poder comprobarse desde acá que ChatGPT las abra.**

Regenerar para otra dirección no requiere servidor ni navegador (usa lo ya capturado):
`node scripts/audit/build.mjs --base=<URL> --stage=site`, y copiar `dist-audit/` sin `.cache`.
