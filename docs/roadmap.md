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

- [x] **Titular, bajada y bio**: aprobados (2026-11-29).
- [x] **Cards**: se quedan las 4 variantes.
- [ ] **Foto o avatar**: de momento sin foto (Santiago la pasará más adelante).

## v1.1 · publicar

- [x] Repo en GitHub (`santiagoarielv98/sv-portfolio`, público).
- [x] CI (GitHub Actions) con `pnpm check`.
- [x] Auditoría de accesibilidad con axe en claro y oscuro (`docs/accesibilidad.md`).
- [x] Deploy en Cloudflare Pages: https://santiagoarielv.pages.dev (previews por rama).
- [ ] Dominio propio: `santiagoarielv.com.ar` venció; queda para más adelante.
- [x] Sección de experiencia (Zertify) en el inicio (`src/data/experiencia.ts`).
- [x] Imagen para compartir (`public/og.png`, se regenera con `pnpm og`).
- [x] Favicon y logo «SV» propios (`public/favicon.svg`, `pnpm icons` genera .ico y el icono de iOS).
- [x] Lighthouse (2026-11-29, build de producción, 3 páginas): móvil 99/100/100/100, escritorio
      100/100/100/100 (rendimiento/accesibilidad/buenas prácticas/SEO). Anotado en el caso de estudio.
- [x] axe con Playwright en el CI: 6 páginas × 2 temas (`pnpm test:a11y`).

## v1.2 · profundidad

- [ ] Componentes nuevos: CodeBlock con copiar, Diagram (Mermaid o SVG), Tabs.
- [ ] Sección `/notas` con las explicaciones que salgan de `/explicame`.
- [ ] Caso de estudio del proyecto #2 (jobrunner).

## Más adelante

- Versión en inglés.
- Extraer tokens y componentes a un paquete cuando el proyecto #2 los necesite (ADR 0002).
- Diagramas interactivos de los proyectos (isla React).
