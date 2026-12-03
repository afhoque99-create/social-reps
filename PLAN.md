# Social Reps — Implementation Plan

> Approved Dec 2, 2026. The repo is public, so this file holds no personal bio or health details; the full prompt (`PROMPT.md`) stays on the build PC only (see §12). Judgment calls made during the build are logged in `DECISIONS.md`.

## 1. Context

**Goal.** Build **Social Reps**, an installable web app that works offline. It turns the 6-month social-skills curriculum (prompt Appendices A–B) into a daily coach on your iPhone 16. It should also work well on iPad Pro and desktop.

**Success means:**
- Today tells you exactly what to do in under 15 minutes.
- Logging a real conversation takes under 30 seconds.
- Everything works offline, all data stays on your device, and there's no account.
- At Week 26 the app clearly shows progress against your Week 1 baseline.

Real-world reps always beat in-app activity, and the tone stays kind, never guilt-tripping.

**Starting point.** `C:\Projects\social-reps` holds only the prompt file. You chose **GitHub Pages with a public repo**, so the app will live at `https://afhoque99-create.github.io/social-reps/`.

## 2. Environment check (done, read-only)

| Tool | Found | Verdict |
|---|---|---|
| Node.js | v24.22.0 (portable install) | ✅ Node 24 "Krypton" is a maintained LTS line (Node 26 is now the active LTS). Every package in the stack supports it. Optional later: update to 24.23 or 26.x. |
| npm | 11.19.1 | ✅ registry reachable |
| Git | 2.56.0 | ✅ installed, but **no `user.name`/`user.email` set**. I'll set a repo-local identity (§12). |
| GitHub CLI | 2.103.3, logged in as `afhoque99-create` (scopes: repo, workflow) | ✅ can create the repo, turn on Pages and push workflows |

**There's nothing for you to install.** In Phase 0 I'll download Playwright's WebKit and Chromium test browsers (about 400 MB).

## 3. Research that shapes the design (checked today)

### iOS / Safari 26–27
- **Installing.** Every site added to the Home Screen opens as a web app by default. There is no install prompt, so the app shows its own guide. Apple's current steps: Safari → **•••** (Page Menu) → **Share** → scroll → **Add to Home Screen** → keep **Open as Web App** on → **Add**.
- **Separate storage.** The Home Screen app's storage is separate from Safari's; only cookies are copied when you install. So the app warns you if you start using it in a Safari tab.
- **Persistence.** Since iOS 17, `navigator.storage.persist()` is granted by heuristics, and being a Home Screen app counts in its favor. The quota is about 60% of the disk, and persisted data isn't evicted. Service-worker caches that go unused for weeks can be dropped, but the app re-downloads them when online.
- **Speech-to-text.** Not available in Home Screen web apps (WebKit bug 225298 is still open). Tap counters are therefore the primary way to count fillers.
- **Recording.** MediaRecorder supports MP4/AAC on all versions, and WebM/Opus since 18.4. The app detects which one to use at runtime.
- **Wake Lock.** Works in Home Screen apps since iOS 18.4.
- **Microphone permission.** Home Screen apps don't remember it between launches, and an older bug re-asked whenever the URL hash changed. The Device check (Phase 0) verifies this on your phone.
- **Downloads.** File downloads from Home Screen apps are unreliable (a WebKit bug on iOS 18.4). The app shares files through the Web Share sheet first, and the Device check tries four ways to hand a `.ics` file to Calendar.

### Toolchain (npm registry, today)
- **Versions:** Vite 8.4, React 19.3, TypeScript 7.0, Tailwind 4.3, React Router 8.5, vite-plugin-pwa 2.0 with assets-generator 2.0, Workbox 7.4, Dexie 4.4, Zod 4.6, Chart.js 4.6, date-fns 4.4, Vitest 5.1, Testing Library 16.3, jest-dom 8, Playwright 1.65, Oxlint 1.96, Prettier 3.10, lucide-react 1.86.
- **Linting.** Vite's official React template (create-vite 9.4) now ships **TypeScript 7 + Oxlint**. typescript-eslint only supports TypeScript below 6.1, and eslint-plugin-jsx-a11y doesn't support ESLint 10. So I'll use Oxlint with its react, react-hooks, jsx-a11y, typescript and vitest rules, plus type-aware rules via tsgolint.
- **React Router 8** dropped the `react-router-dom` package. Imports now come from `react-router` and `react-router/dom`, and `createHashRouter` still exists.
- **Playwright** runs service workers only in Chromium. The offline test therefore runs in Chromium at iPhone size; every other end-to-end test runs on WebKit with the `iPhone 16` and `iPad Pro 11` profiles.
- **Charts.** Recharts 3 pulls in Redux Toolkit, Immer and d3 packages, while Chart.js has a single tiny dependency. So: Chart.js, loaded only on the Progress screen.
- **No dependencies at all:** Dexie, Zod, date-fns and lucide-react.

