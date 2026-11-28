# ADR 0001: Usar Astro para el portfolio

- Fecha: 2026-11-28
- Estado: Aceptada

## Contexto

El portfolio es un sitio de contenido: casos de estudio, notas y algún diagrama interactivo. Tiene
que ser rápido, accesible y fácil de escribir. Mis proyectos full stack irán en Next.js/React.

## Decisión

Astro 7 con salida estática, contenido en MDX validado con Zod (content collections) y Tailwind 4.

## Alternativas consideradas

- **Next.js**: es el stack de mis proyectos, pero aquí añadiría un runtime de React que la web no
  necesita y más configuración para el contenido.
- **HTML + CSS a mano**: aprendería mucho, pero sin contenido tipado ni componentes acabaría
  copiando y pegando.

## Consecuencias

- Positivas: HTML sin JavaScript por defecto; MDX con schema (si un caso de estudio está mal, no
  compila); islas React cuando haga falta.
- Negativas: los componentes `.astro` no sirven en un proyecto React; cuando el sistema de diseño
  se reutilice, habrá que portar los componentes (los tokens sí valen tal cual).
- Cuándo revisarla: si el portfolio necesita lógica de servidor compleja (autenticación, panel).
