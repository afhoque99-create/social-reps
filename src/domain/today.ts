// What Today shows: one drill, one real-world rep and at most one contextual card.
import { DAILY_DRILLS, unlockedDrills, type DrillId } from '../content/drills'
import type { LocalGroup } from '../content/groups'
import type { Month } from '../content/schema'
import type { LadderRung } from '../db/schema'
import { daysBetween, type Day } from './dates'
import { currentRung } from './ladder'
import { nextMeeting } from './schedule'

/** The day's drill rotates through the month's daily list, unless you swapped it. */
export function dailyDrill(month: Month, dayIndex: number, swapped?: DrillId): DrillId {
  if (swapped) return swapped
  const list = DAILY_DRILLS[month]
  return list[Math.abs(dayIndex) % list.length] ?? 'talk60'
}

/** Swap cycles through every drill unlocked so far. */
export function nextSwap(month: Month, current: DrillId): DrillId {
  const ids = unlockedDrills(month).map((drill) => drill.id)
  const index = ids.indexOf(current)
  return ids[(index + 1) % ids.length] ?? current
}

export type RepSuggestion =
  | { kind: 'group-visit'; group: LocalGroup; day: Day; daysAway: number }
  | { kind: 'rung'; rung: Pick<LadderRung, 'id' | 'label' | 'tier'>; hard: boolean }
  | { kind: 'ladder-done' }

export interface RepInput {
  week: number
  today: Day
  group: LocalGroup | undefined
  groupVisited: boolean
  rungs: readonly Pick<LadderRung, 'id' | 'label' | 'tier' | 'order' | 'clearedAt'>[]
}

/** Weeks 1–3 nudge a first group visit when a meeting is coming up; otherwise, the ladder. */
export function repSuggestion(input: RepInput): RepSuggestion {
  if (input.week <= 3 && !input.groupVisited && input.group?.schedule) {
    const day = nextMeeting(input.group.schedule, input.today)
    if (day) {
      const daysAway = daysBetween(input.today, day)
      if (daysAway <= 2) return { kind: 'group-visit', group: input.group, day, daysAway }
    }
  }
  const rung = currentRung(input.rungs)
  if (!rung) return { kind: 'ladder-done' }
  return { kind: 'rung', rung, hard: rung.tier >= 2 }
}

export type ContextCard =
  { kind: 'baseline' } | { kind: 'milestone' } | { kind: 'backup'; daysSince: number | null }

export interface ContextInput {
  today: Day
  baselineRecorded: boolean
  isLastWeekOfMonth: boolean
  milestoneMet: boolean
  hasData: boolean
  onboardedDay: Day | undefined
  lastBackupDay: Day | undefined
}

export const BACKUP_NUDGE_DAYS = 7

/** Priority: finish the baseline → the month's milestone check → a backup nudge. */
export function contextCard(input: ContextInput): ContextCard | undefined {
  if (!input.baselineRecorded) return { kind: 'baseline' }
  if (input.isLastWeekOfMonth && !input.milestoneMet) return { kind: 'milestone' }
  if (input.hasData) {
    if (input.lastBackupDay) {
      const daysSince = daysBetween(input.lastBackupDay, input.today)
      if (daysSince >= BACKUP_NUDGE_DAYS) return { kind: 'backup', daysSince }
    } else if (input.onboardedDay && daysBetween(input.onboardedDay, input.today) >= 3) {
      return { kind: 'backup', daysSince: null }
    }
  }
  return undefined
}
