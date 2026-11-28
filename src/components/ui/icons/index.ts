import infoPh from '@phosphor-icons/core/bold/info-bold.svg?raw';
import consejoPh from '@phosphor-icons/core/bold/lightbulb-bold.svg?raw';
import avisoPh from '@phosphor-icons/core/bold/warning-bold.svg?raw';
import errorPh from '@phosphor-icons/core/bold/x-circle-bold.svg?raw';
import exitoPh from '@phosphor-icons/core/bold/check-circle-bold.svg?raw';
import cerrarPh from '@phosphor-icons/core/bold/x-bold.svg?raw';
import flechaPh from '@phosphor-icons/core/bold/arrow-right-bold.svg?raw';
import externoPh from '@phosphor-icons/core/bold/arrow-square-out-bold.svg?raw';
import solPh from '@phosphor-icons/core/bold/sun-bold.svg?raw';
import lunaPh from '@phosphor-icons/core/bold/moon-bold.svg?raw';
import { uiconsBold, uiconsRegular } from './uicons';

/** Nombres semánticos: el componente pide «aviso», no «warning-bold». Cambiar de librería no toca el sitio. */
export type NombreIcono = keyof typeof uiconsBold;
export type SetIconos = 'phosphor' | 'uicons-bold-reducido' | 'uicons-regular';

interface DatosIcono {
  readonly viewBox: string;
  readonly contenido: string;
}

/** Del SVG completo de Phosphor se queda con el viewBox y lo que hay dentro de <svg>. */
function desdeSvg(svg: string): DatosIcono {
  const viewBox = /viewBox="([^"]+)"/.exec(svg)?.[1] ?? '0 0 256 256';
  const contenido = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return { viewBox, contenido };
}

/** Uicons usa una cuadrícula de 300. Ampliar el viewBox con margen dibuja el glifo más pequeño. */
function desdeUicons(paths: Record<NombreIcono, string>, margen = 0): Record<NombreIcono, DatosIcono> {
  const viewBox = `${-margen} ${-margen} ${300 + margen * 2} ${300 + margen * 2}`;
  return Object.fromEntries(
    Object.entries(paths).map(([nombre, d]) => [nombre, { viewBox, contenido: `<path d="${d}"/>` }]),
  ) as Record<NombreIcono, DatosIcono>;
}

const phosphor: Record<NombreIcono, DatosIcono> = {
  info: desdeSvg(infoPh),
  consejo: desdeSvg(consejoPh),
  aviso: desdeSvg(avisoPh),
  error: desdeSvg(errorPh),
  exito: desdeSvg(exitoPh),
  cerrar: desdeSvg(cerrarPh),
  flecha: desdeSvg(flechaPh),
  externo: desdeSvg(externoPh),
  sol: desdeSvg(solPh),
  luna: desdeSvg(lunaPh),
};

export const iconos: Record<SetIconos, Record<NombreIcono, DatosIcono>> = {
  phosphor,
  // ~88 %: el mismo trazo grueso, pero el icono ocupa menos dentro de su caja.
  'uicons-bold-reducido': desdeUicons(uiconsBold, 20),
  'uicons-regular': desdeUicons(uiconsRegular),
};

export const NOMBRES_ICONOS = Object.keys(uiconsBold) as NombreIcono[];
