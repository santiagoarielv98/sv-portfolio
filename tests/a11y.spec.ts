import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * WCAG 2.2 AA con axe en cada página y en los dos temas. Si una página nueva no está en la
 * lista, no se audita: añadirla aquí al crearla.
 */
const PAGINAS = [
  '/',
  '/proyectos/',
  '/proyectos/portfolio/',
  '/proyectos/sv-cortito/',
  '/sistema/',
  '/sobre-mi/',
  '/no-existe/',
];
const TEMAS = ['light', 'dark'] as const;
const REGLAS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

for (const pagina of PAGINAS) {
  for (const tema of TEMAS) {
    test(`${pagina} sin infracciones de accesibilidad (${tema})`, async ({ page }) => {
      // El tema se aplica antes de pintar, igual que hace el conmutador al recargar.
      await page.addInitScript((t) => localStorage.setItem('theme', t), tema);
      await page.goto(pagina);

      const { violations } = await new AxeBuilder({ page }).withTags(REGLAS).analyze();
      const resumen = violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
      expect(resumen).toEqual([]);
    });
  }
}
