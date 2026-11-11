import { defineConfig, devices } from '@playwright/test'

const port = 4322
// E2E_BASE_URL rejoue les tests contre un déploiement (préversion Vercel ou production).
const deployedUrl = process.env.E2E_BASE_URL

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: {
    baseURL: deployedUrl ?? `http://localhost:${port}`,
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'mobile',
      use: { ...devices['Desktop Chrome'], viewport: { width: 390, height: 844 } },
    },
  ],
  // Les tests tournent sur le site prérendu, tel qu'il sera servi en production.
  webServer: deployedUrl
    ? undefined
    : {
        command: `pnpm build && pnpm preview --port ${port} --strictPort`,
        url: `http://localhost:${port}`,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
})
