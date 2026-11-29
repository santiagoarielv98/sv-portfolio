# santiagoarielv · portfolio + sistema de diseño

Mi portfolio público (Astro) y el sistema de diseño que lo sostiene. Las reglas comunes viven en
`../CLAUDE.md` y `../docs/principios.md`; aquí solo lo propio de este repo.

## Estructura

```
src/
├── styles/tokens.css      tokens: primitivos → semánticos, temas con light-dark()
├── styles/global.css      puente tokens → Tailwind 4 (@theme inline) + estilos .prose
├── components/ui/         sistema de diseño: Button, Badge, Card, Callout (con icono y cierre), Container, SectionHeading
├── components/            piezas del sitio: Header, Footer, ThemeToggle, ProjectCard, BaseHead
├── layouts/               BaseLayout
├── content/proyectos/     casos de estudio en MDX (schema en src/content.config.ts)
├── data/                  perfil.ts (datos personales) · laboratorio.ts (proyectos planificados)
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
pnpm format         # prettier --write .
```

## Reglas de este repo

- **Los componentes solo usan tokens semánticos** (`bg-bg`, `text-muted`, `bg-accent`…), nunca
  colores de Tailwind (`bg-zinc-900`) ni valores sueltos. Si falta un token, se añade en
  `tokens.css` y se muestra en `/sistema`.
- **Todo componente nuevo de `ui/` aparece en `/sistema`** con sus variantes y cuándo usarlo.
- **Claro y oscuro siempre**: revisar los dos antes de dar algo por terminado.
- **Identidad (ADR 0005)**: elevación con sombra (`shadow-md`), no con bordes; badges y avisos con
  fondo de color; sin transiciones ni hover en tarjetas; `--accent` nunca como color de texto
  (para eso `text-accent-text`). Secundario (cian) solo en fondos suaves.
- **Iconos solo con `<Icon name="…" />`** (`src/components/ui/Icon.astro`), con nombres semánticos
  (`aviso`, `cerrar`…): un SVG de Uicons por archivo en `src/components/ui/icons/svg/` (ADR 0006).
  Icono nuevo = descargarlo de Flaticon, guardarlo ahí con su nombre y añadirlo a `NombreIcono`.
  No quitar el crédito del pie.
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
