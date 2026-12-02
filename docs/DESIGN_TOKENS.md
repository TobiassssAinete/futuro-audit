# Design tokens

Fuente de verdad de la marca: `design/tokens.css`, copiado en `:root` de `public/assets/app.css` (un test verifica
que no se separen de `src/ui/brand.ts`). Esta página documenta lo que agregó Living Intelligence el 01/12/2026; los
tokens anteriores están en [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md). Ningún componente nuevo usa valores sueltos fuera de
estos tokens, salvo transparencias de musgo y papel sobre tinta.

## Identidad (sin cambios)

| Nombre | Token | Valor |
|---|---|---|
| Deep Atlas | `--ink` | `#142F32` |
| Ivory Paper | `--paper` | `#F7F5EF` |
| Living Moss | `--moss` | `#C9DF83` |
| Mineral Teal | `--teal` | `#35675E` |

Tipografía: Newsreader (títulos, enunciados de tareas, cifras del plan) y Manrope (interfaz y texto). No se sumó
ninguna familia ni peso.

## Nuevos

### Color

| Token | Valor | Uso | Contraste |
|---|---|---|---|
| `--ink-deep` | `#0F2629` | Borde oscuro de los degradados sobre tinta | — |
| `--ink-raise` | `#1B3B3E` | Punto de luz de los degradados sobre tinta | — |
| `--moss-ink` | `#55651F` | Musgo oscuro para texto y bordes sobre papel (acierto, evidencia) | 5,9:1 sobre papel; 6,4:1 sobre blanco |
| `--ev-error` | `#F3D9D4` | Fondo de la cita equivocada | texto tinta 10,6:1 |
| `--ev-source` | `#DDEBB0` | Fondo de la línea del material; opción correcta; coincidencia de búsqueda | texto tinta 11,2:1 |

Los dos colores de evidencia nunca son la única señal: cada uno lleva además un subrayado de otro color y una
leyenda en texto.

### Profundidad

| Token | Uso |
|---|---|
| `--lift-1` | Hoja sobre papel hundido: material, opciones, instrucción. |
| `--lift-2` | Pieza destacada: respuesta simulada, Future Field, plan recalculado. |
| `--lift-3` | La demostración de la portada (única pieza con esta altura). |

La profundidad se consigue con tres recursos: papel hundido (`--paper-deep`) con hojas blancas encima, superficies
de tinta con una luz radial en una esquina (`--ink-raise` → `--ink` → `--ink-deep`) y la inversión papel/tinta de la
franja «Sigue siendo tuyo». No hay 3D, desenfoques ni texturas nuevas.

### Movimiento

Ver [MOTION_SYSTEM.md](MOTION_SYSTEM.md): `--m-instant`, `--m-select`, `--m-comp`, `--m-screen`, `--m-reveal`,
`--e-out`, `--e-inout`, `--d-near`, `--d-mid`, `--d-far`.

### Forma

Radios existentes: 4 / 10 / 16 px. Regla nueva de uso: 16 px para las superficies contenedoras (demostración, mapa,
mesa de trabajo, constructor), 10 px para lo que va adentro (franjas, hojas, nodos) y píldora (999 px) solo para
controles de elección única o múltiple (campos, pestañas, opciones del constructor).

## Lo que se evitó

Morado y azul neón, degradados de colores, vidrio esmerilado, tipografía monoespaciada para rótulos, rótulos en
mayúsculas espaciadas en los componentes nuevos, y una misma sombra gris bajo todas las tarjetas.
