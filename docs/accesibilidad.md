# Accesibilidad

Objetivo: **WCAG 2.2 nivel AA** en claro y oscuro.

## Auditoría 2026-11-28

**Método**: [axe-core](https://github.com/dequelabs/axe-core) 4.14 sobre las 6 páginas (inicio,
proyectos, caso de estudio, sistema, sobre mí, 404) en los dos temas, con las reglas
`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` y `best-practice`. Además, contraste de
pares de tokens calculado a mano y prueba de navegación con teclado.

### Encontrado y corregido

| Problema                                                            | Dónde                                  | Arreglo                                                               |
| ------------------------------------------------------------------- | -------------------------------------- | --------------------------------------------------------------------- |
| `--subtle` con contraste 3,2-3,9:1 (pide 4,5)                       | etiquetas mono, metadatos, ambos temas | claro L 0,52 · oscuro L 0,64 → ≥4,7:1 sobre bg, surface y elevated    |
| `--muted` con 4,3:1 en oscuro                                       | navegación, textos secundarios         | oscuro L 0,72 → ≥6,9:1                                                |
| Anillo de foco con 2,1:1 en claro (pide 3:1)                        | todo lo enfocable                      | nuevo token `--focus` (violeta oscuro en claro) → 5,5:1               |
| Saltos de nivel de título (h1 → h3)                                 | `/proyectos`                           | `ProjectCard` acepta `nivel` (h2 en `/proyectos`, h3 en secciones)    |
| Código resaltado con 1,1:1 (tema oscuro de Shiki sobre fondo claro) | caso de estudio                        | temas dobles `github-light`/`github-dark` elegidos con `light-dark()` |

### Resultado

- axe: **0 infracciones** en las 6 páginas y los dos temas.
- Pares medidos (claro / oscuro): texto sobre botón primario 8,1 / 10,1 · texto secundario sobre
  su fondo 4,9 / 8,3 · error sobre tarjeta 5,9 / 9,4 · acento como texto 5,5 / 10,8.
- Teclado: el primer Tab muestra «Saltar al contenido»; el foco es visible en todos los elementos.
- Sin animaciones (ADR 0005), así que no hay nada que respetar en `prefers-reduced-motion`.

### Repetición 2026-11-28 (tras rediseñar textos, iconos y cabeceras)

axe de nuevo sobre las 6 páginas en los dos temas: **0 infracciones**.

### No verificado todavía

- Lector de pantalla real (NVDA o VoiceOver).
- Zoom al 200 % y texto con espaciado aumentado.
- La navbar se distingue del fondo por color (1,06:1 en claro, 1,14:1 en oscuro). No es un
  requisito WCAG (no transmite información), pero en claro la diferencia es sutil.

## Automatización (2026-11-29)

`tests/a11y.spec.ts` pasa axe (WCAG 2.2 AA + buenas prácticas) en las 6 páginas y los dos temas
contra el build de producción. Corre en cada push en el CI; en local: `pnpm build && pnpm test:a11y`.
En su primera ejecución encontró dos problemas nuevos, ya corregidos: el enlace del logo con un
nombre accesible distinto del texto visible y un enlace distinguible solo por el color.

## Cómo repetir la auditoría a mano

1. `pnpm add -D axe-core` (se quitó después para no dejar una dependencia sin uso).
2. Con `pnpm dev` levantado, cargar `/node_modules/axe-core/axe.min.js` en cada página y ejecutar
   `axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21aa','wcag22aa'] } })`
   con `data-theme="light"` y `"dark"`.
3. Pendiente (roadmap): automatizarlo con Playwright + axe en el CI.
