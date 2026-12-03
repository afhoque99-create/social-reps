// Exposure ladder rules. A rung clears when its last three attempts all started at nerves 3 or
// lower, or when you mark it cleared yourself.
import type { Duration, RepType, Where } from '../db/constants'
import type { LadderRung, Rep } from '../db/schema'
import { unreachable } from '../lib/unreachable'

export const CLEAR_NERVES = 3
export const CLEAR_ATTEMPTS = 3

/** XP tier from a rung's position: 1–4, 5–8, 9–11, 12–14 (custom rungs use their slot). */
export function tierForOrder(order: number): 1 | 2 | 3 | 4 {
  const position = Math.floor(order)
  if (position <= 4) return 1
  if (position <= 8) return 2
  if (position <= 11) return 3
  return 4
}

export interface RungStats {
  attempts: number
  /** Average nerves before, rounded to one decimal; null with no attempts. */
  averageBefore: number | null
  /** Nerves before for the latest attempts, newest first. */
  recentBefore: number[]
}

export function rungStats(reps: readonly Pick<Rep, 'at' | 'nervesBefore'>[]): RungStats {
  if (reps.length === 0) return { attempts: 0, averageBefore: null, recentBefore: [] }
  const sorted = reps.toSorted((a, b) => b.at - a.at)
  const total = sorted.reduce((sum, rep) => sum + rep.nervesBefore, 0)
  return {
    attempts: sorted.length,
    averageBefore: Math.round((total / sorted.length) * 10) / 10,
    recentBefore: sorted.slice(0, CLEAR_ATTEMPTS).map((rep) => rep.nervesBefore),
  }
}

export function meetsClearRule(stats: RungStats): boolean {
  return (
    stats.recentBefore.length >= CLEAR_ATTEMPTS &&
    stats.recentBefore.every((nerves) => nerves <= CLEAR_NERVES)
  )
}

export function sortRungs<T extends Pick<LadderRung, 'order'>>(rungs: readonly T[]): T[] {
  return rungs.toSorted((a, b) => a.order - b.order)
}

/** The lowest rung not yet cleared; undefined once the whole ladder is done. */
export function currentRung<T extends Pick<LadderRung, 'order' | 'clearedAt'>>(
  rungs: readonly T[],
): T | undefined {
  return sortRungs(rungs).find((rung) => rung.clearedAt === undefined)
}

export interface RepContext {
  type: RepType
  duration: Duration
  where?: Where
  hosted?: boolean
}

const LONG_CHATS: ReadonlySet<Duration> = new Set(['10to20', '20plus'])

/** Built-in rungs (1–14) that could match a rep, easiest first. */
export function rungCandidates(context: RepContext): readonly number[] {
  switch (context.type) {
    case 'micro':
      return [1, 2, 3, 4]
    case 'conversation':
    case 'banter':
      if (LONG_CHATS.has(context.duration)) return [8]
      return context.where === 'group' ? [6, 7] : [5]
    case 'group':
      return [6, 7]
    case 'story':
      return [9]
    case 'invite':
      return [11, 12]
    case 'hangout':
      return context.hosted ? [13] : [12]
    case 'speech':
      return context.where === 'group' ? [10] : [14]
    default:
      return unreachable(context.type)
  }
}

/**
 * Suggests the rung a rep most likely belongs to: the first candidate you haven't cleared,
 * so early micro-interactions keep moving you up the first steps.
 */
export function suggestRung<T extends Pick<LadderRung, 'id' | 'order' | 'custom' | 'clearedAt'>>(
  context: RepContext,
  rungs: readonly T[],
): T | undefined {
  const builtIn = rungs.filter((rung) => !rung.custom)
  const candidates = rungCandidates(context)
    .map((number) => builtIn.find((rung) => rung.order === number))
    .filter((rung): rung is T => rung !== undefined)
  return candidates.find((rung) => rung.clearedAt === undefined) ?? candidates.at(-1)
}
