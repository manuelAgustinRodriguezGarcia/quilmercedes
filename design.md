# Design system — Quilmercedes

Documento vivo: al introducir nuevos patrones de layout, espaciado o radios, actualizá esta guía para que el sitio mantenga una sola “fuente de verdad” visual.

---

## Tipografía

| Uso | Valor |
|-----|--------|
| Familia base | `Roboto` (Google Fonts), pesos 400 / 500 / 700, variable `--font-roboto` |
| Stack de respaldo | `Arial, sans-serif` |
| Título hero (home) | `clamp(1.7rem, 4vw, 2.6rem)` |
| Título hero (tienda virtual) | `clamp(1.4rem, 3.2vw, 2rem)` |
| Título de caja / sección | `~1.1rem` |
| Texto secundario / badges | `0.9rem` – `0.95rem` |
| Cuerpo | Heredado; párrafos con `line-height: 1.45` – `1.5` |
| Ancho de lectura | `max-width: 62ch` en párrafos largos |

---

## Colores (tokens CSS)

Definidos en `app/globals.scss` bajo `:root` y `:root[data-theme="dark"]`.

| Token | Claro | Oscuro | Uso |
|-------|--------|--------|-----|
| `--color-primary` | `#0363de` | (igual) | Marca, enlaces de marca, acentos |
| `--color-bg` | `#ffffff` | `#06152d` | Fondo de página |
| `--color-surface` | `#f6f8fc` | `#0d2344` | Tarjetas, superficies elevadas |
| `--color-text` | `#0f172a` | `#ffffff` | Texto principal |
| `--color-muted` | `#475569` | `#d1ddf4` | Texto secundario, badges |
| `--color-border` | `#dbe4f2` | `#294875` | Bordes 1px |
| `--color-focus` | `#0363de` | (igual) | Anillo de foco |
| `--shadow-soft` | ver globals | ver globals | Sombra de tarjetas |

**Estados de formulario / feedback** (actuales en código):

- Error: `#dc2626`
- Éxito: `#15803d`

**Acento sobre superficie** (icono circular tienda): `rgba(3, 99, 222, 0.12)`

---

## Border radius

Usar estos valores de forma consistente; si agregás un componente nuevo, elegí el token más cercano en lugar de un valor arbitrario.

| Token / uso | Valor | Dónde se usa hoy |
|-------------|--------|-------------------|
| **Tarjeta principal** | `16px` | Clase global `.card` |
| **Botón primario, inputs** | `12px` | `.btn-primary`, inputs del formulario tienda |
| **Contenedor embebido (mapa)** | `14px` | `.mapWrap` en home |
| **Píldora / badge / botón icono** | `999px` | `.badge`, `.icon-button` |
| **Avatar / icono circular** | `50%` | `.iconWrap` (88×88px) |

---

## Espaciado (padding, margin, gap)

Escala derivada del código actual. Preferí repetir estos valores antes de inventar otros.

| Escala aproximada | rem | px (~16 root) | Uso típico |
|-------------------|-----|----------------|------------|
| XS | `0.25` | 4px | Padding vertical header |
| XXS gap | `0.35` | ~6px | Gap interno badge |
| S | `0.45` – `0.5` | ~7–8px | Gap horas, título con icono |
| M | `0.55` – `0.65` | ~9–10px | Gap filas badge, grid interno cajas, form |
| L | `0.75` – `0.8` | ~12–13px | Gap header, padding top main |
| XL | `1` | 16px | Grid principal, padding `.box`, `.page-shell` lateral |
| XXL | `1.3` – `1.5` | ~21–24px | Padding hero |

**Contenedor de página** (`.page-shell`):

- Ancho máximo: `min(100%, 960px)`, centrado.
- Padding: `1rem` lateral, `1rem` arriba, `2rem` abajo.

**Touch / altura mínima interactiva**

- Botón primario: `min-height: 44px`
- Input email: `min-height: 46px`
- Botón icono: `44×44px` mínimo

---

## Sombras

- Tarjetas: `var(--shadow-soft)`  
  - Claro: `0 10px 30px rgba(3, 99, 222, 0.1)`  
  - Oscuro: `0 14px 34px rgba(0, 0, 0, 0.35)`

---

## Bordes

- Grosor estándar: `1px solid var(--color-border)`
- Mapa / iframe: borde del contenedor, no del iframe inline (salvo reset `border: 0` en embed)

---

## Transiciones y foco

- Transición cuerpo (tema): `background-color 200ms ease`, `color 200ms ease`
- Hover botón primario: `transform 180ms ease`, `opacity 180ms ease`; hover `translateY(-1px)`
- Foco visible: `outline: 2px solid var(--color-focus)`; `outline-offset: 2px` (botones primario, icono, inputs)

---

## Layout y breakpoints

| Breakpoint | Comportamiento |
|------------|----------------|
| `850px` | Grid de dos columnas en home pasa a una columna |
| `540px` | Header en columna; acciones repartidas |

**Grid home:** `repeat(2, minmax(0, 1fr))` con `gap: 1rem`.

**Formulario tienda virtual:** ancho máximo `min(100%, 520px)`.

---

## Componentes globales (`globals.scss`)

| Clase | Rol |
|-------|-----|
| `.page-shell` | Ancho y padding de página |
| `.card` | Superficie con borde, radio 16px, sombra |
| `.btn-primary` | CTA primario |
| `.icon-button` | Botón circular de icono (tema, etc.) |

Combinación habitual: módulo SCSS local + `card` para secciones tipo hero o cajas.

---

## Cómo mantener este documento

1. **Antes de mergear** un cambio visual, revisá si introduce un radio, gap o color nuevo; si es inevitable, documentalo aquí y, si podés, alinealo a la tabla de arriba.
2. **Ideal a futuro:** mover radios y espaciados repetidos a variables CSS en `:root` (por ejemplo `--radius-card`, `--space-section`) y referenciarlos desde SCSS para que código y doc no diverjan.
3. **Iconos Lucide:** tamaños usados hoy: `15`, `18`, `52` px según contexto; mantener jerarquía similar en pantallas nuevas.

---

*Última revisión según código en `app/globals.scss`, `app/page.module.scss`, `app/tienda-virtual/page.module.scss`, `components/site-header.module.scss`.*
