import { useLiveQuery } from 'dexie-react-hooks'
import { ExternalLink, Sparkles, Trophy } from 'lucide-react'
import { useId, useState } from 'react'
import { useSearchParams } from 'react-router'
import { AFTER_REP, pickLine } from '../../content/microcopy'
import { RESEARCH_CARDS, type ResearchCard } from '../../content/research'
import { recentIds, rememberId, saveRep, type RepInput, type RepResult } from '../../db/actions'
import {
  DURATION_LABELS,
  DURATIONS,
  REP_SKILL_LABELS,
  REP_SKILLS,
  REP_TYPE_LABELS,
  REP_TYPES,
  SAFETY_BEHAVIORS,
  SAFETY_LABELS,
  WHERE,
  WHERE_LABELS,
  type Duration,
  type RepSkill,
  type RepType,
  type SafetyBehavior,
  type Where,
} from '../../db/constants'
import { db } from '../../db/db'
import type { LadderRung, Person, Rep } from '../../db/schema'
import { currentRung, sortRungs, suggestRung } from '../../domain/ladder'
import { shouldShowResearchCard } from '../../domain/nudges'
import { Button, LinkButton } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { ToggleChips } from '../../ui/Chips'
import { ChoiceGroup } from '../../ui/ChoiceGroup'
import { FIELD, TextArea, Toggle } from '../../ui/fields'
import { Screen } from '../../ui/Screen'
import { Slider } from '../../ui/Slider'

const DEFAULT_DURATION: Record<RepType, Duration> = {
  micro: 'lt1',
  conversation: '2to5',
  group: '20plus',
  story: '1to2',
  banter: '1to2',
  invite: 'lt1',
  hangout: '20plus',
  speech: '2to5',
}

function isOneOf<T extends string>(list: readonly T[], value: string | null): value is T {
  return list.some((item) => item === value)
}

async function loadForm() {
  const [rungs, people, reps] = await Promise.all([
    db.ladderRungs.toArray(),
    db.people.orderBy('name').toArray(),
    db.reps.toArray(),
  ])
  const last = reps.reduce<Rep | undefined>(
    (latest, rep) => (latest && latest.at > rep.at ? latest : rep),
    undefined,
  )
  return { rungs: sortRungs(rungs), people, last }
}

export function LogRepScreen() {
  const data = useLiveQuery(loadForm, [], null)
  const [result, setResult] = useState<{ saved: RepResult; research?: ResearchCard }>()
  const [formKey, setFormKey] = useState(0)

  return (
    <Screen title="Log a rep" back={{ to: '/log', label: 'Log' }}>
      {result ? (
        <RepSaved
          result={result.saved}
          research={result.research}
          rungs={data?.rungs ?? []}
          onAnother={() => {
            setResult(undefined)
            setFormKey((key) => key + 1)
          }}
        />
      ) : data ? (
        <RepForm
          key={formKey}
          rungs={data.rungs}
          people={data.people}
          last={data.last}
          onSaved={(saved, research) => setResult({ saved, research })}
        />
      ) : null}
    </Screen>
  )
}

async function chooseResearchCard(nervesAfter: number): Promise<ResearchCard | undefined> {
  if (nervesAfter >= 7) return RESEARCH_CARDS.find((card) => card.id === 'liking-gap')
  const recent = await recentIds('research')
  const card =
    RESEARCH_CARDS.find((item) => !recent.includes(item.id)) ??
    RESEARCH_CARDS.find((item) => item.id !== recent[0])
  if (card) await rememberId('research', card.id, RESEARCH_CARDS.length - 1)
  return card
}

interface RepFormProps {
  rungs: LadderRung[]
  people: Person[]
  last: Rep | undefined
  onSaved: (result: RepResult, research?: ResearchCard) => void
}

