import type { Page } from '@playwright/test'

/** Skips the Safari-tab install guide, as tapping "Continue in Safari for now" would. */
export async function skipInstallGuide(page: Page): Promise<void> {
  await page.addInitScript(() => {
    sessionStorage.setItem('social-reps:install-guide-dismissed', '1')
  })
}
