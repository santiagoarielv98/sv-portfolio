// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // URL pública actual; cambiar cuando haya dominio propio (docs/roadmap.md).
  site: 'https://santiagoarielv98.vercel.app',
  // astro-icon: los SVG de src/icons/ se usan como <Icon name="archivo" /> (ADR 0006).
  integrations: [mdx(), sitemap(), icon()],
  markdown: {
    // Dos temas de resaltado; global.css elige uno con light-dark() según el tema activo.
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