### Appendix B links (quick check; the full check happens in Phase 2)
- ❌ The Dallas Comedy Club class-category page returns 404. The main class site still works and will be the link: https://dcctc.coursestorm.com/.
- ⚠️ The Stomping Ground "Level One" page (listed for Sunday, January 4) and the Stewpot Story Slam page (Saturday, September 26) both load, but their dates are past. I'll find current sessions.
- ⚠️ The Harvard DASH link now redirects to a new repository URL, so it will be updated.
- ✅ Working: both Toastmasters clubs, ISACA North Texas, NSA Dallas, the TED talk, Think Fast Talk Smart, Yoodli, Chicago Booth, APA, KU and Succeed Socially.

## 4. Architecture

```
iPhone Home Screen web app (standalone)              GitHub Pages (static, HTTPS)
┌─────────────────────────────────────────────┐     ┌───────────────────────────┐
│ React 19 UI — hash routes, lazy-loaded      │◄────│ index.html, JS/CSS chunks │
│  features/  screens and flows               │first│ manifest, icons, sw.js    │
│  domain/    pure rules (unit-tested)        │load └───────────────────────────┘
│  content/   original, typed, tagged banks   │
│  lib/       feature-detected browser APIs   │  Service worker (Workbox) precaches
│  db/        Dexie → IndexedDB (all data)    │  everything, so the app works offline
└─────────────────────────────────────────────┘
 Backups: share sheet → Files / iCloud Drive.   Phase 4 only: fetch → api.anthropic.com
```

- There's no backend, account or analytics. Screens read data through Dexie live queries, so no state library is needed.
- Every rule lives in `domain/` as a pure, unit-tested function: week number, streak, ladder, XP, milestones, prompt rotation and Today's cards.
- Every browser API sits behind a feature-detected wrapper in `lib/` with a working fallback, so a missing feature never blocks a drill.
- Routes load lazily, so Today's bundle stays small. Content banks load with the screen that uses them.

## 5. File tree (critical files)

```
social-reps/
├── .github/workflows/deploy.yml   quality gates → GitHub Pages deploy
├── .github/dependabot.yml         weekly npm + Actions updates
├── e2e/                           onboarding, drill, log-rep, backup (WebKit iPhone 16); offline (Chromium)
├── public/logo.svg                original logo, the source for generated icons and splash screens
├── public/devcheck/test.ics       static calendar file for the Device check
├── scripts/verify-pwa.ts          checks dist/ for manifest fields, SW precache, CSP, icons
├── scripts/check-links.ts         checks every URL in src/content (Phase 2)
├── src/
│   ├── main.tsx, index.css        bootstrap; Tailwind theme tokens, safe areas, text size
│   ├── app/                       router.tsx, AppShell (tab bar / iPad side rail), InstallGuide,
│   │                              UpdateToast, ErrorBoundary
│   ├── db/                        db.ts (Dexie versions + upgrades), types.ts, backupSchema.ts (Zod)
│   ├── domain/                    dates, streak, ladder, xp, milestones, rotation, today, leitner,
│   │                              nudges, plus a *.test.ts beside each
│   ├── lib/                       platform, recorder, wakeLock, speech, share, backup, ics,
│   │                              storage, clipboard, anthropic (Phase 4)
│   ├── content/                   STYLE.md, schema.ts, curriculum, ladder, cheatSheets, topics60,
│   │                              tableTopics, monologues, openers, followUps, deeperQuestions, exits,
│   │                              invites, humor, hflPrompts, lessons, books, resources, research,
│   │                              groups, claudePrompts, scenarios/, listening, career, badges, microcopy
│   ├── features/                  onboarding, today, practice (drill registry + runner + drills/*), log,
│   │                              ladder, people, stories, hfl, pregame, debrief, cheats, review, learn,
│   │                              groups, progress, settings, devcheck, simulator, career, coach (Phase 4)
│   ├── ui/                        Button, Card, Chip, Slider, Sheet, BigTimer, TimingLights, TapCounter,
│   │                              RecorderControls, ProgressBar, Toast
│   └── test/                      setup (fake-indexeddb, jest-dom), fixtures
├── index.html, vite.config.ts, pwa-assets.config.ts, playwright.config.ts, tsconfig*.json
├── .oxlintrc.json, .prettierrc, .nvmrc (24), .gitattributes (LF), .gitignore (includes PROMPT.md)
└── PLAN.md, DECISIONS.md, PROGRESS.md, CLAUDE.md, README.md
```

## 6. Data model (Dexie, versioned)

