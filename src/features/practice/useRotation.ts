import { useCallback, useEffect, useState } from 'react'
import type { ContentItem, Difficulty, Month } from '../../content/schema'
import { recentIds, rememberId } from '../../db/actions'
import { pickNext, remember } from '../../domain/rotation'

interface RotationState<T> {
  recent: string[]
  item: T | undefined
}

/**
 * Picks a prompt from a bank, avoiding recent ones (saved per bank), and lets the drill ask for
 * another. `items` must keep a stable identity (wrap filters in useMemo).
 */
export function useRotation<T extends ContentItem>(
  bank: string,
  items: readonly T[],
  month?: Month,
  maxDifficulty?: Difficulty,
) {
  const [state, setState] = useState<RotationState<T> | null>(null)

  useEffect(() => {
    let cancelled = false
    const pickFirst = async () => {
      const recent = await recentIds(bank)
      if (cancelled) return
      const item = pickNext(items, { recent, month, maxDifficulty })
      if (item) void rememberId(bank, item.id)
      setState({ recent: item ? remember(recent, item.id) : recent, item })
    }
    void pickFirst()
    return () => {
      cancelled = true
    }
  }, [bank, items, month, maxDifficulty])

  const next = useCallback(() => {
    if (!state) return
    const item = pickNext(items, { recent: state.recent, month, maxDifficulty })
    if (!item) return
    void rememberId(bank, item.id)
    setState({ recent: remember(state.recent, item.id), item })
  }, [state, items, bank, month, maxDifficulty])

  return { item: state?.item, ready: state !== null, next }
}
