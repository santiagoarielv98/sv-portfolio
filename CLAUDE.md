# santiagoarielv · portfolio + sistema de diseño

Mi portfolio público (Astro) y el sistema de diseño que lo sostiene. Las reglas comunes viven en
`../CLAUDE.md` y `../docs/principios.md`; aquí solo lo propio de este repo.

## Estructura

```
src/
├── styles/tokens.css      tokens: primitivos → semánticos, temas con light-dark()
├── styles/global.css      puente tokens → Tailwind 4 (@theme inline) + estilos .prose
├── components/ui/         sistema de diseño: Button, Badge, Card, Callout, Icon… (variantes con cva)
├── icons/                 SVG de los iconos (astro-icon)
├── components/            piezas del sitio: Header, Footer, PageHero, ThemeToggle, ProjectCard, BaseHead
├── layouts/               BaseLayout
├── content/proyectos/     casos de estudio en MDX (schema en src/content.config.ts)
├── data/                  perfil.ts · experiencia.ts · laboratorio.ts (proyectos planificados)
├── lib/                   helpers de contenido
└── pages/                 inicio · proyectos · proyectos/[id] · sistema · sobre-mi · 404
docs/
├── adr/                   decisiones de este repo
└── roadmap.md             iteraciones y preguntas pendientes
```

## Comandos

```
pnpm dev            # http://localhost:4321
pnpm check          # el gate: astro check + prettier --check + build
pnpm test:a11y      # axe en todas las páginas y temas (necesita `pnpm build` antes)
pnpm format         # prettier --write .
pnpm og             # regenera public/og.png (imagen para compartir) tras cambiar nombre o titular
pnpm icons          # regenera favicon.ico y apple-touch-icon.png desde public/favicon.svg
```

## Reglas de este repo

- **Los componentes solo usan tokens semánticos** (`bg-bg`, `text-muted`, `bg-accent`…), nunca
  colores de Tailwind (`bg-zinc-900`) ni valores sueltos. Si falta un token, se añade en
  `tokens.css` y se muestra en `/sistema`.
- **Página nueva = añadirla a `tests/a11y.spec.ts`** para que axe la audite en el CI.
- **Todo componente nuevo de `ui/` aparece en `/sistema`** con sus variantes y cuándo usarlo.
- **Claro y oscuro siempre**: revisar los dos antes de dar algo por terminado.
- **Cada página abre con `<PageHero>`** (cuadrícula de fondo; `size="lg"` en el inicio y la 404).
- **Tono del contenido**: profesional y en primera persona, pensado para recruiters; conciso.
- **Identidad (ADR 0005)**: elevación con sombra (`shadow-md`), no con bordes; badges y avisos con
  fondo de color; sin transiciones ni hover en tarjetas; `--accent` nunca como color de texto
  (para eso `text-accent-text`). Secundario (cian) solo en fondos suaves.
- **Iconos solo con `<Icon name="…" />`** (`src/components/ui/Icon.astro`, sobre astro-icon), con
  nombres semánticos (`aviso`, `cerrar`…): un SVG de Uicons por archivo en `src/icons/` (ADR 0006).
  Icono nuevo = descargarlo de Flaticon, guardarlo ahí y añadir su nombre a `ui/icon-names.ts`.
  Siempre 20 px (por defecto). No quitar el crédito de Flaticon de `/sistema`.
- **Variantes con `cva`** (class-variance-authority) y clases con `cn()` (`src/lib/cn.ts`, clsx +
  tailwind-merge) cuando el componente acepta `class` de fuera: así una clase pasada pisa a la
  por defecto sin choques.
- **Accesibilidad AA** (`docs/accesibilidad.md`): `text-subtle` y `text-muted` ya cumplen 4,5:1;
  no crear grises nuevos para texto sin medirlos. El foco usa `--focus`, nunca `--accent`.
- **Bordes solo para separar** (pie, filas de una lista, bloque de metadatos en móvil). Nunca para
  contornear tarjetas, badges, avisos ni la navbar.
- **Cero JavaScript por defecto.** React solo como isla y solo si hay interactividad real (ADR 0002).
- **Nada inventado en el contenido**: ni métricas, ni experiencia, ni logros. Lo que falte, a
  `docs/roadmap.md` como pregunta.
- Textos de la web en español.
- TypeScript fijado a la versión 6: `astro check` todavía no soporta TypeScript 7.

## Errores típicos

- Olvidar el espacio entre texto y una expresión `{…}` tras formatear con Prettier: revisar en
  el navegador.
- Clases de Tailwind construidas dinámicamente (`bg-${color}`): Tailwind no las detecta. Usar
  mapas de clases completas, como en `Button.astro`.
