import { useEffect } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { isStandalone } from '../lib/platform'
import { Button } from '../ui/Button'

const HOUR = 60 * 60 * 1000

/** Registers the service worker and offers new versions; nothing updates without a tap. */
export function UpdateToast() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, registration) {
      if (!registration) return
      // iOS keeps Home Screen apps alive for a long time, so check again whenever the app returns.
      const check = () => {
        if (document.visibilityState === 'visible' && navigator.onLine) {
          void registration.update().catch(() => undefined)
        }
      }
      document.addEventListener('visibilitychange', check)
      setInterval(check, HOUR)
    },
  })

  // "Ready to work offline" only means something inside the installed app; in a Safari tab
  // it would cover the install guide and suggest the tab is enough.
  const showOfflineReady = offlineReady && isStandalone()

  useEffect(() => {
    const timer = offlineReady ? setTimeout(() => setOfflineReady(false), 4000) : undefined
    return () => clearTimeout(timer)
  }, [offlineReady, setOfflineReady])

  if (!needRefresh && !showOfflineReady) return null

  return (
    <div className="fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+5rem)] z-30 px-safe md:bottom-6">
      <div className="mx-auto flex max-w-md items-center gap-2 rounded-2xl border border-line bg-surface p-3 shadow-lg">
        <output className="flex-1 pl-1">
          {needRefresh ? 'Update available.' : 'Ready to work offline.'}
        </output>
        {needRefresh ? (
          <>
            <Button variant="ghost" onClick={() => setNeedRefresh(false)}>
              Later
            </Button>
            <Button onClick={() => void updateServiceWorker(true)}>Reload</Button>
          </>
        ) : null}
      </div>
    </div>
  )
}
