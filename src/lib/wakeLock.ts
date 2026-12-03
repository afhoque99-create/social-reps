// Keeps the screen on during timed drills. Works in iOS Home Screen apps since iOS 18.4.
// The lock drops whenever the app is hidden, so it is re-requested when the app returns.

export interface WakeLockHandle {
  readonly active: boolean
  release(): Promise<void>
}

export function isWakeLockSupported(): boolean {
  return typeof navigator !== 'undefined' && 'wakeLock' in navigator
}

export async function keepScreenOn(): Promise<WakeLockHandle | null> {
  if (!isWakeLockSupported()) return null

  let sentinel: WakeLockSentinel | null = null
  let wanted = true

  const acquire = async () => {
    try {
      sentinel = await navigator.wakeLock.request('screen')
    } catch {
      sentinel = null
    }
  }
  const onVisibilityChange = () => {
    if (wanted && document.visibilityState === 'visible' && (!sentinel || sentinel.released)) {
      void acquire()
    }
  }

  await acquire()
  document.addEventListener('visibilitychange', onVisibilityChange)

  return {
    get active() {
      return sentinel !== null && !sentinel.released
    },
    async release() {
      wanted = false
      document.removeEventListener('visibilitychange', onVisibilityChange)
      try {
        await sentinel?.release()
      } catch {
        // Already released by the system.
      }
      sentinel = null
    },
  }
}
