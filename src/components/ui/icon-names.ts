/**
 * Iconos disponibles: un SVG de Uicons por archivo en src/icons/ (ADR 0006). Esta lista da el
 * autocompletado y la comprobación de tipos; al añadir un SVG, se añade aquí su nombre.
 */
export const NOMBRES_ICONOS = [
  'aviso',
  'cerrar',
  'consejo',
  'error',
  'exito',
  'externo',
  'flecha',
  'flecha-atras',
  'info',
  'luna',
  'paleta',
  'sol',
] as const;

export type NombreIcono = (typeof NOMBRES_ICONOS)[number];
