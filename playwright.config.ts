import { defineConfig, devices } from '@playwright/test';

/**
 * Pruebas de accesibilidad (docs/accesibilidad.md). Corren contra el build de producción servido
 * con `astro preview`: lo que se prueba es lo que se publica.
 */
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: 'http://localhost:4322' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'pnpm exec astro preview --port 4322',
    url: 'http://localhost:4322',
    reuseExistingServer: !process.env.CI,
  },
});
