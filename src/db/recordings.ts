// Recordings: metadata in `recordings`, bytes as an ArrayBuffer in `recordingData`
// (Blobs in IndexedDB fail in some WebKit builds). Baseline recordings are always kept.
import type { RecordingKind } from './constants'
import { compact, db, newId } from './db'
import type { Recording } from './schema'

const DAY_MS = 86_400_000

export interface NewRecording {
  kind: RecordingKind
  durationSec: number
  label?: string
}

export async function saveRecording(blob: Blob, meta: NewRecording, now = Date.now()) {
  // Read the bytes before the transaction: it must not wait on anything but the database.
  const data = await blob.arrayBuffer()
  const recording: Recording = compact({
    id: newId(),
    createdAt: now,
    kind: meta.kind,
    mimeType: blob.type || 'audio/mp4',
    durationSec: Math.round(meta.durationSec * 10) / 10,
    bytes: data.byteLength,
    keep: meta.kind === 'baseline',
    label: meta.label,
  })
  await db.transaction('rw', db.recordings, db.recordingData, async () => {
    await db.recordings.add(recording)
    await db.recordingData.add({ id: recording.id, data })
  })
  return recording
}

export async function loadRecording(id: string): Promise<Blob | undefined> {
  const [meta, row] = await Promise.all([db.recordings.get(id), db.recordingData.get(id)])
  if (!meta || !row) return undefined
  return new Blob([row.data], { type: meta.mimeType })
}

export async function deleteRecording(id: string): Promise<void> {
  await db.transaction('rw', db.recordings, db.recordingData, async () => {
    await db.recordings.delete(id)
    await db.recordingData.delete(id)
  })
}

export async function deleteRecordings(ids: readonly string[]): Promise<void> {
  if (ids.length === 0) return
  await db.transaction('rw', db.recordings, db.recordingData, async () => {
    await db.recordings.bulkDelete([...ids])
    await db.recordingData.bulkDelete([...ids])
  })
}

export async function setRecordingKept(id: string, keep: boolean): Promise<void> {
  await db.recordings.update(id, { keep })
}

/** Deletes drill recordings older than the retention window. Returns how many went. */
export async function pruneRecordings(retentionDays: number, now = Date.now()): Promise<number> {
  if (retentionDays <= 0) return 0
  const cutoff = now - retentionDays * DAY_MS
  const expired = await db.recordings
    .where('createdAt')
    .below(cutoff)
    .filter((recording) => recording.kind !== 'baseline' && !recording.keep)
    .primaryKeys()
  await deleteRecordings(expired)
  return expired.length
}
