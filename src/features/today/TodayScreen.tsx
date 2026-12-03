import { isStandalone } from '../../lib/platform'
import { LinkButton } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { Screen } from '../../ui/Screen'

// Phase 0 placeholder: proves the install path. The daily loop replaces it in Phase 1.
export function TodayScreen() {
  const installed = isStandalone()

  return (
    <Screen title="Today" subtitle="Your daily coach is on the way.">
      <Card>
        <h2 className="text-lg font-semibold">
          {installed ? 'Installed and ready' : 'Running in a browser tab'}
        </h2>
        <p className="mt-1 text-ink-muted">
          {installed
            ? 'Social Reps opens full-screen from your Home Screen and works offline.'
            : 'Fine for a look around. For the real thing, add Social Reps to your Home Screen.'}
        </p>
      </Card>
      <Card>
        <h2 className="text-lg font-semibold">One quick job first</h2>
        <p className="mt-1 text-ink-muted">
          Run the Device check so the next update fits your iPhone exactly. It takes about five
          minutes.
        </p>
        <LinkButton to="/settings/device-check" className="mt-4 w-full">
          Run the Device check
        </LinkButton>
      </Card>
      <Card>
        <h2 className="text-lg font-semibold">Coming next</h2>
        <p className="mt-1 text-ink-muted">
          Today’s drill, your real-world rep, logging in under 30 seconds, and a streak that
          forgives one missed day.
        </p>
      </Card>
    </Screen>
  )
}
