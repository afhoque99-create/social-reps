import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState } from 'react'
import { SETTINGS_ID } from './actions'
import { db } from './db'
import { loadRecording } from './recordings'
import type { Settings } from './schema'

/** undefined while loading, null before setup. */
export function useSettings(): Settings | null | undefined {
  return useLiveQuery(async () => (await db.settings.get(SETTINGS_ID)) ?? null)
}

/** Loads a stored recording as a Blob: undefined while loading, null when it was deleted. */
export function useRecordingBlob(id: string | undefined): Blob | null | undefined {
  const [loaded, setLoaded] = useState<{ id: string; blob: Blob | null }>()
  useEffect(() => {
    if (!id) return undefined
    let cancelled = false
    const load = async () => {
      const blob = await loadRecording(id)
      if (!cancelled) setLoaded({ id, blob: blob ?? null })
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [id])
  if (!id) return null
  return loaded?.id === id ? loaded.blob : undefined
}
