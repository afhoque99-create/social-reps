import { useLiveQuery } from 'dexie-react-hooks'
import { Download, HardDrive, Play, ShieldCheck, Trash, Upload } from 'lucide-react'
import { useEffect, useId, useState } from 'react'
import { isString, saveSettings, setMeta, today } from '../../db/actions'
import {
  backupFileName,
  buildBackup,
  parseBackup,
  restoreBackup,
  summarize,
  type Backup,
} from '../../db/backup'
import { RETENTION_CHOICES } from '../../db/constants'
import { db } from '../../db/db'
import { useRecordingBlob, useSettings } from '../../db/hooks'
import {
  deleteRecording,
  deleteRecordings,
  pruneRecordings,
  setRecordingKept,
} from '../../db/recordings'
import type { Recording } from '../../db/schema'
import { calendarDay, formatDay } from '../../domain/dates'
import { useObjectUrl } from '../../hooks/useBrowser'
import { downloadFile, shareFiles } from '../../lib/share'
import {
  formatBytes,
  getStorageStatus,
  requestPersistentStorage,
  type StorageStatus,
} from '../../lib/storage'
import { Button } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { ChoiceGroup } from '../../ui/ChoiceGroup'
import { Toggle } from '../../ui/fields'
import { Screen } from '../../ui/Screen'

export function DataScreen() {
  return (
    <Screen title="Data and recordings" back={{ to: '/settings', label: 'Settings' }}>
      <StorageCard />
      <BackupCard />
      <RestoreCard />
      <RecordingsCard />
    </Screen>
  )
}

function StorageCard() {
  const [status, setStatus] = useState<StorageStatus>()
  const refresh = () => void getStorageStatus().then(setStatus)
  useEffect(refresh, [])

  return (
    <Card className="space-y-3">
      <h2 className="flex items-center gap-2 text-lg font-bold">
        <HardDrive aria-hidden="true" size={22} className="text-accent" />
        Storage
      </h2>
      {status ? (
        <>
          <p>
            Using {formatBytes(status.usage)} of {formatBytes(status.quota)} available.
          </p>
          <p className="text-ink-muted">
            {status.persisted
              ? 'Protected: your phone won’t clear this data to free up space.'
              : 'Not protected yet. Your phone could clear it if storage runs very low, so keep backups.'}
          </p>
          {status.persisted ? null : (
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => void requestPersistentStorage().then(refresh)}
            >
              <ShieldCheck aria-hidden="true" size={20} />
              Protect my data
            </Button>
          )}
        </>
      ) : (
        <p className="text-ink-muted">Checking…</p>
      )}
    </Card>
  )
}

function useDrillRecordingStats() {
  return useLiveQuery(async () => {
    const recordings = await db.recordings.where('kind').notEqual('baseline').toArray()
    return {
      count: recordings.length,
      bytes: recordings.reduce((sum, recording) => sum + recording.bytes, 0),
    }
  })
}

async function markBackedUp() {
  await setMeta('lastBackupDay', await today())
}

function BackupCard() {
  const lastBackup = useLiveQuery(async () => (await db.meta.get('lastBackupDay'))?.value)
  const drillStats = useDrillRecordingStats()
  const [includeDrills, setIncludeDrills] = useState(false)
  const [file, setFile] = useState<File>()
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string>()

  const prepare = async () => {
    setBusy(true)
    setMessage(undefined)
    try {
      const backup = await buildBackup({ includeDrillRecordings: includeDrills })
      const day = await today()
      setFile(new File([JSON.stringify(backup)], backupFileName(day), { type: 'application/json' }))
    } catch {
      setMessage('The backup couldn’t be prepared. Try again.')
    } finally {
      setBusy(false)
    }
  }

  // Sharing needs a fresh tap, so it gets its own button once the file is ready.
  const share = async () => {
    if (!file) return
    const outcome = await shareFiles([file], { title: 'Social Reps backup' })
    if (outcome === 'shared') {
      await markBackedUp()
      setMessage('Backup saved. Keep it somewhere private, like iCloud Drive.')
      setFile(undefined)
    } else if (outcome === 'unsupported' || outcome === 'failed') {
      downloadFile(file, file.name)
      await markBackedUp()
      setMessage('Backup downloaded. Check your Downloads (or Files) folder.')
      setFile(undefined)
    }
  }

  return (
    <Card className="space-y-3">
      <h2 className="flex items-center gap-2 text-lg font-bold">
        <Download aria-hidden="true" size={22} className="text-accent" />
        Back up
      </h2>
      <p className="text-ink-muted">
        Last backup:{' '}
        {isString(lastBackup) ? formatDay(lastBackup, { dateStyle: 'medium' }) : 'never'}.
      </p>
      <p className="rounded-xl bg-surface-2 p-3 text-sm">
        Your backup holds your personal notes, the people you’ve met and your recordings. Save it
        somewhere private, like iCloud Drive, and don’t share it with anyone.
      </p>
      {drillStats && drillStats.count > 0 ? (
        <Toggle
          label="Include drill recordings"
          description={`${drillStats.count} recordings, ${formatBytes(drillStats.bytes)}. Baseline recordings are always included.`}
          checked={includeDrills}
          onChange={(checked) => {
            setIncludeDrills(checked)
            setFile(undefined)
          }}
        />
      ) : null}
      {file ? (
        <Button className="w-full" onClick={() => void share()}>
          Save backup ({formatBytes(file.size)})
        </Button>
      ) : (
        <Button className="w-full" disabled={busy} onClick={() => void prepare()}>
          {busy ? 'Preparing…' : 'Back up now'}
        </Button>
      )}
      {message ? <output className="block font-semibold">{message}</output> : null}
    </Card>
  )
}

