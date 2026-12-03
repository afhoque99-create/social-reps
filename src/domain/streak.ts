// "Never miss twice": one missed day keeps the streak alive; two in a row end the run.
// Today never counts as a miss, because the day isn't over yet.
import { addDays, type Day } from './dates'

export type StreakStatus =
  /** Nothing logged yet. */
  | 'new'
  /** Today already counts. */
  | 'done-today'
  /** Yesterday counted; today is still open. */
  | 'on-track'
  /** Yesterday was missed: one rep, drill or minimum day today keeps it alive. */
  | 'keep-alive'
  /** Two days in a row were missed: a fresh run starts with the next rep. */
  | 'fresh-start'

export interface Streak {
  /** Active days in the current run. */
  count: number
  status: StreakStatus
}

export function computeStreak(activeDays: ReadonlySet<Day>, today: Day): Streak {
  if (activeDays.size === 0) return { count: 0, status: 'new' }

  let earliest = today
  for (const day of activeDays) if (day < earliest) earliest = day

  const activeToday = activeDays.has(today)
  let count = activeToday ? 1 : 0
  let misses = 0
  for (let day = addDays(today, -1); day >= earliest; day = addDays(day, -1)) {
    if (activeDays.has(day)) {
      count += 1
      misses = 0
    } else {
      misses += 1
      if (misses === 2) break
    }
  }

  if (activeToday) return { count, status: 'done-today' }
  if (activeDays.has(addDays(today, -1))) return { count, status: 'on-track' }
  if (activeDays.has(addDays(today, -2))) return { count, status: 'keep-alive' }
  return { count: 0, status: 'fresh-start' }
}
