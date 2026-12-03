import { expect, test } from '@playwright/test'
import { skipInstallGuide } from './helpers.ts'

test('iPad uses a side rail instead of the bottom tab bar', async ({ page }) => {
  await skipInstallGuide(page)
  await page.goto('./#/today')
  await expect(page.getByRole('heading', { level: 1, name: 'Today' })).toBeVisible()
  await expect(page.getByTestId('side-rail')).toBeVisible()
  await expect(page.getByTestId('tab-bar')).toBeHidden()

  await page.getByTestId('side-rail').getByRole('link', { name: 'Learn' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Learn' })).toBeVisible()
})
