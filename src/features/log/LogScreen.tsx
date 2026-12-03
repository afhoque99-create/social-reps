import { useLiveQuery } from 'dexie-react-hooks'
import { ChevronRight, HeartHandshake, Plus, Trash, TrendingUp } from 'lucide-react'
import { Link } from 'react-router'
import { deleteRep, isString, setMeta } from '../../db/actions'
import { DURATION_LABELS, REP_TYPE_LABELS } from '../../db/constants'
import { db } from '../../db/db'
import { useSettings } from '../../db/hooks'
import { addDays, formatDay, type Day } from '../../domain/dates'
import { currentRung, sortRungs } from '../../domain/ladder'
import { shouldSuggestTherapist } from '../../domain/nudges'
import { useToday } from '../../hooks/useBrowser'
import { Button, LinkButton } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { Screen } from '../../ui/Screen'

async function loadLog(today: Day) {
  const [reps, rungs, people, therapistShown] = await Promise.all([
    db.reps.toArray(),
    db.ladderRungs.toArray(),
    db.people.toArray(),
    db.meta.get('therapistShown'),
  ])
  const newestFirst = reps.toSorted((a, b) => b.at - a.at)
  const lastShown = isString(therapistShown?.value) ? therapistShown.value : undefined
  return {
    reps: newestFirst,
    rungs: sortRungs(rungs),
    names: new Map(people.map((person) => [person.id, person.name])),
    therapist: shouldSuggestTherapist(reps, today, lastShown),
  }
}

function average(values: readonly number[]): string {
  if (values.length === 0) return '–'
  return (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1)
}

export function LogScreen() {
  const settings = useSettings()
  const today = useToday(settings?.dayStartHour)
  const data = useLiveQuery(() => loadLog(today), [today])

  const weekStart = addDays(today, -6)
  const thisWeek = data?.reps.filter((rep) => rep.day >= weekStart) ?? []
  const rung = data ? currentRung(data.rungs) : undefined
  const cleared = data?.rungs.filter((item) => item.clearedAt !== undefined).length ?? 0

  return (
    <Screen title="Log" subtitle="Real conversations are the reps that count most.">
      <LinkButton to="/log/new" className="w-full text-lg">
        <Plus aria-hidden="true" size={22} />
        Log a rep
      </LinkButton>

      {data?.therapist ? <TherapistCard today={today} /> : null}

      <Card>
        <h2 className="text-lg font-bold">Last 7 days</h2>
        <dl className="mt-2 grid grid-cols-3 gap-2 text-center">
          <div>
            <dt className="text-sm text-ink-muted">Reps</dt>
            <dd className="text-2xl font-bold">{thisWeek.length}</dd>
          </div>
          <div>
            <dt className="text-sm text-ink-muted">Nerves before</dt>
            <dd className="text-2xl font-bold">
              {average(thisWeek.map((rep) => rep.nervesBefore))}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-ink-muted">Nerves after</dt>
            <dd className="text-2xl font-bold">
              {average(thisWeek.map((rep) => rep.nervesAfter))}
            </dd>
          </div>
        </dl>
      </Card>

      <Card className="p-0">
        <Link
          to="/log/ladder"
          className="tap flex items-center gap-3 rounded-2xl p-4 hover:bg-surface-2"
        >
          <TrendingUp aria-hidden="true" size={24} className="shrink-0 text-accent" />
          <span className="min-w-0 flex-1">
            <span className="block font-semibold">Exposure ladder</span>
            <span className="block text-ink-muted">
              {rung ? `Now: ${rung.label}` : 'Every rung cleared.'}
            </span>
            <span className="block text-sm text-ink-muted">
              {cleared} of {data?.rungs.length ?? 14} cleared
            </span>
          </span>
          <ChevronRight aria-hidden="true" size={20} className="shrink-0 text-ink-muted" />
        </Link>
      </Card>

      <section aria-labelledby="recent-reps" className="space-y-2">
        <h2 id="recent-reps" className="pt-2 text-lg font-bold">
          Recent reps
        </h2>
        {data && data.reps.length === 0 ? (
          <p className="text-ink-muted">
            Nothing yet. Your first rep can be tiny: a hello and a smile.
          </p>
        ) : null}
        <ul className="space-y-2">
          {data?.reps.slice(0, 20).map((rep) => {
            const name = rep.personId ? data.names.get(rep.personId) : undefined
            return (
              <li key={rep.id} className="rounded-2xl border border-line bg-surface p-3">
                <p className="font-semibold">
                  {REP_TYPE_LABELS[rep.type]}
                  {name ? ` with ${name}` : ''}
                </p>
                <p className="text-sm text-ink-muted">
                  {formatDay(rep.day)} · {DURATION_LABELS[rep.duration]} · nerves {rep.nervesBefore}{' '}
                  → {rep.nervesAfter}
                </p>
                {rep.wentWell ? <p className="mt-1 text-sm">✓ {rep.wentWell}</p> : null}
                {rep.tryNext ? <p className="text-sm">→ {rep.tryNext}</p> : null}
                <Button
                  variant="ghost"
                  className="mt-1 -ml-2 text-sm"
                  aria-label={`Delete ${REP_TYPE_LABELS[rep.type].toLowerCase()} from ${formatDay(rep.day)}`}
                  onClick={() => {
                    if (window.confirm('Delete this rep? Its XP goes too.')) void deleteRep(rep.id)
                  }}
                >
                  <Trash aria-hidden="true" size={16} />
                  Delete
                </Button>
              </li>
            )
          })}
        </ul>
      </section>
    </Screen>
  )
}

function TherapistCard({ today }: { today: Day }) {
  return (
    <Card>
      <h2 className="flex items-center gap-2 text-lg font-bold">
        <HeartHandshake aria-hidden="true" size={22} className="text-accent" />
        Nerves have been running high
      </h2>
      <p className="mt-1">
        For two weeks, your nerves before reps have averaged 8 or more. That’s a lot to carry, and
        you don’t have to carry it alone. Cognitive behavioral therapy (CBT) for social anxiety is
        one of the best-studied ways to make this easier, and a therapist can work alongside these
        reps.
      </p>
      <p className="mt-2 text-sm text-ink-muted">
        If you’re ever in crisis in the US, call or text 988 any time.
      </p>
      <Button
        variant="secondary"
        className="mt-3 w-full"
        onClick={() => void setMeta('therapistShown', today)}
      >
        Thanks, got it
      </Button>
    </Card>
  )
}
