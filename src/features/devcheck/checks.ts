import { Dexie } from 'dexie'
import { buildIcs } from '../../lib/ics'
import { getDisplayMode, isAppleMobile, isStandalone } from '../../lib/platform'
import {
  AUDIO_MIME_CANDIDATES,
  isCaptureSupported,
  mimeSupportTable,
  pickMimeType,
  VIDEO_MIME_CANDIDATES,
} from '../../lib/recorder'
import { canShareFiles } from '../../lib/share'
import { getSpeechRecognition, isSpeechSynthesisSupported } from '../../lib/speech'
import { formatBytes, getStorageStatus } from '../../lib/storage'
import { isWakeLockSupported } from '../../lib/wakeLock'
import type { CheckResult } from './store'

type Result = Omit<CheckResult, 'at'>

export const JSON_TYPES = ['application/json', 'text/plain', 'application/octet-stream'] as const
export const ICS_TYPES = ['text/calendar', 'text/plain'] as const

export function errorText(error: unknown): string {
  if (error instanceof DOMException) return `${error.name}: ${error.message}`
  if (error instanceof Error) return error.message
  return String(error)
}

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

/** A 10-minute test event tomorrow at 9:00 (floating time) with a 10-minute alert. */
export function buildTestIcs(now = new Date()): string {
  const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  return buildIcs(
    [
      {
        uid: `device-check-${now.getTime()}@social-reps`,
        title: 'Social Reps test event (safe to delete)',
        start: {
          kind: 'floating',
          date: `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}`,
          time: '09:00',
        },
        durationMinutes: 10,
        description: 'Created by the Social Reps Device check. You can delete it.',
        alarmMinutesBefore: [10],
      },
    ],
    { now },
  )
}

export function testJsonFile(type: string): File {
  const body = JSON.stringify(
    { app: 'social-reps', test: true, at: new Date().toISOString() },
    null,
    2,
  )
  return new File([body], 'social-reps-test.json', { type })
}

export function testIcsFile(ics: string, type: string): File {
  return new File([ics], 'social-reps-test.ics', { type })
}

function measureSafeAreas(): Record<'top' | 'right' | 'bottom' | 'left', number> {
  const probe = document.createElement('div')
  probe.style.position = 'fixed'
  probe.style.inset = '0'
  probe.style.visibility = 'hidden'
  probe.style.pointerEvents = 'none'
  probe.style.padding =
    'env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'
  document.body.append(probe)
  const style = getComputedStyle(probe)
  const insets = {
    top: Number.parseFloat(style.paddingTop) || 0,
    right: Number.parseFloat(style.paddingRight) || 0,
    bottom: Number.parseFloat(style.paddingBottom) || 0,
    left: Number.parseFloat(style.paddingLeft) || 0,
  }
  probe.remove()
  return insets
}

function matches(query: string): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia(query).matches
}

