// Row shapes for every table, written once as Zod schemas. The app imports only the inferred
// types (import type), so Zod loads with the backup screen, not with Today.
import { z } from 'zod'
import {
  BASELINE_PARTS,
  DRILL_FEELS,
  DURATIONS,
  RECORDING_KINDS,
  REP_SKILLS,
  REP_TYPES,
  SAFETY_BEHAVIORS,
  SHARP_HOURS,
  WHERE,
  XP_SOURCES,
} from './constants'

const id = z.string().min(1).max(100)
export const DaySchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/)
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/)
const timestamp = z.number().int().nonnegative()
const note = z.string().max(2000)
const count = z.number().int().min(0).max(9999)
const zeroToTen = z.number().int().min(0).max(10)

export const SettingsSchema = z.object({
  id: z.literal('app'),
  name: z.string().max(60),
  startDate: DaySchema,
  /** Weeks repeated so far; each one pushes the program back a week. */
  weekOffset: z.number().int().min(0).max(26),
  drillTime: time,
  sharpHours: z.array(z.enum(SHARP_HOURS)).max(SHARP_HOURS.length),
  dayStartHour: z.number().int().min(0).max(6),
  groupId: z.string().max(60).optional(),
  recordByDefault: z.boolean(),
  /** Days to keep drill recordings; 0 keeps them. Baseline recordings are always kept. */
  retentionDays: z.number().int().min(0).max(3650),
  onboardedAt: timestamp.optional(),
  createdAt: timestamp,
  updatedAt: timestamp,
})

export const MetaSchema = z.object({
  key: z.string().min(1).max(200),
  value: z.unknown(),
})

export const BaselinePartSchema = z.object({
  part: z.enum(BASELINE_PARTS),
  skipped: z.boolean(),
  seconds: z.number().min(0).max(600),
  fillers: count,
  lostThread: count,
  recordingId: id.optional(),
  topicId: z.string().max(60).optional(),
  note: note.optional(),
})

export const BaselineSchema = z.object({
  id,
  week: z.union([z.literal(1), z.literal(13), z.literal(26)]),
  day: DaySchema,
  createdAt: timestamp,
  ratings: z.object({
    start: zeroToTen,
    keepGoing: zeroToTen,
    story: zeroToTen,
    funny: zeroToTen,
    talk2min: zeroToTen,
    confidence: zeroToTen,
  }),
  peopleToText: count,
  longConvos: count,
  parts: z.array(BaselinePartSchema).max(BASELINE_PARTS.length),
})

export const DrillSessionSchema = z.object({
  id,
  day: DaySchema,
  at: timestamp,
  drillId: z.string().min(1).max(40),
  promptId: z.string().max(60).optional(),
  durationSec: z.number().min(0).max(7200),
  recordingId: id.optional(),
  transcript: z.string().max(20_000).optional(),
  fillers: count.optional(),
  lostThread: count.optional(),
  /** Threads spotted, follow-ups written, and other drill-specific tallies. */
  tally: count.optional(),
  wpm: z.number().min(0).max(400).optional(),
  feel: z.enum(DRILL_FEELS).optional(),
  notes: note.optional(),
  /** Typed answers, such as threads or follow-up questions. */
  answers: z.array(z.string().max(500)).max(10).optional(),
})

export const RepSchema = z.object({
  id,
  day: DaySchema,
  at: timestamp,
  type: z.enum(REP_TYPES),
  where: z.enum(WHERE).optional(),
  personId: id.optional(),
  duration: z.enum(DURATIONS),
  nervesBefore: zeroToTen,
  nervesAfter: zeroToTen,
  rungId: id.optional(),
  skills: z.array(z.enum(REP_SKILLS)).max(REP_SKILLS.length),
  wentWell: note.optional(),
  tryNext: note.optional(),
  gotLaugh: z.boolean().optional(),
  hosted: z.boolean().optional(),
  droppedSafety: z.array(z.enum(SAFETY_BEHAVIORS)).max(SAFETY_BEHAVIORS.length).optional(),
})

export const LadderRungSchema = z.object({
  id,
  order: z.number().min(0).max(1000),
  label: z.string().min(1).max(200),
  custom: z.boolean(),
  /** XP tier: rungs 1–4, 5–8, 9–11 and 12–14 earn 15, 25, 40 and 60 XP. */
  tier: z.number().int().min(1).max(4),
  clearedAt: timestamp.optional(),
  clearedManually: z.boolean().optional(),
})

export const PersonSchema = z.object({
  id,
  name: z.string().min(1).max(80),
  createdAt: timestamp,
  metAt: note.optional(),
  metDay: DaySchema.optional(),
  hooks: note.optional(),
  followUps: note.optional(),
  lastContact: DaySchema.optional(),
  inviteStatus: z.enum(['none', 'idea', 'invited', 'hung-out']).optional(),
})

export const RecordingSchema = z.object({
  id,
  createdAt: timestamp,
  kind: z.enum(RECORDING_KINDS),
  mimeType: z.string().min(1).max(100),
  durationSec: z.number().min(0).max(7200),
  bytes: z.number().int().min(0),
  /** Kept recordings skip the retention clean-up. */
  keep: z.boolean(),
  label: z.string().max(200).optional(),
})

export const XpEventSchema = z.object({
  id,
  day: DaySchema,
  at: timestamp,
  source: z.enum(XP_SOURCES),
  points: z.number().int().min(0).max(1000),
  refId: id.optional(),
})

export const DayMarkSchema = z.object({
  day: DaySchema,
  at: timestamp,
  kind: z.literal('minimum'),
  what: z.enum(['micro', 'talk', 'other']).optional(),
})

export type Settings = z.infer<typeof SettingsSchema>
export type Meta = z.infer<typeof MetaSchema>
export type BaselinePart = z.infer<typeof BaselinePartSchema>
export type Baseline = z.infer<typeof BaselineSchema>
export type DrillSession = z.infer<typeof DrillSessionSchema>
export type Rep = z.infer<typeof RepSchema>
export type LadderRung = z.infer<typeof LadderRungSchema>
export type Person = z.infer<typeof PersonSchema>
export type Recording = z.infer<typeof RecordingSchema>
export type XpEvent = z.infer<typeof XpEventSchema>
export type DayMark = z.infer<typeof DayMarkSchema>

/** Recording bytes live apart from their metadata so lists stay light. */
export interface RecordingData {
  id: string
  data: ArrayBuffer
}
