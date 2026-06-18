# Blow Up — React Native (Expo) Front-End

A faithful front-end recreation of the **Blow Up** mobile app (an AI tool for
creators that generates content ideas, writes viral video scripts, analyzes
videos & profiles for virality, and reposts content across social platforms).

Everything in this project runs **100% locally** — there is **no Claude API and
no paid external API**. All "AI" features are powered by realistic local mock
services that mimic asynchronous network calls, so the UI behaves exactly like a
production app. The TikTok integration (login + share) is a clean, documented
**mock layer** designed to be swapped for the real TikTok API later without
touching any screen code.

---

## 1. What's inside

| Feature (from the original app)                | Where it lives                                  |
| ---------------------------------------------- | ----------------------------------------------- |
| Onboarding carousel (3 slides)                 | `src/screens/OnboardingScreen.js`               |
| Login with TikTok / Continue as guest          | `src/screens/LoginScreen.js`                    |
| **Generate content ideas for your niche**      | `src/screens/ContentIdeasScreen.js`             |
| Video idea detail + **auto-create script**     | `src/screens/VideoIdeaDetailScreen.js`          |
| **Analyze videos for virality insights**       | `src/screens/AnalysisScreen.js`                 |
| Saved videos library                           | `src/screens/MyVideosScreen.js`                 |
| **Auto-repost across YouTube/TikTok/IG/FB**    | `src/screens/RepostScreen.js`                   |
| Profile + connected platforms                  | `src/screens/ProfileScreen.js`                  |
| **Analyze your profile** (strengths/growth)    | `src/screens/ProfileAnalysisScreen.js`          |
| Mock "AI" engine (ideas/scripts/analysis)      | `src/services/aiService.js`                     |
| **TikTok login** (mock + real skeleton)        | `src/services/tiktokAuth.js`                     |
| **TikTok / multi-platform share** (mock)       | `src/services/tiktokShare.js`                    |

The seed content (including "The Disgusting Secret of the Mongols" idea, its
generated script, and the matching AI analysis) is reproduced from the
screenshots so the app looks identical out of the box.

---

## 2. Folder structure

```
BlowUpApp/
├── App.js                  # Providers (Auth, Content) + root navigator
├── index.js                # Expo entry point
├── app.json                # Expo config (dark theme, android package, scheme)
├── babel.config.js
├── package.json
├── assets/                 # App icon + splash (placeholder brand art)
└── src/
    ├── theme/              # colors, typography, layout tokens
    ├── data/              # seed ideas, scripts, analyses, platforms
    ├── services/          # aiService (mock AI), tiktokAuth, tiktokShare
    ├── context/           # AuthContext, ContentContext (+ AsyncStorage)
    ├── components/        # reusable UI (GradientText, Card, buttons, etc.)
    ├── screens/           # all screens
    └── navigation/        # RootNavigator (stack) + MainTabs (bottom tabs)
```

---

## 3. Prerequisites

Install these once on your machine:

1. **Node.js 18 LTS or newer** — <https://nodejs.org>
   Verify: `node -v`
2. **Android Studio** — <https://developer.android.com/studio>
   During setup, make sure these are installed via **Android Studio → Settings →
   Languages & Frameworks → Android SDK**:
   - *Android SDK Platform* (API 34 or newer)
   - *Android SDK Build-Tools*
   - *Android Emulator*
   - *Android SDK Platform-Tools*

You do **not** need a paid Apple/Google developer account, and you do **not**
need the Expo CLI installed globally — we use `npx`.

---

## 4. Create an Android emulator (AVD)

1. Open **Android Studio**.
2. Go to **More Actions → Virtual Device Manager** (or **Tools → Device
   Manager**).
3. Click **Create Device**, pick e.g. **Pixel 7**, click **Next**.
4. Choose a system image (e.g. **API 34 / UpsideDownCake**); download it if
   prompted, then **Next → Finish**.
5. Press the **▶ (Play)** button next to your new device to boot the emulator.
   Leave it running.

> Tip: a booted emulator is just an Android device as far as Expo is concerned.

---

## 5. Install dependencies

Open a terminal **inside the `BlowUpApp/` folder** and run:

