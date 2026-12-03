import { defineConfig, devices } from '@playwright/test'

const PORT = 4173
const BASE_URL = `http://localhost:${PORT}/social-reps/`
const CI = Boolean(process.env.CI)

// WebKit with the iPhone 16 profile is the main target. Playwright only runs service workers
// in Chromium, so the offline test uses Chromium at the same iPhone size.
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: CI,
  retries: CI ? 1 : 0,
  reporter: CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: BASE_URL,
    trace: 'retain-on-failure',
  },
  webServer: {
    // CI builds once before the end-to-end step; locally, build first so tests see current code.
    command: CI
      ? `npm run preview -- --port ${PORT} --strictPort`
      : `npm run build && npm run preview -- --port ${PORT} --strictPort`,
    url: BASE_URL,
    reuseExistingServer: !CI,
    timeout: 180_000,
  },
  projects: [
    {
      name: 'iphone-webkit',
      use: { ...devices['iPhone 16'] },
      testIgnore: [/offline\.spec\.ts/, /layout\.spec\.ts/],
    },
    {
      name: 'ipad-webkit',
      use: { ...devices['iPad Pro 11'] },
      testMatch: /layout\.spec\.ts/,
    },
    {
      name: 'offline-chromium',
      use: { ...devices['iPhone 16'], browserName: 'chromium' },
      testMatch: /offline\.spec\.ts/,
    },
  ],
})
