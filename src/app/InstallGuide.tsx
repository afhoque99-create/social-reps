import {
  Ellipsis,
  Smartphone,
  SquarePlus,
  ToggleRight,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { dismissInstallGuide, isStandalone } from '../lib/platform'
import { Button } from '../ui/Button'

function Step({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <li className="flex gap-3 rounded-2xl border border-line bg-surface p-4">
      <Icon aria-hidden="true" className="mt-0.5 shrink-0 text-accent" size={24} />
      <p>{children}</p>
    </li>
  )
}

export function InstallGuide() {
  const navigate = useNavigate()
  if (isStandalone()) return <Navigate to="/today" replace />

  const continueInBrowser = () => {
    dismissInstallGuide()
    void navigate('/today', { replace: true })
  }

  return (
    <main className="mx-auto min-h-dvh max-w-lg px-safe pt-safe pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="pt-8">
        <img
          src={`${import.meta.env.BASE_URL}logo.svg`}
          alt=""
          width={72}
          height={72}
          className="rounded-2xl"
        />
        <h1 className="mt-5 text-3xl leading-tight font-bold tracking-tight">
          Add Social Reps to your Home Screen
        </h1>
        <p className="mt-2 text-ink-muted">
          It opens full-screen, works offline and keeps your data on this iPhone.
        </p>

        <ol className="mt-6 space-y-3" aria-label="Steps">
          <Step icon={Ellipsis}>
            Tap <strong>•••</strong> at the bottom right, then <strong>Share</strong>. If your
            Safari tabs sit at the top or bottom, tap <strong>Share</strong> directly.
          </Step>
          <Step icon={SquarePlus}>
            Scroll down and tap <strong>Add to Home Screen</strong>. Not there? Tap{' '}
            <strong>Edit Actions</strong> at the bottom of the list and add it.
          </Step>
          <Step icon={ToggleRight}>
            Keep <strong>Open as Web App</strong> turned on, then tap <strong>Add</strong>.
          </Step>
          <Step icon={Smartphone}>
            Open <strong>Social Reps</strong> from your Home Screen.
          </Step>
        </ol>

        <div role="note" className="mt-6 flex gap-3 rounded-2xl border border-line bg-surface p-4">
          <TriangleAlert aria-hidden="true" className="mt-0.5 shrink-0 text-warning" size={24} />
          <p>
            <strong>Use the Home Screen app, not this tab.</strong> Your iPhone keeps the app’s data
            separate from Safari, so anything you save here won’t carry over.
          </p>
        </div>

        <Button variant="secondary" className="mt-6 w-full" onClick={continueInBrowser}>
          Continue in Safari for now
        </Button>
      </div>
    </main>
  )
}
