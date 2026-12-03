import { ChevronLeft, Settings } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

interface ScreenProps {
  title: string
  subtitle?: string
  /** Shows a back link above the title instead of the settings gear. */
  back?: { to: string; label: string }
  children: ReactNode
}

export function Screen({ title, subtitle, back, children }: ScreenProps) {
  return (
    <div className="mx-auto w-full max-w-3xl pb-6">
      {back ? (
        <Link
          to={back.to}
          className="tap -ml-2 mt-2 inline-flex items-center gap-1 rounded-xl px-2 font-medium text-accent"
        >
          <ChevronLeft aria-hidden="true" size={22} />
          {back.label}
        </Link>
      ) : null}
      <header className="flex items-start gap-3 pt-4 pb-3">
        <div className="min-w-0 flex-1">
          <h1 className="text-[1.75rem] leading-tight font-bold tracking-tight">{title}</h1>
          {subtitle ? <p className="mt-1 text-ink-muted">{subtitle}</p> : null}
        </div>
        {back ? null : (
          <Link
            to="/settings"
            aria-label="Settings"
            className="tap -mr-2 inline-flex items-center justify-center rounded-full text-ink-muted hover:bg-surface-2"
          >
            <Settings aria-hidden="true" size={24} />
          </Link>
        )}
      </header>
      <div className="space-y-4">{children}</div>
    </div>
  )
}
