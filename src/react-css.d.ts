declare module 'react' {
  interface CSSProperties {
    /** CSS custom properties, such as the slider's --fill. */
    [key: `--${string}`]: string | number | undefined
  }
}

// An export makes this file a module, so the block above augments React's types.
// oxlint-disable-next-line unicorn/require-module-specifiers
export {}
