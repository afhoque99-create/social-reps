import { ChevronRight, Layers, Lock } from 'lucide-react'
import { Link } from 'react-router'
import { MONTHS } from '../../content/curriculum'
import { DRILL_IDS, DRILLS } from '../../content/drills'
import { MONTHS as MONTH_LIST, type Month } from '../../content/schema'
import { useSettings } from '../../db/hooks'
import { MONTH_WEEKS, programPosition } from '../../domain/program'
import { useToday } from '../../hooks/useBrowser'
import { Card } from '../../ui/Card'
import { Screen } from '../../ui/Screen'

export function PracticeScreen() {
  const settings = useSettings()
  const today = useToday(settings?.dayStartHour)
  const current: Month = settings
    ? programPosition(settings.startDate, today, settings.weekOffset).month
    : 1

  const months = MONTH_LIST.filter((month) => DRILL_IDS.some((id) => DRILLS[id].month === month))

  return (
    <Screen title="Practice" subtitle="Short drills with a timer. Earlier months stay open.">
      {months.map((month) => {
        const locked = month > current
        return (
          <section key={month} aria-labelledby={`month-${month}`} className="space-y-2">
            <h2 id={`month-${month}`} className="pt-2 text-lg font-bold">
              Month {month}: {MONTHS[month].title}
            </h2>
            {locked ? (
              <p className="text-sm text-ink-muted">Unlocks in Week {MONTH_WEEKS[month][0]}.</p>
            ) : null}
            <ul className="space-y-2">
              {DRILL_IDS.filter((id) => DRILLS[id].month === month).map((id) => {
                const drill = DRILLS[id]
                const body = (
                  <>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{drill.name}</span>
                      <span className="block text-ink-muted">{drill.summary}</span>
                      <span className="block text-sm text-ink-muted">
                        About {drill.minutes} min
                      </span>
                    </span>
                    {locked ? (
                      <Lock aria-label="Locked" size={20} className="shrink-0 text-ink-muted" />
                    ) : (
                      <ChevronRight
                        aria-hidden="true"
                        size={20}
                        className="shrink-0 text-ink-muted"
                      />
                    )}
                  </>
                )
                return (
                  <li key={id}>
                    {locked ? (
                      <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 opacity-60">
                        {body}
                      </div>
                    ) : (
                      <Link
                        to={`/practice/${id}`}
                        className="tap flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-sm hover:bg-surface-2"
                      >
                        {body}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
      <p className="text-sm text-ink-muted">More drills unlock as the months go on.</p>

      <Card className="p-0">
        <Link
          to="/cheats"
          className="tap flex items-center gap-3 rounded-2xl p-4 hover:bg-surface-2"
        >
          <Layers aria-hidden="true" size={24} className="text-accent" />
          <span className="flex-1">
            <span className="block font-semibold">Cheat sheets</span>
            <span className="block text-ink-muted">Openers, follow-ups, exits and more.</span>
          </span>
          <ChevronRight aria-hidden="true" size={20} className="text-ink-muted" />
        </Link>
      </Card>
    </Screen>
  )
}
