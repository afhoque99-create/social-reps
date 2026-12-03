import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { saveSettings } from '../db/actions'
import { db } from '../db/db'
import { logicalDay } from '../domain/dates'
import { TodayScreen } from '../features/today/TodayScreen'
import { AppShell, TABS } from './AppShell'

function renderAt(path: string) {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        Component: AppShell,
        children: [
          { path: 'today', Component: TodayScreen },
          { path: 'practice', Component: () => <h1>Practice screen</h1> },
          { path: 'practice/:drillId', Component: () => <h1>Drill screen</h1> },
          { path: 'log/new', Component: () => <h1>Log a rep screen</h1> },
          { path: 'settings/device-check', Component: () => <h1>Device check screen</h1> },
        ],
      },
      { path: '/install', Component: () => <h1>Install guide</h1> },
      { path: '/welcome', Component: () => <h1>Welcome screen</h1> },
    ],
    { initialEntries: [path] },
  )
  return render(<RouterProvider router={router} />)
}

beforeEach(async () => {
  await db.delete({ disableAutoOpen: false })
  await db.open()
})

async function onboard() {
  await saveSettings({ name: 'Sam', startDate: logicalDay(), onboardedAt: Date.now() })
}

describe('AppShell', () => {
  it('sends a first launch to setup, but lets the Device check run first', async () => {
    renderAt('/today')
    expect(await screen.findByRole('heading', { name: 'Welcome screen' })).toBeInTheDocument()
    renderAt('/settings/device-check')
    expect(await screen.findByRole('heading', { name: 'Device check screen' })).toBeInTheDocument()
  })

  it('shows all five tabs and marks the current one', async () => {
    await onboard()
    renderAt('/today')
    const nav = await screen.findByTestId('tab-bar')
    for (const tab of TABS) expect(nav).toHaveTextContent(tab.label)
    expect(screen.getAllByRole('link', { name: 'Today' })[0]).toHaveAttribute(
      'aria-current',
      'page',
    )
  })

  it('shows Week 1 with today’s drill and real-world rep', async () => {
    await onboard()
    renderAt('/today')
    expect(await screen.findByText(/Week 1 of 26/)).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: '60-second talk' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Say hi and smile at a cashier.' }),
    ).toBeInTheDocument()
    await userEvent.click(screen.getByRole('link', { name: 'Start' }))
    expect(screen.getByRole('heading', { name: 'Drill screen' })).toBeInTheDocument()
  })

  it('opens Log a rep from the rep card', async () => {
    await onboard()
    renderAt('/today')
    await userEvent.click(await screen.findByRole('link', { name: 'Log it' }))
    expect(screen.getByRole('heading', { name: 'Log a rep screen' })).toBeInTheDocument()
  })

  it('navigates between tabs', async () => {
    await onboard()
    renderAt('/today')
    await screen.findByTestId('tab-bar')
    await userEvent.click(screen.getAllByRole('link', { name: 'Practice' })[0]!)
    expect(screen.getByRole('heading', { name: 'Practice screen' })).toBeInTheDocument()
  })
})
