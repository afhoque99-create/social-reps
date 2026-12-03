import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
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
          { path: 'settings/device-check', Component: () => <h1>Device check screen</h1> },
        ],
      },
      { path: '/install', Component: () => <h1>Install guide</h1> },
    ],
    { initialEntries: [path] },
  )
  return render(<RouterProvider router={router} />)
}

describe('AppShell', () => {
  it('shows all five tabs and marks the current one', () => {
    renderAt('/today')
    const nav = screen.getByTestId('tab-bar')
    for (const tab of TABS) expect(nav).toHaveTextContent(tab.label)
    expect(screen.getAllByRole('link', { name: 'Today' })[0]).toHaveAttribute(
      'aria-current',
      'page',
    )
  })

  it('renders the Today placeholder with a path to the Device check', async () => {
    renderAt('/today')
    expect(screen.getByRole('heading', { level: 1, name: 'Today' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('link', { name: 'Run the Device check' }))
    expect(screen.getByRole('heading', { name: 'Device check screen' })).toBeInTheDocument()
  })

  it('navigates between tabs', async () => {
    renderAt('/today')
    await userEvent.click(screen.getAllByRole('link', { name: 'Practice' })[0]!)
    expect(screen.getByRole('heading', { name: 'Practice screen' })).toBeInTheDocument()
  })
})
