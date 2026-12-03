import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowRight, CircleCheck, Plus, Trash } from 'lucide-react'
import { useId, useState } from 'react'
import { rungTip } from '../../content/ladder'
import { addCustomRung, deleteCustomRung, setRungCleared } from '../../db/actions'
import { db } from '../../db/db'
import type { LadderRung, Rep } from '../../db/schema'
import { currentRung, rungStats, sortRungs } from '../../domain/ladder'
import { Button, LinkButton } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { FIELD, TextField } from '../../ui/fields'
import { Screen } from '../../ui/Screen'

async function loadLadder() {
  const [rungs, reps] = await Promise.all([db.ladderRungs.toArray(), db.reps.toArray()])
  const byRung = new Map<string, Rep[]>()
  for (const rep of reps) {
    if (!rep.rungId) continue
    byRung.set(rep.rungId, [...(byRung.get(rep.rungId) ?? []), rep])
  }
  return { rungs: sortRungs(rungs), byRung }
}

export function LadderScreen() {
  const data = useLiveQuery(loadLadder)
  const current = data ? currentRung(data.rungs) : undefined

  return (
    <Screen
      title="Exposure ladder"
      subtitle="A rung clears when your nerves before it start at 3 or lower three times in a row. Or mark it yourself."
      back={{ to: '/log', label: 'Log' }}
    >
      <ol className="space-y-2">
        {data?.rungs.map((rung) => (
          <RungRow
            key={rung.id}
            rung={rung}
            number={rung.custom ? undefined : rung.order}
            reps={data.byRung.get(rung.id) ?? []}
            isCurrent={rung.id === current?.id}
          />
        ))}
      </ol>
      {data ? <AddRung rungs={data.rungs} /> : null}
    </Screen>
  )
}

function RungRow({
  rung,
  number,
  reps,
  isCurrent,
}: {
  rung: LadderRung
  number: number | undefined
  reps: Rep[]
  isCurrent: boolean
}) {
  const stats = rungStats(reps)
  const tip = rungTip(rung.id)
  const cleared = rung.clearedAt !== undefined

  return (
    <li>
      <details
        className={`rounded-2xl border bg-surface ${isCurrent ? 'border-accent' : 'border-line'}`}
        open={isCurrent}
      >
        <summary className="tap flex cursor-pointer items-center gap-3 p-3">
          <span
            aria-hidden="true"
            className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full font-bold ${
              cleared
                ? 'bg-accent-soft text-success'
                : isCurrent
                  ? 'bg-accent text-on-accent'
                  : 'bg-surface-2'
            }`}
          >
            {cleared ? (
              <CircleCheck size={20} />
            ) : isCurrent ? (
              <ArrowRight size={20} />
            ) : (
              (number ?? '•')
            )}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold">{rung.label}</span>
            <span className="block text-sm text-ink-muted">
              {cleared ? 'Cleared · ' : isCurrent ? 'You are here · ' : ''}
              {stats.attempts === 0
                ? 'No attempts yet'
                : `${stats.attempts} ${stats.attempts === 1 ? 'attempt' : 'attempts'} · average nerves ${stats.averageBefore}`}
            </span>
          </span>
        </summary>
        <div className="space-y-3 px-3 pb-3">
          {tip ? <p className="text-ink-muted">{tip}</p> : null}
          {stats.recentBefore.length > 0 ? (
            <p className="text-sm">Last nerves before: {stats.recentBefore.join(', ')}</p>
          ) : null}
          <div className="flex flex-wrap gap-2">
            <LinkButton to={`/log/new?rung=${rung.id}`} className="flex-1">
              Log a rep here
            </LinkButton>
            <Button variant="secondary" onClick={() => void setRungCleared(rung.id, !cleared)}>
              {cleared ? 'Not cleared yet' : 'Mark cleared'}
            </Button>
            {rung.custom ? (
              <Button
                variant="danger"
                aria-label={`Delete “${rung.label}”`}
                onClick={() => void deleteCustomRung(rung.id)}
              >
                <Trash aria-hidden="true" size={18} />
              </Button>
            ) : null}
          </div>
        </div>
      </details>
    </li>
  )
}

function AddRung({ rungs }: { rungs: LadderRung[] }) {
  const [label, setLabel] = useState('')
  const builtIn = rungs.filter((rung) => !rung.custom)
  const [after, setAfter] = useState(String(builtIn.at(-1)?.order ?? 14))
  const selectId = useId()

  const add = async () => {
    await addCustomRung(label, Number(after))
    setLabel('')
  }

  return (
    <Card className="space-y-3">
      <h2 className="text-lg font-bold">Add your own rung</h2>
      <TextField
        label="What’s the step?"
        placeholder="Ask a question in class"
        value={label}
        onChange={(event) => setLabel(event.target.value)}
      />
      <div>
        <label htmlFor={selectId} className="mb-1.5 block font-semibold">
          How hard is it? Put it after…
        </label>
        <select
          id={selectId}
          className={`${FIELD} tap`}
          value={after}
          onChange={(event) => setAfter(event.target.value)}
        >
          {builtIn.map((rung) => (
            <option key={rung.id} value={rung.order}>
              {rung.order}. {rung.label}
            </option>
          ))}
        </select>
      </div>
      <Button className="w-full" disabled={label.trim() === ''} onClick={() => void add()}>
        <Plus aria-hidden="true" size={20} />
        Add rung
      </Button>
    </Card>
  )
}