| Table and indexes | Holds | Ver |
|---|---|---|
| `settings: id` | One row (`app`): name, startDate, weekOffset, drillTime, sharpHours, dayStartHour (4), groupId, theme, textSize, motion, recordByDefault, retention (days), sttOptIn, onboardedAt, aiEnabled, aiModel | 1 |
| `meta: key` | lastBackupAt, prompt-rotation history, dismissed nudges, Minimum-day marks | 1 |
| `baselines: id, week` | Week 1, 13 or 26: 6 ratings, peopleToText, longConvos, 3 recording parts (recordingId, seconds, fillers, lostThread, topicId) | 1 |
| `drillSessions: id, day, drillId` | at, promptId, durationSec, recordingId?, transcript?, fillers?, lostThread?, wpm?, selfRating, notes?, data? (typed answers) | 1 |
| `reps: id, day, type, rungId, personId` | at, where, durationBucket, minutes?, nervesBefore/After, skills[], wentWell?, tryNext?, flags (hosted, gotLaugh, safety behaviors dropped) | 1 |
| `ladderRungs: id, order` | label, custom, clearedAt?, clearedManually; starts with the 14 rungs | 1 |
| `people: id, name` | metAt, metDate, hooks, followUps, lastContact?, inviteStatus (name-only quick add until Phase 2) | 1 |
| `recordings: id, createdAt, kind` | Metadata only: mimeType, durationSec, bytes, kind (baseline / drill / video), keep | 1 |
| `recordingData: id` | Recording bytes as an `ArrayBuffer`, kept apart so lists stay light and Safari blob quirks are avoided | 1 |
| `xpEvents: id, day, source` | points, refId (recorded from Phase 1 so no history is lost) | 1 |
| `stories: id, category` | title, hook, stakes, turn, point, notes, practiceCount, toldLiveCount, lastTold?, fromHflId? | 2 |
| `hflEntries: id, day` | text, promotedStoryId? | 2 |
| `reviews: id, week` | summary snapshot, reflections, plannedReps[], milestoneChecked | 2 |
| `resourceState: id, status` · `groupState: id` | status, notes, progress · visited, joined, your edits | 2 |
| `milestoneState: id` · `cards: id, box, due` | manual check-offs · Leitner state for key ideas and names | 2 |
| `trackerEntries: id, kind, day` | Toastmasters speeches, roles and Table Topics; improv sessions with a takeaway; Yoodli stats; book progress; podcasts listened and videos watched | 2 |
| `badges: id` · `simRuns: id, scenarioId` | earnedAt · choices, score | 3 |
| `secrets: id` | Anthropic API key, a separate table so backups exclude it by design | 4 |

**Storage conventions:**
- Timestamps are stored in epoch milliseconds.
- `day` is the local "logical day" (`YYYY-MM-DD`, rolling over at 4 am) and is indexed.
- IDs come from `crypto.randomUUID()`.
- Each new version only adds tables or indexes, and its upgrade is unit-tested from v1 with fixture data.

**Backup file.** The format is `{format:"social-reps-backup", formatVersion, dbVersion, exportedAt, appVersion, tables}`:
- Recordings are stored as base64. Baseline recordings are included by default; drill recordings are optional, with their size shown.
- The API key is never included unless you tick a box.
- Before exporting, the app warns that the file contains your personal notes.
- Import works like this: validate with Zod → show what will be restored → you confirm → everything is replaced in one transaction.

## 7. Screen map (hash routes)

```
Safari tab (iPhone/iPad)  #/install   Install guide; "data here won't carry over" warning; continue anyway
First launch (installed)  #/welcome   name → start date, drill time, sharp hours → 3 swipe cards (reps over
                                      reading, liking gap, never miss twice) → 6 ratings + 2 numbers → 3-part
                                      recording (60 s about me, 90 s story, 60 s random) with Ah-Counter →
                                      pick weekly group → keep data safe (persistent storage)
Today     #/today                     header (week · month · focus · milestone bar · streak), ≤ 3 cards,
                                      Minimum day, cheat-sheet shortcut, ⚙
Practice  #/practice                  drills by month (future months shown as previews), daily wildcard, Swap
          #/practice/:drillId         intro → timer/record → count/compare → 10-second log
          #/stories(/:id) #/hfl #/sim(/:id) #/career #/pregame #/debrief
Log       #/log                       Log a rep (primary), recent reps, ladder summary
          #/log/new  #/log/ladder  #/people(/:id)
Learn     #/learn                     this week's lesson, book of the month, groups, apps & programs
          #/learn/{lessons,book,library,cards,research,groups,apps}
Progress  #/progress                  streak heatmap, XP/level, charts, milestones, badges
          #/progress/compare          Baseline vs Week 13 vs Week 26
Other     #/cheats(/:deck)  #/review  #/settings(/data|/calendar|/coach|/device-check)  #/coach
iPad (≥ 768 px): the tab bar becomes a side rail; two-column layouts (list + detail, Today + lesson).
```

