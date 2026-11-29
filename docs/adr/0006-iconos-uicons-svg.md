# ADR 0006: Iconos Uicons como archivos SVG, uno por icono

- Fecha: 2026-11-28
- Estado: Aceptada (iconos elegidos y descargados por Santiago desde Flaticon)

## Contexto

Lucide resultó demasiado fino para la identidad. Se compararon en la web Phosphor Bold y varias
variantes de [Uicons](https://www.flaticon.com/uicons) de Flaticon, incluido un peso medio propio
(Regular engordado con un trazo). Al final Santiago eligió en Flaticon los iconos concretos que
quiere y los descargó como SVG.

## Decisión

- **Un archivo SVG por icono** en `src/components/ui/icons/svg/`, con nombre semántico
  (`aviso.svg`, `cerrar.svg`…). `icons/index.ts` los carga todos con `import.meta.glob`, limpia
  el export (cabecera XML, ids, tamaños fijos) y añade un 7 % de margen por lado (~88 % de la caja).
- **Un solo componente** `<Icon name="…">`; toma el color del texto (`currentColor`).
- **Atribución en el pie** («Iconos: Uicons by Flaticon»), porque la licencia gratuita la exige.

## Alternativas consideradas

- **Fuente de iconos oficial (CSS + woff2)**: ~600 KB para unos 10 iconos y peor accesibilidad.
- **Glifos extraídos de la fuente con un script y peso medio propio**: funcionaba, pero añadir un
  icono exigía regenerar datos; con archivos SVG basta con dejarlos en la carpeta.
- **Phosphor Bold**: MIT y sin atribución, pero a Santiago le gustó más el dibujo de Uicons.

## Consecuencias

- Positivas: añadir un icono es descargarlo y guardarlo con su nombre; sin peticiones extra (se
  incrustan en el HTML).
- Negativas: los SVG de Flaticon vienen en dos cuadrículas (24 y 512); el margen es proporcional,
  así que se ven iguales, pero conviene revisar cada icono nuevo en `/sistema`. Hay que mantener
  el crédito.
- Cuándo revisarla: si se quiere quitar la atribución (licencia Premium o librería MIT).
