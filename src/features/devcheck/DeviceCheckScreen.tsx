import { ClipboardCopy, RotateCcw, TriangleAlert } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { copyText } from '../../lib/clipboard'
import { MediaCapture } from '../../lib/recorder'
import { downloadFile, shareFiles, type ShareOutcome } from '../../lib/share'
import { probeSpeechRecognition, speak } from '../../lib/speech'
import { formatBytes, requestPersistentStorage } from '../../lib/storage'
import { keepScreenOn } from '../../lib/wakeLock'
import { Button, buttonClass } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { ChoiceGroup, type Choice } from '../../ui/ChoiceGroup'
import { Screen } from '../../ui/Screen'
import {
  buildTestIcs,
  checkEnvironment,
  checkFeaturePresence,
  checkIndexedDb,
  checkMediaSupport,
  checkServiceWorker,
  checkShareSupport,
  checkStorage,
  errorText,
  JSON_TYPES,
  microphonePermission,
  testIcsFile,
  testJsonFile,
} from './checks'
import {
  clearReport,
  recordAnswer,
  recordResult,
  reportAsText,
  useDeviceReport,
  type CheckStatus,
} from './store'

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

const STATUS_LABEL: Record<CheckStatus, string> = {
  pass: 'Works',
  warn: 'Check',
  fail: 'Problem',
  info: 'Info',
}

const STATUS_CLASS: Record<CheckStatus, string> = {
  pass: 'bg-success/15 text-success',
  warn: 'bg-warning/15 text-warning',
  fail: 'bg-danger/15 text-danger',
  info: 'bg-surface-2 text-ink-muted',
}

const YES_NO: readonly Choice<string>[] = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
]

const CALENDAR_OUTCOMES: readonly Choice<string>[] = [
  { value: 'calendar', label: 'Calendar offered to add it' },
  { value: 'other', label: 'Something else opened' },
  { value: 'nothing', label: 'Nothing happened' },
  { value: 'stuck', label: 'Got stuck' },
]

function shareStatus(outcome: ShareOutcome): CheckStatus {
  if (outcome === 'shared') return 'pass'
  return outcome === 'cancelled' ? 'info' : 'fail'
}

function Section({
  title,
  intro,
  children,
}: {
  title: string
  intro?: string
  children: ReactNode
}) {
  return (
    <Card className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        {intro ? <p className="mt-1 text-ink-muted">{intro}</p> : null}
      </div>
      {children}
    </Card>
  )
}

function ResultLine({ id, label }: { id: string; label: string }) {
  const result = useDeviceReport().results[id]
  return (
    <div aria-live="polite">
      <div className="flex items-start gap-2">
        <span className="font-medium">{label}</span>
        {result ? (
          <span
            className={`ml-auto shrink-0 rounded-full px-2.5 py-0.5 text-sm font-semibold ${STATUS_CLASS[result.status]}`}
          >
            {STATUS_LABEL[result.status]}
          </span>
        ) : (
          <span className="ml-auto shrink-0 text-sm text-ink-muted">Not run</span>
        )}
      </div>
      {result ? <p className="mt-1 text-ink-muted">{result.summary}</p> : null}
      {result?.details ? (
        <details className="mt-1">
          <summary className="cursor-pointer text-sm text-accent">Details</summary>
          <pre className="mt-1 overflow-auto rounded-xl bg-surface-2 p-2 text-xs whitespace-pre-wrap">
            {JSON.stringify(result.details, null, 2)}
          </pre>
        </details>
      ) : null}
    </div>
  )
}

function Question({
  id,
  prompt,
  options = YES_NO,
}: {
  id: string
  prompt: string
  options?: readonly Choice<string>[]
}) {
  const answer = useDeviceReport().answers[id]
  return (
    <ChoiceGroup
      legend={prompt}
      name={`question-${id}`}
      value={answer}
      options={options}
      onChange={(value) => recordAnswer(id, value)}
    />
  )
}