## 8. Core rules (pure functions, unit-tested)

**Days and weeks**
- **Logical day:** rolls over at 4:00 local time, so a late-night rep counts for the day you're still in.
- **Program week** = ⌊days since start ÷ 7⌋ + 1 − weekOffset.
- **Month mapping:** Weeks 1–4 → Month 1, 5–8 → 2, 9–13 → 3, 14–17 → 4, 18–22 → 5, 23–26 → 6, 27+ → "Graduated".
- **Milestone gate:** in a month's last week, if the milestone isn't met, the app kindly suggests repeating that month's drills for another week (weekOffset + 1). It never forces it.

**Streaks**
- An **active day** is any day with a drill, a logged rep or a Minimum-day mark.
- The streak counts active days in the current run, and a run ends only after **2 missed days in a row**.
- After one missed day, the app says "keep it alive today" and never shames.

**Exposure ladder**
- A rung clears when you mark it manually, or when its last 3 attempts all started at nerves ≤ 3.
- Your current rung is the lowest uncleared one.
- The rung is suggested automatically from the rep's type, duration and context.

**XP** rewards attempts, never outcomes:

| Earned for | XP |
|---|---|
| Drill | 10 |
| Minimum day | 5 |
| Rep on rungs 1–4 / 5–8 / 9–11 / 12–14 | 15 / 25 / 40 / 60 |
| Story told live | 25 |
| Weekly review | 20 |
| Milestone | 100 |

Level *n* starts at 50·n·(n−1) XP.

**Today (at most 3 cards)**
1. **Today's drill:** rotates, with a Swap button.
2. **Today's real-world rep:** taken from the reps you planned for this week, then the week's plan, then your ladder rung. In Weeks 1–3 this includes visiting your group as a guest. Harder reps are labeled "best in your sharp hours".
3. **One contextual card**, chosen in this priority order: debrief pending → pre-game on a group night (from 3 hours before) → retest at Weeks 13 and 26 → weekly review on Sunday → milestone check in a month's last week → Homework for Life after 7 pm from Month 4.

**Other rules**
- **Prompt rotation:** never the same prompt twice in a row, avoids the last N prompts, and prefers ones tagged for the current month.
- **Research card** after saving a rep: on your first rep, every 4th rep, or when nerves-after is 7 or higher.
- **Therapist card** (CBT for social anxiety): shown when average nerves-before is 8 or higher in each of 2 weeks in a row, with at least 2 reps per week. You can dismiss it, and it appears at most once every 30 days.
- **Flashcards (Leitner):** 5 boxes, reviewed after 1, 2, 4, 8 and 16 days.

## 9. Content plan

**Rules every content file follows**
- Content files are typed TypeScript under `src/content/`, and every item has a stable id and tags (month, skill, difficulty).
- `content/STYLE.md` sets the voice:
  - Original wording only. Books are described by title, author and an original summary of their ideas.
  - Specific to a 20-something in Dallas.
  - Inclusive. Humor never punches down, and there are no pickup-artist tactics.
- Your name is never written into the code. For example, the opener "Hey, I'm {name} — how do you know Maria?" fills in your name from Settings.
- A content test enforces unique ids, minimum counts, valid tags, lessons of 150–250 words, at least 3 threads per monologue, 5–8 turns per scenario, and no duplicates.

**Who drafts what.** Big banks are drafted in parallel by subagents, one bank per agent, each writing only its own file. I review every file for tone, accuracy and originality before committing. I write the tone-critical core myself.

| Phase | Written by me | Drafted by subagents (I review) |
|---|---|---|
| 1 | Curriculum Weeks 1–8, Month 1–2 intros, milestones, ladder, all 9 cheat-sheet decks, research cards, microcopy | 300+ 60-second topics; 60+ thread-spotting monologues; 150+ follow-ups plus builder statements; 100+ openers; 40+ exits |
| 2 | Weeks 9–26, Month 3–6 intros, 26 micro-lessons (agent first draft, heavy edit by me) | 200+ Table Topics; 80+ humor and banter setups; 120+ Homework for Life and story-mining prompts; 60+ deeper questions; 40+ invites; books; resources; 10+ Claude practice cards; groups |
| 3 | Badges | 20+ simulator scenarios; listening passages; career track content |

## 10. Phases

Every phase ends the same way:
- Typecheck, lint, tests and build all pass.
- A commit with a clear message.
- A push that deploys.
- A **PROGRESS.md** entry saying what to try on your phone.

