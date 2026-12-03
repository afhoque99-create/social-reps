import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  dismissInstallGuide,
  getDisplayMode,
  isAppleMobile,
  isStandalone,
  shouldShowInstallGuide,
} from './platform'

const IPHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1'
const IPAD_DESKTOP_MODE =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Safari/605.1.15'
const WINDOWS_CHROME =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0 Safari/537.36'

function stubDisplayMode(mode: string) {
  vi.stubGlobal(
    'matchMedia',
    (query: string) => ({ matches: query === `(display-mode: ${mode})` }) as MediaQueryList,
  )
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('isAppleMobile', () => {
  it('detects iPhone Safari', () => {
    expect(isAppleMobile(IPHONE, 5)).toBe(true)
  })

  it('detects iPadOS Safari, which reports a desktop Mac user agent', () => {
    expect(isAppleMobile(IPAD_DESKTOP_MODE, 5)).toBe(true)
  })

  it('does not flag a real Mac or a Windows PC', () => {
    expect(isAppleMobile(IPAD_DESKTOP_MODE, 0)).toBe(false)
    expect(isAppleMobile(WINDOWS_CHROME, 0)).toBe(false)
  })
})

describe('display mode', () => {
  it('reports standalone when launched from the Home Screen', () => {
    stubDisplayMode('standalone')
    expect(getDisplayMode()).toBe('standalone')
    expect(isStandalone()).toBe(true)
  })

  it('reports browser in a normal tab', () => {
    stubDisplayMode('browser')
    expect(getDisplayMode()).toBe('browser')
    expect(isStandalone()).toBe(false)
  })
})

describe('shouldShowInstallGuide', () => {
  it('shows the guide in an iPhone Safari tab until dismissed for the session', () => {
    stubDisplayMode('browser')
    vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(IPHONE)
    expect(shouldShowInstallGuide()).toBe(true)
    dismissInstallGuide()
    expect(shouldShowInstallGuide()).toBe(false)
  })

  it('never shows it inside the installed app', () => {
    stubDisplayMode('standalone')
    vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(IPHONE)
    expect(shouldShowInstallGuide()).toBe(false)
  })
})
