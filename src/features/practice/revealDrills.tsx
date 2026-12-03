import { ArrowRight, Eye, Volume2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { MICRO_SKILL_INFO, MICRO_SKILLS, type MicroSkill } from '../../content/drills'
import { exitLines } from '../../content/exits'
import { builderStatements } from '../../content/followUps'
import { fillName } from '../../content/microcopy'
import { monologues } from '../../content/monologues'
import { namePractice, openers } from '../../content/openers'
import type { FordArea } from '../../content/schema'
import { isSpeechSynthesisSupported, speak } from '../../lib/speech'
import { Button } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { ChoiceGroup } from '../../ui/ChoiceGroup'
import { TextField } from '../../ui/fields'
import { FinishDrill } from './FinishDrill'
import type { DrillProps } from './types'
import { useRotation } from './useRotation'

const ROUNDS = 3

function Examples({ title = 'Examples', lines }: { title?: string; lines: readonly string[] }) {
  return (
    <div className="mt-3 rounded-xl bg-accent-soft p-3">
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-1 space-y-1">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  )
}

function RevealButton({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="secondary" className="w-full" onClick={onClick}>
      <Eye aria-hidden="true" size={18} />I said it — show examples
    </Button>
  )
}

/** Week 1 → hello, Week 2 → comment, Week 3 → names, Week 4 → exits; then any. */
function defaultSkill(week: number): MicroSkill {
  return MICRO_SKILLS[(Math.max(1, week) - 1) % MICRO_SKILLS.length] ?? 'hello'
}

const HELLO_OPENERS = openers.filter((opener) => opener.tags.difficulty === 1)
const COMMENT_OPENERS = openers.filter(
  (opener) => opener.kind === 'situation-question' || opener.kind === 'shared-task',
)

export function MicroRep({ settings, week, onAgain }: DrillProps) {
  const [skill, setSkill] = useState<MicroSkill>(defaultSkill(week))
  const [round, setRound] = useState(1)
  const [revealed, setRevealed] = useState(false)
  const [finished, setFinished] = useState(false)

  const hello = useRotation('openers-hello', HELLO_OPENERS)
  const comment = useRotation('openers-comment', COMMENT_OPENERS)
  const names = useRotation('names', namePractice)
  const exits = useRotation('exits', exitLines)

  if (finished) {
    return (
      <FinishDrill
        drillId="microRep"
        session={{ durationSec: 0, tally: round, promptId: skill }}
        onAgain={onAgain}
      />
    )
  }

  const next = () => {
    if (skill === 'hello') hello.next()
    if (skill === 'comment') comment.next()
    if (skill === 'names') names.next()
    if (skill === 'exit') exits.next()
    setRevealed(false)
    setRound((value) => value + 1)
  }

  let scene: string | undefined
  let detail: string | undefined
  let examples: string[] = []
  if (skill === 'hello' && hello.item) {
    scene = hello.item.situation
    examples = ['“Hey, how’s it going?”', fillName(hello.item.line, settings.name)]
  } else if (skill === 'comment' && comment.item) {
    scene = comment.item.situation
    examples = [fillName(comment.item.line, settings.name)]
  } else if (skill === 'names' && names.item) {
    scene = names.item.situation
    detail = `They say: “${names.item.intro}”`
    examples = [...names.item.examples, `Remember it: ${names.item.memoryHook}`]
  } else if (skill === 'exit' && exits.item) {
    scene = exits.item.context
    examples = [exits.item.line]
  }

  return (
    <div className="space-y-4">
      <ChoiceGroup
        legend="Skill"
        name="micro-skill"
        value={skill}
        options={MICRO_SKILLS.map((value) => ({ value, label: MICRO_SKILL_INFO[value].name }))}
        onChange={(value) => {
          setSkill(value)
          setRevealed(false)
        }}
      />
      <Card>
        <p className="text-sm font-semibold text-ink-muted">
          Moment {round} of {ROUNDS}
        </p>
        <p className="mt-1 text-2xl leading-snug font-bold">{scene ?? 'Loading…'}</p>
        {detail ? <p className="mt-2 text-lg">{detail}</p> : null}
        <p className="mt-3 text-ink-muted">{MICRO_SKILL_INFO[skill].task}</p>
        {revealed ? <Examples lines={examples} /> : null}
      </Card>
      {revealed ? (
        round < ROUNDS ? (
          <Button className="w-full" onClick={next}>
            Next moment
            <ArrowRight aria-hidden="true" size={18} />
          </Button>
        ) : (
          <Button className="w-full" onClick={() => setFinished(true)}>
            Finish
          </Button>
        )
      ) : (
        <RevealButton onClick={() => setRevealed(true)} />
      )}
      <p className="text-center text-sm text-ink-muted">Say it out loud. Mumbling counts.</p>
    </div>
  )
}

function Answers({
  labels,
  values,
  onChange,
  placeholder,
}: {
  labels: readonly string[]
  values: readonly string[]
  onChange: (values: string[]) => void
  placeholder?: string
}) {
  return (
    <div className="space-y-3">
      {labels.map((label, index) => (
        <TextField
          key={label}
          label={label}
          placeholder={index === 0 ? placeholder : undefined}
          value={values[index] ?? ''}
          autoComplete="off"
          onChange={(event) => {
            const next = [...values]
            next[index] = event.target.value
            onChange(next)
          }}
        />
      ))}
    </div>
  )
}

function ReadAloud({ text }: { text: string }) {
  const [error, setError] = useState<string>()
  if (!isSpeechSynthesisSupported()) return null
  return (
    <div className="mt-2">
      <Button
        variant="ghost"
        className="-ml-2"
        onClick={() =>
          void speak(text).then((result) =>
            setError(result.ok ? undefined : 'Couldn’t read it aloud. Read it instead.'),
          )
        }
      >
        <Volume2 aria-hidden="true" size={18} />
        Read it to me
      </Button>
      {error ? <p className="text-sm text-warning">{error}</p> : null}
    </div>
  )
}

export function ThreadSpot({ month, onAgain }: DrillProps) {
  const rotation = useRotation('monologues', monologues, month)
  const [answers, setAnswers] = useState<string[]>([])
  const [revealed, setRevealed] = useState(false)
  const [finished, setFinished] = useState(false)
  const monologue = rotation.item
  if (!rotation.ready) return null
  if (!monologue) return <Card>Thread-spotting passages are on their way.</Card>

  const typed = answers.map((answer) => answer.trim()).filter(Boolean)
  if (finished) {
    return (
      <FinishDrill
        drillId="threadSpot"
        session={{
          promptId: monologue.id,
          durationSec: 0,
          tally: typed.length || 3,
          answers: typed,
        }}
        onAgain={onAgain}
      />
    )
  }

  return (
    <div className="space-y-4">
      <Card>
        <p className="text-sm font-semibold text-ink-muted">{monologue.speaker}</p>
        <p className="mt-2 text-lg leading-relaxed">“{monologue.text}”</p>
        <ReadAloud text={monologue.text} />
      </Card>
      {revealed ? (
        <Card>
          <h2 className="text-lg font-bold">Threads you could pull</h2>
          {typed.length > 0 ? (
            <p className="mt-1 text-ink-muted">Yours: {typed.join(' · ')}</p>
          ) : null}
          <ul className="mt-3 space-y-3">
            {monologue.threads.map((thread) => (
              <li key={thread.thread}>
                <p className="font-semibold">{thread.thread}</p>
                <ul className="mt-0.5 space-y-0.5 text-ink-muted">
                  {thread.followUps.map((question) => (
                    <li key={question}>→ {question}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Card>
      ) : (
        <Card>
          <h2 className="mb-3 text-lg font-bold">Spot 3 threads</h2>
          <Answers
            labels={['Thread 1', 'Thread 2', 'Thread 3']}
            values={answers}
            onChange={setAnswers}
            placeholder="A place, a plan, a feeling, an odd detail"
          />
          <p className="mt-3 text-sm text-ink-muted">Typing is optional. Saying them counts.</p>
        </Card>
      )}
      {revealed ? (
        <Button className="w-full" onClick={() => setFinished(true)}>
          Finish
        </Button>
      ) : (
        <Button variant="secondary" className="w-full" onClick={() => setRevealed(true)}>
          <Eye aria-hidden="true" size={18} />
          Show example threads
        </Button>
      )}
    </div>
  )
}

const FORD_HINTS: Record<FordArea, string> = {
  family: 'Family: where they grew up, who got them into things.',
  occupation: 'Occupation: work, classes, what they’re learning.',
  recreation: 'Recreation: hobbies, weekends, what they do for fun.',
  dreams: 'Dreams: plans, goals, someday ideas.',
}

type FollowUpMode = 'open' | 'ford'

export function FollowUp({ month, onAgain }: DrillProps) {
  const [mode, setMode] = useState<FollowUpMode>('open')
  const fordStatements = useMemo(() => builderStatements.filter((item) => item.ford), [])
  const open = useRotation('builder', builderStatements, month)
  const ford = useRotation('builder-ford', fordStatements, month)
  const rotation = mode === 'ford' ? ford : open
  const [round, setRound] = useState(1)
  const [answers, setAnswers] = useState<string[]>([])
  const [allAnswers, setAllAnswers] = useState<string[]>([])
  const [revealed, setRevealed] = useState(false)
  const [finished, setFinished] = useState(false)
  const statement = rotation.item

  if (finished) {
    return (
      <FinishDrill
        drillId="followUp"
        session={{
          promptId: statement?.id,
          durationSec: 0,
          tally: round,
          answers: allAnswers.slice(0, 10),
        }}
        onAgain={onAgain}
      />
    )
  }
  if (!rotation.ready) return null
  if (!statement) return <Card>Follow-up statements are on their way.</Card>

  const keepAnswers = () => {
    const typed = answers.map((answer) => answer.trim()).filter(Boolean)
    setAllAnswers((current) => [...current, ...typed])
    setAnswers([])
  }

  return (
    <div className="space-y-4">
      <ChoiceGroup
        legend="Round type"
        name="follow-up-mode"
        value={mode}
        options={[
          { value: 'open', label: 'Any follow-up' },
          { value: 'ford', label: 'FORD' },
        ]}
        onChange={(value) => {
          setMode(value)
          setRevealed(false)
        }}
      />
      <Card>
        <p className="text-sm font-semibold text-ink-muted">
          {statement.context} · {round} of {ROUNDS}
        </p>
        <p className="mt-2 text-2xl leading-snug font-bold">“{statement.statement}”</p>
        {mode === 'ford' && statement.ford ? (
          <p className="mt-2 font-semibold text-accent">Steer into {FORD_HINTS[statement.ford]}</p>
        ) : null}
        {revealed ? <Examples title="Strong follow-ups" lines={statement.examples} /> : null}
      </Card>
      {revealed ? null : (
        <Card>
          <Answers
            labels={['Follow-up 1', 'Follow-up 2']}
            values={answers}
            onChange={setAnswers}
            placeholder="Ask about what they just said"
          />
          <p className="mt-3 text-sm text-ink-muted">Typing is optional. Saying them counts.</p>
        </Card>
      )}
      {revealed ? (
        round < ROUNDS ? (
          <Button
            className="w-full"
            onClick={() => {
              rotation.next()
              setRevealed(false)
              setRound((value) => value + 1)
            }}
          >
            Next one
            <ArrowRight aria-hidden="true" size={18} />
          </Button>
        ) : (
          <Button className="w-full" onClick={() => setFinished(true)}>
            Finish
          </Button>
        )
      ) : (
        <Button
          variant="secondary"
          className="w-full"
          onClick={() => {
            keepAnswers()
            setRevealed(true)
          }}
        >
          <Eye aria-hidden="true" size={18} />
          Compare with examples
        </Button>
      )}
    </div>
  )
}