At the start of each phase I check the current docs (Context7) for the APIs that phase uses.

### Phase 0 — Setup and install proof
1. Save `PLAN.md`. Write `DECISIONS.md`, `CLAUDE.md` and `PROGRESS.md`. Rename the prompt file to `PROMPT.md` and keep it out of git.
2. Set up git: `git init -b main`, a repo-local identity, `.gitignore`, and `.gitattributes` with LF line endings.
3. Scaffold the stack by mirroring the create-vite 9.4 React + TypeScript template (non-interactive):
   - Tailwind 4 and React Router 8 with hash routing.
   - vite-plugin-pwa 2 using `generateSW` with `registerType: 'prompt'`, so it shows an update toast and checks for updates when the app returns to the foreground. It precaches everything, and the navigation fallback only covers the app root.
   - The assets generator makes the icons: 64, 192, 512, maskable and a 180 px apple-touch-icon, plus light and dark splash screens for iPhone 16 and iPad Pro.
   - Dexie, Zod, Oxlint with tsgolint, Prettier, Vitest with Testing Library and fake-indexeddb, and Playwright.
4. App shell:
   - 5 tabs and a ⚙ gear. Safe areas use `viewport-fit=cover` with `env(safe-area-inset-*)`, and the layout uses `100dvh`.
   - Inputs are 16 px or larger, tap targets are at least 44 pt, and taps don't double-tap zoom.
   - The system font, one calm accent color, and generous spacing.
   - Dark mode follows the system unless you override it. Text size follows iOS Dynamic Type (`-apple-system-body`), with an in-app size option.
   - A production-only CSP meta tag, an install guide, and an original logo.
   - `index.html` gets the full meta checklist from the prompt (apple-touch-icon, web-app-capable tags, status bar style, title, light and dark theme-color).
5. **Device check screen** (⚙ → Device check), which runs on your actual iPhone and covers:
   - Display mode and safe areas.
   - Storage `persist()` and `estimate()`, plus an IndexedDB and ArrayBuffer round trip.
   - Service worker status.
   - Record a 3-second clip and play it back, showing the MIME type and size, then again after changing routes.
   - A speech-recognition probe (opt-in), speech synthesis and Wake Lock.
   - Sharing a JSON file and an `.ics` file using several MIME types.
   - Four ways to hand an `.ics` file to Calendar: share sheet, download link, data URL, and a static HTTPS file.
   - Clipboard and Dynamic Type size.
   - **Copy report**, so you can paste the results back to me.
6. Add `scripts/verify-pwa.ts`, a smoke unit test and end-to-end tests, plus `npm run check`.
7. Create the GitHub repo (public), turn on Pages with the "workflow" source, turn on Dependabot and vulnerability alerts, then push so Actions deploys.
8. Write `README.md`: installing on iPhone, how updates arrive, backing up and restoring, and editing content.

**On your phone:**
1. Open the URL in Safari and install it with ••• → Share → Add to Home Screen.
2. Open it from the Home Screen. It should be full-screen, with the right name and icon, and keep clear of the Dynamic Island and home bar.
3. Turn on airplane mode and reopen it. It should still load.
4. Run the Device check and paste the report to me. Its results decide how calendar files and backups are delivered, and the recording defaults.

### Phase 1 — The daily loop (you start using it daily)
- **Database and rules:** DB v1, every rule in §8, and their unit tests.
- **Onboarding:** includes the full baseline (ratings, numbers, the 3-part recording with Ah-Counter tap counts), the group pick, and the persistent-storage request.
- **Today:** the header, up to 3 cards, the Minimum day button and the never-miss-twice streak.
- **Drill framework:**
  - A big timer based on the wall clock, so it stays accurate if the app goes into the background.
  - Optional recording, with the screen kept awake. Every recording also gets a text alternative: a short note or a transcript.
  - Tap counters for fillers (the "Ah-Counter") and lost-thread moments, usable live or during playback.
  - A 10-second post-drill log, prompt rotation, and XP events.
- **Month 1–2 drills:**
  - 60-second talk.
  - Micro-rep rehearsal: relaxed hello, comment plus question, names, clean exit.
  - Thread spotting.
  - Follow-up builder, with a FORD variant.
  - A thread counter to use while listening to a real podcast.
  - A Claude voice-mode small-talk rehearsal: copy the prompt, open Claude, and run the timer.
