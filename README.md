# santiagoarielv

Mi portfolio y el sistema de diseño que lo sostiene. Construido con Astro, Tailwind CSS 4 y MDX.

- **Casos de estudio**: cada proyecto con su problema, arquitectura, decisiones y lo que salió mal.
- **Sistema de diseño**: tokens en dos niveles y temas claro/oscuro con `light-dark()`. Se puede
  ver en `/sistema`.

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

En [`docs/adr/`](docs/adr/): por qué Astro, por qué el sistema de diseño vive aquí por ahora y
cómo funcionan los temas. Lo que viene, en [`docs/roadmap.md`](docs/roadmap.md).
