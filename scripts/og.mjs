/**
 * Genera public/og.png (1200×630), la imagen que se ve al compartir el enlace en LinkedIn,
 * WhatsApp, etc. Usa satori (HTML/CSS → SVG) y resvg (SVG → PNG) con las fuentes del sitio.
 *
 * Uso: pnpm og   (volver a ejecutar si cambian nombre, rol o titular en src/data/perfil.ts)
 */
import { readFile, writeFile } from 'node:fs/promises';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const fuente = (ruta) => readFile(new URL(`../node_modules/${ruta}`, import.meta.url));

// Colores del tema oscuro (tokens.css convertidos a hex: satori no entiende oklch).
const c = {
  bg: '#0b0c10',
  grid: '#1f2027',
  fg: '#f4f4f8',
  muted: '#a6a7b3',
  accent: '#c3b1ff',
  accentFg: '#1d1430',
  chipBg: '#1c3a40',
  chipFg: '#9fe6f0',
};

const h = (type, style, children) => ({ type, props: { style, children } });

const stack = ['TypeScript', 'React', 'Next.js', 'NestJS', 'PostgreSQL'];

const arbol = h(
  'div',
  {
    width: '100%',
    height: '100%',
    // Sin esto, satori suma el padding al 100 % y lo de abajo queda fuera del lienzo.
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '72px 80px',
    backgroundColor: c.bg,
    backgroundImage: `linear-gradient(${c.grid} 1px, transparent 1px), linear-gradient(90deg, ${c.grid} 1px, transparent 1px)`,
    backgroundSize: '48px 48px',
    fontFamily: 'Inter',
    color: c.fg,
  },
  [
    h('div', { display: 'flex', alignItems: 'center', gap: '16px' }, [
      h(
        'div',
        {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '56px',
          height: '56px',
          borderRadius: '14px',
          backgroundColor: c.accent,
          color: c.accentFg,
          fontFamily: 'Space Grotesk',
          fontSize: '24px',
          fontWeight: 700,
        },
        'sv',
      ),
      h('div', { fontSize: '26px', color: c.muted }, 'santiagoarielv.pages.dev'),
    ]),
    h('div', { display: 'flex', flexDirection: 'column', gap: '18px' }, [
      h(
        'div',
        {
          fontFamily: 'Space Grotesk',
          fontSize: '76px',
          fontWeight: 700,
          letterSpacing: '-2px',
          lineHeight: 1.05,
        },
        'Santiago Ariel Villanueva',
      ),
      h('div', { fontSize: '36px', color: c.accent, fontWeight: 500 }, 'Desarrollador Full Stack'),
      h(
        'div',
        { fontSize: '30px', color: c.muted },
        'Construyo aplicaciones web, de la interfaz al despliegue.',
      ),
    ]),
    h(
      'div',
      { display: 'flex', gap: '12px' },
      stack.map((t) =>
        h(
          'div',
          {
            display: 'flex',
            padding: '8px 18px',
            borderRadius: '10px',
            backgroundColor: c.chipBg,
            color: c.chipFg,
            fontSize: '24px',
          },
          t,
        ),
      ),
    ),
  ],
);

const svg = await satori(arbol, {
  width: 1200,
  height: 630,
  fonts: [
    { name: 'Inter', data: await fuente('@fontsource/inter/files/inter-latin-400-normal.woff'), weight: 400 },
    { name: 'Inter', data: await fuente('@fontsource/inter/files/inter-latin-500-normal.woff'), weight: 500 },
    {
      name: 'Space Grotesk',
      data: await fuente('@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff'),
      weight: 700,
    },
  ],
});

const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
await writeFile(new URL('../public/og.png', import.meta.url), png);
console.log(`public/og.png generado (${Math.round(png.length / 1024)} KB)`);