export function checkEnvironment(): Result {
  const standalone = isStandalone()
  return {
    status: standalone ? 'pass' : 'warn',
    summary: standalone
      ? 'Running as an installed Home Screen app.'
      : 'Running in a browser tab. Install the app, then run this check from the Home Screen.',
    details: {
      displayMode: getDisplayMode(),
      navigatorStandalone: navigator.standalone ?? null,
      appleMobile: isAppleMobile(),
      userAgent: navigator.userAgent,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      screen: `${window.screen.width}x${window.screen.height}`,
      devicePixelRatio: window.devicePixelRatio,
      safeAreaInsets: measureSafeAreas(),
      rootFontSizePx: Number.parseFloat(getComputedStyle(document.documentElement).fontSize),
      prefersDark: matches('(prefers-color-scheme: dark)'),
      prefersReducedMotion: matches('(prefers-reduced-motion: reduce)'),
      online: navigator.onLine,
      language: navigator.language,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
  }
}

export async function checkStorage(): Promise<Result> {
  const status = await getStorageStatus()
  if (!status.supported) return { status: 'warn', summary: 'The Storage API is not available.' }
  const used = `Using ${formatBytes(status.usage)} of ${formatBytes(status.quota)}.`
  return {
    status: status.persisted ? 'pass' : 'warn',
    summary: status.persisted
      ? `Storage is persistent. ${used}`
      : `Storage is not persistent yet (Safari decides on its own). ${used}`,
    details: { ...status },
  }
}

function sameBytes(a: Uint8Array, b: Uint8Array): boolean {
  return a.length === b.length && a.every((value, index) => value === b[index])
}

/** Rejects if the work takes longer than `ms`, so a device quirk can never freeze a check. */
function withTimeout<T>(work: PromiseLike<T>, ms: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timed out`)), ms)
  })
  return Promise.race([Promise.resolve(work), timeout]).finally(() => clearTimeout(timer))
}

/**
 * Round-trips an ArrayBuffer and, separately, a Blob through a throwaway database.
 * They run in separate transactions because some WebKit builds reject Blobs in IndexedDB,
 * which is why the app stores recordings as ArrayBuffers.
 */
export async function checkIndexedDb(): Promise<Result> {
  const db = new Dexie('social-reps-device-check')
  db.version(1).stores({ items: 'id' })
  const items = db.table<{ id: string; data: ArrayBuffer | Blob }, string>('items')
  const bytes = new Uint8Array(64 * 1024)
  crypto.getRandomValues(bytes)

  try {
    await withTimeout(items.put({ id: 'buffer', data: bytes.buffer.slice(0) }), 5000, 'Saving')
    const buffer = await withTimeout(items.get('buffer'), 5000, 'Reading')
    const bufferOk =
      buffer?.data instanceof ArrayBuffer && sameBytes(new Uint8Array(buffer.data), bytes)

    let blobResult = 'OK'
    try {
      const blob = new Blob([bytes], { type: 'application/octet-stream' })
      await withTimeout(items.put({ id: 'blob', data: blob }), 5000, 'Saving a Blob')
      const stored = await withTimeout(items.get('blob'), 5000, 'Reading a Blob')
      const blobOk =
        stored?.data instanceof Blob &&
        sameBytes(new Uint8Array(await stored.data.arrayBuffer()), bytes)
      if (!blobOk) blobResult = 'came back different'
    } catch (error) {
      blobResult = `failed (${errorText(error)})`
    }

    return {
      status: bufferOk ? 'pass' : 'fail',
      summary: bufferOk
        ? `Database works. ArrayBuffer OK (used for recordings); Blob ${blobResult}.`
        : 'Saving binary data failed, so recordings would not be stored.',
      details: { arrayBufferRoundTrip: bufferOk, blob: blobResult },
    }
  } catch (error) {
    return { status: 'fail', summary: `The database failed: ${errorText(error)}` }
  } finally {
    await withTimeout(db.delete(), 5000, 'Cleanup').catch(() => undefined)
  }
}

export async function checkServiceWorker(): Promise<Result> {
  if (!('serviceWorker' in navigator)) {
    return {
      status: 'fail',
      summary: 'Service workers are unavailable, so offline mode can’t work.',
    }
  }
  const registration = await navigator.serviceWorker.getRegistration()
  const controlled = Boolean(navigator.serviceWorker.controller)
  let summary = 'No service worker yet. It registers on the deployed site, not in dev mode.'
  if (controlled) summary = 'The offline service worker is active.'
  else if (registration) summary = 'Service worker installed; it takes over after the next launch.'
  return {
    status: controlled ? 'pass' : 'warn',
    summary,
    details: {
      controlled,
      scope: registration?.scope ?? null,
      activeState: registration?.active?.state ?? null,
      waiting: Boolean(registration?.waiting),
    },
  }
}

export function checkMediaSupport(): Result {
  const supported = isCaptureSupported()
  return {
    status: supported ? 'pass' : 'fail',
    summary: supported
      ? `Recording is supported. Audio will use ${pickMimeType(AUDIO_MIME_CANDIDATES) ?? 'the browser default'}.`
      : 'Recording is not available here.',
    details: {
      audio: mimeSupportTable(AUDIO_MIME_CANDIDATES),
      video: mimeSupportTable(VIDEO_MIME_CANDIDATES),
    },
  }
}

export function checkShareSupport(ics: string): Result {
  const share = typeof navigator.share === 'function'
  const json = Object.fromEntries(
    JSON_TYPES.map((type) => [type, canShareFiles([testJsonFile(type)])]),
  )
  const calendar = Object.fromEntries(
    ICS_TYPES.map((type) => [type, canShareFiles([testIcsFile(ics, type)])]),
  )
  const anyJson = Object.values(json).some(Boolean)
  let summary = 'The share sheet is not available; backups will download instead.'
  if (share && anyJson) summary = 'The share sheet accepts backup files.'
  else if (share) summary = 'The share sheet exists but rejects every backup file type tested.'
  return {
    status: share && anyJson ? 'pass' : 'warn',
    summary,
    details: { share, canShare: typeof navigator.canShare === 'function', json, calendar },
  }
}

export function checkFeaturePresence(): Result {
  return {
    status: 'info',
    summary: 'What this browser reports. Presence isn’t proof, so use the buttons below.',
    details: {
      wakeLock: isWakeLockSupported(),
      speechSynthesis: isSpeechSynthesisSupported(),
      speechRecognition: Boolean(getSpeechRecognition()),
      clipboard: typeof navigator.clipboard?.writeText === 'function',
      permissionsApi: 'permissions' in navigator,
      vibrate: 'vibrate' in navigator,
      notifications: 'Notification' in window,
    },
  }
}

export async function microphonePermission(): Promise<string> {
  try {
    const status = await navigator.permissions.query({ name: 'microphone' })
    return status.state
  } catch {
    return 'unknown'
  }
}
