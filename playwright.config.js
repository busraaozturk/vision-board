// @ts-check
import { defineConfig, devices } from '@playwright/test'

const PORT = 4173
const BASE_URL = `http://localhost:${PORT}`
// Service worker yalnızca derlenmiş sürümde var.
const PWA_PORT = 4174
const PWA_URL = `http://localhost:${PWA_PORT}`

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
  },
  webServer: [
    {
      command: `npm run dev -- --port ${PORT} --strictPort`,
      url: BASE_URL,
      reuseExistingServer: !process.env.CI,
      timeout: 30_000,
    },
    {
      command: `npm run build && npm run preview -- --port ${PWA_PORT} --strictPort`,
      url: PWA_URL,
      reuseExistingServer: false,
      timeout: 60_000,
    },
  ],
  projects: [
    { name: 'chromium', testDir: './tests/e2e', use: { ...devices['Desktop Chrome'] } },
    {
      name: 'pwa',
      testDir: './tests/pwa',
      use: { ...devices['Desktop Chrome'], baseURL: PWA_URL },
    },
  ],
})
