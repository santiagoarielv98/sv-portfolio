# ADR 0006: Iconos Uicons como archivos SVG, uno por icono

- Fecha: 2026-11-28
- Estado: Aceptada (iconos elegidos y descargados por Santiago desde Flaticon)

## Contexto

Lucide resultó demasiado fino para la identidad. Se compararon en la web Phosphor Bold y varias
variantes de [Uicons](https://www.flaticon.com/uicons) de Flaticon, incluido un peso medio propio
(Regular engordado con un trazo). Al final Santiago eligió en Flaticon los iconos concretos que
quiere y los descargó como SVG.

## Decisión

- **Un archivo SVG por icono** en `src/icons/`, con nombre semántico (`aviso.svg`, `cerrar.svg`…).
- **[astro-icon](https://github.com/natemoo-re/astro-icon)** los carga, los optimiza con SVGO y
  los reutiliza en la página como `<symbol>` (cada icono se incrusta una vez aunque se use varias).
- **Un envoltorio propio** `ui/Icon.astro`: nombres con tipo (`ui/icon-names.ts`), 20 px por
  defecto y color del texto (`currentColor`).
- **Atribución en `/sistema`** («Iconos: Uicons by Flaticon», sección Iconos). La licencia gratuita
  exige crédito visible; Santiago prefirió no ponerlo en el pie de todas las páginas.

## Alternativas consideradas

- **Fuente de iconos oficial (CSS + woff2)**: ~600 KB para unos 10 iconos y peor accesibilidad.
- **Glifos extraídos de la fuente con un script y peso medio propio**: funcionaba, pero añadir un
  icono exigía regenerar datos; con archivos SVG basta con dejarlos en la carpeta.
- **Cargador propio con `import.meta.glob`** (versión anterior): funcionaba, pero era código a
  mantener que astro-icon ya resuelve, y sin optimización ni reutilización de símbolos.
- **Phosphor Bold**: MIT y sin atribución, pero a Santiago le gustó más el dibujo de Uicons.

## Consecuencias

- Positivas: añadir un icono es descargarlo y guardarlo con su nombre; sin peticiones extra (se
  incrustan en el HTML).
- Negativas: los SVG de Flaticon vienen en dos cuadrículas (24 y 512): revisar cada icono nuevo en
  `/sistema`. Hay que mantener el crédito; si Flaticon lo considerase insuficiente fuera del pie,
  la salida es licencia Premium o cambiar a una librería MIT.
- Cuándo revisarla: si se quiere quitar la atribución (licencia Premium o librería MIT).
