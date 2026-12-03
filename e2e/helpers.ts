import { expect, type Page } from '@playwright/test'

/** Skips the Safari-tab install guide, as tapping "Continue in Safari for now" would. */
export async function skipInstallGuide(page: Page): Promise<void> {
  await page.addInitScript(() => {
    sessionStorage.setItem('social-reps:install-guide-dismissed', '1')
  })
}

/** The quickest path through first-launch setup: defaults, no recordings, group later. */
export async function onboard(page: Page, name = 'Sam'): Promise<void> {
  await skipInstallGuide(page)
  await page.goto('./')
  await expect(page.getByRole('heading', { name: 'Welcome to Social Reps' })).toBeVisible()
  await page.getByLabel('What should we call you?').fill(name)
  await page.getByRole('button', { name: 'Next' }).click()
  await expect(page.getByRole('heading', { name: 'Your schedule' })).toBeVisible()
  await page.getByRole('button', { name: 'Next' }).click()
  await page.getByRole('button', { name: 'Got it' }).click()
  await expect(page.getByRole('heading', { name: 'Where you’re starting' })).toBeVisible()
  await page.getByRole('button', { name: 'Next' }).click()
  await page.getByRole('button', { name: 'Skip the recordings for now' }).click()
  await expect(page.getByRole('heading', { name: 'Your weekly group' })).toBeVisible()
  await page.getByRole('button', { name: 'Next' }).click()
  await page.getByRole('button', { name: 'Start Week 1' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Today' })).toBeVisible()
}
