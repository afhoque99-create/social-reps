# Progress

## Phase 0: setup and install proof (Dec 2, 2026)

**Shipped**

- The app shell: five tabs (a side rail on iPad), the Settings gear, light and dark mode, an in-app
  text size option, safe areas, and a strict Content Security Policy.
- An install guide that appears when the app is opened in a Safari tab on iPhone or iPad.
- Offline support. A service worker precaches the whole app, and an **Update available** toast
  offers new versions.
- Icons, a maskable icon, a 180 px Apple touch icon, and light/dark splash screens.
- The **Device check** (⚙ → Device check), which tests recording, storage, sharing and calendar
  files on your actual phone.
- Tests and deployment:
  - 29 unit tests and 6 end-to-end tests: WebKit with the iPhone 16 and iPad Pro 11 profiles, and
    an offline reload in Chromium.
  - A PWA verification script.
  - A GitHub Actions pipeline that deploys to GitHub Pages only when every check passes.

**Try on your phone** (about 10 minutes)

1. In **Safari**, open https://afhoque99-create.github.io/social-reps/. The install guide should
   appear.
2. Tap **•••** → **Share** → **Add to Home Screen**. Keep **Open as Web App** on, then tap **Add**.
3. Open **Social Reps** from the Home Screen. Check that:
   - It opens full-screen, with the name "Social Reps" and the green chat icon.
   - Nothing hides under the Dynamic Island or the home bar.
4. Turn on airplane mode, close the app (swipe up) and reopen it. It should still load. Turn
   airplane mode off.
5. Go to ⚙ → **Device check** and work through each section. One calendar method may strand the
   app: if so, swipe it closed and reopen it. Your answers are saved.
6. Tap **Copy report**, then paste the report into Claude Code.

The report decides how Phase 1 handles recording, backups and calendar files.

**Notes**

- Appendix B links, checked during planning:
  - The Dallas Comedy Club class page returns 404; the main class site works and replaces it.
  - The Stomping Ground and Stewpot pages list past dates.
  - The Harvard DASH link has moved.
  - The full check runs in Phase 2.
- 4 moderate npm advisories affect build tools only and ship nothing to the phone (DECISIONS.md #15).

## Phase 1: the daily loop (Dec 3, 2026)

**Shipped**

- **Setup on first launch:**
  - Your name, start date, drill time and sharp hours.
  - Three "how it works" cards.
  - The Week 1 baseline: six ratings, two numbers, and three timed talks (about you, a story,
    a random topic) with optional recording and Ah-Counter tap counts.
  - Your weekly group, and a request to protect your data.
- **Today:**
  - Week, month, the week's focus and a milestone bar.
  - A never-miss-twice streak and XP.
  - At most three cards:
    - Today's drill, with Swap.
    - Today's real-world rep: your ladder rung, or a guest visit to your group in Weeks 1–3.
    - One reminder: finish the baseline, the milestone check, or a backup.
  - "Rough day? Do the minimum" keeps the streak alive.
- **Six Month 1–2 drills,** each with a wall-clock timer (accurate even if the app goes to the
  background), the screen kept on, and a 10-second log:
  - 60-second talk.
  - Micro-rep rehearsal: hello, comment + question, names and exits.
  - Thread spotting, with read-aloud.
  - Follow-up builder, with FORD rounds.
  - Podcast thread spotting.
  - Claude small-talk rehearsal: copy the prompt, open Claude, 5-minute timer.
- **Log a rep** in a few taps:
  - Type, length, nerves before and after, an auto-suggested rung, and optional where, who,
    skills and extras.
  - Saving shows XP, celebrates cleared rungs and sometimes a research card.
  - Mistakes can be deleted from Log.
- **The exposure ladder:** 14 rungs with attempts and average nerves, automatic and manual
  clearing, and your own rungs.
- **Nine cheat-sheet decks** as big swipe cards.
- **Settings:**
  - Profile and schedule.
  - **Data and recordings:** storage and protection, back up to iCloud Drive through the share
    sheet, restore with a preview first, recording retention, and play, keep or delete any
    recording.
- **Content:**
  - 319 talk topics, 65 thread-spotting monologues, 172 follow-up questions and 91 follow-up
    statements, 116 openers, 40 name scenarios and 54 exits, each bank checked by tests and
    reviewed line by line.
  - Weeks 1–8, the six month plans, the ladder, cheat sheets, research cards and Claude prompts.
- **Tests:** 106 unit tests and 11 end-to-end tests:
  - Setup, a timed drill, logging a rep and a backup round trip on the iPhone profile.
  - The iPad layout.
  - An offline reload.

**Try on your phone** (about 20 minutes)

1. Open Social Reps from the Home Screen. When **Update available** appears, tap **Reload**.
   Setup starts fresh; the Device check was the only data before.
2. Do setup, including the three baseline talks. Allow the microphone when asked, and tap the
   counters as you talk.
3. Do today's 60-second talk with **Record this talk** on, then listen back.
4. After a real conversation, time yourself logging it. Aim for under 30 seconds.
5. ⚙ → **Data and recordings** → **Back up now** → **Save backup** → **Save to Files** →
   iCloud Drive. Then **Choose backup file**, pick it, and look at the preview. You don't need to
   restore.
6. Turn on airplane mode, close the app and reopen it. Today and the drills should work.

**Notes**

- The Device check report had the automatic checks only. Its interactive parts (recording,
  sharing files, the five calendar methods) are still worth a run before Phase 2: the calendar
  results decide how reminders reach Apple Calendar.
- The service worker now takes control on the first launch, so the first session already works
  offline (DECISIONS.md #33).

## Definition of done for v1 (Phases 0–3)

- [ ] Installs from Safari with the right name and icon, opens full-screen and respects the Dynamic
      Island and home bar.
- [ ] Works fully offline after the first load; data survives closing the app and restarting the
      phone.
- [ ] The whole 26-week curriculum, ladder, Story Bank, cheat sheets, Learn tab and local groups are
      in the app.
- [ ] Logging a rep takes under 30 seconds, and Today opens in about a second on the iPhone.
- [ ] All tests pass, and PROGRESS.md says what to try first.
