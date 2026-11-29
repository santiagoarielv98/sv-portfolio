# santiagoarielv

Mi portfolio y el sistema de diseño que lo sostiene. Construido con Astro, Tailwind CSS 4 y MDX.

**En línea:** https://santiagoarielv.pages.dev

- **Casos de estudio**: cada proyecto con su problema, arquitectura, decisiones y lo que salió mal.
- **Sistema de diseño**: tokens en dos niveles, temas claro/oscuro con `light-dark()`, componentes
  con variantes en cva e iconos con astro-icon. Cumple WCAG AA. Se puede ver en `/sistema`.

## Levantarlo

Requisitos: Node 22+ y pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm check      # tipos + formato + build
```

## Cómo lo construí

Con [Claude Code](https://claude.com/claude-code) como compañero de programación, dentro de un
flujo propio: un documento de principios que manda sobre cualquier sugerencia, un briefing antes
de cada tarea, un control antes de cada commit (tipos, formato, build y revisión del diff) y
decisiones documentadas como ADRs. La IA escribe rápido; el criterio, la revisión de cada cambio
y la responsabilidad sobre el código son míos.

## Decisiones

En [`docs/adr/`](docs/adr/): framework, sistema de diseño, temas, despliegue, identidad visual e
iconos. Accesibilidad en [`docs/accesibilidad.md`](docs/accesibilidad.md). Lo que viene, en [`docs/roadmap.md`](docs/roadmap.md).