function RepForm({ rungs, people, last, onSaved }: RepFormProps) {
  const [params] = useSearchParams()
  const typeParam = params.get('type')
  const whereParam = params.get('where')
  const rungParam = params.get('rung')
  const peopleListId = useId()
  const rungSelectId = useId()

  const initialType: RepType = isOneOf(REP_TYPES, typeParam) ? typeParam : 'micro'
  const [type, setType] = useState<RepType>(initialType)
  const [duration, setDuration] = useState<Duration>(DEFAULT_DURATION[initialType])
  const [where, setWhere] = useState<Where | undefined>(
    isOneOf(WHERE, whereParam) ? whereParam : undefined,
  )
  const [personName, setPersonName] = useState('')
  const [nervesBefore, setNervesBefore] = useState(last?.nervesBefore ?? 5)
  const [nervesAfter, setNervesAfter] = useState(last?.nervesAfter ?? 4)
  const [skills, setSkills] = useState<RepSkill[]>([])
  const [gotLaugh, setGotLaugh] = useState(false)
  const [hosted, setHosted] = useState(false)
  const [dropped, setDropped] = useState<SafetyBehavior[]>([])
  const [wentWell, setWentWell] = useState('')
  const [tryNext, setTryNext] = useState('')
  const linkedRung = rungs.some((rung) => rung.id === rungParam)
    ? (rungParam ?? undefined)
    : undefined
  // A rung picked in the menu sticks. One that came from a link (Today, the ladder) gives way to
  // the suggestion as soon as you say it was a different kind of rep.
  const [chosenRung, setChosenRung] = useState<string | undefined>(linkedRung)
  const [rungFromLink, setRungFromLink] = useState(linkedRung !== undefined)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string>()

  const suggested = suggestRung({ type, duration, where, hosted }, rungs)
  const rungId = chosenRung ?? suggested?.id ?? currentRung(rungs)?.id

  const save = async () => {
    setSaving(true)
    setError(undefined)
    const input: RepInput = {
      type,
      where,
      personName,
      duration,
      nervesBefore,
      nervesAfter,
      rungId: rungId === 'none' ? undefined : rungId,
      skills,
      wentWell,
      tryNext,
      gotLaugh: gotLaugh || undefined,
      hosted: hosted || undefined,
      droppedSafety: dropped.length > 0 ? dropped : undefined,
    }
    try {
      const saved = await saveRep(input)
      const research = shouldShowResearchCard(saved.totalReps, nervesAfter)
        ? await chooseResearchCard(nervesAfter)
        : undefined
      onSaved(saved, research)
    } catch {
      setError('That didn’t save. Try again in a moment.')
      setSaving(false)
    }
  }

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault()
        void save()
      }}
    >
      <Card className="space-y-5">
        <ChoiceGroup
          legend="What kind of rep?"
          name="type"
          value={type}
          options={REP_TYPES.map((value) => ({ value, label: REP_TYPE_LABELS[value] }))}
          onChange={(value) => {
            setType(value)
            setDuration(DEFAULT_DURATION[value])
            if (rungFromLink) {
              setChosenRung(undefined)
              setRungFromLink(false)
            }
          }}
        />
        <ChoiceGroup
          legend="How long?"
          name="duration"
          value={duration}
          options={DURATIONS.map((value) => ({ value, label: DURATION_LABELS[value] }))}
          onChange={setDuration}
        />
      </Card>

      <Card className="space-y-5">
        <Slider
          label="Nerves before"
          value={nervesBefore}
          onChange={setNervesBefore}
          lowLabel="Calm"
          highLabel="Very nervous"
        />
        <Slider
          label="Nerves after"
          value={nervesAfter}
          onChange={setNervesAfter}
          lowLabel="Calm"
          highLabel="Very nervous"
        />
      </Card>

      <Card className="space-y-5">
        <div>
          <label htmlFor={rungSelectId} className="mb-1.5 block font-semibold">
            Ladder rung {chosenRung ? '' : '(suggested)'}
          </label>
          <select
            id={rungSelectId}
            className={`${FIELD} tap`}
            value={rungId ?? 'none'}
            onChange={(event) => {
              setChosenRung(event.target.value)
              setRungFromLink(false)
            }}
          >
            {rungs.map((rung) => (
              <option key={rung.id} value={rung.id}>
                {rung.custom ? '•' : `${rung.order}.`} {rung.label}
                {rung.clearedAt ? ' ✓' : ''}
              </option>
            ))}
            <option value="none">Not on the ladder</option>
          </select>
        </div>
        <ChoiceGroup
          legend="Where? (optional)"
          name="where"
          value={where}
          options={WHERE.map((value) => ({ value, label: WHERE_LABELS[value] }))}
          onChange={setWhere}
        />
        <div>
          <label htmlFor={`${peopleListId}-input`} className="mb-1.5 block font-semibold">
            Who? (optional)
          </label>
          <input
            id={`${peopleListId}-input`}
            className={`${FIELD} tap`}
            list={peopleListId}
            autoComplete="off"
            autoCapitalize="words"
            placeholder="A first name is plenty"
            value={personName}
            onChange={(event) => setPersonName(event.target.value)}
          />
          <datalist id={peopleListId}>
            {people.map((person) => (
              <option key={person.id} value={person.name}>
                {person.name}
              </option>
            ))}
          </datalist>
        </div>
        <ToggleChips
          legend="Skills you tried (optional)"
          name="skills"
          values={skills}
          options={REP_SKILLS.map((value) => ({ value, label: REP_SKILL_LABELS[value] }))}
          onChange={setSkills}
        />
      </Card>

      <details className="rounded-2xl border border-line bg-surface p-4">
        <summary className="tap flex cursor-pointer items-center font-semibold">
          More (optional)
        </summary>
        <div className="mt-4 space-y-5">
          <Toggle label="Got a laugh" checked={gotLaugh} onChange={setGotLaugh} />
          <Toggle label="I hosted it" checked={hosted} onChange={setHosted} />
          <ToggleChips
            legend="Safety behaviors you dropped"
            name="dropped"
            values={dropped}
            options={SAFETY_BEHAVIORS.map((value) => ({ value, label: SAFETY_LABELS[value] }))}
            onChange={setDropped}
          />
          <TextArea
            label="What went well?"
            value={wentWell}
            onChange={(event) => setWentWell(event.target.value)}
          />
          <TextArea
            label="One thing to try next time"
            value={tryNext}
            onChange={(event) => setTryNext(event.target.value)}
          />
        </div>
      </details>

      {error ? <p className="text-danger">{error}</p> : null}
      <div className="sticky bottom-[calc(env(safe-area-inset-bottom)+4.75rem)] z-10 md:bottom-4">
        <Button type="submit" className="w-full text-lg shadow-lg" disabled={saving}>
          Save rep
        </Button>
      </div>
    </form>
  )
}

