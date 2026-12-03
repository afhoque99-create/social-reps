# Decisions

Judgment calls made while building, newest last. Each says why, so it can be revisited.

| # | Date | Decision | Why |
| --- | --- | --- | --- |
| 1 | 2026-12-02 | Host on **GitHub Pages from a public repo** at `/social-reps/`. | Your choice. Simplest pipeline, and the code holds no personal data. |
| 2 | 2026-12-02 | **TypeScript 7 + Oxlint** instead of ESLint. | Vite's official React template (create-vite 9.4) ships this. typescript-eslint supports TS < 6.1 only, and eslint-plugin-jsx-a11y doesn't support ESLint 10. Oxlint covers react, react-hooks, jsx-a11y and typescript rules, with type-aware rules via tsgolint. Fallback if a blocker appears: TS 6 + ESLint 9. |
| 3 | 2026-12-02 | **Chart.js** (lazy-loaded) over Recharts. | Recharts 3 pulls in Redux Toolkit, Immer and d3 packages; Chart.js has one small dependency. |
| 4 | 2026-12-02 | Content as **typed TypeScript** under `src/content/`, validated by tests. | Compile-time checks plus easy editing. |
| 5 | 2026-12-02 | Store recordings as **ArrayBuffer**, with bytes in their own table. | Confirmed in testing: Playwright's WebKit rejects Blobs in IndexedDB while ArrayBuffers work. A separate table keeps lists light. |
| 6 | 2026-12-02 | The "logical day" rolls over at **4:00 local time**. | A late-night rep counts for the day you're still in. |
| 7 | 2026-12-02 | Weeks are 7-day blocks from your start date; the **weekly review appears on Sunday** and covers the last 7 days. | Matches the spec's "Week 1 starts on my chosen start date" and "Sundays". |
| 8 | 2026-12-02 | "Repeat this month for another week" is a **`weekOffset`**. | Simple to reason about and to test; it is never forced. |
| 9 | 2026-12-02 | XP events are recorded **from Phase 1**; levels and badges appear in Phase 3. | No history is lost before the gamification screens exist. |
| 10 | 2026-12-02 | Table Topics video is **optional**, with 7-day retention. | Video is large; audio covers most drills. |
| 11 | 2026-12-02 | Backups include **baseline recordings by default** and **exclude the API key**. | Keeps the Week 1 vs 26 comparison safe without bloating every backup. |
| 12 | 2026-12-02 | The Anthropic key lives in its own **`secrets` table**. | Backups exclude it by design, not by a filter that could be forgotten. |
| 13 | 2026-12-02 | Speech-to-text is **opt-in**. | It isn't available in iOS Home Screen apps, and elsewhere it may send audio to Apple or Google. |
| 14 | 2026-12-02 | The offline e2e test runs in **Chromium**. | Playwright supports service workers only there; the iPhone covers WebKit by hand. |
| 15 | 2026-12-02 | The **npm audit gate** blocks high or critical issues in shipped (production) packages; the full report is printed but doesn't block. | Accepted for now: 4 moderate dev-only advisories in `workbox-build → glob@11 → minimatch` (GHSA-3g3m-2fjr-6pw4, GHSA-g3hv-75wg-m249, GHSA-c859-jr93-m5j4). They need attacker-controlled glob patterns or abort signals; here they only glob our own `dist/` at build time. npm's only "fix" is a major downgrade. Revisit when workbox-build moves to glob 13.0.7+. |
| 16 | 2026-12-02 | GitHub Actions are **pinned to commit SHAs**, with least-privilege permissions and weekly grouped Dependabot updates. | Supply-chain hygiene. |
| 17 | 2026-12-02 | The CSP ships as a **meta tag in production builds only**. | GitHub Pages can't send headers, and the dev server needs inline styles for hot reload. `frame-ancestors` can't be set from a meta tag; accepted, since there's no server-side data. |
| 18 | 2026-12-02 | Commits use a **repo-local identity**: `afhoque99-create` with the GitHub no-reply email. | Keeps a real name and email out of a public repo. |
| 19 | 2026-12-02 | `PROMPT.md` stays **local only** (gitignored); committed docs avoid personal details. | The prompt contains personal and health details, and the repo is public. |
| 20 | 2026-12-02 | The `.ics` delivery method is **chosen from the Device check** results (Phase 2). | iOS standalone downloads are unreliable; test five methods on the real phone first. |
| 21 | 2026-12-02 | **lucide-react** for icons. | Tree-shaken SVG components with no dependencies. |
| 22 | 2026-12-02 | Status bar style **`default`** (not `black-translucent`), with light and dark `theme-color`. | `black-translucent` forces white status text, which is unreadable on the light theme. Revisit after the Device check. |
| 23 | 2026-12-02 | Theme colors use CSS **`light-dark()`** with `color-scheme`; an explicit choice sets `data-theme`. | The system theme applies from the first paint with no JavaScript. Needs iOS 17.5+ (fine for iPhone 16). |
| 24 | 2026-12-02 | Appearance preferences (theme, text size) live in **localStorage**. | They must apply before React renders; they're per-device conveniences, not records. |
| 25 | 2026-12-02 | Splash screens for the **iPhone 16 family and iPad Pro 11"/12.9"**, excluded from the service-worker precache. | iOS reads them at install time; precaching would waste about 250 KB. |
| 26 | 2026-12-02 | The "Ready to work offline" toast shows **only in the installed app**. | In a Safari tab it covered the install guide and implied the tab was enough. |
| 27 | 2026-12-02 | Original logo: a speech bubble with rising bars on teal `#0f766e`, as a full-bleed square. | One accent color with AA contrast in both themes; a full-bleed square avoids transparent corners on iOS icons. |
| 28 | 2026-12-02 | **Today ships in the main bundle**; every other screen loads lazily and is precached. | Today must open fast; the rest stays out of the first load. |
| 29 | 2026-12-02 | The cheat-sheet deck for interruptions, tangents and zoning out is named **"Recovery lines"**. | Neutral naming in public code; the content is unchanged. |
| 30 | 2026-12-02 | **Prettier** for formatting. | Stable; Oxc's formatter (oxfmt) is still pre-1.0. |
| 31 | 2026-12-02 | Calendar events: personal reminders use **floating time**; real-world meetings are pinned to **America/Chicago**. | A 7 pm drill reminder should follow the phone's local time; a Dallas meeting happens on Dallas time. |
