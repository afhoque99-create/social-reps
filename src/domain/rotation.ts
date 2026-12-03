// Prompt rotation: never the same prompt twice in a row, skip the recent ones, and prefer
// prompts tagged for the current month.
import type { ContentItem, Difficulty, Month } from '../content/schema'

export interface RotationOptions {
  /** Ids shown before, newest first. */
  recent: readonly string[]
  month?: Month
  maxDifficulty?: Difficulty
  /** How many recent ids to avoid; capped at half the bank. */
  avoid?: number
  random?: () => number
}

export function pickNext<T extends ContentItem>(
  items: readonly T[],
  options: RotationOptions,
): T | undefined {
  if (items.length === 0) return undefined
  const avoidCount = Math.min(options.avoid ?? 20, Math.floor(items.length / 2))
  const avoided = new Set(options.recent.slice(0, avoidCount))
  const last = options.recent[0]

  let pool = items.filter((item) => !avoided.has(item.id))
  if (pool.length === 0) pool = items.filter((item) => item.id !== last)
  if (pool.length === 0) pool = [...items]

  const { month, maxDifficulty } = options
  const narrow = (candidates: T[], keep: (item: T) => boolean) => {
    const kept = candidates.filter(keep)
    return kept.length > 0 ? kept : candidates
  }
  if (maxDifficulty !== undefined)
    pool = narrow(pool, (item) => item.tags.difficulty <= maxDifficulty)
  if (month !== undefined) pool = narrow(pool, (item) => item.tags.months.includes(month))

  const random = options.random ?? Math.random
  const index = Math.min(pool.length - 1, Math.floor(random() * pool.length))
  return pool[index]
}

/** Adds an id to the front of the history, without repeats, keeping the newest `keep`. */
export function remember(recent: readonly string[], id: string, keep = 60): string[] {
  return [id, ...recent.filter((item) => item !== id)].slice(0, keep)
}
