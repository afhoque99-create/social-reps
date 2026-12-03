import { ChevronLeft, ShieldCheck } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { GROUPS, GROUPS_LAST_CHECKED } from '../../content/groups'
import { HOW_IT_WORKS } from '../../content/microcopy'
import { saveBaseline, saveSettings } from '../../db/actions'
import {
  BASELINE_PARTS,
  RATING_KEYS,
  RATING_LABELS,
  SHARP_HOUR_LABELS,
  SHARP_HOURS,
  type RatingKey,
  type SharpHour,
} from '../../db/constants'
import { useSettings } from '../../db/hooks'
import type { BaselinePart, Settings } from '../../db/schema'
import { addDays, logicalDay } from '../../domain/dates'
import { requestPersistentStorage } from '../../lib/storage'
import { Button } from '../../ui/Button'
import { Card } from '../../ui/Card'
import { Carousel } from '../../ui/Carousel'
import { ToggleChips } from '../../ui/Chips'
import { Stepper, TextField } from '../../ui/fields'
import { Slider } from '../../ui/Slider'
import { BaselineRecording } from '../baseline/BaselineRecording'

const STEPS = ['welcome', 'schedule', 'how', 'ratings', 'recording', 'group', 'safe'] as const
type Step = (typeof STEPS)[number]

/** First launch: name and schedule, how it works, the Week 1 baseline, a group, and safety. */
export function WelcomeFlow() {
  const settings = useSettings()
  if (settings === undefined) return null
  if (settings?.onboardedAt !== undefined) return <Navigate to="/today" replace />
  return <Flow initial={settings} />
}

