// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // URL pública actual; cambiar cuando haya dominio propio (docs/roadmap.md).
  site: 'https://santiagoarielv98.vercel.app',
  integrations: [mdx(), sitemap()],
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
