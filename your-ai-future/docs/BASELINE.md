# BASELINE — Your AI Future (F00)

Fecha: 04/12/2026 · Máquina local Windows 11, Node 22.16.0 · Rama de partida `road-to-10` @ `4b393b2`
(03/12/2026 04:40 -0300) · Rama de trabajo `your-ai-future` creada desde ahí · árbol limpio al empezar (sin cambios
ajenos que proteger) · sin remoto git (el repo de código es local; el único remoto público es el portal de auditoría).

## 1. Límites confirmados

| Límite | Comprobación | Estado |
|---|---|---|
| Producción intacta | No se ejecuta ningún `wrangler deploy --env production` ni migración remota de prod en esta ronda | Producción sigue en `b9f5d928` (según ROAD_TO_10_MASTER; no se volvió a consultar el servidor) |
| `CHECKOUT_ENABLED=false` | `wrangler.toml` líneas 29, 43 y 65 (local, staging, producción) | false en los tres |
| Pagos | `release:check:ci` exige venta cerrada | Sin cambios |
| `/orientacion` | Módulo vocacional separado (rutas `/orientacion`, `/test`, `/informe`) | No se toca |
| Resultados anteriores | air-1…air-4 congelados por hash (`registerInstrument`) | Se conservan; lo nuevo va en `air-5` |

## 2. Pruebas de la línea de base (re-ejecutadas, no copiadas de Road to 10)

| Comando | Resultado |
|---|---|
| `npm run lint` | 0 problemas, 711 archivos |
| `npm run typecheck` | 0 errores (servidor y cliente) |
| `npm test` | **446/446** (33 archivos, 138 s) |
| `node scripts/qa/personas.mjs … --plan --only=accountant` | 4 recorridos (es/en × 390/1440), 47 preguntas, sin errores de consola ni desbordes |

## 3. Pantallas capturadas (carpeta `baseline/`)

`baseline/landing-es-{390,1440}.png`, `baseline/explorer-en-{390,1440}.png` y `baseline/personas/accountant-*`
(portada, pregunta, campo, ejercicio, resultado, después del ejercicio, vista previa, plan, constructor, cambio de plan,
espacio personal, explorador, PDF) en es/en y 390/1440.

## 4. Medidas que explican la queja del fundador

| Pantalla | Alto a 1440 px | Alto a 390 px | Lectura |
|---|---:|---:|---|
| Portada (`/es`) | 7.863 px | 12.871 px | Mucho texto en columnas; la demo es una tabla con lectura densa |
| Resultado gratis (contadora) | **13.138 px** | — | Un informe de una sola página: perfil, actividades, lectura, mapa, tarea, ejercicio, oferta |
| Programa pago (contadora) | **24.068 px** | — | Un documento: «Hoy» arriba y luego 20 secciones seguidas; el índice lateral no lo vuelve app |
| Cuestionario | 47 preguntas (contadora) | | Una por pantalla, bien resuelto; sin motivaciones, intereses ni profesión opcional |

Problemas de producto observados en las capturas (no en el código):
1. **No hay recorrido sin profesión.** «Otro tipo de trabajo» existe, pero el resultado dice que el plan es genérico y
   la venta queda no elegible (`limitNoOccupation`). La directiva exige una experiencia equivalente.
2. **El resultado es un documento**, no una revelación: no hay capítulos ni una acción clara en el primer viewport
   después de la cabecera.
3. **El programa es un PDF con botones** (B-08): Hoy, plan, biblioteca, kits y fuentes viven en la misma página.
4. **La práctica no devuelve nada sobre lo que la persona produce** (B-05): el único laboratorio con corrección es
   «Encuentra el error» (opción múltiple).
5. **No se enseña a elegir el modo de IA** (consulta, razonamiento, investigación, archivos, datos, creación,
   construcción, automatización, asistente especializado). El explorador describe capacidades y herramientas.
6. **No hay biblioteca de instrucciones que se adapte**: hay un constructor con 5 campos y kits fijos.
7. **Visualmente**: paleta y tipografía sólidas (tinta, papel, musgo; Newsreader + Manrope), pero sin ilustraciones
   propias más allá del símbolo del perfil; casi todo es texto en tarjetas.

## 5. Qué ya existe y se conserva (no se reconstruye)

| Activo | Dónde | Uso en esta ronda |
|---|---|---|
| Instrumento air-4 (44 ítems, 6 actividades breves, 4 adaptativas) | `content/ai-readiness/instrument/air-4.json` | Base de air-5 (se extiende) |
| profiles-2 (claro / mezcla / abierto con tendencias) | `src/domain/readiness/profiles.ts` | Se reutiliza tal cual |
| Planificador plan-3 (presupuesto estricto, dependencias, diferidos con motivo) | `src/domain/readiness/planner.ts` | Motor de tiempo del roadmap nuevo |
| 24 ocupaciones, 144 ejercicios auditados, editorial, práctica | `content/ai-readiness/{catalog,editorial,practice}` | Ruta «profesión conocida» |
| 15 capacidades con ejemplos completos y 47 herramientas verificadas | `content/ai-readiness/possibilities/` | Fuente de herramientas del AI Control Center |
| «Tu lectura» (10 reglas trazables) | `src/domain/readiness/reading.ts` | Hallazgos de la revelación |
| Muestras públicas | `/muestra/*` (`samples.ts`) | Se amplían con el recorrido sin profesión |
| Portal de auditoría | `scripts/audit/*`, repo `TobiassssAinete/futuro-audit` | Se republica al final (F12) |

## 6. Mapa de arquitectura relevante

- Worker Hono (`src/http/app.tsx`) con SSR JSX; páginas de AI Readiness en `src/http/readiness-pages.tsx`.
- Sesión por cookie `futuro_r`; respuestas en `ai_answers`; resultado inmutable en `result_snapshots` (public + premium).
- Acceso pago = fila en `entitlements` (el script `personas.mjs --plan` la crea SOLO en la D1 local).
- Plan recalculable: `ai_plan_settings` (tiempo, dispositivo, formato, foco) y `ai_plan_progress` (pasos hechos).
- JS de navegador: `src/client/{quiz,readiness,living}.ts` → `public/assets/*.js` (esbuild, IIFE). CSP sin estilos
  en línea. CSS único `public/assets/app.css` (165 KB).