```bash
npm install
```

Then align every native package to the exact versions your installed Expo SDK
expects (this prevents version-mismatch warnings/crashes):

```bash
npx expo install --fix
```

> `expo install --fix` is the recommended way to get compatible versions of
> `react-native-screens`, `react-native-safe-area-context`,
> `expo-linear-gradient`, `@react-native-async-storage/async-storage`,
> `@react-native-masked-view/masked-view`, and the navigation packages. If it
> reports nothing to change, you're already good.

---

## 6. Run the app on the emulator

With the emulator already running (Step 4), start the dev server:

```bash
npx expo start
```

Then **press `a`** in the terminal — Expo will install **Expo Go** on the
emulator (first run only) and open the app automatically.

That's it. The app should launch into the onboarding carousel.

### If pressing `a` doesn't find the emulator
- Make sure the emulator is **fully booted** to the home screen first.
- Confirm `adb` sees it: `adb devices` should list one `emulator-5554  device`.
  (`adb` lives in `~/Library/Android/sdk/platform-tools` on macOS or
  `%LOCALAPPDATA%\Android\Sdk\platform-tools` on Windows; add it to your PATH if
  the command isn't found.)
- As a fallback, run directly: `npx expo start --android`.

---

## 7. How to use / demo the app

1. **Onboarding** → swipe through the 3 slides → **Get Started**.
2. **Login** → tap **Continue with TikTok** (mock sign-in, ~1s) or **Continue as
   guest**.
3. **Ideas tab** (center) → browse AI-generated ideas. Tap the **＋** button to
   "generate" more (mock, with a spinner). Tap any idea to open it.
4. **Video Idea detail** → tap **Generate Script** to produce a script with the
   *AI Generated* badge. From here you can **Analyze** or **Repost**.
5. **Analysis** → see a virality **score**, Summary, Key Strengths (✓) and Areas
   to Improve (⚠), exactly like the original.
6. **Repost tab** → pick a saved video and toggle target platforms
   (TikTok/YouTube/Instagram/Facebook), then run the simulated repost.
7. **Profile tab** → run **Analyze my profile**, connect/disconnect platforms,
   sign out.

State (auth, onboarding-complete, saved videos) persists across restarts via
AsyncStorage.

---

## 8. Swapping in the **real TikTok API** later

The whole TikTok integration is isolated in two files. Replace the mock bodies
with real calls and **no screen code needs to change** — they already consume
these functions.

### Login — `src/services/tiktokAuth.js`
The file contains a ready-to-uncomment `expo-auth-session` skeleton for TikTok's
OAuth (Login Kit). You'll need:
- A TikTok developer app + **client key / client secret**
  (<https://developers.tiktok.com>).
- The `expo-auth-session` package: `npx expo install expo-auth-session`.
- Your redirect URI registered with TikTok (the app's `scheme` is already set to
  `blowup` in `app.json`).

`loginWithTikTok()` must return the same shape the mock returns:
```js
{ provider: 'tiktok', accessToken, user: { id, displayName, username, avatarUrl, followerCount, niche } }
```

### Share — `src/services/tiktokShare.js`
- `openTikTokApp()` already deep-links into the installed TikTok app via
  `Linking`.
- For programmatic posting, wire `shareToPlatform()` to TikTok's **Content
  Posting API** (requires approved scopes). The function signature and return
  shape are documented inline so the `RepostScreen` keeps working unchanged.

---

## 9. Run on a physical device (optional)

Install **Expo Go** from the Play Store / App Store, run `npx expo start`, and
scan the QR code. (TikTok deep-linking actually works best on a real device with
the TikTok app installed.)

---

## 10. Notes & troubleshooting

- **App icon / splash** in `assets/` are simple branded placeholders matching the
  app's purple→magenta identity. Swap in final art anytime (keep the filenames or
  update `app.json`).
- **Metro cache issues** after editing config: `npx expo start -c` to clear.
- **"Unable to resolve module"**: re-run `npm install`, then `npx expo start -c`.
- This is a **front-end only** project: there's no backend, database, or paid
  service. The mock services in `src/services/` are the single seam where a real
  backend/AI/TikTok integration plugs in.
```
