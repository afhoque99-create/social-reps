import { Circle, Mic, Shuffle, Square } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { RecordingKind } from '../../db/constants'
import { saveRecording } from '../../db/recordings'
import type { Recording } from '../../db/schema'
import { useObjectUrl, useWakeLock } from '../../hooks/useBrowser'
import { useCountdown } from '../../hooks/useCountdown'
import { useRecorder } from '../../hooks/useRecorder'
import type { CaptureResult } from '../../lib/recorder'
import { Button } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { BigTimer, TapCounter } from '../../ui/drill'
import { TextArea, Toggle } from '../../ui/fields'

export interface TimedTalkResult {
  durationSec: number
  recording?: Recording
  fillers: number
  lostThread: number
  note?: string
}

interface TimedTalkProps {
  seconds: number
  /** The topic or prompt card. */
  prompt: ReactNode
  recordByDefault: boolean
  recordingKind: RecordingKind
  recordingLabel: string
  onSwap?: () => void
  /** Shows a skip button before the talk starts. */
  onSkip?: () => void
  onDone: (result: TimedTalkResult) => void
  doneLabel?: string
}

type Phase = 'ready' | 'live' | 'saving' | 'review'

/**
 * Talk out loud against a countdown, with optional recording and the Ah-Counter: tap for each
 * filler and each lost-thread moment, live or while listening back.
 */
export function TimedTalk({
  seconds,
  prompt,
  recordByDefault,
  recordingKind,
  recordingLabel,
  onSwap,
  onSkip,
  onDone,
  doneLabel = 'Continue',
}: TimedTalkProps) {
  const recorder = useRecorder()
  const countdown = useCountdown(seconds * 1000)
  const [phase, setPhase] = useState<Phase>('ready')
  const [record, setRecord] = useState(recordByDefault && recorder.supported)
  const [fillers, setFillers] = useState(0)
  const [lostThread, setLostThread] = useState(0)
  const [note, setNote] = useState('')
  const [capture, setCapture] = useState<CaptureResult>()
  const [recording, setRecording] = useState<Recording>()
  const [saveError, setSaveError] = useState<string>()
  const finishing = useRef(false)

  useWakeLock(phase === 'live')
  const playbackUrl = useObjectUrl(capture?.blob)

  const start = async () => {
    finishing.current = false
    if (record) await recorder.start()
    countdown.start()
    setPhase('live')
  }

  const finish = async () => {
    if (finishing.current) return
    finishing.current = true
    countdown.stop()
    setPhase('saving')
    const result = await recorder.stop()
    if (result && result.blob.size > 0) {
      setCapture(result)
      try {
        setRecording(
          await saveRecording(result.blob, {
            kind: recordingKind,
            durationSec: result.durationMs / 1000,
            label: recordingLabel,
          }),
        )
      } catch {
        setSaveError('The recording couldn’t be stored, but your counts are safe.')
      }
    }
    setPhase('review')
  }

  // Time's up: stop on the next tick (finish is async and guarded against running twice).
  useEffect(() => {
    if (phase !== 'live' || !countdown.finished) return undefined
    const timer = setTimeout(() => void finish(), 0)
    return () => clearTimeout(timer)
  })

  if (phase === 'ready') {
    return (
      <div className="space-y-4">
        <Card>
          {prompt}
          {onSwap ? (
            <Button variant="ghost" className="mt-2 -ml-2" onClick={onSwap}>
              <Shuffle aria-hidden="true" size={18} />
              Different topic
            </Button>
          ) : null}
        </Card>
        <Card className="space-y-4">
          {recorder.supported ? (
            <Toggle
              label="Record this talk"
              description="Saved only on this phone. Listen back to count fillers."
              checked={record}
              onChange={setRecord}
            />
          ) : (
            <p className="text-ink-muted">Recording isn’t available here; the timer still works.</p>
          )}
          <p className="text-ink-muted">
            Lost your place? Say “anyway” and keep going. Tap the counters as you go.
          </p>
        </Card>
        <Button className="w-full text-lg" onClick={() => void start()}>
          <Mic aria-hidden="true" size={22} />
          Start {seconds}-second talk
        </Button>
        {onSkip ? (
          <Button variant="ghost" className="w-full" onClick={onSkip}>
            Skip for now
          </Button>
        ) : null}
      </div>
    )
  }

  if (phase === 'live' || phase === 'saving') {
    const recordingNow = recorder.state.status === 'recording'
    return (
      <div className="space-y-5">
        <Card>{prompt}</Card>
        <BigTimer remainingMs={countdown.remainingMs} totalMs={seconds * 1000} />
        <p
          className="flex items-center justify-center gap-2 text-sm font-semibold"
          aria-live="polite"
        >
          {recordingNow ? (
            <>
              <Circle aria-hidden="true" size={14} className="fill-current text-danger" />
              Recording
            </>
          ) : recorder.state.status === 'error' ? (
            <span className="text-warning">{recorder.state.message}</span>
          ) : (
            'Not recording'
          )}
        </p>
        <div className="grid grid-cols-2 gap-3">
          <TapCounter label="Fillers" count={fillers} onChange={setFillers} />
          <TapCounter label="Lost thread" count={lostThread} onChange={setLostThread} />
        </div>
        <Button
          variant="secondary"
          className="w-full"
          disabled={phase === 'saving'}
          onClick={() => void finish()}
        >
          <Square aria-hidden="true" size={18} />
          {phase === 'saving' ? 'Saving…' : 'Stop'}
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <Card className="space-y-4">
        <h2 className="text-xl font-bold">Nice — that’s a rep.</h2>
        {playbackUrl ? (
          <div>
            <p className="mb-2 text-ink-muted">Listen back and adjust your counts if you like.</p>
            {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- the note below is the text alternative */}
            <audio controls src={playbackUrl} className="w-full" />
          </div>
        ) : null}
        {saveError ? <p className="text-warning">{saveError}</p> : null}
        <div className="grid grid-cols-2 gap-3">
          <TapCounter label="Fillers" count={fillers} onChange={setFillers} />
          <TapCounter label="Lost thread" count={lostThread} onChange={setLostThread} />
        </div>
        <TextArea
          label="What you talked about (optional)"
          placeholder="A line or two. It’s the text version of this talk."
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </Card>
      <Button
        className="w-full"
        onClick={() =>
          onDone({
            durationSec: Math.round(countdown.elapsedMs / 1000),
            recording,
            fillers,
            lostThread,
            note: note.trim() || undefined,
          })
        }
      >
        {doneLabel}
      </Button>
    </div>
  )
}