export function DeviceCheckScreen() {
  const navigate = useNavigate()
  const report = useDeviceReport()
  const [busy, setBusy] = useState<string | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [copyMessage, setCopyMessage] = useState<string | null>(null)
  const livePreview = useRef<HTMLVideoElement>(null)
  const ics = useMemo(() => buildTestIcs(), [])
  const disabled = busy !== null

  useEffect(() => {
    recordResult('environment', checkEnvironment())
    recordResult('features', checkFeaturePresence())
    recordResult('media', checkMediaSupport())
    recordResult('share', checkShareSupport(ics))
    void checkStorage().then((result) => recordResult('storage', result))
    void checkIndexedDb().then((result) => recordResult('database', result))
    void checkServiceWorker().then((result) => recordResult('service-worker', result))
  }, [ics])

  // Free each recording's object URL when it's replaced or the screen closes.
  useEffect(
    () => () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl)
    },
    [audioUrl],
  )
  useEffect(
    () => () => {
      if (videoUrl) URL.revokeObjectURL(videoUrl)
    },
    [videoUrl],
  )

  // Starts synchronously inside the tap, so share and clipboard calls keep the user gesture.
  async function run(id: string, task: () => Promise<void>) {
    setBusy(id)
    try {
      await task()
    } catch (error) {
      recordResult(id, { status: 'fail', summary: errorText(error) })
    } finally {
      setBusy(null)
    }
  }

  const askPersist = () =>
    run('persist', async () => {
      const granted = await requestPersistentStorage()
      let summary = 'This browser can’t be asked.'
      if (granted) summary = 'Safari agreed to protect this data from cleanup.'
      else if (granted === false)
        summary = 'Safari declined for now. It often agrees once the app is installed and used.'
      recordResult('persist', {
        status: granted ? 'pass' : granted === false ? 'warn' : 'info',
        summary,
      })
      recordResult('storage', await checkStorage())
    })

  const recordAudio = (attempt: 1 | 2) =>
    run(`mic-${attempt}`, async () => {
      const capture = await MediaCapture.start('audio')
      await sleep(3000)
      const result = await capture.stop()
      setAudioUrl(URL.createObjectURL(result.blob))
      recordResult(`mic-${attempt}`, {
        status: result.blob.size > 0 ? 'pass' : 'fail',
        summary: `Recorded ${(result.durationMs / 1000).toFixed(1)} s (${formatBytes(result.blob.size)}) as ${result.mimeType}.`,
        details: {
          mimeType: result.mimeType,
          bytes: result.blob.size,
          durationMs: Math.round(result.durationMs),
          permissionState: await microphonePermission(),
        },
      })
    })

  const recordVideo = () =>
    run('camera', async () => {
      const capture = await MediaCapture.start('video')
      const preview = livePreview.current
      if (preview) {
        preview.srcObject = capture.stream
        void preview.play().catch(() => undefined)
      }
      await sleep(3000)
      const result = await capture.stop()
      if (preview) preview.srcObject = null
      setVideoUrl(URL.createObjectURL(result.blob))
      recordResult('camera', {
        status: result.blob.size > 0 ? 'pass' : 'fail',
        summary: `Recorded 3 s of video (${formatBytes(result.blob.size)}) as ${result.mimeType}.`,
        details: { mimeType: result.mimeType, bytes: result.blob.size },
      })
    })

  const tryVoice = () =>
    run('tts', async () => {
      const result = await speak(
        'This is Social Reps reading aloud. If you can hear this, the listening drill will work.',
      )
      recordResult('tts', {
        status: result.ok ? 'pass' : 'fail',
        summary: result.ok
          ? `Read aloud with the device voice (${result.voices} voices available).`
          : `Read-aloud failed: ${result.error ?? 'unknown'}.`,
        details: { ...result },
      })
    })

  const tryRecognition = () =>
    run('stt', async () => {
      const probe = await probeSpeechRecognition(5000)
      let status: CheckStatus = 'info'
      let summary = `Not available here (${probe.error ?? 'unknown'}). The app uses tap counters instead.`
      if (probe.available) {
        status = probe.transcript ? 'pass' : 'warn'
        summary = probe.transcript
          ? `Heard: “${probe.transcript}”`
          : 'It started, but heard nothing. Try again and speak right away.'
      }
      recordResult('stt', { status, summary, details: { ...probe } })
    })

  const tryWakeLock = () =>
    run('wake-lock', async () => {
      const handle = await keepScreenOn()
      if (!handle) {
        recordResult('wake-lock', { status: 'fail', summary: 'Wake Lock isn’t supported here.' })
        return
      }
      const acquired = handle.active
      await sleep(5000)
      const held = handle.active
      await handle.release()
      recordResult('wake-lock', {
        status: acquired && held ? 'pass' : 'fail',
        summary:
          acquired && held
            ? 'The screen stayed awake for 5 seconds, then the lock was released.'
            : 'The wake lock was refused or dropped.',
        details: { acquired, heldAfter5s: held },
      })
    })

  const tryClipboard = () =>
    run('clipboard', async () => {
      const ok = await copyText('Social Reps clipboard test')
      recordResult('clipboard', {
        status: ok ? 'pass' : 'fail',
        summary: ok
          ? 'Copied test text, so practice prompts can be copied for Claude.'
          : 'Copying failed.',
      })
    })

  const shareJson = (type: string) =>
    run(`share-json:${type}`, async () => {
      const outcome = await shareFiles([testJsonFile(type)], { title: 'Social Reps test backup' })
      recordResult(`share-json:${type}`, {
        status: shareStatus(outcome),
        summary: `Share sheet with a ${type} file: ${outcome}.`,
      })
    })

  const calendarShare = () =>
    run('ics:share', async () => {
      const outcome = await shareFiles([testIcsFile(ics, 'text/calendar')], {
        title: 'Social Reps test event',
      })
      recordResult('ics:share', {
        status: shareStatus(outcome),
        summary: `Share sheet with an .ics file: ${outcome}.`,
      })
    })

  const calendarDownload = () => {
    downloadFile(new Blob([ics], { type: 'text/calendar' }), 'social-reps-test.ics')
    recordResult('ics:download', { status: 'info', summary: 'Download link tapped.' })
  }

  const calendarBlobWindow = () => {
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
    window.open(url, '_blank', 'noopener')
    setTimeout(() => URL.revokeObjectURL(url), 60_000)
    recordResult('ics:blob', { status: 'info', summary: 'Opened the file in a new window.' })
  }

  const calendarDataWindow = () => {
    window.open(`data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`, '_blank', 'noopener')
    recordResult('ics:data', { status: 'info', summary: 'Opened a data URL in a new window.' })
  }

  const copyReport = () =>
    run('copy-report', async () => {
      const ok = await copyText(reportAsText(report))
      setCopyMessage(
        ok ? 'Copied. Paste it into Claude Code.' : 'Copy failed. Select the text below.',
      )
    })

  const startOver = () => {
    if (window.confirm('Clear all Device check results?')) {
      clearReport()
      setCopyMessage(null)
    }
  }

  const reportButtons = (
    <div className="flex flex-wrap gap-2">
      <Button onClick={() => void copyReport()} disabled={disabled}>
        <ClipboardCopy aria-hidden="true" size={20} />
        Copy report
      </Button>
      <Button variant="secondary" onClick={startOver} disabled={disabled}>
        <RotateCcw aria-hidden="true" size={20} />
        Start over
      </Button>
    </div>
  )

  return (
    <Screen title="Device check" back={{ to: '/settings', label: 'Settings' }}>
      <Card className="space-y-3">
        <p>
          Run this from the <strong>Home Screen app</strong>. It tests what your iPhone allows so
          the next update can rely on it. Results save as you go.
        </p>
        <p className="text-ink-muted">
          When you’re done, copy the report and paste it into Claude Code.
        </p>
        {reportButtons}
        {copyMessage ? <output className="block font-medium">{copyMessage}</output> : null}
      </Card>

      <Section title="This device">
        <ResultLine id="environment" label="App mode" />
        <ResultLine id="features" label="Features reported" />
      </Section>

      <Section title="Storage and offline">
        <ResultLine id="storage" label="Storage" />
        <Button variant="secondary" onClick={() => void askPersist()} disabled={disabled}>
          Ask to keep data safe
        </Button>
        <ResultLine id="persist" label="Persistent storage request" />
        <ResultLine id="database" label="Database" />
        <ResultLine id="service-worker" label="Offline support" />
        <Question
          id="airplane"
          prompt="Turn on airplane mode, close the app and reopen it. Did it load?"
        />
      </Section>

      <Section
        title="Microphone"
        intro="Records 3 seconds, then plays it back. Nothing leaves your phone."
      >
        <ResultLine id="media" label="Recording support" />
        <Button onClick={() => void recordAudio(1)} disabled={disabled}>
          {busy === 'mic-1' ? 'Recording… speak now' : 'Record 3 seconds'}
        </Button>
        <ResultLine id="mic-1" label="First recording" />
        {audioUrl ? (
          // oxlint-disable-next-line jsx-a11y/media-has-caption -- the user's own test clip; the line above describes it
          <audio controls src={audioUrl} className="w-full" />
        ) : null}
        <Question id="playback" prompt="Did the playback sound right?" />
        <p className="text-ink-muted">
          Now change the page address (like moving between screens does), then record again.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            disabled={disabled}
            onClick={() => void navigate({ search: `?step=${Date.now()}` }, { replace: true })}
          >
            Change the address
          </Button>
          <Button onClick={() => void recordAudio(2)} disabled={disabled}>
            {busy === 'mic-2' ? 'Recording… speak now' : 'Record again'}
          </Button>
        </div>
        <ResultLine id="mic-2" label="Second recording" />
        <Question
          id="mic-reprompt"
          prompt="Did iOS ask for the microphone again the second time?"
        />
      </Section>

      <Section
        title="Camera (optional)"
        intro="Checks front-camera video for Table Topics practice."
      >
        <Button variant="secondary" onClick={() => void recordVideo()} disabled={disabled}>
          {busy === 'camera' ? 'Recording…' : 'Record 3 seconds of video'}
        </Button>
        <video
          ref={livePreview}
          muted
          playsInline
          className={busy === 'camera' ? 'w-full rounded-xl' : 'hidden'}
        />
        {videoUrl ? (
          // oxlint-disable-next-line jsx-a11y/media-has-caption -- the user's own test clip; the line below describes it
          <video controls playsInline src={videoUrl} className="w-full rounded-xl" />
        ) : null}
        <ResultLine id="camera" label="Video recording" />
      </Section>

      <Section title="Speech">
        <Button variant="secondary" onClick={() => void tryVoice()} disabled={disabled}>
          Read a sentence aloud
        </Button>
        <ResultLine id="tts" label="Read-aloud voice" />
        <Question id="tts-heard" prompt="Did you hear it?" />
        <p className="text-ink-muted">
          Speech-to-text may send your voice to Apple’s servers. It’s optional and only runs if you
          tap.
        </p>
        <Button variant="secondary" onClick={() => void tryRecognition()} disabled={disabled}>
          {busy === 'stt' ? 'Listening for 5 seconds…' : 'Try speech-to-text'}
        </Button>
        <ResultLine id="stt" label="Speech-to-text" />
      </Section>

      <Section title="Screen and clipboard">
        <Button variant="secondary" onClick={() => void tryWakeLock()} disabled={disabled}>
          {busy === 'wake-lock' ? 'Holding the screen on…' : 'Keep the screen on for 5 seconds'}
        </Button>
        <ResultLine id="wake-lock" label="Keep screen awake" />
        <Button variant="secondary" onClick={() => void tryClipboard()} disabled={disabled}>
          Copy test text
        </Button>
        <ResultLine id="clipboard" label="Clipboard" />
      </Section>

      <Section
        title="Backups"
        intro="Backups go through the share sheet so you can save them to Files or iCloud Drive."
      >
        <ResultLine id="share" label="Share sheet support" />
        <div className="flex flex-wrap gap-2">
          {JSON_TYPES.map((type) => (
            <Button
              key={type}
              variant="secondary"
              onClick={() => void shareJson(type)}
              disabled={disabled}
            >
              Share as {type}
            </Button>
          ))}
        </div>
        {JSON_TYPES.map((type) => (
          <ResultLine key={type} id={`share-json:${type}`} label={`Shared as ${type}`} />
        ))}
        <Question id="json-saved" prompt="Could you save a test file to Files or iCloud Drive?" />
      </Section>

      <Section
        title="Calendar reminders"
        intro="Five ways to hand a test event to Apple Calendar. Tap each, then say what happened."
      >
        <div role="note" className="flex gap-3 rounded-xl bg-surface-2 p-3">
          <TriangleAlert aria-hidden="true" className="mt-0.5 shrink-0 text-warning" size={22} />
          <p>
            If one leaves a blank screen with no way back, swipe up to close Social Reps and reopen
            it. Your answers are saved.
          </p>
        </div>

        <Button variant="secondary" onClick={() => void calendarShare()} disabled={disabled}>
          1. Share sheet
        </Button>
        <ResultLine id="ics:share" label="Share sheet" />
        <Question id="ics:share" prompt="What happened?" options={CALENDAR_OUTCOMES} />

        <Button variant="secondary" onClick={calendarDownload} disabled={disabled}>
          2. Download link
        </Button>
        <Question id="ics:download" prompt="What happened?" options={CALENDAR_OUTCOMES} />

        <Button variant="secondary" onClick={calendarBlobWindow} disabled={disabled}>
          3. Open as a file
        </Button>
        <Question id="ics:blob" prompt="What happened?" options={CALENDAR_OUTCOMES} />

        <Button variant="secondary" onClick={calendarDataWindow} disabled={disabled}>
          4. Open as data
        </Button>
        <Question id="ics:data" prompt="What happened?" options={CALENDAR_OUTCOMES} />

        <a
          href={`${import.meta.env.BASE_URL}devcheck/test.ics`}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass('secondary')}
        >
          5. Open the hosted file
        </a>
        <Question id="ics:static" prompt="What happened?" options={CALENDAR_OUTCOMES} />
      </Section>

      <Section title="On your Home Screen">
        <Question id="icon" prompt="Is the app named “Social Reps” with the green chat icon?" />
        <Question
          id="safe-areas"
          prompt="Is everything clear of the Dynamic Island and the home bar?"
        />
        <Question
          id="status-bar"
          prompt="Is the clock and battery readable in light and dark mode?"
        />
      </Section>

      <Section title="Report">
        {reportButtons}
        {copyMessage ? <p className="font-medium">{copyMessage}</p> : null}
        <details>
          <summary className="cursor-pointer text-accent">Show the report text</summary>
          <pre className="mt-2 max-h-96 overflow-auto rounded-xl bg-surface-2 p-3 text-xs whitespace-pre-wrap select-all">
            {reportAsText(report)}
          </pre>
        </details>
      </Section>
    </Screen>
  )
}
