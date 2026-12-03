import { useLiveQuery } from 'dexie-react-hooks'
import {
  CircleCheck,
  Flame,
  HardDrive,
  Layers,
  Mic,
  Shuffle,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { MONTHS, weekPlan } from '../../content/curriculum'
import { DRILLS, isDrillId } from '../../content/drills'
import { findGroup } from '../../content/groups'
import { rungTip } from '../../content/ladder'
import { STREAK_COPY } from '../../content/microcopy'
import { markMinimumDay, setMeta } from '../../db/actions'
import { SHARP_HOUR_LABELS } from '../../db/constants'
import { useSettings } from '../../db/hooks'
import type { Settings } from '../../db/schema'
import { calendarDay, formatDay, formatTime, type Day } from '../../domain/dates'
import { monthRange, programPosition, weekRange, type ProgramPosition } from '../../domain/program'
import { overallProgress, targetProgress, type TargetProgress } from '../../domain/progress'
import { computeStreak } from '../../domain/streak'
import {
  contextCard,
  dailyDrill,
  nextSwap,
  repSuggestion,
  type ContextCard,
  type RepSuggestion,
} from '../../domain/today'
import { useToday } from '../../hooks/useBrowser'
import { unreachable } from '../../lib/unreachable'
import { Button, LinkButton } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { Meter } from '../../ui/drill'
import { Screen } from '../../ui/Screen'
import { Sheet } from '../../ui/Sheet'
import { baselineDone, loadToday } from './data'

type TodayData = Awaited<ReturnType<typeof loadToday>>

export function TodayScreen() {
  const settings = useSettings()
  const today = useToday(settings?.dayStartHour)
  const data = useLiveQuery(() => loadToday(today), [today])

  if (!settings || !data) return <Screen title="Today">{null}</Screen>
  return <TodayView settings={settings} today={today} data={data} />
}

function TodayView({ settings, today, data }: { settings: Settings; today: Day; data: TodayData }) {
  const position = programPosition(settings.startDate, today, settings.weekOffset)
  const month = MONTHS[position.month]
  const week = weekPlan(position.week)
  const streak = computeStreak(data.activeDays, today)

  const monthPeriod = monthRange(settings.startDate, position.month, settings.weekOffset)
  const milestone = month.milestone.targets.map((target) =>
    targetProgress(target, data.progress, monthPeriod),
  )
  const weekPeriod = weekRange(settings.startDate, position.week, settings.weekOffset)
  const weekTargets = (week?.targets ?? []).map((target) =>
    targetProgress(target, data.progress, weekPeriod),
  )

  const baseline = data.progress.baselines.find((item) => item.week === 1)
  const context = contextCard({
    today,
    baselineRecorded: baselineDone(baseline),
    isLastWeekOfMonth: position.isLastWeekOfMonth,
    milestoneMet: milestone.every((item) => item.met || !item.available),
    hasData: data.hasData,
    onboardedDay: settings.onboardedAt ? calendarDay(settings.onboardedAt) : undefined,
    lastBackupDay: data.lastBackupDay,
  })

  const subtitle =
    position.daysUntilStart > 0
      ? `Week 1 starts ${formatDay(settings.startDate)}. Warm-ups count.`
      : `Week ${position.week} of 26 · ${month.title}`

  return (
    <Screen title="Today" subtitle={subtitle}>
      <section aria-label="This month" className="space-y-3">
        {week ? (
          <p>
            <span className="font-semibold">{week.title}.</span> {week.focus}
          </p>
        ) : (
          <p>{month.focus}</p>
        )}
        <div>
          <div className="mb-1 flex justify-between gap-3 text-sm">
            <span className="font-semibold">Month {position.month} milestone</span>
            <span className="text-ink-muted">{Math.round(overallProgress(milestone) * 100)}%</span>
          </div>
          <Meter value={overallProgress(milestone)} label={`Month ${position.month} milestone`} />
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-sm font-semibold">
            <Flame aria-hidden="true" size={18} className="text-warning" />
            {streak.count === 0 ? 'Start a streak' : `${streak.count}-day streak`}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-sm font-semibold">
            <Sparkles aria-hidden="true" size={18} className="text-accent" />
            {data.xp} XP
          </span>
        </div>
        <p className="text-sm text-ink-muted">{STREAK_COPY[streak.status]}</p>
      </section>

      <DrillCard position={position} today={today} data={data} />
      <RepCard
        settings={settings}
        position={position}
        today={today}
        data={data}
        weekTargets={weekTargets}
      />
      {context ? (
        <ContextCardView card={context} milestone={milestone} month={position.month} />
      ) : null}

      {streak.status === 'done-today' ? null : <MinimumDay />}

      <Link
        to="/cheats"
        className="tap flex items-center gap-3 rounded-2xl px-1 font-semibold text-accent"
      >
        <Layers aria-hidden="true" size={22} />
        Cheat sheets
      </Link>
    </Screen>
  )
}

function CardLabel({ children }: { children: string }) {
  return <p className="text-sm font-semibold tracking-wide text-accent uppercase">{children}</p>
}

function DrillCard({
  position,
  today,
  data,
}: {
  position: ProgramPosition
  today: Day
  data: TodayData
}) {
  const dayIndex = Math.max(0, position.week - 1) * 7 + position.dayOfWeek
  const drillId = dailyDrill(position.month, dayIndex, isDrillId(data.swap) ? data.swap : undefined)
  const drill = DRILLS[drillId]
  const done = data.drillsToday.some((session) => session.drillId === drillId)

  return (
    <Card>
      <CardLabel>{`Today’s drill · ${drill.minutes} min`}</CardLabel>
      <h2 className="mt-1 text-xl font-bold">{drill.name}</h2>
      <p className="mt-1 text-ink-muted">{drill.summary}</p>
      {done ? (
        <p className="mt-3 flex items-center gap-2 font-semibold text-success">
          <CircleCheck aria-hidden="true" size={20} />
          Done today. Nice work.
        </p>
      ) : null}
      <div className="mt-4 flex gap-2">
        <LinkButton
          to={`/practice/${drill.id}`}
          variant={done ? 'secondary' : 'primary'}
          className="flex-1"
        >
          <Mic aria-hidden="true" size={20} />
          {done ? 'Another round' : 'Start'}
        </LinkButton>
        {done ? null : (
          <Button
            variant="secondary"
            onClick={() => void setMeta(`swap:${today}`, nextSwap(position.month, drillId))}
          >
            <Shuffle aria-hidden="true" size={20} />
            Swap
          </Button>
        )}
      </div>
    </Card>
  )
}

function RepCard({
  settings,
  position,
  today,
  data,
  weekTargets,
}: {
  settings: Settings
  position: ProgramPosition
  today: Day
  data: TodayData
  weekTargets: TargetProgress[]
}) {
  const suggestion: RepSuggestion = repSuggestion({
    week: position.week,
    today,
    group: findGroup(settings.groupId),
    groupVisited: data.progress.reps.some((rep) => rep.type === 'group'),
    rungs: data.rungs,
  })
  const sharp = settings.sharpHours.map((hour) => SHARP_HOUR_LABELS[hour].toLowerCase())

  let title: string
  let detail: string | undefined
  let logTo = '/log/new'
  let hard = false
  switch (suggestion.kind) {
    case 'group-visit': {
      const when =
        suggestion.daysAway === 0
          ? 'Tonight'
          : suggestion.daysAway === 1
            ? 'Tomorrow'
            : formatDay(suggestion.day)
      const time = suggestion.group.schedule
        ? ` at ${formatTime(suggestion.group.schedule.time)}`
        : ''
      title = `Visit ${suggestion.group.name} as a guest`
      detail = `${when}${time}. Guests are welcome: say hi to one person and ask what brought them.`
      logTo = '/log/new?type=group&where=group'
      hard = true
      break
    }
    case 'rung':
      title = suggestion.rung.label
      detail = rungTip(suggestion.rung.id)
      logTo = `/log/new?rung=${suggestion.rung.id}`
      hard = suggestion.hard
      break
    case 'ladder-done':
      title = 'Every rung cleared'
      detail = 'Pick any rep that stretches you a little, and log it.'
      break
  }

  return (
    <Card>
      <CardLabel>Today’s real-world rep</CardLabel>
      <h2 className="mt-1 text-xl font-bold">{title}</h2>
      {detail ? <p className="mt-1 text-ink-muted">{detail}</p> : null}
      {hard && sharp.length > 0 ? (
        <p className="mt-2 text-sm font-semibold">Best in your sharp hours: {sharp.join(', ')}.</p>
      ) : null}
      {weekTargets.length > 0 ? (
        <ul className="mt-3 space-y-1 text-sm">
          {weekTargets.map((item) => (
            <li key={item.target.id} className="flex items-center gap-2">
              {item.met ? (
                <CircleCheck aria-hidden="true" size={18} className="shrink-0 text-success" />
              ) : (
                <Target aria-hidden="true" size={18} className="shrink-0 text-ink-muted" />
              )}
              <span>
                {item.target.scope === 'ever' ? '' : 'This week: '}
                {item.target.label}: {Math.min(item.done, item.target.count)} of {item.target.count}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      <LinkButton to={logTo} className="mt-4 w-full">
        Log it
      </LinkButton>
    </Card>
  )
}

function ContextCardView({
  card,
  milestone,
  month,
}: {
  card: ContextCard
  milestone: TargetProgress[]
  month: number
}) {
  switch (card.kind) {
    case 'baseline':
      return (
        <Card>
          <CardLabel>Your starting line</CardLabel>
          <h2 className="mt-1 text-xl font-bold">Finish your baseline</h2>
          <p className="mt-1 text-ink-muted">
            Three short talks, about 5 minutes. At Weeks 13 and 26 you’ll hear how far you’ve come.
          </p>
          <LinkButton to="/baseline" variant="secondary" className="mt-4 w-full">
            Record the baseline
          </LinkButton>
        </Card>
      )
    case 'milestone':
      return (
        <Card>
          <CardLabel>{`Month ${month} milestone check`}</CardLabel>
          <h2 className="mt-1 flex items-center gap-2 text-xl font-bold">
            <Trophy aria-hidden="true" size={22} className="text-warning" />
            Last week of the month
          </h2>
          <ul className="mt-2 space-y-1">
            {milestone
              .filter((item) => item.available)
              .map((item) => (
                <li key={item.target.id}>
                  {item.met ? '✓ ' : ''}
                  {item.target.label}: {Math.min(item.done, item.target.count)} of{' '}
                  {item.target.count}
                </li>
              ))}
          </ul>
          <p className="mt-2 text-ink-muted">
            Not there yet? That’s normal. A few small reps this week still move it.
          </p>
        </Card>
      )
    case 'backup':
      return (
        <Card>
          <CardLabel>Keep it safe</CardLabel>
          <h2 className="mt-1 flex items-center gap-2 text-xl font-bold">
            <HardDrive aria-hidden="true" size={22} className="text-accent" />
            Back up your progress
          </h2>
          <p className="mt-1 text-ink-muted">
            {card.daysSince === null
              ? 'You haven’t made a backup yet.'
              : `Your last backup was ${card.daysSince} days ago.`}{' '}
            It takes 30 seconds to save a copy to iCloud Drive.
          </p>
          <LinkButton to="/settings/data" variant="secondary" className="mt-4 w-full">
            Back up now
          </LinkButton>
        </Card>
      )
    default:
      return unreachable(card)
  }
}

function MinimumDay() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState<string>()
  const navigate = useNavigate()

  const markMicro = async () => {
    const { xp } = await markMinimumDay('micro')
    setOpen(false)
    setMessage(
      xp > 0 ? `Minimum day done. +${xp} XP, and the streak is safe.` : 'Today already counts.',
    )
  }

  return (
    <div>
      <Button variant="ghost" className="w-full" onClick={() => setOpen(true)}>
        Rough day? Do the minimum
      </Button>
      {message ? (
        <output className="mt-2 block text-center font-semibold text-success">{message}</output>
      ) : null}
      <Sheet open={open} title="Do the minimum" onClose={() => setOpen(false)}>
        <p className="text-ink-muted">
          One tiny rep keeps your streak alive. Bad days get the small version — that’s the plan
          working, not failing.
        </p>
        <div className="mt-4 space-y-2">
          <Button className="w-full" onClick={() => void markMicro()}>
            I did one micro-interaction
          </Button>
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => {
              setOpen(false)
              void navigate('/practice/talk60')
            }}
          >
            Do a 60-second talk
          </Button>
        </div>
        <p className="mt-3 text-sm text-ink-muted">
          A micro-interaction: say hi to a cashier, thank a driver, or ask someone a quick question.
        </p>
      </Sheet>
    </div>
  )
}
