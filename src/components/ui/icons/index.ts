/**
 * Iconos del sitio (ADR 0006): SVG de Uicons de Flaticon guardados en ./svg, uno por archivo y con
 * nombre semántico (`aviso.svg`, `cerrar.svg`…). Para añadir uno, se descarga de Flaticon y se deja
 * en esa carpeta con su nombre: no hay que tocar código.
 */
const archivos = import.meta.glob<string>('./svg/*.svg', { query: '?raw', import: 'default', eager: true });

interface DatosIcono {
  readonly viewBox: string;
  readonly contenido: string;
}

/** Margen alrededor del dibujo: con 7 % por lado el icono ocupa ~88 % de su caja. */
const MARGEN = 0.07;

/** Se queda con el viewBox y el dibujo; quita la cabecera XML, ids y tamaños fijos del export. */
function limpiar(svg: string): DatosIcono {
  const [x = 0, y = 0, ancho = 24, alto = 24] = (/viewBox="([^"]+)"/.exec(svg)?.[1] ?? '0 0 24 24')
    .split(/[\s,]+/)
    .map(Number);
  const m = ancho * MARGEN;
  const contenido = svg
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .replace(/\s(id|data-name)="[^"]*"/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return { viewBox: `${x - m} ${y - m} ${ancho + m * 2} ${alto + m * 2}`, contenido };
}

export const iconos = Object.fromEntries(
  Object.entries(archivos).map(([ruta, svg]) => [/([^/]+)\.svg$/.exec(ruta)![1], limpiar(svg)]),
) as Record<NombreIcono, DatosIcono>;

export type NombreIcono =
  | 'aviso'
  | 'cerrar'
  | 'consejo'
  | 'error'
  | 'externo'
  | 'flecha'
  | 'flecha-atras'
  | 'info'
  | 'luna'
  | 'paleta'
  | 'sol';

export const NOMBRES_ICONOS = Object.keys(iconos).sort() as NombreIcono[];