- **Log a rep:** chips, nerves sliders, an auto-suggested rung, skill tags, two optional notes, and a "More" section (got a laugh, hosted, safety behaviors dropped). Saving shows the XP earned and, now and then, a research card.
- **Exposure ladder:** 14 rungs with attempts and average nerves, automatic and manual clearing, and custom rungs.
- **Cheat sheets:** all 9 decks as big-text swipe cards. The recovery-lines deck covers interrupting, tangents and zoning out.
- **Settings:**
  - Profile and schedule, plus appearance.
  - Recording retention: drill recordings default to 30 days, baseline recordings are kept until you delete them, and every recording can be deleted in one tap.
  - Storage usage.
  - Export and import through the share sheet to Files or iCloud Drive, with a download fallback.
- **Tests:** WebKit end-to-end tests for onboarding, a drill, logging a rep and a backup round trip; a Chromium test for an offline reload.

**On your phone:**
1. Do onboarding, including the baseline.
2. Do a recorded 60-second talk.
3. Time yourself logging a rep. It should take under 30 seconds.
4. Export a backup to iCloud Drive and import it again.
5. Reopen the app in airplane mode.

### Phase 2 — The full curriculum
- **Database:** DB v2 migration, with an upgrade test.
- **Month 3–6 drills:**
  - **Table Topics:** pick a structure in 10 seconds (PREP; What, So what, Now what; Past, Present, Future), answer for 60–90 seconds with green, yellow and red lights, with optional front-camera video. Shows fillers and words per minute when a transcript exists.
  - **Rewatch and count:** play back a recording and count fillers and lost-thread moments.
  - **Story practice:** tell a story against a 2-minute target, then retell it 20% shorter.
  - **Homework for Life:** one line a night, which you can promote to the Story Bank.
  - **Humor reps:** 3 observations, then exaggerate one of them 3 ways; a banter move of the day; spotting the technique in a stand-up clip.
  - **Presence and a deeper question of the day.**
  - **Invite rehearsal:** a specific, low-stakes invite, plus a follow-up text within 2 days.
  - A daily wildcard drill.
- **Curriculum:** Weeks 9–26, the milestone gate (repeat a week), and the Week 13 and Week 26 retests, which reuse the baseline flow.
- **Screens:**
  - **Story Bank:** 10 categories, a story-spine helper, and a "Ready" badge after 2 live tellings.
  - **People:** the full screen, with hooks and follow-ups.
  - **Pre-game:** 1 minute of box breathing, a 60-second talk, 3 cheat cards and one skill to try, then a prompt to debrief afterwards.
  - **Debrief:** 3 questions, then a "stop replaying" card.
  - **Weekly review:** an auto-summary, 2 reflections, picking 2–3 reps for next week, checking off the milestone, a backup nudge, and calendar export.
- **Learn tab:**
  - 26 micro-lessons.
  - Book of the month: key ideas, progress, Libby and buy links, audiobook-friendly.
  - Resource library with filters, status and notes.
  - Leitner flashcards and research cards with sources.
  - Local groups: editable, visited/joined status, add to calendar, and "last checked Dec 2026".
  - Apps & programs:
    - 10+ Claude practice cards.
    - A Toastmasters tracker: club, Pathways, Table Topics count and roles.
    - Yoodli link and stats form, plus an improv log.
    - Meetup and Eventbrite searches near Richardson and Dallas.
    - Focusmate, plus podcasts and videos you can mark as listened or watched.
- **`.ics` reminders with alarms:** the daily drill, the Sunday review and group nights, using the delivery method proven in Phase 0.
- **Link check:** `npm run links`, with failures flagged in PROGRESS.md.

**On your phone:**
1. Do a Table Topics round with the timing lights.
2. Add the daily-drill event to Apple Calendar and check that its alert fires.
3. Do a Sunday review.
4. Run a pre-game, then a debrief.

### Phase 3 — Progress and polish
- **Charts** (Chart.js, loaded only on Progress):
  - Conversations per week and longest conversation.
  - Average nerves before reps.
  - Fillers per minute and lost-thread moments in 60-second talks.
  - Stories banked and people known by name.
- **Progress screens:** a streak heatmap, milestones by month, and Baseline vs Week 13 vs Week 26 (ratings, numbers and recordings side by side). Plus the therapist card.
- **Gamification:**
  - Levels.
  - Badges: first hello, first 5-minute conversation, Ice Breaker, Story Bank 10, improv grad, first invite, first hangout hosted.
  - A weekly "boss rep" from your next rung.
  - Celebrations that respect reduced motion.
- **Extra trainers:**
  - Conversation simulator with 20+ branching scenarios of 5–8 turns and feedback on each reply.
  - Listening drill: speech synthesis reads a passage, with the text available as an alternative.
  - Names trainer built from your People list.
  - Career track: a 30/60/90-second pitch builder, tech-meetup openers, informational-interview questions and interview small talk, all using the Table Topics timer.
- **Quality passes:**
  - Accessibility: VoiceOver labels, visible focus, WCAG AA contrast, text size and reduced motion.
  - Performance: Today opens in about a second on your iPhone.
  - Lighthouse accessibility and best practices at 90 or above.
