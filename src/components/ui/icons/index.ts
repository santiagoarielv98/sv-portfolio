import infoPh from '@phosphor-icons/core/bold/info-bold.svg?raw';
import consejoPh from '@phosphor-icons/core/bold/lightbulb-bold.svg?raw';
import avisoPh from '@phosphor-icons/core/bold/warning-bold.svg?raw';
import cerrarPh from '@phosphor-icons/core/bold/x-bold.svg?raw';
import flechaPh from '@phosphor-icons/core/bold/arrow-right-bold.svg?raw';
import externoPh from '@phosphor-icons/core/bold/arrow-square-out-bold.svg?raw';
import solPh from '@phosphor-icons/core/bold/sun-bold.svg?raw';
import lunaPh from '@phosphor-icons/core/bold/moon-bold.svg?raw';
import { uicons } from './uicons';

/** Nombres semánticos: el componente pide «aviso», no «warning-bold». Cambiar de librería no toca el sitio. */
export type NombreIcono = keyof typeof uicons;
export type SetIconos = 'phosphor' | 'uicons';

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

const phosphor: Record<NombreIcono, DatosIcono> = {
  info: desdeSvg(infoPh),
  consejo: desdeSvg(consejoPh),
  aviso: desdeSvg(avisoPh),
  cerrar: desdeSvg(cerrarPh),
  flecha: desdeSvg(flechaPh),
  externo: desdeSvg(externoPh),
  sol: desdeSvg(solPh),
  luna: desdeSvg(lunaPh),
};

const flaticon = Object.fromEntries(
  Object.entries(uicons).map(([nombre, d]) => [
    nombre,
    { viewBox: '0 0 300 300', contenido: `<path d="${d}"/>` },
  ]),
) as Record<NombreIcono, DatosIcono>;

export const iconos: Record<SetIconos, Record<NombreIcono, DatosIcono>> = { phosphor, uicons: flaticon };

export const NOMBRES_ICONOS = Object.keys(uicons) as NombreIcono[];
