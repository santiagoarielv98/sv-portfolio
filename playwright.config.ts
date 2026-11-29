import { defineConfig, devices } from '@playwright/test';

/**
 * Pruebas de accesibilidad (docs/accesibilidad.md). Corren contra el build de producción servido
 * con `astro preview`: lo que se prueba es lo que se publica.
 */
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // Tope de seguridad: si algo se cuelga, el CI falla en minutos en vez de esperar al timeout del job.
  globalTimeout: 5 * 60_000,
  reporter: process.env.CI ? [['list'], ['github']] : 'list',
  use: { baseURL: 'http://localhost:4322' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    // Node directo, sin `pnpm exec`: el envoltorio de pnpm no reenvía la señal de cierre en Linux y
    // el servidor quedaba vivo al terminar las pruebas, colgando el CI.
    command: 'node ./node_modules/astro/bin/astro.mjs preview --port 4322',
    url: 'http://localhost:4322',
    reuseExistingServer: !process.env.CI,
    gracefulShutdown: { signal: 'SIGTERM', timeout: 5_000 },
  },
});
