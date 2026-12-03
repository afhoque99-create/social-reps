import { isString } from '../../db/actions'
import { db } from '../../db/db'
import type { Baseline } from '../../db/schema'
import type { Day } from '../../domain/dates'
import type { ProgressData } from '../../domain/progress'

function strings(keys: readonly unknown[]): string[] {
  return keys.filter((key): key is string => typeof key === 'string')
}

/** A baseline counts as recorded once any part was done (recorded or just timed). */
export function baselineDone(baseline: Baseline | undefined): boolean {
  return baseline?.parts.some((part) => !part.skipped) ?? false
}

/** Every day with a drill, a rep or a minimum-day mark. */
export async function loadActiveDays(): Promise<Set<Day>> {
  const [drillDays, repDays, markDays] = await Promise.all([
    db.drillSessions.orderBy('day').uniqueKeys(),
    db.reps.orderBy('day').uniqueKeys(),
    db.dayMarks.toCollection().primaryKeys(),
  ])
  return new Set([...strings(drillDays), ...strings(repDays), ...strings(markDays)])
}

export async function loadProgressData(): Promise<ProgressData & { baselines: Baseline[] }> {
  const [reps, people, baselines] = await Promise.all([
    db.reps.toArray(),
    db.people.toArray(),
    db.baselines.toArray(),
  ])
  return {
    reps,
    people,
    baselines,
    baselineWeeks: new Set(baselines.filter(baselineDone).map((baseline) => baseline.week)),
  }
}

export async function loadToday(today: Day) {
  const [activeDays, progress, drillsToday, rungs, xpEvents, swap, lastBackup] = await Promise.all([
    loadActiveDays(),
    loadProgressData(),
    db.drillSessions.where('day').equals(today).toArray(),
    db.ladderRungs.toArray(),
    db.xpEvents.toArray(),
    db.meta.get(`swap:${today}`),
    db.meta.get('lastBackupDay'),
  ])
  return {
    activeDays,
    progress,
    drillsToday,
    rungs,
    xp: xpEvents.reduce((sum, event) => sum + event.points, 0),
    swap: isString(swap?.value) ? swap.value : undefined,
    lastBackupDay: isString(lastBackup?.value) ? lastBackup.value : undefined,
    hasData: progress.reps.length > 0 || activeDays.size > 0,
  }
}
