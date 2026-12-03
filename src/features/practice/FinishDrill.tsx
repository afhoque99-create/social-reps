import { Sparkles } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { DRILLS, type DrillId } from '../../content/drills'
import { AFTER_DRILL, pickLine } from '../../content/microcopy'
import { saveDrillSession, type DrillInput } from '../../db/actions'
import { DRILL_FEEL_LABELS, DRILL_FEELS, type DrillFeel } from '../../db/constants'
import { XP } from '../../domain/xp'
import { Button, LinkButton } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { ChoiceGroup } from '../../ui/ChoiceGroup'
import { TextArea } from '../../ui/fields'

const FEEL_CHOICES = DRILL_FEELS.map((value) => ({ value, label: DRILL_FEEL_LABELS[value] }))

interface FinishDrillProps {
  drillId: DrillId
  /** Everything the drill collected, except the feel and notes asked here. */
  session: Omit<DrillInput, 'drillId' | 'feel'>
  summary?: ReactNode
  onAgain: () => void
}

/** The 10-second post-drill log, then a short celebration. */
export function FinishDrill({ drillId, session, summary, onAgain }: FinishDrillProps) {
  const [feel, setFeel] = useState<DrillFeel>()
  const [notes, setNotes] = useState(session.notes ?? '')
  const [state, setState] = useState<'log' | 'saving' | 'done'>('log')
  const [error, setError] = useState<string>()
  const [cheer, setCheer] = useState('')

  const save = async () => {
    setState('saving')
    try {
      await saveDrillSession({ ...session, drillId, feel, notes: notes.trim() || undefined })
      setCheer(pickLine(AFTER_DRILL, Date.now()))
      setState('done')
    } catch {
      setError('That didn’t save. Try again in a moment.')
      setState('log')
    }
  }

  if (state === 'done') {
    return (
      <div className="space-y-4">
        <Card className="text-center">
          <Sparkles aria-hidden="true" size={36} className="mx-auto text-accent" />
          <p className="mt-2 text-3xl font-bold">+{XP.drill} XP</p>
          <output className="mt-1 block text-ink-muted">{cheer}</output>
        </Card>
        <LinkButton to="/today" className="w-full">
          Back to Today
        </LinkButton>
        <Button variant="secondary" className="w-full" onClick={onAgain}>
          Another round of {DRILLS[drillId].name.toLowerCase()}
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {summary}
      <Card className="space-y-4">
        <ChoiceGroup
          legend="How did that feel?"
          name="feel"
          value={feel}
          options={FEEL_CHOICES}
          onChange={setFeel}
        />
        <TextArea
          label="Anything to remember? (optional)"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />
        <p className="text-sm text-ink-muted">You score the attempt, not how it went.</p>
      </Card>
      {error ? <p className="text-danger">{error}</p> : null}
      <Button className="w-full" disabled={state === 'saving'} onClick={() => void save()}>
        Save · +{XP.drill} XP
      </Button>
    </div>
  )
}
