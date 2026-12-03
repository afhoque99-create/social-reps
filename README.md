# Social Reps

An offline-first iPhone web app that turns a 6-month social skills plan into a short daily coach:
drills, real-world reps, and progress you can see. Everything stays on your device: no account, no
tracking.

**Open it:** https://afhoque99-create.github.io/social-reps/

## Install on iPhone

1. Open the link in **Safari**.
2. Tap **•••** (bottom right), then **Share**. If your Safari tabs sit at the top or bottom, tap
   **Share** directly.
3. Scroll down and tap **Add to Home Screen**. Not there? Tap **Edit Actions** at the bottom of the
   list and add it.
4. Keep **Open as Web App** turned on, then tap **Add**.
5. Open **Social Reps** from your Home Screen, and use that icon from now on. A Safari tab keeps its
   own separate data.

On iPad it works the same way. On a computer, just open the link.

## How updates arrive

Every push to `main` deploys automatically after all checks pass. The app looks for a new version
whenever you open it. When one is ready you'll see **Update available**; tap **Reload** to switch.
Nothing changes until you tap, and updates never touch your data.

## Back up and restore

Everything lives on your phone, so back up about once a week (Today reminds you):

- **Back up:** ⚙ → **Data and recordings** → **Back up now** → **Save backup**, then choose
  **Save to Files** → iCloud Drive. Baseline recordings are always included; drill recordings are
  optional.
- **Restore:** ⚙ → **Data and recordings** → **Choose backup file**. You'll see what's in the file
  before anything changes, and restoring replaces everything on the phone in one step.

The backup contains your personal notes and recordings, so keep it somewhere private.

## Edit content

Lessons, prompts and scenarios live in `src/content/` as typed TypeScript files (from Phase 1).

1. Change the text, keeping each item's `id`.
2. Run `npm test`, which checks ids, counts and tags.
3. Commit and push. The site redeploys on its own.

## Develop

Requires Node 24 LTS, npm and Git.

```sh
npm install
npm run dev        # local dev server
npm run check      # typecheck, lint, unit tests, build, PWA verification, audit
npx playwright install webkit chromium   # once
npm run e2e        # end-to-end tests (WebKit iPhone 16, iPad Pro 11; Chromium offline)
```

The microphone and service worker need HTTPS, so test on a phone through the deployed site, not your
PC's local IP address.

## Privacy and security

- No backend, accounts, analytics or third-party scripts. Fonts come from the system.
- A strict Content Security Policy.
- Your data lives in IndexedDB on your device.
- The optional AI coach (Phase 4) uses your own Anthropic API key, stored only on your device and
  left out of backups by default.
