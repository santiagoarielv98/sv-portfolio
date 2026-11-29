# ADR 0006: Iconos Uicons Rounded en un peso medio propio, como SVG

- Fecha: 2026-11-28
- Estado: Aceptada (elegida por Santiago tras comparar en `/sistema`)

## Contexto

Lucide resultó demasiado fino para la identidad. Se compararon en la web Phosphor Bold y tres
variantes de [Uicons](https://www.flaticon.com/uicons) Rounded de Flaticon. Santiago prefirió Uicons
al 88 % de su caja, con un grosor entre Bold y Regular, que Uicons no ofrece.

## Decisión

- **Uicons Rounded**, extraídos como paths SVG desde las fuentes oficiales (`fonttools`), solo
  para los iconos que usa el sitio. Datos en `src/components/ui/icons/uicons.ts`.
- **Peso medio propio**: el glifo Regular con un trazo del mismo color (`stroke-width` 6 sobre una
  cuadrícula de 300), que lo engorda 3 unidades por lado.
- **88 % de la caja**: el `viewBox` lleva 20 unidades de margen.
- **Atribución en el pie**, porque la licencia gratuita de Flaticon la exige.
- Un solo componente `<Icon name="…">` con nombres semánticos (`aviso`, `cerrar`…).

## Alternativas consideradas

- **Fuente de iconos oficial (CSS + woff2)**: ~600 KB para usar 10 iconos y peor accesibilidad.
- **Phosphor Bold**: MIT y sin atribución, pero a Santiago le gustó más el dibujo de Uicons.
- **Uicons Bold o Regular tal cual**: uno demasiado grueso y otro demasiado fino.
- **Adelgazar Bold con un filtro SVG (`feMorphology`)**: peor calidad de dibujo y más coste.

## Consecuencias

- Positivas: ~15 KB de datos para todos los iconos, sin peticiones extra; el peso se ajusta
  cambiando un número.
- Negativas: añadir un icono exige volver a extraerlo de la fuente (script en la sesión de
  creación; documentar como script del repo si se añaden a menudo). Hay que mantener el crédito.
- Cuándo revisarla: si se necesitan muchos iconos nuevos o se quiere quitar la atribución
  (licencia Premium o cambio a una librería MIT).