function Flow({ initial }: { initial: Settings | null }) {
  const navigate = useNavigate()
  const today = logicalDay()
  const [step, setStep] = useState<Step>('welcome')
  const [name, setName] = useState(initial?.name ?? '')
  const [startDate, setStartDate] = useState(initial?.startDate ?? today)
  const [drillTime, setDrillTime] = useState(initial?.drillTime ?? '19:00')
  const [sharpHours, setSharpHours] = useState<SharpHour[]>(initial?.sharpHours ?? [])
  const [ratings, setRatings] = useState<Record<RatingKey, number>>({
    start: 5,
    keepGoing: 5,
    story: 5,
    funny: 5,
    talk2min: 5,
    confidence: 5,
  })
  const [peopleToText, setPeopleToText] = useState(0)
  const [longConvos, setLongConvos] = useState(0)
  const [groupId, setGroupId] = useState<string | undefined>(initial?.groupId)
  const [persisted, setPersisted] = useState<boolean | null>()

  const index = STEPS.indexOf(step)
  const go = (next: Step) => {
    setStep(next)
    window.scrollTo({ top: 0 })
  }

  const saveBaselineParts = async (parts: BaselinePart[]) => {
    await saveBaseline({ week: 1, ratings, peopleToText, longConvos, parts })
    go('group')
  }

  let content: ReactNode
  switch (step) {
    case 'welcome':
      content = (
        <>
          <h1 className="text-[2rem] leading-tight font-bold">Welcome to Social Reps</h1>
          <p className="text-lg">
            A daily coach for real conversations: short drills, real-world reps, and a streak that
            forgives a missed day.
          </p>
          <p className="text-ink-muted">
            Setup takes about 10 minutes, including a short recording.
          </p>
          <TextField
            label="What should we call you?"
            hint="Used in openers like “Hi, I’m …”. It stays on this phone."
            autoComplete="given-name"
            autoCapitalize="words"
            value={name}
            maxLength={60}
            onChange={(event) => setName(event.target.value)}
          />
          <Button className="w-full" onClick={() => go('schedule')}>
            Next
          </Button>
        </>
      )
      break
    case 'schedule':
      content = (
        <>
          <h1 className="text-[2rem] leading-tight font-bold">Your schedule</h1>
          <TextField
            label="Start date"
            hint="Week 1 starts here. Today is perfect."
            type="date"
            min={addDays(today, -182)}
            max={addDays(today, 30)}
            value={startDate}
            onChange={(event) => setStartDate(event.target.value || today)}
          />
          <TextField
            label="Daily drill time"
            hint="10–15 minutes. The same time each day helps it stick."
            type="time"
            value={drillTime}
            onChange={(event) => setDrillTime(event.target.value || '19:00')}
          />
          <div>
            <ToggleChips
              legend="When are you sharpest?"
              name="sharp-hours"
              values={sharpHours}
              options={SHARP_HOURS.map((value) => ({ value, label: SHARP_HOUR_LABELS[value] }))}
              onChange={setSharpHours}
            />
            <p className="mt-2 text-sm text-ink-muted">
              Harder reps get suggested for these times.
            </p>
          </div>
          <Button
            className="w-full"
            onClick={() =>
              void saveSettings({ name: name.trim(), startDate, drillTime, sharpHours }).then(() =>
                go('how'),
              )
            }
          >
            Next
          </Button>
        </>
      )
      break
    case 'how':
      content = (
        <>
          <h1 className="text-[2rem] leading-tight font-bold">How it works</h1>
          <Carousel
            label="How it works"
            slides={HOW_IT_WORKS.map((card) => (
              <Card key={card.title} className="flex min-h-64 flex-col justify-center">
                <h2 className="text-2xl font-bold text-accent">{card.title}</h2>
                <p className="mt-2 text-lg">{card.body}</p>
              </Card>
            ))}
          />
          <Button className="w-full" onClick={() => go('ratings')}>
            Got it
          </Button>
        </>
      )
      break
    case 'ratings':
      content = (
        <>
          <h1 className="text-[2rem] leading-tight font-bold">Where you’re starting</h1>
          <p className="text-ink-muted">
            Rate yourself honestly. Only you see this, and you’ll compare at Weeks 13 and 26.
          </p>
          <Card className="space-y-5">
            {RATING_KEYS.map((key) => (
              <Slider
                key={key}
                label={RATING_LABELS[key]}
                value={ratings[key]}
                onChange={(value) => setRatings((current) => ({ ...current, [key]: value }))}
                lowLabel={key === 'confidence' ? 'Low' : 'Very hard'}
                highLabel={key === 'confidence' ? 'High' : 'Easy'}
              />
            ))}
          </Card>
          <Card className="space-y-4">
            <Stepper
              label="People you could text to hang out"
              value={peopleToText}
              onChange={setPeopleToText}
            />
            <Stepper
              label="Conversations over 5 minutes last week"
              value={longConvos}
              onChange={setLongConvos}
            />
          </Card>
          <Button className="w-full" onClick={() => go('recording')}>
            Next
          </Button>
        </>
      )
      break
    case 'recording':
      content = (
        <>
          <h1 className="text-[2rem] leading-tight font-bold">Baseline recording</h1>
          <p className="text-ink-muted">
            Three short talks. Tap the counters when you hear a filler or lose your thread.
            Recording is optional, and it stays on this phone.
          </p>
          <BaselineRecording week={1} onFinish={(parts) => void saveBaselineParts(parts)} />
          <Button
            variant="ghost"
            className="w-full"
            onClick={() =>
              void saveBaselineParts(
                BASELINE_PARTS.map((part) => ({
                  part,
                  skipped: true,
                  seconds: 0,
                  fillers: 0,
                  lostThread: 0,
                })),
              )
            }
          >
            Skip the recordings for now
          </Button>
        </>
      )
      break
    case 'group':
      content = (
        <>
          <h1 className="text-[2rem] leading-tight font-bold">Your weekly group</h1>
          <p className="text-ink-muted">
            Pick one to visit as a guest in the next 3 weeks. Last checked {GROUPS_LAST_CHECKED}, so
            confirm before you go.
          </p>
          <fieldset className="space-y-2">
            <legend className="sr-only">Weekly group</legend>
            {[...GROUPS.filter((group) => group.regular), undefined].map((group) => (
              <label
                key={group?.id ?? 'later'}
                className="block cursor-pointer rounded-2xl border border-line bg-surface p-4 has-[:checked]:border-accent has-[:checked]:bg-accent-soft has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-accent"
              >
                <input
                  type="radio"
                  name="group"
                  className="sr-only"
                  checked={groupId === group?.id}
                  onChange={() => setGroupId(group?.id)}
                />
                <span className="block font-semibold">{group?.name ?? 'Decide later'}</span>
                <span className="block text-sm text-ink-muted">
                  {group
                    ? [group.scheduleText, group.place].filter(Boolean).join(' · ')
                    : 'You can pick one in Settings any time.'}
                </span>
              </label>
            ))}
          </fieldset>
          <Button
            className="w-full"
            onClick={() => void saveSettings({ groupId }).then(() => go('safe'))}
          >
            Next
          </Button>
        </>
      )
      break
    case 'safe':
      content = (
        <>
          <h1 className="text-[2rem] leading-tight font-bold">Keep your data safe</h1>
          <p className="text-lg">
            Everything stays on this phone: no account, no cloud, no tracking.
          </p>
          <Card className="space-y-3">
            <p>Ask your phone to protect this app’s data from automatic clean-up.</p>
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => void requestPersistentStorage().then(setPersisted)}
            >
              <ShieldCheck aria-hidden="true" size={20} />
              Protect my data
            </Button>
            {persisted === undefined ? null : (
              <output className="block font-semibold">
                {persisted
                  ? 'Done. Your data is protected on this phone.'
                  : 'Your phone decides this on its own. Weekly backups are your safety net.'}
              </output>
            )}
          </Card>
          <p className="text-ink-muted">
            Once a week, back up to iCloud Drive from Settings. Today will remind you.
          </p>
          <Button
            className="w-full text-lg"
            onClick={() =>
              void saveSettings({ onboardedAt: Date.now() }).then(() =>
                navigate('/today', { replace: true }),
              )
            }
          >
            Start Week 1
          </Button>
        </>
      )
      break
  }

  return (
    <div className="min-h-dvh px-safe pt-safe pb-safe">
      <main id="main" className="mx-auto max-w-lg space-y-5 py-6">
        <div className="flex items-center gap-2">
          {index > 0 && step !== 'recording' ? (
            <button
              type="button"
              onClick={() => go(STEPS[index - 1] ?? 'welcome')}
              className="tap -ml-2 inline-flex items-center gap-1 rounded-xl px-2 font-medium text-accent"
            >
              <ChevronLeft aria-hidden="true" size={22} />
              Back
            </button>
          ) : null}
          <p className="ml-auto text-sm font-semibold text-ink-muted">
            Step {index + 1} of {STEPS.length}
          </p>
        </div>
        <div className="flex gap-1.5" aria-hidden="true">
          {STEPS.map((item, itemIndex) => (
            <span
              key={item}
              className={`h-1.5 flex-1 rounded-full ${itemIndex <= index ? 'bg-accent' : 'bg-surface-2'}`}
            />
          ))}
        </div>
        {content}
      </main>
    </div>
  )
}