function RepSaved({
  result,
  research,
  rungs,
  onAnother,
}: {
  result: RepResult
  research: ResearchCard | undefined
  rungs: LadderRung[]
  onAnother: () => void
}) {
  const next = result.clearedRung ? currentRung(rungs) : undefined
  return (
    <div className="space-y-4">
      <Card className="text-center">
        <Sparkles aria-hidden="true" size={36} className="mx-auto text-accent" />
        <p className="mt-2 text-3xl font-bold">+{result.xp} XP</p>
        <output className="mt-1 block text-ink-muted">
          {pickLine(AFTER_REP, result.totalReps)}
        </output>
      </Card>
      {result.clearedRung ? (
        <Card>
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <Trophy aria-hidden="true" size={22} className="text-warning" />
            Rung cleared
          </h2>
          <p className="mt-1">{result.clearedRung.label}</p>
          <p className="mt-1 text-ink-muted">
            Three times in a row you started at nerves 3 or lower. That’s real progress.
            {next ? ` Next up: ${next.label}` : ''}
          </p>
        </Card>
      ) : null}
      {research ? <ResearchCardView card={research} /> : null}
      <LinkButton to="/today" className="w-full">
        Done
      </LinkButton>
      <Button variant="secondary" className="w-full" onClick={onAnother}>
        Log another
      </Button>
    </div>
  )
}

export function ResearchCardView({ card }: { card: ResearchCard }) {
  return (
    <Card>
      <p className="text-sm font-semibold tracking-wide text-accent uppercase">Why this works</p>
      <h2 className="mt-1 text-xl font-bold">{card.title}</h2>
      <p className="mt-1">{card.finding}</p>
      <p className="mt-2 font-semibold">{card.takeaway}</p>
      <a
        href={card.url}
        target="_blank"
        rel="noopener noreferrer"
        className="tap mt-1 inline-flex items-center gap-1.5 text-sm text-accent"
      >
        {card.source}
        <ExternalLink aria-hidden="true" size={14} className="shrink-0" />
      </a>
    </Card>
  )
}
