# ADR 0005: Identidad «Eléctrica»: pastel, sombras y casi sin movimiento

- Fecha: 2026-11-28
- Estado: Aceptada (elegida por Santiago entre 3 propuestas)

## Contexto

Se compararon tres identidades sobre la web real (A Terminal, B Editorial, C Eléctrica) con un
selector temporal en `/sistema`. Santiago eligió C y pidió ajustes.

## Decisión

- **Tipografía**: Space Grotesk para títulos, Inter para texto, JetBrains Mono para código y etiquetas.
- **Color**: primario violeta pastel (tono 290) para la acción principal, enlaces y foco;
  **secundario cian pastel** (tono 195) solo en fondos suaves (badges de conceptos, botón
  secundario, consejos). Rellenos pastel con texto oscuro en los dos temas.
- **Elevación con sombras, no con bordes**: tarjetas con `--shadow-sm`; los bordes quedan solo
  como separadores (pie, filas de una lista).
- **Badges y avisos con fondo de color**, sin bordes. Los avisos llevan icono (20 px) y,
  opcionalmente, botón de cerrar.
- **Casi sin movimiento**: sin transiciones ni hover en tarjetas; los cambios de color al pasar
  el cursor son instantáneos.
- **Iconos**: componente propio `<Icon>` con nombres semánticos. Librería en comparación (Phosphor
  Bold o Flaticon Uicons Bold Rounded); Lucide descartado por trazo demasiado fino.
- **Navbar** sólida (`--elevated`), sin borde ni transparencia.
- **Elevación**: escala de 4 niveles (`--shadow-xs/sm/md/lg`) con estilo «Nítida» (capas cortas).
  Se descartaron Suave, Teñida, Relieve y Sólida tras compararlas en la web.
- **Accesibilidad**: grises de texto y anillo de foco ajustados a WCAG AA en los dos temas
  (`docs/accesibilidad.md`). Badges sin variante neutra: el stack se muestra como texto.
- **Estados**: éxito (verde), aviso (ámbar) y error (rojo), cada uno con fondo suave y texto
  legible en los dos temas; `--danger` para texto y bordes de error en formularios.

## Alternativas consideradas

- **A · Terminal** (Geist, verde): correcta pero más genérica.
- **B · Editorial** (Fraunces, terracota): cálida, pero transmite más «blog» que «ingeniería».
- **Solo primario, sin secundario**: más sobrio, pero los conceptos y el stack se confundían en
  las tarjetas; el cian los separa sin competir con el violeta.

## Consecuencias

- Positivas: aspecto propio y coherente; menos JavaScript y CSS de animación.
- Negativas: el pastel tiene poco contraste como color de texto; por eso existen
  `--accent-text` y `--*-soft-fg` (más oscuros en claro, más claros en oscuro). No usar
  `--accent` para texto.
- Cuándo revisarla: si el contraste no pasa una auditoría de accesibilidad (Lighthouse/axe).
