import { Copy, ExternalLink, Play, Square } from 'lucide-react'
import { useState } from 'react'
import { CLAUDE_PROMPTS } from '../../content/claudePrompts'
import { CLAUDE_URL, PODCASTS } from '../../content/drills'
import { topics60 } from '../../content/topics60'
import { useWakeLock } from '../../hooks/useBrowser'
import { useCountdown } from '../../hooks/useCountdown'
import { copyText } from '../../lib/clipboard'
import { Button } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { BigTimer, TapCounter } from '../../ui/drill'
import { TextField } from '../../ui/fields'
import { FinishDrill } from './FinishDrill'
import { TimedTalk, type TimedTalkResult } from './TimedTalk'
import type { DrillProps } from './types'
import { useRotation } from './useRotation'

const FALLBACK_TOPIC = 'Describe a place nearby you’d take a visitor, and why.'

export function Talk60({ settings, month, onAgain }: DrillProps) {
  const rotation = useRotation('topics60', topics60, undefined, month <= 2 ? 2 : undefined)
  const [result, setResult] = useState<TimedTalkResult>()
  if (!rotation.ready) return null

  const topic = rotation.item
  const text = topic?.text ?? FALLBACK_TOPIC

  if (!result) {
    return (
      <TimedTalk
        seconds={60}
        prompt={
          <>
            <p className="text-sm font-semibold text-ink-muted">Your topic</p>
            <p className="mt-1 text-2xl leading-snug font-bold">{text}</p>
          </>
        }
        recordByDefault={settings.recordByDefault}
        recordingKind="drill"
        recordingLabel={`60-second talk: ${text}`}
        onSwap={rotation.next}
        onDone={setResult}
      />
    )
  }

  const perMinute = result.durationSec > 0 ? (result.fillers / result.durationSec) * 60 : 0
  return (
    <FinishDrill
      drillId="talk60"
      session={{
        promptId: topic?.id,
        durationSec: result.durationSec,
        recordingId: result.recording?.id,
        fillers: result.fillers,
        lostThread: result.lostThread,
        notes: result.note,
      }}
      summary={
        <Card>
          <p className="font-semibold">{text}</p>
          <p className="mt-1 text-ink-muted">
            {result.durationSec} s · {result.fillers} fillers ({perMinute.toFixed(1)} a minute) ·{' '}
            {result.lostThread} lost-thread moments
          </p>
        </Card>
      }
      onAgain={onAgain}
    />
  )
}

/** A plain countdown with start and stop, for drills that happen partly outside the app. */
function useTimedPhase(seconds: number) {
  const countdown = useCountdown(seconds * 1000)
  const [phase, setPhase] = useState<'ready' | 'live' | 'done'>('ready')
  useWakeLock(phase === 'live')
  if (phase === 'live' && countdown.finished) setPhase('done')
  return {
    countdown,
    phase,
    start: () => {
      countdown.start()
      setPhase('live')
    },
    stop: () => {
      countdown.stop()
      setPhase('done')
    },
  }
}

