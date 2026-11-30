# ADR 0007: Diagramas como SVG propio con tokens

- Fecha: 2026-11-29
- Estado: Aceptada

## Contexto

Los casos de estudio explican arquitecturas, y hasta ahora los diagramas eran dibujos ASCII en
bloques de código: se ven pobres, no se adaptan al móvil y un lector de pantalla los lee como una
sopa de caracteres. Necesito diagramas que sigan el tema claro/oscuro (incluido el conmutador),
sin romper la regla de cero JavaScript por defecto (ADR 0002).

## Decisión

Cada diagrama es un **componente Astro con un SVG escrito a mano** (`src/components/diagramas/`),
envuelto en `<Diagrama pie="…">` (`src/components/Diagrama.astro`), que lo pone en un `<figure>`
con su pie.

- Colores solo con tokens semánticos (`--elevated`, `--border`, `--muted`, `--accent-soft`…), así
  cambian con el tema igual que el resto de la web.
- Accesible: `role="img"` con `<title>` y `<desc>` que cuentan lo que muestra el diagrama.
- Formato vertical (480 de ancho) para que el texto siga siendo legible en móvil.
- Cero JavaScript: el SVG va en el HTML.

## Alternativas consideradas

- **Mermaid en el navegador**: lo más rápido de escribir, pero carga cientos de KB de JavaScript.
- **Mermaid renderizado al compilar** (rehype-mermaid): necesita un navegador en el build y genera
  colores fijos que no siguen los tokens ni el conmutador de tema.
- **Imágenes exportadas** (Excalidraw, Figma): dos versiones por tema, texto no seleccionable y
  difíciles de mantener al cambiar la arquitectura.

## Consecuencias

- Positivas: diagramas con la identidad del sistema de diseño, en los dos temas, accesibles y sin
  JS.
- Negativas / lo que acepto: dibujar cada diagrama a mano lleva más tiempo que escribirlo en
  Mermaid. En los README de GitHub, en cambio, sí uso Mermaid, porque GitHub lo dibuja solo.
- Cuándo revisarla: si llego a tener muchos diagramas y mantenerlos a mano se vuelve lento.
