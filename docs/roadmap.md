# Roadmap del portfolio

## v0.1 · base (2026-11-28) ✅

- Astro 7 + Tailwind 4 + MDX con contenido tipado.
- Tokens en dos niveles, temas claro/oscuro con `light-dark()`, conmutador sin parpadeo.
- Componentes: Button, Badge, Card, Callout, Container, SectionHeading + ProjectCard.
- Páginas: inicio, proyectos, caso de estudio, sistema de diseño, sobre mí, 404.
- Primer caso de estudio (este portfolio), en curso.
- Comprobado: `pnpm check` en verde; revisado en el navegador en escritorio y móvil (375 px), en
  claro y oscuro.

## Decisiones tomadas (2026-11-28)

- Iconos: **SVG de Uicons elegidos por Santiago**, uno por archivo (ADR 0006), con crédito en el pie.
- Sombras: **solo «Nítida»**.

- Experiencia laboral: **sí, con detalle** (empresa, rol, fechas y 2-3 logros, solo lo público).
- Identidad visual: **C · Eléctrica** con ajustes (ADR 0005).
- Deploy: **Cloudflare** (ADR 0004, pasos en `docs/deploy.md`).
- Uso de IA: **transparente** en README y casos de estudio; commits limpios
  (`proyectos/docs/decisiones/0002`).

## Preguntas para Santiago (bloquean contenido, no código)

- [ ] **Experiencia**: datos de cada puesto (empresa, rol, fechas, qué hiciste y qué se puede
      contar públicamente).
- [ ] **Titular y bio**: el texto de inicio y de «Sobre mí» es un borrador. ¿Te representa?
- [ ] **Icono de éxito**: falta un check en círculo (p. ej. `check-circle` de Uicons) para el aviso
      de éxito; hoy va sin icono.
- [ ] **Cards**: ¿se quedan las 4 variantes (básica, con acciones, con icono, con imagen)?
- [ ] **Foto o avatar**: ¿sí o no?
- [ ] **Contacto**: ¿solo LinkedIn y GitHub, o también email?

## v0.2 · publicar

- [x] Repo en GitHub (`santiagoarielv98/sv-portfolio`, público).
- [x] CI (GitHub Actions) con `pnpm check`: verde.
- [ ] Deploy en Cloudflare con previews por rama (`docs/deploy.md`).
- [ ] Imagen Open Graph y favicon propios.
- [ ] Lighthouse ≥ 95 en las cuatro categorías; anotar resultados en el caso de estudio.
- [x] Auditoría de accesibilidad con axe en claro y oscuro: 0 infracciones (`docs/accesibilidad.md`).
- [ ] Automatizar axe con Playwright en el CI.

## v0.3 · identidad y profundidad

- [x] Identidad visual definitiva (ADR 0005): violeta + cian pastel, sombras, sin animaciones.
- [ ] Componentes nuevos: CodeBlock con copiar, Diagram (Mermaid o SVG), Tabs.
- [ ] Sección `/notas` con las explicaciones que salgan de `/explicame`.
- [ ] Página «Cómo trabajo» completa (principios + flujo con IA como caso de estudio).

## Más adelante

- Versión en inglés.
- Extraer tokens a un paquete cuando el proyecto #2 los necesite (ADR 0002).
- Diagramas interactivos de los proyectos (isla React).
