// Counts behind weekly targets and monthly milestones, computed from your logs.
import type { Measure, Target } from '../content/curriculum'
import type { Duration, RepType } from '../db/constants'
import type { Person, Rep } from '../db/schema'
import { unreachable } from '../lib/unreachable'
import { calendarDay, type Day } from './dates'

export interface ProgressData {
  reps: readonly Pick<Rep, 'day' | 'type' | 'duration' | 'gotLaugh'>[]
  people: readonly Pick<Person, 'createdAt' | 'metDay'>[]
  /** Weeks (1, 13, 26) with a baseline that includes at least one recording or count. */
  baselineWeeks: ReadonlySet<number>
}

export interface Range {
  from: Day
  to: Day
}

export interface TargetProgress {
  target: Target
  done: number
  met: boolean
  /** False for measures tracked from Phase 2 on. */
  available: boolean
}

const SHORT: ReadonlySet<Duration> = new Set(['lt1', '1to2'])
const FIVE_PLUS: ReadonlySet<Duration> = new Set(['5to10', '10to20', '20plus'])
const TALKS: ReadonlySet<RepType> = new Set(['conversation', 'group', 'banter', 'hangout'])

export function isMicroConversation(rep: Pick<Rep, 'type' | 'duration'>): boolean {
  return rep.type === 'micro' || (rep.type === 'conversation' && SHORT.has(rep.duration))
}

export function isFiveMinuteTalk(rep: Pick<Rep, 'type' | 'duration'>): boolean {
  return TALKS.has(rep.type) && FIVE_PLUS.has(rep.duration)
}

function inRange(day: Day, range: Range | undefined): boolean {
  return range === undefined || (day >= range.from && day <= range.to)
}

/** Count for a measure, or null when it isn't tracked yet. */
export function measureCount(
  measure: Measure,
  data: ProgressData,
  range: Range | undefined,
): number | null {
  const reps = data.reps.filter((rep) => inRange(rep.day, range))
  switch (measure) {
    case 'micro':
      return reps.filter(isMicroConversation).length
    case 'convo5':
      return reps.filter(isFiveMinuteTalk).length
    case 'groupVisit':
      return reps.filter((rep) => rep.type === 'group').length
    case 'names':
      return data.people.filter((person) =>
        inRange(person.metDay ?? calendarDay(person.createdAt), range),
      ).length
    case 'baseline':
      return data.baselineWeeks.has(1) ? 1 : 0
    case 'retest13':
      return data.baselineWeeks.has(13) ? 1 : 0
    case 'retest26':
      return data.baselineWeeks.has(26) ? 1 : 0
    case 'laughs':
      return reps.filter((rep) => rep.gotLaugh).length
    case 'hangouts':
      return reps.filter((rep) => rep.type === 'hangout').length
    case 'stories':
    case 'storiesTold':
    case 'improv':
    case 'manual':
      return null
    default:
      return unreachable(measure)
  }
}

export function targetProgress(target: Target, data: ProgressData, period: Range): TargetProgress {
  const count = measureCount(target.measure, data, target.scope === 'ever' ? undefined : period)
  if (count === null) return { target, done: 0, met: false, available: false }
  return { target, done: count, met: count >= target.count, available: true }
}

/** Share of the tracked targets reached, 0–1, with each target capped at done. */
export function overallProgress(progress: readonly TargetProgress[]): number {
  const tracked = progress.filter((item) => item.available)
  if (tracked.length === 0) return 0
  const total = tracked.reduce(
    (sum, item) => sum + Math.min(1, item.done / Math.max(1, item.target.count)),
    0,
  )
  return total / tracked.length
}
