// Where you are in the 26-week plan. Week 1 starts on the start date; each repeated week
// (weekOffset) pushes the plan back by seven days.
import type { Month } from '../content/schema'
import { addDays, daysBetween, type Day } from './dates'

export const PROGRAM_WEEKS = 26

/** First and last week of each month (Appendix A). */
export const MONTH_WEEKS: Record<Month, readonly [number, number]> = {
  1: [1, 4],
  2: [5, 8],
  3: [9, 13],
  4: [14, 17],
  5: [18, 22],
  6: [23, 26],
}

export interface ProgramPosition {
  /** 1-based. Days before the start date count as Week 1. */
  week: number
  month: Month
  /** True after Week 26. */
  graduated: boolean
  /** Days until the start date (0 once started). */
  daysUntilStart: number
  /** Day index within the week, 0–6. */
  dayOfWeek: number
  isLastWeekOfMonth: boolean
}

export function programWeek(startDate: Day, today: Day, weekOffset = 0): number {
  const days = daysBetween(startDate, today)
  if (days < 0) return 1
  return Math.max(1, Math.floor(days / 7) + 1 - weekOffset)
}

export function monthForWeek(week: number): Month {
  if (week <= 4) return 1
  if (week <= 8) return 2
  if (week <= 13) return 3
  if (week <= 17) return 4
  if (week <= 22) return 5
  return 6
}

export function programPosition(startDate: Day, today: Day, weekOffset = 0): ProgramPosition {
  const days = daysBetween(startDate, today)
  const week = programWeek(startDate, today, weekOffset)
  const month = monthForWeek(week)
  return {
    week,
    month,
    graduated: week > PROGRAM_WEEKS,
    daysUntilStart: Math.max(0, -days),
    dayOfWeek: days < 0 ? 0 : (((days - weekOffset * 7) % 7) + 7) % 7,
    isLastWeekOfMonth: week <= PROGRAM_WEEKS && MONTH_WEEKS[month][1] === week,
  }
}

/** First and last day of a program week, using today's week offset. */
export function weekRange(startDate: Day, week: number, weekOffset = 0): { from: Day; to: Day } {
  const from = addDays(startDate, (week - 1 + weekOffset) * 7)
  return { from, to: addDays(from, 6) }
}

/** First and last day of a month, assuming no further repeats. */
export function monthRange(startDate: Day, month: Month, weekOffset = 0): { from: Day; to: Day } {
  const [first, last] = MONTH_WEEKS[month]
  return {
    from: weekRange(startDate, first, weekOffset).from,
    to: weekRange(startDate, last, weekOffset).to,
  }
}
