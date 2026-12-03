// Everything that writes to the database goes through here, so XP, streaks and the ladder stay
// consistent. Each action runs in one transaction.
import type { DrillId } from '../content/drills'
import { DEFAULT_DAY_START_HOUR, logicalDay, type Day } from '../domain/dates'
import { meetsClearRule, rungStats, tierForOrder } from '../domain/ladder'
import { remember } from '../domain/rotation'
import { repXp, XP } from '../domain/xp'
import type { Duration, RepSkill, RepType, SafetyBehavior, Where, XpSource } from './constants'
import { compact, db, newId } from './db'
import type {
  Baseline,
  DayMark,
  DrillSession,
  LadderRung,
  Meta,
  Person,
  Rep,
  Settings,
} from './schema'

export const SETTINGS_ID = 'app'

export async function getSettings(): Promise<Settings | undefined> {
  return db.settings.get(SETTINGS_ID)
}

export async function today(now = Date.now()): Promise<Day> {
  const settings = await getSettings()
  return logicalDay(now, settings?.dayStartHour ?? DEFAULT_DAY_START_HOUR)
}

export type SettingsDraft = Omit<Settings, 'id' | 'createdAt' | 'updatedAt'>

export async function saveSettings(draft: Partial<SettingsDraft>, now = Date.now()): Promise<void> {
  await db.transaction('rw', db.settings, async () => {
    const existing = await db.settings.get(SETTINGS_ID)
    if (existing) {
      await db.settings.put(compact({ ...existing, ...draft, updatedAt: now }))
      return
    }
    const fresh: Settings = {
      id: SETTINGS_ID,
      name: '',
      startDate: logicalDay(now),
      weekOffset: 0,
      drillTime: '19:00',
      sharpHours: [],
      dayStartHour: DEFAULT_DAY_START_HOUR,
      recordByDefault: false,
      retentionDays: 30,
      createdAt: now,
      updatedAt: now,
      ...draft,
    }
    await db.settings.put(compact(fresh))
  })
}

export async function getMeta<T>(
  key: string,
  guard: (value: unknown) => value is T,
): Promise<T | undefined> {
  const row = await db.meta.get(key)
  return row && guard(row.value) ? row.value : undefined
}

export async function setMeta(key: string, value: unknown): Promise<void> {
  const row: Meta = { key, value }
  await db.meta.put(row)
}

export function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

export function isString(value: unknown): value is string {
  return typeof value === 'string'
}

async function addXp(source: XpSource, points: number, day: Day, at: number, refId?: string) {
  await db.xpEvents.add(compact({ id: newId(), day, at, source, points, refId }))
}

// Drills

export type DrillInput = Omit<DrillSession, 'id' | 'day' | 'at' | 'drillId'> & { drillId: DrillId }

export async function saveDrillSession(input: DrillInput, now = Date.now()): Promise<DrillSession> {
  const day = await today(now)
  const session: DrillSession = compact({ ...input, id: newId(), day, at: now })
  await db.transaction('rw', db.drillSessions, db.xpEvents, async () => {
    await db.drillSessions.add(session)
    await addXp('drill', XP.drill, day, now, session.id)
  })
  return session
}

// Reps

export interface RepInput {
  type: RepType
  where?: Where
  personName?: string
  duration: Duration
  nervesBefore: number
  nervesAfter: number
  rungId?: string
  skills: RepSkill[]
  wentWell?: string
  tryNext?: string
  gotLaugh?: boolean
  hosted?: boolean
  droppedSafety?: SafetyBehavior[]
}

export interface RepResult {
  rep: Rep
  xp: number
  /** Set when this rep cleared its rung. */
  clearedRung?: LadderRung
  /** Reps logged so far, including this one. */
  totalReps: number
}

async function findOrAddPerson(
  name: string,
  day: Day,
  now: number,
  where?: Where,
): Promise<string> {
  const existing = await db.people.where('name').equalsIgnoreCase(name).first()
  if (existing) {
    await db.people.update(existing.id, { lastContact: day })
    return existing.id
  }
  const person: Person = compact({
    id: newId(),
    name,
    createdAt: now,
    metDay: day,
    metAt: where,
    lastContact: day,
  })
  await db.people.add(person)
  return person.id
}

