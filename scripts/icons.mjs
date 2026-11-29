/**
 * Genera los iconos rasterizados a partir de public/favicon.svg (el logo «SV»):
 *   public/favicon.ico          16, 32 y 48 px (navegadores que no usan SVG)
 *   public/apple-touch-icon.png 180 px (acceso directo en iOS)
 *
 * Uso: pnpm icons   (volver a ejecutar si cambia favicon.svg)
 */
import { readFile, writeFile } from 'node:fs/promises';
import { Resvg } from '@resvg/resvg-js';

const svg = await readFile(new URL('../public/favicon.svg', import.meta.url), 'utf8');
const png = (tamano) => new Resvg(svg, { fitTo: { mode: 'width', value: tamano } }).render().asPng();

/** ICO con imágenes PNG dentro (formato admitido desde Windows Vista y por todos los navegadores). */
function ico(imagenes) {
  const cabecera = Buffer.alloc(6);
  cabecera.writeUInt16LE(0, 0); // reservado
  cabecera.writeUInt16LE(1, 2); // tipo: icono
  cabecera.writeUInt16LE(imagenes.length, 4);

  let desplazamiento = 6 + 16 * imagenes.length;
  const entradas = imagenes.map(({ tamano, datos }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(tamano >= 256 ? 0 : tamano, 0); // ancho
    e.writeUInt8(tamano >= 256 ? 0 : tamano, 1); // alto
    e.writeUInt16LE(1, 4); // planos
    e.writeUInt16LE(32, 6); // bits por píxel
    e.writeUInt32LE(datos.length, 8);
    e.writeUInt32LE(desplazamiento, 12);
    desplazamiento += datos.length;
    return e;
  });

  return Buffer.concat([cabecera, ...entradas, ...imagenes.map((i) => i.datos)]);
}

const tamanos = [16, 32, 48];
await writeFile(
  new URL('../public/favicon.ico', import.meta.url),
  ico(tamanos.map((tamano) => ({ tamano, datos: png(tamano) }))),
);
await writeFile(new URL('../public/apple-touch-icon.png', import.meta.url), png(180));
console.log('public/favicon.ico y public/apple-touch-icon.png generados');
