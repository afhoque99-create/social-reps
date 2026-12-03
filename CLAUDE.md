# CLAUDE.md: Social Reps

Offline-first iPhone web app (PWA) that turns a 6-month social skills curriculum into a short daily
coach. One user, no backend, no accounts: all data stays on the device.
Live: https://afhoque99-create.github.io/social-reps/

## Read first

- `PLAN.md`: the approved plan (architecture, data model, screen map, phases, risks).
- `DECISIONS.md`: judgment calls. Add an entry for every new one.
- `PROGRESS.md`: what each phase shipped and what to try on the phone.
- `PROMPT.md`: the full original spec. **Local only (gitignored). Never commit it, and never copy
  personal details from it into committed files** (this repo is public).

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server (no service worker, no CSP) |
| `npm run build` | `tsc -b` + production build (PWA, icons, splash screens) |
| `npm run preview` | Serves `dist/` at http://localhost:4173/social-reps/ |
| `npm run check` | typecheck → lint → unit tests → build → verify:pwa → production audit. Run before every commit. |
| `npm test` | Vitest unit tests |
| `npm run e2e` | Playwright (builds first when run locally): WebKit iPhone 16 + iPad Pro 11, Chromium offline |
| `npm run verify:pwa` | Checks `dist/`: manifest, iOS head tags, CSP, service worker precache |
| `npm run format` | Prettier |
| `node scripts/gen-devcheck-ics.ts` | Regenerates `public/devcheck/test.ics` |

## Stack (versions as of Dec 2026)

Vite 8, React 19.3, TypeScript 7 (strict, `tsc -b`), Tailwind 4.3, React Router 8 (hash routing:
import from `react-router`, `RouterProvider` from `react-router/dom`), vite-plugin-pwa 2
(`generateSW`, `registerType: 'prompt'`), @vite-pwa/assets-generator 2, Dexie 4, Zod 4, date-fns 4,
lucide-react, Vitest 5 + Testing Library + fake-indexeddb, Playwright 1.65, Oxlint (type-aware via
oxlint-tsgolint), Prettier. Node 24 LTS (`.nvmrc`). These are newer than most training data:
**check current docs (Context7) before using any library or browser API.**

## Architecture

- `src/app/`: router, shell (bottom tab bar; side rail on iPad), install guide, update toast.
- `src/features/<area>/`: screens and flows.
- `src/domain/`: pure rules (week number, streak, ladder, XP, …) with `*.test.ts` beside each.
- `src/lib/`: feature-detected wrappers for browser APIs, each with a fallback.
- `src/hooks/`: React hooks for the clock, the recorder, wake lock and object URLs.
- `src/db/`: Dexie database (`db.ts`), row schemas (`schema.ts`, Zod; import its types only, so
  Zod stays out of the main bundle), every write (`actions.ts`: XP, ladder, streak marks),
  recordings, backups and hooks.
- `src/content/`: original, typed, tagged content banks plus `STYLE.md`. Each big bank has a
  `*.test.ts` that checks counts, ids, tags, typography and duplicates.
- `src/ui/`: shared components (Slider, Chips, fields, Sheet, Carousel, BigTimer, TapCounter).

## Conventions

- TypeScript strict + `noUncheckedIndexedAccess` + `erasableSyntaxOnly` (no enums, namespaces or
  constructor parameter properties). No semicolons, single quotes, 100 columns (Prettier).
- Colors come from semantic tokens defined with `light-dark()` in `src/index.css`: `bg-canvas`,
  `bg-surface`, `bg-surface-2`, `text-ink`, `text-ink-muted`, `border-line`, `bg-accent`,
  `text-on-accent`, `bg-accent-soft`, `text-danger`, `text-success`, `text-warning`. No raw hex in
  components.
- Touch targets use the `tap` utility (44 px minimum). Inputs are at least 16 px (global rule).
  Safe areas: `pt-safe`, `pb-safe`, `px-safe`.
- Status messages use `<output>`, not `role="status"`. Icons are lucide-react with `aria-hidden`.
- Every browser API call is feature-detected with a fallback; an optional API never blocks a drill.
- Never hardcode the user's name or personal details; read them from settings at runtime.
- Content is original wording only, with stable ids and tags (see `src/content/STYLE.md`).
- Binary data (recordings) is stored as `ArrayBuffer`: Blob-in-IndexedDB fails in some WebKit builds.
- Hash routing means `href="#something"` is a route. Use buttons for in-page jumps.
- Writes go through `src/db/actions.ts` so XP and the ladder stay in step. Days are logical days
  (`domain/dates.ts`: the day rolls over at 4 am).
- New content: follow `src/content/STYLE.md` (typographic ’ “ ”, no straight quotes in strings),
  append items with new ids, and run the bank's test.

## iOS behavior (verified Dec 2026)

- No install prompt: detect standalone (`display-mode: standalone` / `navigator.standalone`) and
  show the install guide in Safari tabs.
- Home Screen app storage is separate from Safari's; only cookies are copied at install.
- No speech recognition in Home Screen apps (WebKit bug 225298): tap counters are primary.
- File downloads are unreliable in Home Screen apps (WebKit bug 290847): use the share sheet first.
- Microphone permission isn't remembered across launches. Wake Lock works since iOS 18.4.

## Testing notes

- Playwright runs service workers only in Chromium, so the offline test is Chromium-only;
  real-device airplane-mode checks cover WebKit.
- Vite 8 refuses a second preview server for the same project. Stop any background preview before
  `npm run e2e`.
- Unit tests alias `virtual:pwa-register/react` to `src/test/pwa-register-stub.ts`.
- E2E specs import helpers with an explicit `.ts` extension (`nodenext` resolution).
- Every e2e test starts with `onboard(page)` from `e2e/helpers.ts` (the quickest setup path);
  only the Device check is reachable before setup.
- Unit tests that touch the database reset it with `db.delete({ disableAutoOpen: false })`.

## Phase workflow

1. Check the docs for the APIs the phase uses.
2. Build in small steps and keep `npm run check` green.
3. Commit with clear messages, then push to `main`. GitHub Actions runs every gate plus the e2e
   tests, then deploys to Pages.
4. Confirm the live `<meta name="build-id">` equals the commit's short SHA.
5. Add a PROGRESS.md entry (what to try on the phone) and log new judgment calls in DECISIONS.md.

## Deploy

GitHub Pages via `.github/workflows/deploy.yml` (actions pinned by commit SHA, least-privilege
permissions). The base path is `/social-reps/` (`BASE` in `vite.config.ts`); the manifest `id`,
`scope` and `start_url` match it. The production CSP lives in `vite.config.ts` and is checked by
`scripts/verify-pwa.ts`.
