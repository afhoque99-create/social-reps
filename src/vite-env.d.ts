/// <reference types="vite/client" />

declare const __APP_VERSION__: string
declare const __BUILD_ID__: string
declare const __BUILT_AT__: string

interface Navigator {
  /** Non-standard iOS Safari flag: true when launched from the Home Screen. */
  readonly standalone?: boolean
}
