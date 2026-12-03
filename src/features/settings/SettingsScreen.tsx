import { ChevronRight, HardDrive, ShieldCheck, Stethoscope } from 'lucide-react'
import { Link } from 'react-router'
import { usePrefs } from '../../app/usePrefs'
import { setPrefs, type TextSizePref, type ThemePref } from '../../lib/prefs'
import { Card } from '../../ui/Card'
import { ChoiceGroup, type Choice } from '../../ui/ChoiceGroup'
import { Screen } from '../../ui/Screen'
import { ProfileCard } from './ProfileCard'

const THEME_CHOICES: readonly Choice<ThemePref>[] = [
  { value: 'system', label: 'Match iPhone' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]

const TEXT_SIZE_CHOICES: readonly Choice<TextSizePref>[] = [
  { value: 'system', label: 'Match iPhone' },
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
  { value: 'xlarge', label: 'Extra large' },
]

const builtAt = new Date(__BUILT_AT__)

export function SettingsScreen() {
  const prefs = usePrefs()

  return (
    <Screen title="Settings" back={{ to: '/today', label: 'Today' }}>
      <ProfileCard />

      <Card className="p-0">
        <Link
          to="/settings/data"
          className="tap flex items-center gap-3 rounded-2xl p-4 hover:bg-surface-2"
        >
          <HardDrive aria-hidden="true" className="text-accent" size={24} />
          <span className="flex-1">
            <span className="block font-semibold">Data and recordings</span>
            <span className="block text-ink-muted">Back up, restore, storage and recordings.</span>
          </span>
          <ChevronRight aria-hidden="true" className="text-ink-muted" size={20} />
        </Link>
      </Card>

      <Card className="space-y-5">
        <h2 className="text-lg font-semibold">Appearance</h2>
        <ChoiceGroup
          legend="Theme"
          name="theme"
          value={prefs.theme}
          options={THEME_CHOICES}
          onChange={(theme) => setPrefs({ theme })}
        />
        <ChoiceGroup
          legend="Text size"
          name="text-size"
          value={prefs.textSize}
          options={TEXT_SIZE_CHOICES}
          onChange={(textSize) => setPrefs({ textSize })}
        />
      </Card>

      <Card className="p-0">
        <Link
          to="/settings/device-check"
          className="tap flex items-center gap-3 rounded-2xl p-4 hover:bg-surface-2"
        >
          <Stethoscope aria-hidden="true" className="text-accent" size={24} />
          <span className="flex-1">
            <span className="block font-semibold">Device check</span>
            <span className="block text-ink-muted">
              Tests recording, storage, sharing and calendar files on this phone.
            </span>
          </span>
          <ChevronRight aria-hidden="true" className="text-ink-muted" size={20} />
        </Link>
      </Card>

      <Card>
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <ShieldCheck aria-hidden="true" className="text-accent" size={22} />
          Privacy
        </h2>
        <p className="mt-1 text-ink-muted">
          Everything you enter stays on this device. No account, no tracking, no ads.
        </p>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">About</h2>
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
          <dt className="text-ink-muted">Version</dt>
          <dd>{__APP_VERSION__}</dd>
          <dt className="text-ink-muted">Build</dt>
          <dd className="font-mono">{__BUILD_ID__}</dd>
          <dt className="text-ink-muted">Built</dt>
          <dd>{builtAt.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</dd>
        </dl>
      </Card>
    </Screen>
  )
}
