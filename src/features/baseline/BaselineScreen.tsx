import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { saveBaseline } from '../../db/actions'
import { db } from '../../db/db'
import { Button, LinkButton } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { Screen } from '../../ui/Screen'
import { BaselineRecording } from './BaselineRecording'

/** Finishes the Week 1 recordings later, from the Today card. */
export function BaselineScreen() {
  const baseline = useLiveQuery(
    async () => (await db.baselines.where('week').equals(1).first()) ?? null,
  )
  const [started, setStarted] = useState(false)
  const [done, setDone] = useState(false)

  return (
    <Screen title="Your baseline" back={{ to: '/today', label: 'Today' }}>
      {done ? (
        <Card className="space-y-3 text-center">
          <p className="text-2xl font-bold">Baseline saved</p>
          <p className="text-ink-muted">
            That’s your starting line. At Weeks 13 and 26 you’ll do the same three talks and hear
            the difference.
          </p>
          <LinkButton to="/today" className="w-full">
            Back to Today
          </LinkButton>
        </Card>
      ) : started && baseline ? (
        <BaselineRecording
          week={1}
          onFinish={(parts) =>
            void saveBaseline({
              week: 1,
              ratings: baseline.ratings,
              peopleToText: baseline.peopleToText,
              longConvos: baseline.longConvos,
              parts,
            }).then(() => setDone(true))
          }
        />
      ) : baseline === undefined ? null : baseline === null ? (
        <Card>Finish setup first, then come back here.</Card>
      ) : (
        <Card className="space-y-3">
          <p>
            Three short talks: 60 seconds about you, a 90-second story from this year, and 60
            seconds on a random topic. Recording is optional but makes Week 26 more fun.
          </p>
          <p className="text-ink-muted">Find a quiet spot. It takes about 5 minutes.</p>
          <Button className="w-full" onClick={() => setStarted(true)}>
            Start
          </Button>
        </Card>
      )}
    </Screen>
  )
}
