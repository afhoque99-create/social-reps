import { execSync } from 'node:child_process'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import pkg from './package.json' with { type: 'json' }

// GitHub Pages project path. If the repo is ever renamed, change it here (the manifest follows).
export const BASE = '/social-reps/'

function readBuildId(): string {
  const sha = process.env.GITHUB_SHA
  if (sha) return sha.slice(0, 7)
  try {
    return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim()
  } catch {
    return 'dev'
  }
}

const BUILD_ID = readBuildId()

// Production-only Content Security Policy. The dev server injects inline styles for hot reload,
// so the meta tag is added at build time. Phase 4 adds https://api.anthropic.com to connect-src.
export const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

function securityMeta(): Plugin {
  return {
    name: 'social-reps:security-meta',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html) =>
        html
          .replace('<!-- csp -->', `<meta http-equiv="Content-Security-Policy" content="${CSP}" />`)
          .replace('<!-- build-id -->', `<meta name="build-id" content="${BUILD_ID}" />`),
    },
  }
}

export default defineConfig({
  base: BASE,
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __BUILD_ID__: JSON.stringify(BUILD_ID),
    __BUILT_AT__: JSON.stringify(new Date().toISOString()),
  },
  plugins: [
    react(),
    tailwindcss(),
    securityMeta(),
    VitePWA({
      strategies: 'generateSW',
      registerType: 'prompt',
      injectRegister: false,
      pwaAssets: { config: true, overrideManifestIcons: true, injectThemeColor: false },
      manifest: {
        id: BASE,
        name: 'Social Reps',
        short_name: 'Social Reps',
        description:
          'Daily social skills reps: short drills, real-world practice and progress, all on your phone.',
        lang: 'en-US',
        dir: 'ltr',
        start_url: BASE,
        scope: BASE,
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#f6f5f1',
        background_color: '#f6f5f1',
        categories: ['education', 'lifestyle', 'productivity'],
      },
      workbox: {
        // The plugin precaches manifest.webmanifest itself; globbing it too creates a conflicting entry.
        globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
        // iOS reads splash images at install time; precaching them would only waste space.
        globIgnores: ['**/apple-splash-*'],
        navigateFallback: 'index.html',
        // Only the app root falls back to index.html, so static files (like .ics) are never swallowed.
        navigateFallbackAllowlist: [/^\/social-reps\/(?:index\.html)?(?:\?.*)?$/],
        cleanupOutdatedCaches: true,
        // Take control on first install, so the first session already works offline. Updates still
        // wait for the Reload prompt (no skipWaiting).
        clientsClaim: true,
      },
      devOptions: { enabled: false },
    }),
  ],
})
