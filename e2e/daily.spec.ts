import { expect, test } from '@playwright/test'
import { onboard } from './helpers.ts'

test('setup leads to Week 1 with a drill, a real-world rep and a baseline reminder', async ({
  page,
}) => {
  await onboard(page)
  await expect(page.getByText(/Week 1 of 26/)).toBeVisible()
  await expect(page.getByRole('heading', { name: '60-second talk' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Say hi and smile at a cashier.' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Finish your baseline' })).toBeVisible()
})

test('a 60-second talk ends on time, counts fillers and earns XP', async ({ page }) => {
  await page.clock.install()
  await onboard(page)
  await page.getByRole('link', { name: 'Start' }).click()
  await expect(page.getByRole('heading', { level: 1, name: '60-second talk' })).toBeVisible()

  await page.getByRole('button', { name: 'Start 60-second talk' }).click()
  await expect(page.getByRole('timer')).toContainText('1:00')
  const fillers = page.getByRole('button', { name: /^Fillers: \d+\. Tap to add one\.$/ })
  await fillers.click()
  await fillers.click()
  await page.getByRole('button', { name: /^Lost thread: 0/ }).click()

  await page.clock.runFor(61_000)
  await expect(page.getByRole('heading', { name: 'Nice — that’s a rep.' })).toBeVisible()
  await expect(page.getByRole('button', { name: /^Fillers: 2\./ })).toBeVisible()
  await page.getByRole('button', { name: 'Continue' }).click()

  await page.getByText('Okay', { exact: true }).click()
  await page.getByRole('button', { name: /Save · \+10 XP/ }).click()
  await expect(page.getByText('+10 XP')).toBeVisible()
  await page.getByRole('link', { name: 'Back to Today' }).click()
  await expect(page.getByText('Done today. Nice work.')).toBeVisible()
  await expect(page.getByText('1-day streak')).toBeVisible()
})

test('logging a rep takes a few taps and pays XP, with a research card the first time', async ({
  page,
}) => {
  await onboard(page)
  await page.getByRole('link', { name: 'Log it' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Log a rep' })).toBeVisible()
  await expect(page.getByLabel(/Ladder rung/)).toHaveValue('rung-01')

  await page.getByText('Conversation', { exact: true }).click()
  await page.getByText('5–10 min', { exact: true }).click()
  await page.getByLabel('Who? (optional)').fill('Priya')
  await page.getByRole('button', { name: 'Save rep' }).click()

  await expect(page.getByText('+25 XP')).toBeVisible()
  await expect(page.getByText('Why this works')).toBeVisible()
  await page.getByRole('link', { name: 'Done' }).click()
  await expect(page.getByText(/This week: Micro-conversations/)).toBeVisible()

  await page.getByTestId('tab-bar').getByRole('link', { name: 'Log' }).click()
  await expect(page.getByText('Conversation with Priya')).toBeVisible()
})

test('a backup survives a round trip', async ({ page }) => {
  await onboard(page)
  await page.goto('./#/log/new')
  await page.getByRole('button', { name: 'Save rep' }).click()
  await expect(page.getByText('+15 XP')).toBeVisible()

  await page.goto('./#/settings/data')
  await page.getByRole('button', { name: 'Back up now' }).click()
  const downloaded = page.waitForEvent('download')
  await page.getByRole('button', { name: /Save backup/ }).click()
  const file = test.info().outputPath('backup.json')
  await (await downloaded).saveAs(file)

  await page.goto('./#/log')
  page.once('dialog', (dialog) => void dialog.accept())
  await page.getByRole('button', { name: /^Delete micro-interaction/ }).click()
  await expect(page.getByText(/Nothing yet/)).toBeVisible()

  await page.goto('./#/settings/data')
  await page.getByLabel('Choose backup file').setInputFiles(file)
  await expect(page.getByText(/1 reps, 0 drills/)).toBeVisible()
  await page.getByRole('button', { name: 'Replace everything on this phone' }).click()
  await expect(page.getByText(/^Restored\./)).toBeVisible()

  await page.goto('./#/log')
  await expect(page.getByText('Micro-interaction', { exact: true })).toBeVisible()
})
