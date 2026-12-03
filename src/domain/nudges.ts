// Gentle, occasional cards: a research finding after some reps, and a kind suggestion to talk
// to a professional when nerves stay very high.
import type { Rep } from '../db/schema'
import { addDays, daysBetween, type Day } from './dates'

/** After saving a rep: the first rep, every 4th rep, or when nerves stayed high afterwards. */
export function shouldShowResearchCard(totalReps: number, nervesAfter: number): boolean {
  return totalReps === 1 || totalReps % 4 === 0 || nervesAfter >= 7
}

export const THERAPIST_NERVES = 8
export const THERAPIST_MIN_REPS = 2
export const THERAPIST_QUIET_DAYS = 30

/**
 * True when average nerves-before was 8 or higher in each of the last two 7-day windows
 * (each with at least 2 reps), and the card hasn't been shown in the last 30 days.
 */
export function shouldSuggestTherapist(
  reps: readonly Pick<Rep, 'day' | 'nervesBefore'>[],
  today: Day,
  lastShown?: Day,
): boolean {
  if (lastShown && daysBetween(lastShown, today) < THERAPIST_QUIET_DAYS) return false
  const windows: [Day, Day][] = [
    [addDays(today, -6), today],
    [addDays(today, -13), addDays(today, -7)],
  ]
  return windows.every(([from, to]) => {
    const inWindow = reps.filter((rep) => rep.day >= from && rep.day <= to)
    if (inWindow.length < THERAPIST_MIN_REPS) return false
    const average = inWindow.reduce((sum, rep) => sum + rep.nervesBefore, 0) / inWindow.length
    return average >= THERAPIST_NERVES
  })
}
