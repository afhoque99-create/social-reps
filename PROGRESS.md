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

## Definition of done for v1 (Phases 0–3)

- [ ] Installs from Safari with the right name and icon, opens full-screen and respects the Dynamic
      Island and home bar.
- [ ] Works fully offline after the first load; data survives closing the app and restarting the
      phone.
- [ ] The whole 26-week curriculum, ladder, Story Bank, cheat sheets, Learn tab and local groups are
      in the app.
- [ ] Logging a rep takes under 30 seconds, and Today opens in about a second on the iPhone.
- [ ] All tests pass, and PROGRESS.md says what to try first.
