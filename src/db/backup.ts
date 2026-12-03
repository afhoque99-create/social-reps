// JSON backups. Export reads every table; import validates the file with Zod, then replaces
// everything in one transaction, so a bad file can never leave half a restore behind.
import { z } from 'zod'
import { getPrefs, setPrefs, TEXT_SIZES, THEMES } from '../lib/prefs'
import { db, TABLE_NAMES } from './db'
import {
  BaselineSchema,
  DayMarkSchema,
  DrillSessionSchema,
  LadderRungSchema,
  MetaSchema,
  PersonSchema,
  RecordingSchema,
  RepSchema,
  SettingsSchema,
  XpEventSchema,
} from './schema'

export const BACKUP_FORMAT = 'social-reps-backup'
export const BACKUP_FORMAT_VERSION = 1

export const BackupSchema = z.object({
  format: z.literal(BACKUP_FORMAT),
  formatVersion: z.literal(BACKUP_FORMAT_VERSION),
  dbVersion: z.number().int().min(1),
  exportedAt: z.string(),
  appVersion: z.string(),
  prefs: z.object({ theme: z.enum(THEMES), textSize: z.enum(TEXT_SIZES) }).optional(),
  tables: z.object({
    settings: z.array(SettingsSchema).max(1),
    meta: z.array(MetaSchema),
    baselines: z.array(BaselineSchema),
    drillSessions: z.array(DrillSessionSchema),
    reps: z.array(RepSchema),
    ladderRungs: z.array(LadderRungSchema),
    people: z.array(PersonSchema),
    recordings: z.array(RecordingSchema),
    recordingData: z.array(z.object({ id: z.string().min(1), base64: z.string() })),
    xpEvents: z.array(XpEventSchema),
    dayMarks: z.array(DayMarkSchema),
  }),
})

export type Backup = z.infer<typeof BackupSchema>

export function toBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer)
  let binary = ''
  for (let index = 0; index < bytes.length; index += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000))
  }
  return btoa(binary)
}

export function fromBase64(text: string): ArrayBuffer {
  const binary = atob(text)
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
  return bytes.buffer
}

export interface ExportOptions {
  /** Drill recordings can be large; baseline recordings are always included. */
  includeDrillRecordings: boolean
}

export async function buildBackup(options: ExportOptions, now = new Date()): Promise<Backup> {
  return db.transaction('r', TABLE_NAMES, async () => {
    const recordings = (await db.recordings.toArray()).filter(
      (recording) => recording.kind === 'baseline' || options.includeDrillRecordings,
    )
    const data = await db.recordingData.bulkGet(recordings.map((recording) => recording.id))
    return {
      format: BACKUP_FORMAT,
      formatVersion: BACKUP_FORMAT_VERSION,
      dbVersion: db.verno,
      exportedAt: now.toISOString(),
      appVersion: __APP_VERSION__,
      prefs: getPrefs(),
      tables: {
        settings: await db.settings.toArray(),
        meta: await db.meta.toArray(),
        baselines: await db.baselines.toArray(),
        drillSessions: await db.drillSessions.toArray(),
        reps: await db.reps.toArray(),
        ladderRungs: await db.ladderRungs.toArray(),
        people: await db.people.toArray(),
        recordings,
        recordingData: data.flatMap((row) =>
          row ? [{ id: row.id, base64: toBase64(row.data) }] : [],
        ),
        xpEvents: await db.xpEvents.toArray(),
        dayMarks: await db.dayMarks.toArray(),
      },
    }
  })
}

export function backupFileName(day: string): string {
  return `social-reps-backup-${day}.json`
}

export type ParseResult = { ok: true; backup: Backup } | { ok: false; error: string }

export function parseBackup(text: string): ParseResult {
  let json: unknown
  try {
    json = JSON.parse(text)
  } catch {
    return { ok: false, error: 'This file isn’t valid JSON. Pick a Social Reps backup file.' }
  }
  const result = BackupSchema.safeParse(json)
  if (!result.success) {
    const issue = result.error.issues[0]
    const where = issue ? issue.path.join('.') : ''
    return {
      ok: false,
      error: `This doesn’t look like a Social Reps backup${where ? ` (problem at ${where})` : ''}.`,
    }
  }
  if (result.data.dbVersion > db.verno) {
    return {
      ok: false,
      error:
        'This backup comes from a newer version of Social Reps. Update the app, then try again.',
    }
  }
  return { ok: true, backup: result.data }
}

export interface BackupSummary {
  exportedAt: string
  reps: number
  drills: number
  people: number
  recordings: number
}

export function summarize(backup: Backup): BackupSummary {
  return {
    exportedAt: backup.exportedAt,
    reps: backup.tables.reps.length,
    drills: backup.tables.drillSessions.length,
    people: backup.tables.people.length,
    recordings: backup.tables.recordingData.length,
  }
}

/** Replaces everything on this device with the backup, all or nothing. */
export async function restoreBackup(backup: Backup): Promise<void> {
  const { tables } = backup
  const recordingData = tables.recordingData.map((row) => ({
    id: row.id,
    data: fromBase64(row.base64),
  }))
  const withData = new Set(recordingData.map((row) => row.id))
  await db.transaction('rw', TABLE_NAMES, async () => {
    await Promise.all(TABLE_NAMES.map((name) => db.table(name).clear()))
    await db.settings.bulkAdd(tables.settings)
    await db.meta.bulkAdd(tables.meta)
    await db.baselines.bulkAdd(tables.baselines)
    await db.drillSessions.bulkAdd(tables.drillSessions)
    await db.reps.bulkAdd(tables.reps)
    await db.ladderRungs.bulkAdd(tables.ladderRungs)
    await db.people.bulkAdd(tables.people)
    await db.recordings.bulkAdd(tables.recordings.filter((row) => withData.has(row.id)))
    await db.recordingData.bulkAdd(recordingData)
    await db.xpEvents.bulkAdd(tables.xpEvents)
    await db.dayMarks.bulkAdd(tables.dayMarks)
  })
  if (backup.prefs) setPrefs(backup.prefs)
}
