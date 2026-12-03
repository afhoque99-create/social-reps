// Group meeting days, such as "1st and 3rd Thursdays" or "the last Tuesday".
import type { GroupSchedule } from '../content/groups'
import { addDays, dayOfMonth, daysInMonth, weekdayOf, type Day } from './dates'

export function meetsOn(schedule: GroupSchedule, day: Day): boolean {
  if (weekdayOf(day) !== schedule.weekday) return false
  if (!schedule.nth) return true
  const date = dayOfMonth(day)
  const occurrence = Math.ceil(date / 7)
  const isLast = date + 7 > daysInMonth(day)
  return schedule.nth.some((nth) => nth === occurrence || (nth === -1 && isLast))
}

/** The next meeting on or after `from`, looking ahead up to ~10 weeks. */
export function nextMeeting(schedule: GroupSchedule, from: Day, horizonDays = 70): Day | undefined {
  for (let offset = 0; offset <= horizonDays; offset += 1) {
    const day = addDays(from, offset)
    if (meetsOn(schedule, day)) return day
  }
  return undefined
}
