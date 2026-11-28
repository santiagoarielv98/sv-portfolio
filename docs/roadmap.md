# Roadmap del portfolio

## v0.1 · base (2026-11-28) ✅

- Astro 7 + Tailwind 4 + MDX con contenido tipado.
- Tokens en dos niveles, temas claro/oscuro con `light-dark()`, conmutador sin parpadeo.
- Componentes: Button, Badge, Card, Callout, Container, SectionHeading + ProjectCard.
- Páginas: inicio, proyectos, caso de estudio, sistema de diseño, sobre mí, 404.
- Primer caso de estudio (este portfolio), en curso.
- Comprobado: `pnpm check` en verde; revisado en el navegador en escritorio y móvil (375 px), en
  claro y oscuro.

## Preguntas para Santiago (bloquean contenido, no código)

- [ ] **Titular y bio**: el texto de inicio y de «Sobre mí» es un borrador. ¿Te representa?
- [ ] **Experiencia laboral**: ¿quieres una sección de experiencia (Zertify y anteriores)? ¿Qué se
      puede contar públicamente?
- [ ] **Foto o avatar**: ¿sí o no?
- [ ] **Identidad visual**: el verde y Geist son provisionales. Trae 2-3 webs que te gusten.
- [ ] **Contacto**: ¿solo LinkedIn y GitHub, o también email?
- [ ] **Dominio y deploy**: ¿sustituimos el portfolio actual de `santiagoarielv98.vercel.app`?

## v0.2 · publicar

- [ ] Crear repo en GitHub y primer commit.
- [ ] CI (GitHub Actions) con `pnpm check`.
- [ ] Deploy en Vercel (o Cloudflare Pages) con previews por rama.
- [ ] Imagen Open Graph y favicon propios.
- [ ] Lighthouse ≥ 95 en las cuatro categorías; anotar resultados en el caso de estudio.

## v0.3 · identidad y profundidad

- [ ] Identidad visual definitiva (ADR).
- [ ] Componentes nuevos: CodeBlock con copiar, Diagram (Mermaid o SVG), Tabs.
- [ ] Sección `/notas` con las explicaciones que salgan de `/explicame`.
- [ ] Página «Cómo trabajo» completa (principios + flujo con IA como caso de estudio).

## Más adelante

- Versión en inglés.
- Extraer tokens a un paquete cuando el proyecto #2 los necesite (ADR 0002).
- Diagramas interactivos de los proyectos (isla React).