function RestoreCard() {
  const inputId = useId()
  const [backup, setBackup] = useState<Backup>()
  const [message, setMessage] = useState<string>()
  const [busy, setBusy] = useState(false)

  const pick = async (file: File | undefined) => {
    setBackup(undefined)
    setMessage(undefined)
    if (!file) return
    const parsed = parseBackup(await file.text())
    if (parsed.ok) setBackup(parsed.backup)
    else setMessage(parsed.error)
  }

  const restore = async () => {
    if (!backup) return
    setBusy(true)
    try {
      await restoreBackup(backup)
      setBackup(undefined)
      setMessage('Restored. Everything from the backup is back.')
    } catch {
      setMessage('The restore didn’t finish, so nothing changed. Try again.')
    } finally {
      setBusy(false)
    }
  }

  const summary = backup ? summarize(backup) : undefined
  return (
    <Card className="space-y-3">
      <h2 className="flex items-center gap-2 text-lg font-bold">
        <Upload aria-hidden="true" size={22} className="text-accent" />
        Restore
      </h2>
      <p className="text-ink-muted">
        Pick a Social Reps backup file, for example from iCloud Drive.
      </p>
      <label
        htmlFor={inputId}
        className="tap flex cursor-pointer items-center justify-center rounded-xl border border-line bg-surface px-4 py-2.5 font-semibold has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-accent"
      >
        Choose backup file
        <input
          id={inputId}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          onChange={(event) => void pick(event.target.files?.[0])}
        />
      </label>
      {summary ? (
        <div className="space-y-3 rounded-xl border border-line p-3">
          <p>
            From{' '}
            {new Date(summary.exportedAt).toLocaleString(undefined, {
              dateStyle: 'medium',
              timeStyle: 'short',
            })}
            : {summary.reps} reps, {summary.drills} drills, {summary.people} people and{' '}
            {summary.recordings} recordings.
          </p>
          <p className="font-semibold text-danger">
            Restoring replaces everything on this phone with the backup.
          </p>
          <Button
            variant="danger"
            className="w-full"
            disabled={busy}
            onClick={() => void restore()}
          >
            Replace everything on this phone
          </Button>
        </div>
      ) : null}
      {message ? <output className="block font-semibold">{message}</output> : null}
    </Card>
  )
}

const RETENTION_LABELS: Record<(typeof RETENTION_CHOICES)[number], string> = {
  7: '7 days',
  30: '30 days',
  90: '90 days',
  0: 'Keep',
}

function RecordingsCard() {
  const settings = useSettings()
  const recordings = useLiveQuery(async () =>
    (await db.recordings.orderBy('createdAt').toArray()).toReversed(),
  )

  if (!settings) return null
  const drillIds = (recordings ?? [])
    .filter((recording) => recording.kind !== 'baseline')
    .map((recording) => recording.id)

  return (
    <Card className="space-y-4">
      <h2 className="text-lg font-bold">Recordings</h2>
      <Toggle
        label="Record drills by default"
        description="You can always switch it per drill."
        checked={settings.recordByDefault}
        onChange={(recordByDefault) => void saveSettings({ recordByDefault })}
      />
      <ChoiceGroup
        legend="Keep drill recordings for"
        name="retention"
        value={String(settings.retentionDays)}
        options={RETENTION_CHOICES.map((days) => ({
          value: String(days),
          label: RETENTION_LABELS[days],
        }))}
        onChange={(value) => {
          const retentionDays = Number(value)
          void saveSettings({ retentionDays }).then(() => pruneRecordings(retentionDays))
        }}
      />
      <p className="text-sm text-ink-muted">Baseline recordings stay until you delete them.</p>
      {recordings && recordings.length > 0 ? (
        <ul className="space-y-2">
          {recordings.map((recording) => (
            <RecordingItem key={recording.id} recording={recording} />
          ))}
        </ul>
      ) : (
        <p className="text-ink-muted">No recordings yet.</p>
      )}
      {drillIds.length > 0 ? (
        <Button variant="danger" className="w-full" onClick={() => void deleteRecordings(drillIds)}>
          <Trash aria-hidden="true" size={18} />
          Delete all drill recordings
        </Button>
      ) : null}
    </Card>
  )
}

function RecordingItem({ recording }: { recording: Recording }) {
  const [open, setOpen] = useState(false)
  const blob = useRecordingBlob(open ? recording.id : undefined)
  const url = useObjectUrl(blob ?? undefined)

  return (
    <li className="space-y-2 rounded-xl border border-line p-3">
      <p className="font-semibold">{recording.label ?? 'Recording'}</p>
      <p className="text-sm text-ink-muted">
        {formatDay(calendarDay(recording.createdAt))} · {Math.round(recording.durationSec)} s ·{' '}
        {formatBytes(recording.bytes)}
        {recording.kind === 'baseline' ? ' · baseline' : recording.keep ? ' · kept' : ''}
      </p>
      {open && url ? (
        // oxlint-disable-next-line jsx-a11y/media-has-caption -- the label is the text alternative
        <audio controls src={url} className="w-full" />
      ) : null}
      <div className="flex flex-wrap gap-2">
        {open ? null : (
          <Button variant="secondary" onClick={() => setOpen(true)}>
            <Play aria-hidden="true" size={18} />
            Play
          </Button>
        )}
        {recording.kind === 'baseline' ? null : (
          <Button
            variant="secondary"
            onClick={() => void setRecordingKept(recording.id, !recording.keep)}
          >
            {recording.keep ? 'Don’t keep' : 'Keep'}
          </Button>
        )}
        <Button
          variant="danger"
          aria-label={`Delete ${recording.label ?? 'recording'}`}
          onClick={() => void deleteRecording(recording.id)}
        >
          <Trash aria-hidden="true" size={18} />
          Delete
        </Button>
      </div>
    </li>
  )
}
