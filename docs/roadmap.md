# Roadmap del portfolio

## v1.0 · contenido y sistema terminados (2026-11-28) ✅

- Astro 7 + Tailwind 4 + MDX con contenido tipado.
- Sistema de diseño «Eléctrica» (ADR 0005): tokens en dos niveles, temas con `light-dark()`,
  sombras «Nítida», estados de color (éxito, aviso, error), iconos Uicons con astro-icon (ADR 0006).
- Componentes con variantes en cva: Button, Badge, Card, Callout, Icon, SectionHeading, PageHero.
- Cada página abre con `PageHero` (la cuadrícula de fondo del inicio).
- Textos del inicio, sobre mí y `/sistema` orientados a recruiters, en primera persona.
- Caso de estudio del portfolio completo (problema, arquitectura, decisiones, lo que salió mal).
- `/sistema` fuera de la navbar: enlazado desde el pie y desde el caso de estudio.
- Comprobado: `pnpm check` en verde; axe sin infracciones en las 6 páginas y los dos temas;
  revisado en escritorio y móvil.

## Decisiones tomadas (2026-11-28)

- Identidad visual: **C · Eléctrica** con ajustes (ADR 0005). Sombras: **solo «Nítida»**.
- Iconos: **SVG de Uicons elegidos por Santiago**, servidos con astro-icon (ADR 0006); crédito en
  `/sistema`.
- Variantes con **cva** y clases con **`cn()`** (clsx + tailwind-merge).
- Experiencia laboral: **sí, con detalle** (empresa, rol, fechas y 2-3 logros, solo lo público).
- Deploy: **Cloudflare** (ADR 0004, pasos en `docs/deploy.md`).
- Uso de IA: **transparente** en README y casos de estudio; commits limpios
  (`proyectos/docs/decisiones/0002`).

## Preguntas para Santiago (bloquean contenido, no código)

- [ ] **Titular, bajada y bio**: reescritos con tono profesional (`src/data/perfil.ts`,
      `sobre-mi.astro`). ¿Te representan?
- [ ] **Experiencia**: datos de cada puesto (empresa, rol, fechas, qué hiciste y qué se puede
      contar públicamente).
- [ ] **Cards**: ¿se quedan las 4 variantes (básica, con acciones, con icono, con imagen)?
- [ ] **Foto o avatar**: ¿sí o no?
- [ ] **Contacto**: ¿solo LinkedIn y GitHub, o también email?

## v1.1 · publicar

- [x] Repo en GitHub (`santiagoarielv98/sv-portfolio`, público).
- [x] CI (GitHub Actions) con `pnpm check`.
- [x] Auditoría de accesibilidad con axe en claro y oscuro (`docs/accesibilidad.md`).
- [x] Deploy en Cloudflare Pages: https://santiagoarielv.pages.dev (previews por rama).
- [ ] Conectar dominio propio (`santiagoarielv.com.ar` ya está en la cuenta de Cloudflare).
- [ ] Sección de experiencia.
- [ ] Imagen Open Graph y favicon propios.
- [ ] Lighthouse ≥ 95 en las cuatro categorías; anotar resultados en el caso de estudio.
- [ ] Automatizar axe con Playwright en el CI.

## v1.2 · profundidad

- [ ] Componentes nuevos: CodeBlock con copiar, Diagram (Mermaid o SVG), Tabs.
- [ ] Sección `/notas` con las explicaciones que salgan de `/explicame`.
- [ ] Caso de estudio del proyecto #2 (jobrunner).

## Más adelante

- Versión en inglés.
- Extraer tokens y componentes a un paquete cuando el proyecto #2 los necesite (ADR 0002).
- Diagramas interactivos de los proyectos (isla React).