- **Database:** DB v3.

**On your phone:**
1. Walk through Today with VoiceOver.
2. Look at Progress after a week of data.
3. Play one simulator scenario.

### Phase 4 — Optional AI coach (off by default)
- **Before building:** re-check Anthropic's docs for current model names, the browser-access header and streaming.
- **Settings:**
  - Paste your own key. It's stored only in `secrets`, excluded from backups and clearable in one tap.
  - Pick the model: `claude-sonnet-5-5` by default, or the cheaper `claude-haiku-5-5`.
  - The CSP then allows `connect-src https://api.anthropic.com`.
- **Modes:** roleplay partner, feedback on a transcript, story doctor, banter sparring, a Table Topics generator, and weekly insights from your logs.
- **How it behaves:**
  - The coach rules go in the system prompt: warm, short, specific; always points back to real reps; no therapy advice.
  - A preview shows exactly what will be sent before anything goes out.
  - Replies stream in, and the coach turns off cleanly when you're offline.
- **Tests:** unit tests with a mocked network.

**Definition of done for v1 (Phases 0–3):** exactly as in your prompt, tracked as a checklist in PROGRESS.md.

## 11. Testing and quality gates
- **Unit tests** (Vitest, fake-indexeddb, Testing Library): streak, week number, ladder clearing, XP, milestones, rotation, Today's cards, export/import round trips, DB migrations, `.ics` output and content validation.
- **End-to-end tests** (Playwright):
  - WebKit with the `iPhone 16` profile: onboarding, a drill (with a fake clock and a mocked recorder), logging a rep and a backup round trip.
  - Chromium at iPhone size: offline reload.
  - A layout smoke test with the `iPad Pro 11` profile.
- **`npm run check`** runs typecheck (`tsc -b`) → Oxlint → unit tests → build → `verify-pwa` → `npm audit --omit=dev --audit-level=high`. The audit prints its full report, and only high or critical issues in shipped packages block a deploy.
- **CI** runs the same checks plus the end-to-end tests, and deploys only when everything passes.

## 12. Deployment, security and privacy
- **Hosting:**
  - GitHub Pages through Actions, with `permissions` kept to the minimum and every action pinned to a commit SHA: checkout v7, setup-node v7, configure-pages v6, upload-pages-artifact v5, deploy-pages v5.
  - Vite `base` is `/social-reps/`, and the manifest `id`, `scope` and `start_url` all match `/social-reps/`.
- **CSP** (production only; the dev server needs inline styles):
  - Default and scripts: `default-src 'self'; script-src 'self'; style-src 'self'`.
  - Media: `img-src 'self' data: blob:; media-src 'self' blob:`.
  - Network: `connect-src 'self'` (plus the Anthropic API in Phase 4).
  - Workers and manifest: `worker-src 'self'; manifest-src 'self'`.
  - Lockdowns: `object-src 'none'; base-uri 'self'; form-action 'self'`.
  - GitHub Pages can't send HTTP headers, and `frame-ancestors` can't be set from a meta tag, so clickjacking protection is the one gap. I'm accepting that because the app holds no server-side data.
- **No third-party code at runtime.** Fonts come from the system, the referrer policy is `no-referrer`, and external links open with `noopener noreferrer`.
- **Opt-in data sharing.** Speech-to-text (Apple's or Google's speech service) and the AI coach (Anthropic) are both opt-in, each with a plain note about where your data goes.
- **What stays out of the public repo:**
  - `PROMPT.md` contains personal and health details, so it stays on your PC (listed in `.gitignore`).
  - The committed docs describe requirements without personal details.
  - Commits use the author `afhoque99-create` and your GitHub no-reply email (`328210444+afhoque99-create@users.noreply.github.com`), set only for this repo, so your real name and email aren't published. Change it any time.
  - The code will still contain the curriculum and the Dallas-area group list, which is public information.

