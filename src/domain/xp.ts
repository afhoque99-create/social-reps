// XP rewards attempts, never outcomes. Levels start at 50 × n × (n − 1) XP.

export const XP = {
  drill: 10,
  minimumDay: 5,
  /** The Week 1, 13 and 26 baselines: three recorded parts plus ratings. */
  baseline: 30,
  storyToldLive: 25,
  weeklyReview: 20,
  milestone: 100,
} as const

export const REP_XP_BY_TIER = { 1: 15, 2: 25, 3: 40, 4: 60 } as const

export function repXp(tier: number | undefined): number {
  if (tier === 2 || tier === 3 || tier === 4) return REP_XP_BY_TIER[tier]
  return REP_XP_BY_TIER[1]
}

export function levelStart(level: number): number {
  return 50 * level * (level - 1)
}

export interface LevelInfo {
  level: number
  /** XP earned within this level. */
  into: number
  /** XP this level spans. */
  span: number
}

export function levelFor(totalXp: number): LevelInfo {
  let level = 1
  while (levelStart(level + 1) <= totalXp) level += 1
  const start = levelStart(level)
  return { level, into: totalXp - start, span: levelStart(level + 1) - start }
}
