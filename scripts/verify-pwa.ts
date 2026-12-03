// Checks the production build in dist/ before every deploy: manifest, iOS head tags, CSP and
// service worker precache. Lighthouse no longer audits installability, so this does.
// Run with: npm run verify:pwa (after npm run build)
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const DIST = 'dist'
const BASE = '/social-reps/'
const errors: string[] = []

function check(condition: unknown, message: string): void {
  if (!condition) errors.push(message)
}

function read(file: string): string {
  const path = join(DIST, file)
  if (!existsSync(path)) {
    errors.push(`Missing ${path}. Run npm run build first.`)
    return ''
  }
  return readFileSync(path, 'utf8')
}

// Manifest
interface ManifestIcon {
  src: string
  sizes: string
  purpose?: string
}
const manifestText = read('manifest.webmanifest')
if (manifestText) {
  const manifest = JSON.parse(manifestText) as Record<string, unknown> & { icons?: ManifestIcon[] }
  for (const field of ['name', 'short_name', 'theme_color', 'background_color']) {
    check(
      typeof manifest[field] === 'string' && manifest[field] !== '',
      `manifest.${field} is missing`,
    )
  }
  check(manifest.start_url === BASE, `manifest.start_url should be ${BASE}`)
  check(manifest.scope === BASE, `manifest.scope should be ${BASE}`)
  check(manifest.id === BASE, `manifest.id should be ${BASE}`)
  check(manifest.display === 'standalone', 'manifest.display should be standalone')
  check(manifest.orientation === 'portrait', 'manifest.orientation should be portrait')
  const icons = manifest.icons ?? []
  const hasIcon = (size: string, purpose?: string) =>
    icons.some(
      (icon) => icon.sizes === size && (purpose ? icon.purpose === purpose : !icon.purpose),
    )
  check(hasIcon('192x192'), 'manifest needs a 192x192 icon')
  check(hasIcon('512x512'), 'manifest needs a 512x512 icon')
  check(hasIcon('512x512', 'maskable'), 'manifest needs a 512x512 maskable icon')
  for (const icon of icons)
    check(existsSync(join(DIST, icon.src)), `manifest icon missing: ${icon.src}`)
}

// index.html: iOS web-app tags, CSP and build id
const html = read('index.html')
if (html) {
  const requiredTags: [RegExp, string][] = [
    [/name="viewport"[^>]*viewport-fit=cover/, 'viewport with viewport-fit=cover'],
    [/rel="apple-touch-icon"[^>]*180x180/, '180 px apple-touch-icon'],
    [/name="apple-mobile-web-app-capable" content="yes"/, 'apple-mobile-web-app-capable'],
    [/name="mobile-web-app-capable" content="yes"/, 'mobile-web-app-capable'],
    [/name="apple-mobile-web-app-status-bar-style"/, 'status bar style'],
    [/name="apple-mobile-web-app-title" content="Social Reps"/, 'app title'],
    [/name="theme-color" media="\(prefers-color-scheme: light\)"/, 'light theme-color'],
    [/name="theme-color" media="\(prefers-color-scheme: dark\)"/, 'dark theme-color'],
    [new RegExp(`rel="manifest" href="${BASE}manifest\\.webmanifest"`), 'manifest link'],
    [/rel="apple-touch-startup-image"/, 'splash screen links'],
    [/name="build-id" content="[^"]+"/, 'build-id meta'],
  ]
  for (const [pattern, label] of requiredTags)
    check(pattern.test(html), `index.html is missing: ${label}`)

  const csp = /http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(html)?.[1]
  check(csp, 'index.html is missing the Content-Security-Policy meta tag')
  if (csp) {
    const directives = new Map(
      csp.split(';').map((part) => {
        const [name = '', ...values] = part.trim().split(/\s+/)
        return [name, values] as const
      }),
    )
    check(directives.get('default-src')?.join(' ') === "'self'", "CSP default-src must be 'self'")
    check(
      directives.get('script-src')?.join(' ') === "'self'",
      "CSP script-src must be exactly 'self'",
    )
    check(directives.get('object-src')?.join(' ') === "'none'", "CSP object-src must be 'none'")
    check(
      !csp.includes('unsafe-inline') && !csp.includes('unsafe-eval'),
      'CSP must not allow unsafe-*',
    )
    const allowedHosts = new Set(['https://api.anthropic.com'])
    for (const value of csp.split(/[\s;]+/)) {
      if (/^https?:/.test(value))
        check(allowedHosts.has(value), `CSP allows an unexpected host: ${value}`)
    }
  }
  check(!/<script(?![^>]*\bsrc=)[^>]*>/.test(html), 'index.html must not contain inline scripts')
}

// Service worker precache
const sw = read('sw.js')
if (sw) {
  const urls = [...sw.matchAll(/url:"([^"]+)"/g)].map((match) => match[1] ?? '')
  check(urls.includes('index.html'), 'service worker must precache index.html')
  check(
    urls.some((url) => url.endsWith('.js')),
    'service worker must precache the JS bundles',
  )
  check(
    urls.some((url) => url.endsWith('.css')),
    'service worker must precache the CSS',
  )
  check(urls.includes('manifest.webmanifest'), 'service worker must precache the manifest')
  const duplicates = urls.filter((url, index) => urls.indexOf(url) !== index)
  check(
    duplicates.length === 0,
    `service worker precache has duplicate URLs: ${duplicates.join(', ')}`,
  )
  for (const url of urls)
    check(existsSync(join(DIST, url)), `precached file missing from dist: ${url}`)
  check(!urls.some((url) => url.includes('apple-splash')), 'splash images should not be precached')
}

if (errors.length > 0) {
  console.error(
    `PWA verification failed (${errors.length} problem${errors.length === 1 ? '' : 's'}):`,
  )
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}
console.log(
  'PWA verification passed: manifest, iOS head tags, CSP and service worker precache look right.',
)
