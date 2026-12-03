import { BookOpen, Mic, NotebookPen, Sun, TrendingUp, type LucideIcon } from 'lucide-react'
import { useEffect } from 'react'
import { Navigate, NavLink, Outlet, useLocation } from 'react-router'
import { useSettings } from '../db/hooks'
import { pruneRecordings } from '../db/recordings'
import { shouldShowInstallGuide } from '../lib/platform'

interface Tab {
  to: string
  label: string
  icon: LucideIcon
}

export const TABS: readonly Tab[] = [
  { to: '/today', label: 'Today', icon: Sun },
  { to: '/practice', label: 'Practice', icon: Mic },
  { to: '/log', label: 'Log', icon: NotebookPen },
  { to: '/learn', label: 'Learn', icon: BookOpen },
  { to: '/progress', label: 'Progress', icon: TrendingUp },
]

function focusMain() {
  document.getElementById('main')?.focus()
}

/** The Device check works before setup, so it can be run on a fresh install. */
const OPEN_BEFORE_SETUP: ReadonlySet<string> = new Set(['/settings/device-check'])

export function AppShell() {
  const settings = useSettings()
  const { pathname } = useLocation()
  const retentionDays = settings?.retentionDays

  // Old drill recordings are cleared once per launch, per the retention setting.
  useEffect(() => {
    if (retentionDays !== undefined) void pruneRecordings(retentionDays)
  }, [retentionDays])

  if (shouldShowInstallGuide()) return <Navigate to="/install" replace />
  if (settings === undefined) return <div className="min-h-dvh" />
  if (settings?.onboardedAt === undefined && !OPEN_BEFORE_SETUP.has(pathname)) {
    return <Navigate to="/welcome" replace />
  }

  return (
    <div className="min-h-dvh md:flex">
      {/* A hash link would be read as a route, so the skip link moves focus directly. */}
      <button
        type="button"
        onClick={focusMain}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-xl focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </button>

      <nav
        aria-label="Main"
        data-testid="side-rail"
        className="hidden border-r border-line bg-surface md:sticky md:top-0 md:flex md:h-dvh md:w-56 md:shrink-0 md:flex-col md:gap-1 md:px-3 md:pt-[max(1.5rem,env(safe-area-inset-top))]"
      >
        <p className="px-3 pb-4 text-lg font-bold tracking-tight">Social Reps</p>
        {TABS.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              `tap flex items-center gap-3 rounded-xl px-3 font-medium ${
                isActive ? 'bg-accent-soft text-ink' : 'text-ink-muted hover:bg-surface-2'
              }`
            }
          >
            <tab.icon aria-hidden="true" size={22} />
            {tab.label}
          </NavLink>
        ))}
      </nav>

      <main
        id="main"
        tabIndex={-1}
        className="min-w-0 flex-1 px-safe pt-safe pb-[calc(env(safe-area-inset-bottom)+6rem)] outline-none md:px-8 md:pb-10"
      >
        <Outlet />
      </main>

      <nav
        aria-label="Main"
        data-testid="tab-bar"
        className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 pb-safe backdrop-blur md:hidden"
      >
        <ul className="mx-auto flex max-w-lg">
          {TABS.map((tab) => (
            <li key={tab.to} className="flex-1">
              <NavLink
                to={tab.to}
                className={({ isActive }) =>
                  `tap flex flex-col items-center justify-center gap-0.5 py-1.5 text-xs font-medium ${
                    isActive ? 'text-accent' : 'text-ink-muted'
                  }`
                }
              >
                <tab.icon aria-hidden="true" size={24} />
                <span>{tab.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
