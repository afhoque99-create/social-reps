import { useId, useState } from 'react'
import { GROUPS } from '../../content/groups'
import { saveSettings } from '../../db/actions'
import { SHARP_HOUR_LABELS, SHARP_HOURS } from '../../db/constants'
import { useSettings } from '../../db/hooks'
import type { Settings } from '../../db/schema'
import { isDay } from '../../domain/dates'
import { Card } from '../../ui/Card'
import { ToggleChips } from '../../ui/Chips'
import { FIELD, TextField } from '../../ui/fields'

export function ProfileCard() {
  const settings = useSettings()
  if (!settings) return null
  return <ProfileFields settings={settings} />
}

/** Text fields save when you leave them; chips and pickers save right away. */
function ProfileFields({ settings }: { settings: Settings }) {
  const [name, setName] = useState(settings.name)
  const groupSelectId = useId()

  return (
    <Card className="space-y-5">
      <h2 className="text-lg font-semibold">Profile and schedule</h2>
      <TextField
        label="Your name"
        autoComplete="given-name"
        value={name}
        maxLength={60}
        onChange={(event) => setName(event.target.value)}
        onBlur={() => {
          if (name.trim() !== settings.name) void saveSettings({ name: name.trim() })
        }}
      />
      <TextField
        label="Start date"
        hint="Week 1 began on this day. Changing it moves your week number."
        type="date"
        value={settings.startDate}
        onChange={(event) => {
          if (isDay(event.target.value)) void saveSettings({ startDate: event.target.value })
        }}
      />
      <TextField
        label="Daily drill time"
        type="time"
        value={settings.drillTime}
        onChange={(event) => {
          if (event.target.value) void saveSettings({ drillTime: event.target.value })
        }}
      />
      <ToggleChips
        legend="Sharp hours"
        name="sharp-hours"
        values={settings.sharpHours}
        options={SHARP_HOURS.map((value) => ({ value, label: SHARP_HOUR_LABELS[value] }))}
        onChange={(sharpHours) => void saveSettings({ sharpHours })}
      />
      <div>
        <label htmlFor={groupSelectId} className="mb-1.5 block font-semibold">
          Weekly group
        </label>
        <select
          id={groupSelectId}
          className={`${FIELD} tap`}
          value={settings.groupId ?? ''}
          onChange={(event) => void saveSettings({ groupId: event.target.value || undefined })}
        >
          <option value="">Not picked yet</option>
          {GROUPS.filter((group) => group.regular).map((group) => (
            <option key={group.id} value={group.id}>
              {group.name}
            </option>
          ))}
        </select>
      </div>
    </Card>
  )
}