export async function saveRep(input: RepInput, now = Date.now()): Promise<RepResult> {
  const day = await today(now)
  return db.transaction('rw', [db.reps, db.people, db.ladderRungs, db.xpEvents], async () => {
    const name = input.personName?.trim()
    const personId = name ? await findOrAddPerson(name, day, now, input.where) : undefined
    const rung = input.rungId ? await db.ladderRungs.get(input.rungId) : undefined

    const { personName: _personName, ...fields } = input
    const rep: Rep = compact({
      ...fields,
      wentWell: fields.wentWell?.trim() || undefined,
      tryNext: fields.tryNext?.trim() || undefined,
      id: newId(),
      day,
      at: now,
      personId,
      rungId: rung?.id,
    })
    await db.reps.add(rep)
    const xp = repXp(rung?.tier)
    await addXp('rep', xp, day, now, rep.id)

    let clearedRung: LadderRung | undefined
    if (rung && rung.clearedAt === undefined) {
      const attempts = await db.reps.where('rungId').equals(rung.id).toArray()
      if (meetsClearRule(rungStats(attempts))) {
        clearedRung = { ...rung, clearedAt: now, clearedManually: false }
        await db.ladderRungs.put(clearedRung)
      }
    }
    return { rep, xp, clearedRung, totalReps: await db.reps.count() }
  })
}

/** Deletes a rep logged by mistake, with the XP it earned. Ladder clears stay as they are. */
export async function deleteRep(id: string): Promise<void> {
  await db.transaction('rw', db.reps, db.xpEvents, async () => {
    await db.reps.delete(id)
    await db.xpEvents
      .where('source')
      .equals('rep')
      .filter((event) => event.refId === id)
      .delete()
  })
}

// Minimum day

export async function markMinimumDay(
  what: NonNullable<DayMark['what']>,
  now = Date.now(),
): Promise<{ xp: number }> {
  const day = await today(now)
  return db.transaction('rw', db.dayMarks, db.xpEvents, async () => {
    if (await db.dayMarks.get(day)) return { xp: 0 }
    await db.dayMarks.add({ day, at: now, kind: 'minimum', what })
    await addXp('minimum', XP.minimumDay, day, now, day)
    return { xp: XP.minimumDay }
  })
}

// Baselines

export async function saveBaseline(
  input: Omit<Baseline, 'id' | 'day' | 'createdAt'>,
  now = Date.now(),
): Promise<{ baseline: Baseline; xp: number }> {
  const day = await today(now)
  return db.transaction('rw', db.baselines, db.xpEvents, async () => {
    const existing = await db.baselines.where('week').equals(input.week).first()
    const baseline: Baseline = compact({
      ...input,
      id: existing?.id ?? newId(),
      day: existing?.day ?? day,
      createdAt: existing?.createdAt ?? now,
    })
    await db.baselines.put(baseline)
    // XP comes once, when at least one talk is actually done (not skipped).
    const done = baseline.parts.some((part) => !part.skipped)
    const paid = await db.xpEvents
      .where('source')
      .equals('baseline')
      .filter((event) => event.refId === baseline.id)
      .count()
    if (!done || paid > 0) return { baseline, xp: 0 }
    await addXp('baseline', XP.baseline, day, now, baseline.id)
    return { baseline, xp: XP.baseline }
  })
}

// Ladder

export async function setRungCleared(
  id: string,
  cleared: boolean,
  now = Date.now(),
): Promise<void> {
  const rung = await db.ladderRungs.get(id)
  if (!rung) return
  const { clearedAt: _clearedAt, clearedManually: _manual, ...rest } = rung
  await db.ladderRungs.put(cleared ? { ...rest, clearedAt: now, clearedManually: true } : rest)
}

/** Adds a custom rung just after `afterOrder` (between it and the next rung). */
export async function addCustomRung(label: string, afterOrder: number): Promise<LadderRung> {
  return db.transaction('rw', db.ladderRungs, async () => {
    const rungs = await db.ladderRungs.orderBy('order').toArray()
    const next = rungs.find((rung) => rung.order > afterOrder)
    const order = next ? (afterOrder + next.order) / 2 : afterOrder + 1
    const rung: LadderRung = {
      id: newId(),
      order,
      label: label.trim(),
      custom: true,
      tier: tierForOrder(order),
    }
    await db.ladderRungs.add(rung)
    return rung
  })
}

export async function deleteCustomRung(id: string): Promise<void> {
  await db.transaction('rw', db.ladderRungs, db.reps, async () => {
    const rung = await db.ladderRungs.get(id)
    if (!rung?.custom) return
    await db.reps
      .where('rungId')
      .equals(id)
      .modify((rep) => {
        Reflect.deleteProperty(rep, 'rungId')
      })
    await db.ladderRungs.delete(id)
  })
}

// Rotation history (which prompts you've seen recently)

export async function recentIds(bank: string): Promise<string[]> {
  return (await getMeta(`recent:${bank}`, isStringArray)) ?? []
}

export async function rememberId(bank: string, id: string, keep = 60): Promise<void> {
  await setMeta(`recent:${bank}`, remember(await recentIds(bank), id, keep))
}
