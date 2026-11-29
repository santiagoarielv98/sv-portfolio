import { uiconsBold, uiconsRegular } from './uicons';

/**
 * Iconos: Uicons Rounded de Flaticon (ADR 0006). Nombres semánticos: el componente pide «aviso»,
 * no «triangle-warning». Cambiar de librería o de peso no toca el resto del sitio.
 */
export type NombreIcono = keyof typeof uiconsRegular;
export type SetIconos = 'uicons-bold' | 'uicons-medio' | 'uicons-regular';

/** Peso que usa el sitio. */
export const SET_POR_DEFECTO: SetIconos = 'uicons-medio';

interface DatosIcono {
  readonly viewBox: string;
  readonly contenido: string;
}

/** Margen de la cuadrícula de 300: con 20 el glifo se dibuja al ~88 % de su caja. */
const MARGEN = 20;
const VIEWBOX = `${-MARGEN} ${-MARGEN} ${300 + MARGEN * 2} ${300 + MARGEN * 2}`;

/**
 * Uicons solo trae pesos fijos (Regular, Bold). El peso «medio» se consigue engordando Regular con
 * un trazo del mismo color: `stroke-width` 6 añade 3 unidades por cada lado del contorno.
 */
function desdeUicons(paths: Record<NombreIcono, string>, trazo = 0): Record<NombreIcono, DatosIcono> {
  const atributosTrazo = trazo
    ? ` stroke="currentColor" stroke-width="${trazo}" stroke-linejoin="round"`
    : '';
  return Object.fromEntries(
    Object.entries(paths).map(([nombre, d]) => [
      nombre,
      { viewBox: VIEWBOX, contenido: `<path d="${d}"${atributosTrazo}/>` },
    ]),
  ) as Record<NombreIcono, DatosIcono>;
}

export const iconos: Record<SetIconos, Record<NombreIcono, DatosIcono>> = {
  'uicons-bold': desdeUicons(uiconsBold),
  'uicons-medio': desdeUicons(uiconsRegular, 6),
  'uicons-regular': desdeUicons(uiconsRegular),
};

export const NOMBRES_ICONOS = Object.keys(uiconsRegular) as NombreIcono[];