export function PodcastThreads({ onAgain }: DrillProps) {
  const timer = useTimedPhase(180)
  const [threads, setThreads] = useState(0)
  const [best, setBest] = useState('')
  const [question, setQuestion] = useState('')

  if (timer.phase === 'done') {
    return (
      <div className="space-y-4">
        <Card className="space-y-4">
          <p className="text-xl font-bold">{threads} threads spotted</p>
          <TextField
            label="Best thread you heard (optional)"
            value={best}
            onChange={(event) => setBest(event.target.value)}
          />
          <TextField
            label="The question you’d ask (optional)"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
          />
        </Card>
        <FinishDrill
          drillId="podcastThreads"
          session={{
            durationSec: Math.round(timer.countdown.elapsedMs / 1000),
            tally: threads,
            answers: [best.trim(), question.trim()].filter(Boolean),
          }}
          onAgain={onAgain}
        />
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {timer.phase === 'ready' ? (
        <Card>
          <h2 className="text-lg font-bold">Pick an interview podcast</h2>
          <p className="mt-1 text-ink-muted">
            Any show where people talk about their lives or work. A thread is anything you could ask
            about: a place, a plan, a feeling, an odd detail.
          </p>
          <ul className="mt-3 space-y-2">
            {PODCASTS.map((podcast) => (
              <li key={podcast.url}>
                <a
                  href={podcast.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap inline-flex items-center gap-2 font-semibold text-accent"
                >
                  {podcast.name}
                  <ExternalLink aria-hidden="true" size={16} />
                </a>
                <p className="text-sm text-ink-muted">{podcast.why}</p>
              </li>
            ))}
          </ul>
        </Card>
      ) : (
        <BigTimer remainingMs={timer.countdown.remainingMs} totalMs={180_000} />
      )}
      <TapCounter label="Threads spotted" count={threads} onChange={setThreads} />
      {timer.phase === 'ready' ? (
        <Button className="w-full" onClick={timer.start}>
          <Play aria-hidden="true" size={20} />
          Press play, then start 3 minutes
        </Button>
      ) : (
        <Button variant="secondary" className="w-full" onClick={timer.stop}>
          <Square aria-hidden="true" size={18} />
          Stop
        </Button>
      )}
    </div>
  )
}

export function ClaudeTalk({ month, onAgain }: DrillProps) {
  const rotation = useRotation('claude', CLAUDE_PROMPTS, month)
  const timer = useTimedPhase(300)
  const [copied, setCopied] = useState<boolean>()
  const scenario = rotation.item
  if (!rotation.ready || !scenario) return null

  if (timer.phase === 'done') {
    return (
      <FinishDrill
        drillId="claudeTalk"
        session={{
          promptId: scenario.id,
          durationSec: Math.round(timer.countdown.elapsedMs / 1000),
        }}
        summary={
          <Card>
            <p className="font-semibold">{scenario.title}</p>
            <p className="text-ink-muted">What was Claude’s one thing to try next time?</p>
          </Card>
        }
        onAgain={onAgain}
      />
    )
  }

  return (
    <div className="space-y-4">
      <Card>
        <p className="text-sm font-semibold text-ink-muted">Scenario</p>
        <h2 className="text-xl font-bold">{scenario.title}</h2>
        <p className="text-ink-muted">{scenario.scene}</p>
        {timer.phase === 'ready' ? (
          <Button variant="ghost" className="mt-1 -ml-2" onClick={rotation.next}>
            Different scenario
          </Button>
        ) : null}
        <details className="mt-2">
          <summary className="tap flex cursor-pointer items-center font-semibold">
            Show the prompt
          </summary>
          <p className="mt-2 rounded-xl bg-surface-2 p-3 text-sm">{scenario.prompt}</p>
        </details>
      </Card>

      {timer.phase === 'ready' ? (
        <>
          <ol className="list-decimal space-y-1 pl-6">
            <li>Copy the prompt.</li>
            <li>Open Claude, paste it, and switch to voice mode.</li>
            <li>Come back and start the 5-minute timer.</li>
          </ol>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="secondary"
              onClick={() => void copyText(scenario.prompt).then(setCopied)}
            >
              <Copy aria-hidden="true" size={18} />
              Copy prompt
            </Button>
            <a
              href={CLAUDE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="tap inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 font-semibold"
            >
              <ExternalLink aria-hidden="true" size={18} />
              Open Claude
            </a>
          </div>
          {copied === undefined ? null : (
            <output className="block text-center text-sm font-semibold">
              {copied
                ? 'Copied. Paste it into Claude.'
                : 'Couldn’t copy; open the prompt and copy it by hand.'}
            </output>
          )}
          <Button className="w-full" onClick={timer.start}>
            <Play aria-hidden="true" size={20} />
            Start 5 minutes
          </Button>
        </>
      ) : (
        <>
          <BigTimer remainingMs={timer.countdown.remainingMs} totalMs={300_000} />
          <p className="text-center text-ink-muted">
            Say “stop” to Claude at the end for quick feedback.
          </p>
          <Button variant="secondary" className="w-full" onClick={timer.stop}>
            <Square aria-hidden="true" size={18} />
            Finish
          </Button>
        </>
      )}
    </div>
  )
}
