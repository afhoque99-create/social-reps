import { expect, test } from '@playwright/test'
import { onboard } from './helpers.ts'

test('iPad uses a side rail instead of the bottom tab bar', async ({ page }) => {
  await onboard(page)
  await expect(page.getByTestId('side-rail')).toBeVisible()
  await expect(page.getByTestId('tab-bar')).toBeHidden()

  await page.getByTestId('side-rail').getByRole('link', { name: 'Learn' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Learn' })).toBeVisible()
})