## 13. Risks and mitigations
| Risk | Mitigation |
|---|---|
| Data loss: eviction, deleting the icon, or Safari storage vs app storage | Request persistent storage after onboarding and show its status in Settings; weekly backup nudge; one-tap export to iCloud Drive; warning when used in a Safari tab |
| Files can't be "downloaded" in standalone mode (`.ics`, backups) | Web Share with a file first; Phase 0 tests 4 methods on your device; fallback: share to Mail or Messages, then tap to add |
| No speech recognition in Home Screen apps | Tap counters are the default; transcription is an opt-in bonus where it works |
| Mic permission asked again each launch | Ask only after a tap; one mic stream per drill; recording is always optional; verified in the Device check |
| Brand-new toolchain (TS 7, Vite 8, Vitest 5, React Router 8) | Same versions as Vite's official template, locked with a lockfile; fall back to TS 6 + ESLint 9 if a blocker appears (logged in DECISIONS.md) |
| End-to-end tests can't cover service workers or the mic in WebKit | Offline test in Chromium; mocked recorder; a real-device checklist each phase |
| About 1,500 content items, with quality and originality at stake | Schemas, a style guide and validation tests; parallel drafting; my full review |
| Your other GitHub Pages sites share this site's origin, so they could read its storage | Distinct database name; publish only trusted Pages sites on this account |
| Moving to another host later leaves data behind | Host chosen now; any future move goes through export → import |
| Group details go stale | "Last checked" banner, editable entries, link checker |
| Calendar alarms lost on import | Test on device; VALARM per RFC 5545 with an America/Chicago time zone; tell you how to confirm the alert |
| AI key exposure (Phase 4) | You bring your own key; it stays on your device, isn't backed up by default, and can be cleared in one tap; CSP limits where requests can go; set a spend limit in the Anthropic console |

## 14. Verification
- **Local:** `npm run check` and `npm run e2e` both pass. `npm run preview` serves the production build with the service worker.
- **CI:** the same gates. After each deploy I fetch the live URL and confirm it serves the new build ID and a valid manifest and `sw.js`.
- **Phone, every phase:**
  - Installs with the right name and icon and opens full-screen with correct safe areas.
  - Reopens in airplane mode.
  - Data survives a force-quit and a phone restart.
  - Plus the phase's own feature checklist in PROGRESS.md.
- **v1 sign-off:** the definition-of-done checklist from your prompt, all green.

## 15. First entries for DECISIONS.md
- TypeScript 7 + Oxlint instead of ESLint (see §3).
- Chart.js instead of Recharts.
- Content as typed TS rather than JSON.
- Recordings stored as ArrayBuffer in their own table.
- The day rolls over at 4 am.
- Weeks are 7-day blocks from your start date; the weekly review appears on Sunday and covers the last 7 days.
- Repeating a week works through `weekOffset`.
- XP is recorded from Phase 1; levels and badges appear in Phase 3.
- Table Topics video is optional, with 7-day retention.
- Backups include baseline recordings by default and exclude the API key.
- The API key lives in its own `secrets` table.
- Speech-to-text is opt-in.
- The offline end-to-end test runs in Chromium.
- The npm audit gate blocks only high or critical issues in shipped packages.
- GitHub Actions are pinned by SHA.
- The CSP ships as a meta tag.
- Commits use a repo-local identity with your GitHub no-reply email.
- `PROMPT.md` stays local.
- The `.ics` delivery method is chosen from the Device check.
- Icons come from lucide-react.

## Sources
- Apple: [Turn a website into an app in Safari on iPhone](https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios) (iOS 26–27)
- WebKit: [Features in Safari 26.0](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/) · [Features for Safari 27.0](https://webkit.org/blog/18325/webkit-features-for-safari-27-0/) · [Updates to Storage Policy](https://webkit.org/blog/14403/updates-to-storage-policy/) · [Safari 18.4 release notes](https://developer.apple.com/documentation/safari-release-notes/safari-18_4-release-notes)
- OpenPWA: [PWAs on iOS by version](https://openpwa.net/reference/platforms/ios-by-version/) · [PWAs on iOS and Safari](https://openpwa.net/reference/platforms/ios-safari/)
- WebKit bugs: [225298 speech recognition in Home Screen apps](https://bugs.webkit.org/show_bug.cgi?id=225298) · [254545 Wake Lock in web apps](https://bugs.webkit.org/show_bug.cgi?id=254545) · [215884 getUserMedia re-prompts on hash change](https://bugs.webkit.org/show_bug.cgi?id=215884) · [290847 downloads in Home Screen apps](https://bugs.webkit.org/show_bug.cgi?id=290847)
- MDN: [MediaRecorder.isTypeSupported](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder/isTypeSupported_static) · [Storage quotas and eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)
- Playwright: [Service workers (Chromium only)](https://playwright.dev/docs/service-workers)
- vite-plugin-pwa: [React prompt for update](https://vite-pwa-org.netlify.app/frameworks/react) · [Assets generator](https://vite-pwa-org.netlify.app/assets-generator/cli)
- React Router: [v8.0.0 changelog](https://github.com/remix-run/react-router/blob/main/CHANGELOG.md#v800)
- Oxc: [Oxlint type-aware linting](https://oxc.rs/docs/guide/usage/linter/type-aware)
- Anthropic browser access (third-party, to be re-verified in Phase 4): [Simon Willison on CORS support](https://simonwillison.net/2024/Aug/23/anthropic-dangerous-direct-browser-access)
