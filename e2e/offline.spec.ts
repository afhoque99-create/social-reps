import { expect, test } from '@playwright/test'
import { skipInstallGuide } from './helpers.ts'

// Runs in Chromium: Playwright only supports service workers there. Real-device airplane-mode
// checks on the iPhone cover WebKit (see PROGRESS.md).
test('the app reloads offline once the service worker has cached it', async ({ page, context }) => {
  await skipInstallGuide(page)
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1, name: 'Today' })).toBeVisible()

  // The first visit installs the worker; it controls the page from the next load.
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
  })
  await page.reload()
  await expect
    .poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller)))
    .toBe(true)

  await context.setOffline(true)
  await page.reload()
  await expect(page.getByRole('heading', { level: 1, name: 'Today' })).toBeVisible()

  // A lazily loaded screen comes from the precache too.
  await page.getByTestId('tab-bar').getByRole('link', { name: 'Learn' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Learn' })).toBeVisible()
})
