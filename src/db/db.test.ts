import { beforeEach, describe, expect, it } from 'vitest'
import {
  addCustomRung,
  markMinimumDay,
  saveBaseline,
  saveDrillSession,
  saveRep,
  saveSettings,
  setRungCleared,
  type RepInput,
} from './actions'
import { buildBackup, parseBackup, restoreBackup } from './backup'
import { db } from './db'
import { loadRecording, pruneRecordings, saveRecording } from './recordings'

const NOON = new Date(2026, 11, 3, 12, 0).getTime()
const DAY = 86_400_000

beforeEach(async () => {
  await db.delete({ disableAutoOpen: false })
  await db.open()
  await saveSettings({ name: 'Test', startDate: '2026-12-03' }, NOON)
})

const easyRep: RepInput = {
  type: 'micro',
  duration: 'lt1',
  nervesBefore: 3,
  nervesAfter: 2,
  rungId: 'rung-01',
  skills: [],
}

describe('database', () => {
  it('seeds the 14 ladder rungs on first open', async () => {
    const rungs = await db.ladderRungs.orderBy('order').toArray()
    expect(rungs).toHaveLength(14)
    expect(rungs[0]).toMatchObject({ id: 'rung-01', tier: 1, custom: false })
    expect(rungs[13]).toMatchObject({ id: 'rung-14', tier: 4 })
  })

  it('logs a rep with XP, a new person and the logical day', async () => {
    const lateNight = new Date(2026, 11, 4, 1, 30).getTime()
    const result = await saveRep({ ...easyRep, personName: ' Priya ', where: 'class' }, lateNight)
    expect(result.rep.day).toBe('2026-12-03')
    expect(result.xp).toBe(15)
    expect(result.totalReps).toBe(1)
    const person = await db.people.get(result.rep.personId ?? '')
    expect(person).toMatchObject({ name: 'Priya', metDay: '2026-12-03', metAt: 'class' })

    const again = await saveRep({ ...easyRep, personName: 'priya' }, NOON + DAY)
    expect(again.rep.personId).toBe(person?.id)
    expect(await db.people.count()).toBe(1)
  })

  it('clears a rung after three low-nerve attempts', async () => {
    await saveRep({ ...easyRep, nervesBefore: 6 }, NOON)
    await saveRep(easyRep, NOON + 1)
    const second = await saveRep(easyRep, NOON + 2)
    expect(second.clearedRung).toBeUndefined()
    const third = await saveRep(easyRep, NOON + 3)
    expect(third.clearedRung?.id).toBe('rung-01')
    expect((await db.ladderRungs.get('rung-01'))?.clearedManually).toBe(false)
  })

  it('pays more XP for higher rungs', async () => {
    const result = await saveRep({ ...easyRep, type: 'hangout', rungId: 'rung-13' }, NOON)
    expect(result.xp).toBe(60)
  })

  it('marks a minimum day once per day', async () => {
    expect(await markMinimumDay('micro', NOON)).toEqual({ xp: 5 })
    expect(await markMinimumDay('talk', NOON + 1000)).toEqual({ xp: 0 })
    expect(await db.dayMarks.count()).toBe(1)
  })

  it('awards baseline XP once, when a talk is actually done', async () => {
    const input = {
      week: 1 as const,
      ratings: { start: 3, keepGoing: 2, story: 2, funny: 3, talk2min: 2, confidence: 3 },
      peopleToText: 1,
      longConvos: 0,
      parts: [{ part: 'about' as const, skipped: true, seconds: 0, fillers: 0, lostThread: 0 }],
    }
    expect((await saveBaseline(input, NOON)).xp).toBe(0)
    const talked = {
      part: 'about' as const,
      skipped: false,
      seconds: 60,
      fillers: 5,
      lostThread: 1,
    }
    expect((await saveBaseline({ ...input, parts: [talked] }, NOON + 1)).xp).toBe(30)
    expect((await saveBaseline({ ...input, parts: [talked] }, NOON + 2)).xp).toBe(0)
    expect(await db.baselines.count()).toBe(1)
  })

  it('manages manual clears and custom rungs', async () => {
    await setRungCleared('rung-02', true, NOON)
    expect((await db.ladderRungs.get('rung-02'))?.clearedManually).toBe(true)
    await setRungCleared('rung-02', false)
    expect((await db.ladderRungs.get('rung-02'))?.clearedAt).toBeUndefined()

    const custom = await addCustomRung('Ask a question in class', 5)
    expect(custom).toMatchObject({ order: 5.5, tier: 2, custom: true })
  })
})

describe('recordings', () => {
  it('stores bytes as an ArrayBuffer and prunes old drill recordings', async () => {
    const blob = new Blob([new Uint8Array([1, 2, 3])], { type: 'audio/mp4' })
    const drill = await saveRecording(blob, { kind: 'drill', durationSec: 60 }, NOON - 40 * DAY)
    const base = await saveRecording(blob, { kind: 'baseline', durationSec: 60 }, NOON - 40 * DAY)
    const loaded = await loadRecording(drill.id)
    expect(loaded?.type).toBe('audio/mp4')
    expect(loaded?.size).toBe(3)

    expect(await pruneRecordings(30, NOON)).toBe(1)
    expect(await db.recordings.get(drill.id)).toBeUndefined()
    expect(await db.recordingData.get(drill.id)).toBeUndefined()
    expect(await db.recordings.get(base.id)).toBeDefined()
  })
})

describe('backups', () => {
  it('round-trips every table, including recording bytes', async () => {
    await saveRep({ ...easyRep, personName: 'Sam', wentWell: 'Said hi first' }, NOON)
    await saveDrillSession({ drillId: 'talk60', durationSec: 60, fillers: 4, feel: 'okay' }, NOON)
    const blob = new Blob([new Uint8Array([9, 8, 7, 6])], { type: 'audio/mp4' })
    const recording = await saveRecording(blob, { kind: 'baseline', durationSec: 5 }, NOON)
    await saveRecording(blob, { kind: 'drill', durationSec: 5 }, NOON)

    const backup = await buildBackup({ includeDrillRecordings: false })
    expect(backup.tables.recordingData).toHaveLength(1)
    const text = JSON.stringify(backup)

    await db.delete({ disableAutoOpen: false })
    await db.open()
    expect(await db.reps.count()).toBe(0)

    const parsed = parseBackup(text)
    if (!parsed.ok) throw new Error(parsed.error)
    await restoreBackup(parsed.backup)

    expect(await db.reps.count()).toBe(1)
    expect(await db.drillSessions.count()).toBe(1)
    expect((await db.people.toArray())[0]?.name).toBe('Sam')
    expect(await db.recordings.count()).toBe(1)
    const restored = await loadRecording(recording.id)
    expect(new Uint8Array(await (restored ?? new Blob()).arrayBuffer())).toEqual(
      new Uint8Array([9, 8, 7, 6]),
    )
    expect((await db.settings.get('app'))?.name).toBe('Test')
  })

  it('rejects files that are not backups', () => {
    expect(parseBackup('not json')).toMatchObject({ ok: false })
    expect(parseBackup('{"format":"something-else"}')).toMatchObject({ ok: false })
    const future = { format: 'social-reps-backup', formatVersion: 1, dbVersion: 99 }
    expect(parseBackup(JSON.stringify(future)).ok).toBe(false)
  })
})
