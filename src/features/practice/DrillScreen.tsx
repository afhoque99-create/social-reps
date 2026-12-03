import { useState, type ReactNode } from 'react'
import { useParams } from 'react-router'
import { DRILLS, isDrillId, type DrillId } from '../../content/drills'
import { useSettings } from '../../db/hooks'
import { programPosition } from '../../domain/program'
import { useToday } from '../../hooks/useBrowser'
import { Card } from '../../ui/Card'
import { Screen } from '../../ui/Screen'
import { FollowUp, MicroRep, ThreadSpot } from './revealDrills'
import { ClaudeTalk, PodcastThreads, Talk60 } from './timedDrills'
import type { DrillProps } from './types'

const COMPONENTS: Record<DrillId, (props: DrillProps) => ReactNode> = {
  talk60: Talk60,
  microRep: MicroRep,
  threadSpot: ThreadSpot,
  followUp: FollowUp,
  podcastThreads: PodcastThreads,
  claudeTalk: ClaudeTalk,
}

export function DrillScreen() {
  const { drillId } = useParams()
  const settings = useSettings()
  const today = useToday(settings?.dayStartHour)
  const [round, setRound] = useState(0)

  if (!isDrillId(drillId)) {
    return (
      <Screen title="Drill not found" back={{ to: '/practice', label: 'Practice' }}>
        <Card>That drill doesn’t exist. Pick one from Practice.</Card>
      </Screen>
    )
  }

  const drill = DRILLS[drillId]
  const Drill = COMPONENTS[drillId]
  const position = settings
    ? programPosition(settings.startDate, today, settings.weekOffset)
    : undefined

  return (
    <Screen
      title={drill.name}
      subtitle={`About ${drill.minutes} minutes`}
      back={{ to: '/practice', label: 'Practice' }}
    >
      {settings && position ? (
        <Drill
          key={round}
          settings={settings}
          month={position.month}
          week={position.week}
          onAgain={() => setRound((value) => value + 1)}
        />
      ) : null}
    </Screen>
  )
}
