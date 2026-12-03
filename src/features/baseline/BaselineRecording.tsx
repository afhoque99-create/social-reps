import { useState } from 'react'
import { BASELINE_PROMPTS } from '../../content/microcopy'
import { topics60 } from '../../content/topics60'
import { BASELINE_PARTS } from '../../db/constants'
import type { BaselinePart } from '../../db/schema'
import { useRotation } from '../practice/useRotation'
import { TimedTalk } from '../practice/TimedTalk'

const FALLBACK_TOPIC = 'Describe the best meal you’ve had this year.'

interface BaselineRecordingProps {
  week: 1 | 13 | 26
  onFinish: (parts: BaselinePart[]) => void
}

/** The three baseline talks: about you (60 s), a story (90 s) and a random topic (60 s). */
export function BaselineRecording({ week, onFinish }: BaselineRecordingProps) {
  const [parts, setParts] = useState<BaselinePart[]>([])
  const topic = useRotation('topics60', topics60, undefined, 1)
  const partId = BASELINE_PARTS[parts.length]
  if (!partId || !topic.ready) return null

  const info = BASELINE_PROMPTS[partId]
  const prompt = partId === 'random' ? (topic.item?.text ?? FALLBACK_TOPIC) : info.prompt
  const isLast = parts.length === BASELINE_PARTS.length - 1

  const add = (part: BaselinePart) => {
    const next = [...parts, part]
    if (next.length === BASELINE_PARTS.length) onFinish(next)
    else setParts(next)
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-ink-muted">
        Part {parts.length + 1} of {BASELINE_PARTS.length} · {info.seconds} seconds
      </p>
      <TimedTalk
        key={partId}
        seconds={info.seconds}
        prompt={
          <>
            <p className="text-sm font-semibold text-ink-muted">{info.title}</p>
            <p className="mt-1 text-2xl leading-snug font-bold">{prompt}</p>
          </>
        }
        recordByDefault
        recordingKind="baseline"
        recordingLabel={`Week ${week} baseline: ${info.title}`}
        onSwap={partId === 'random' ? topic.next : undefined}
        onSkip={() => add({ part: partId, skipped: true, seconds: 0, fillers: 0, lostThread: 0 })}
        doneLabel={isLast ? 'Finish' : 'Next part'}
        onDone={(result) =>
          add({
            part: partId,
            skipped: false,
            seconds: result.durationSec,
            fillers: result.fillers,
            lostThread: result.lostThread,
            recordingId: result.recording?.id,
            topicId: partId === 'random' ? topic.item?.id : undefined,
            note: result.note,
          })
        }
      />
    </div>
  )
}
