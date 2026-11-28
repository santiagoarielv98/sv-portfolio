# ADR 0003: Tema claro/oscuro con `light-dark()` y tokens semánticos

- Fecha: 2026-11-28
- Estado: Aceptada

## Contexto

La web tiene que verse bien en claro y oscuro, respetar la preferencia del sistema y permitir
cambiarla a mano sin parpadeo al cargar.

## Decisión

- Cada token semántico declara sus dos valores con `light-dark(claro, oscuro)`; el navegador
  elige según `color-scheme`.
- Por defecto `color-scheme: light dark` (manda el sistema). El conmutador pone
  `data-theme="light|dark"` en `<html>`, que fuerza el `color-scheme`, y lo guarda en
  `localStorage`.
- Un script inline en `<head>` aplica el tema guardado antes de pintar.
- Tailwind usa los tokens con `@theme inline`, así que no hacen falta variantes `dark:`.

## Alternativas consideradas

- **Bloque `[data-theme=dark] { … }` que redefine todo**: duplica cada token y obliga a mantener
  dos listas en paralelo.
- **Variantes `dark:` de Tailwind en cada componente**: el tema se reparte por todo el código;
  cambiar la paleta implica tocar componentes.

## Consecuencias

- Positivas: un token = una línea con sus dos valores; los componentes no saben de temas.
- Negativas: `light-dark()` requiere navegadores de 2024 en adelante (aceptable para un portfolio).
- Cuándo revisarla: si se necesitan más de dos temas (p. ej. alto contraste).
