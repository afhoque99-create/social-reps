import {
  createAppleSplashScreens,
  defineConfig,
  minimal2023Preset,
} from '@vite-pwa/assets-generator/config'

const BRAND = '#0f766e'

// logo.svg is a full-bleed square whose mark sits inside the maskable safe zone,
// so icons need no extra padding and never show transparent corners.
export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...minimal2023Preset,
    transparent: { ...minimal2023Preset.transparent, padding: 0 },
    maskable: { ...minimal2023Preset.maskable, padding: 0, resizeOptions: { background: BRAND } },
    apple: { ...minimal2023Preset.apple, padding: 0, resizeOptions: { background: BRAND } },
    appleSplashScreens: createAppleSplashScreens(
      {
        padding: 0.38,
        resizeOptions: { background: '#f6f5f1', fit: 'contain' },
        darkResizeOptions: { background: '#101214', fit: 'contain' },
        linkMediaOptions: { log: false, addMediaScreen: true, xhtml: false },
      },
      [
        'iPhone 16',
        'iPhone 16 Plus',
        'iPhone 16 Pro',
        'iPhone 16 Pro Max',
        'iPad Pro 11"',
        'iPad Pro 12.9"',
      ],
    ),
  },
  images: ['public/logo.svg'],
})
