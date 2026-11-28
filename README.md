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

## Decisiones

En [`docs/adr/`](docs/adr/): por qué Astro, por qué el sistema de diseño vive aquí por ahora y
cómo funcionan los temas. Lo que viene, en [`docs/roadmap.md`](docs/roadmap.md).
