import { expect, test } from '@playwright/test'
import { onboard, skipInstallGuide } from './helpers.ts'

test('an iPhone Safari tab gets the install guide, then setup', async ({ page }) => {
  await page.goto('./')
  await expect(
    page.getByRole('heading', { name: 'Add Social Reps to your Home Screen' }),
  ).toBeVisible()
  await expect(page.getByText('won’t carry over')).toBeVisible()

  await page.getByRole('button', { name: 'Continue in Safari for now' }).click()
  await expect(page.getByRole('heading', { name: 'Welcome to Social Reps' })).toBeVisible()
})

test('after setup, the tabs, Settings and the Device check all open', async ({ page }) => {
  await onboard(page)
  const tabBar = page.getByTestId('tab-bar')
  await expect(tabBar).toBeVisible()
  await tabBar.getByRole('link', { name: 'Practice' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Practice' })).toBeVisible()

  await page.getByRole('link', { name: 'Settings' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Settings' })).toBeVisible()
  await page.getByRole('link', { name: /Device check/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Device check' })).toBeVisible()
  await expect(page.locator('p', { hasText: 'Running in a browser tab' })).toBeVisible()
})

test('the Device check round-trips binary data through IndexedDB', async ({ page }) => {
  await skipInstallGuide(page)
  await page.goto('./#/settings/device-check')
  const database = page.locator('div[aria-live="polite"]', { hasText: 'Database' })
  await expect(database).toContainText('Works', { timeout: 15_000 })
  await expect(database).toContainText('ArrayBuffer OK')
})

test('theme and text size choices apply and survive a reload', async ({ page }) => {
  await onboard(page)
  await page.goto('./#/settings')
  await page.getByText('Dark', { exact: true }).click()
  await page.getByText('Extra large', { exact: true }).click()

  const html = page.locator('html')
  await expect(html).toHaveAttribute('data-theme', 'dark')
  await expect(html).toHaveAttribute('data-text-size', 'xlarge')

  await page.reload()
  await expect(html).toHaveAttribute('data-theme', 'dark')
  await expect(html).toHaveAttribute('data-text-size', 'xlarge')
})

test('the shipped page carries the CSP and the iOS web-app tags', async ({ page }) => {
  const response = await page.goto('./')
  const html = (await response?.text()) ?? ''
  expect(html).toContain('http-equiv="Content-Security-Policy"')
  expect(html).toContain('viewport-fit=cover')
  expect(html).toContain('apple-touch-icon')
})
