import { describe, expect, it } from 'vitest'
import { MONTHS } from '../content/curriculum'
import { findGroup } from '../content/groups'
import { defaultRungs } from '../content/ladder'
import { measureCount, overallProgress, targetProgress, type ProgressData } from './progress'
import { meetsOn, nextMeeting } from './schedule'
import { contextCard, dailyDrill, nextSwap, repSuggestion } from './today'

describe('group schedules', () => {
  const tuesdays = findGroup('richardson-evening-tm')?.schedule
  const thursdays = findGroup('richardson-icebreakers-tm')?.schedule
  const lastTuesday = findGroup('nsa-dallas')?.schedule

  it('knows which weeks of the month a group meets', () => {
    if (!tuesdays || !thursdays || !lastTuesday) throw new Error('missing schedule')
    // December 2026: Tuesdays are the 1st, 8th, 15th, 22nd and 29th.
    expect(meetsOn(tuesdays, '2026-12-01')).toBe(true)
    expect(meetsOn(tuesdays, '2026-12-15')).toBe(false)
    expect(meetsOn(tuesdays, '2026-12-29')).toBe(true)
    expect(meetsOn(thursdays, '2026-12-03')).toBe(true)
    expect(meetsOn(thursdays, '2026-12-10')).toBe(false)
    expect(meetsOn(lastTuesday, '2026-12-29')).toBe(true)
    expect(meetsOn(lastTuesday, '2026-12-22')).toBe(false)
    expect(nextMeeting(thursdays, '2026-12-04')).toBe('2026-12-17')
  })
})

describe('daily drill', () => {
  it('rotates through the month’s list and honors a swap', () => {
    expect(dailyDrill(1, 0)).toBe('talk60')
    expect(dailyDrill(2, 0)).toBe('podcastThreads')
    expect(dailyDrill(2, 1)).toBe('claudeTalk')
    expect(dailyDrill(1, 5, 'microRep')).toBe('microRep')
  })

  it('swaps only between unlocked drills', () => {
    expect(nextSwap(1, 'talk60')).toBe('microRep')
    expect(nextSwap(1, 'threadSpot')).toBe('talk60')
    expect(nextSwap(2, 'threadSpot')).toBe('followUp')
  })
})

describe('real-world rep card', () => {
  const rungs = defaultRungs()
  const group = findGroup('richardson-icebreakers-tm')

  it('suggests a first group visit in Weeks 1–3 when a meeting is close', () => {
    const suggestion = repSuggestion({
      week: 1,
      today: '2026-12-02',
      group,
      groupVisited: false,
      rungs,
    })
    expect(suggestion).toMatchObject({ kind: 'group-visit', day: '2026-12-03', daysAway: 1 })
  })

  it('falls back to the current rung, flagging harder rungs', () => {
    expect(
      repSuggestion({ week: 1, today: '2026-12-02', group, groupVisited: true, rungs }),
    ).toMatchObject({ kind: 'rung', rung: { id: 'rung-01' }, hard: false })
    expect(
      repSuggestion({ week: 4, today: '2026-12-02', group, groupVisited: false, rungs }).kind,
    ).toBe('rung')
    const upper = rungs.map((rung) => (rung.order < 6 ? { ...rung, clearedAt: 1 } : rung))
    expect(
      repSuggestion({
        week: 5,
        today: '2026-12-02',
        group: undefined,
        groupVisited: true,
        rungs: upper,
      }),
    ).toMatchObject({ kind: 'rung', rung: { id: 'rung-06' }, hard: true })
  })
})

describe('contextual card', () => {
  const base = {
    today: '2026-12-20',
    baselineRecorded: true,
    isLastWeekOfMonth: false,
    milestoneMet: false,
    hasData: true,
    onboardedDay: '2026-12-03',
    lastBackupDay: '2026-12-18',
  }

  it('puts an unfinished baseline first, then the milestone, then backups', () => {
    expect(contextCard({ ...base, baselineRecorded: false, isLastWeekOfMonth: true })).toEqual({
      kind: 'baseline',
    })
    expect(contextCard({ ...base, isLastWeekOfMonth: true })).toEqual({ kind: 'milestone' })
    expect(contextCard({ ...base, isLastWeekOfMonth: true, milestoneMet: true })).toBeUndefined()
    expect(contextCard({ ...base, lastBackupDay: '2026-12-10' })).toEqual({
      kind: 'backup',
      daysSince: 10,
    })
    expect(contextCard({ ...base, lastBackupDay: undefined })).toEqual({
      kind: 'backup',
      daysSince: null,
    })
    expect(contextCard({ ...base, hasData: false, lastBackupDay: undefined })).toBeUndefined()
  })
})

describe('targets and milestones', () => {
  const data: ProgressData = {
    reps: [
      { day: '2026-12-04', type: 'micro', duration: 'lt1' },
      { day: '2026-12-05', type: 'conversation', duration: '1to2' },
      { day: '2026-12-06', type: 'conversation', duration: '5to10' },
      { day: '2026-12-07', type: 'group', duration: '20plus', gotLaugh: true },
      { day: '2027-01-02', type: 'micro', duration: 'lt1' },
    ],
    people: [{ createdAt: 0, metDay: '2026-12-07' }],
    baselineWeeks: new Set([1]),
  }
  const month1 = { from: '2026-12-03', to: '2026-12-30' }

  it('counts each measure within a period or across the plan', () => {
    expect(measureCount('micro', data, month1)).toBe(2)
    expect(measureCount('micro', data, undefined)).toBe(3)
    expect(measureCount('convo5', data, month1)).toBe(2)
    expect(measureCount('groupVisit', data, undefined)).toBe(1)
    expect(measureCount('laughs', data, month1)).toBe(1)
    expect(measureCount('names', data, { from: '2026-12-08', to: '2026-12-14' })).toBe(0)
    expect(measureCount('stories', data, undefined)).toBeNull()
  })

  it('summarizes a milestone', () => {
    const progress = MONTHS[1].milestone.targets.map((target) =>
      targetProgress(target, data, month1),
    )
    expect(progress.map((item) => [item.done, item.met])).toEqual([
      [2, false],
      [1, true],
      [1, true],
    ])
    expect(overallProgress(progress)).toBeCloseTo((2 / 12 + 1 + 1) / 3)
  })
})
