export type DisplayMode = 'standalone' | 'fullscreen' | 'minimal-ui' | 'browser' | 'unknown'

const DISPLAY_MODES = ['fullscreen', 'standalone', 'minimal-ui', 'browser'] as const
const INSTALL_GUIDE_DISMISSED = 'social-reps:install-guide-dismissed'

export function getDisplayMode(): DisplayMode {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return 'unknown'
  return (
    DISPLAY_MODES.find((mode) => window.matchMedia(`(display-mode: ${mode})`).matches) ?? 'unknown'
  )
}

/** True when running as an installed (Home Screen) app rather than in a browser tab. */
export function isStandalone(): boolean {
  if (typeof navigator !== 'undefined' && navigator.standalone === true) return true
  const mode = getDisplayMode()
  return mode === 'standalone' || mode === 'fullscreen'
}

export function isAppleMobile(
  userAgent: string = navigator.userAgent,
  maxTouchPoints: number = navigator.maxTouchPoints,
): boolean {
  if (/iPhone|iPad|iPod/i.test(userAgent)) return true
  // iPadOS Safari reports a desktop Mac user agent; touch support gives it away.
  return /Macintosh/i.test(userAgent) && maxTouchPoints > 1
}

/** iOS never offers an install prompt, so a Safari tab gets our own guide instead. */
export function shouldShowInstallGuide(): boolean {
  return isAppleMobile() && !isStandalone() && !isInstallGuideDismissed()
}

export function isInstallGuideDismissed(): boolean {
  try {
    return sessionStorage.getItem(INSTALL_GUIDE_DISMISSED) === '1'
  } catch {
    return false
  }
}

export function dismissInstallGuide(): void {
  try {
    sessionStorage.setItem(INSTALL_GUIDE_DISMISSED, '1')
  } catch {
    // Storage can be unavailable (private mode); the guide simply shows again next time.
  }
}
