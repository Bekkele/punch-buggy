# Punch Buggy

A scorekeeping app for the car game. One person keeps score, and the app tracks game scores, yearly standings, achievements and a year-end Wrapped.

It uses a free Firebase database for sign-in, backup and live sync between phones (parts B and C).

## A. Put it on GitHub Pages (about 5 minutes)

1. Sign in at github.com and click **New repository**. Name it `punch-buggy` and make it **Public**. Free GitHub Pages needs a public repository; your scores are not stored in it.
2. On the new repository page, click **uploading an existing file**. Drag in every file from this folder (the files themselves, not the folder), then click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, then pick **main** and **/ (root)**, and click **Save**.
4. After a minute or two, your game is live at `https://YOUR-USERNAME.github.io/punch-buggy/`.

## B. Set up the free database (about 10 minutes)

1. Go to console.firebase.google.com and click **Create a project**. Any name works. You can turn Google Analytics off.
2. **Sign-in:** go to **Build → Authentication → Get started**. Choose **Google**, switch it on, pick your support email, and click **Save**.
3. Still in Authentication, go to the **Settings** tab, then **Authorized domains → Add domain**. Enter `YOUR-USERNAME.github.io`.
4. **Database:** go to **Build → Firestore Database → Create database**. Pick a location (`northamerica-northeast2` is Toronto) and start in **production mode**.
5. Open the **Rules** tab, replace everything there with the contents of `firestore.rules` from this folder, and click **Publish**. This makes sure only you can read your games.
6. Click the gear icon, then **Project settings**. Under **Your apps**, click the web icon `</>`. Register an app called "Punch Buggy". You don't need Firebase Hosting. Firebase then shows a `firebaseConfig` block; keep that page open.

## C. Connect the two

1. On GitHub, open `firebase-config.js`, click the pencil icon, and replace the placeholder values with the ones from your `firebaseConfig`. Click **Commit changes**.
2. Wait a minute, then reload the site. A **Sign in with Google** button now appears at the bottom of the Play screen.

The config values are meant to be public. The database rules from step B5 are what keep your data private.

## Households

Sign-in is required. The first time you sign in, you either start a household or join one with an invite code. Everyone in a household shares the same players, games, standings, achievements and Wrapped.

- Find your invite code at the bottom of the Play screen.
- Whoever starts a game is the scorekeeper. Other members see the score live, and can tap **Take over scoring** to move the buttons to their phone.
- When you update the app, paste the latest `firestore.rules` into Firebase (Firestore → Rules → Publish).

## On your phone

- Open the link in Safari (iPhone) or Chrome (Android) and sign in.
- Add it to your home screen. On iPhone: **Share → Add to Home Screen**. On Android: **⋮ → Add to Home screen**.
- **iPhone note:** the home-screen app keeps its own storage, separate from Safari, so sign in once more inside it.
- With no signal, the app still opens and keeps score. It syncs when you're back online.

## Files

| File | What it does |
|---|---|
| `index.html` | The whole game |
| `firebase-config.js` | Your Firebase settings (the only file you edit) |
| `firestore.rules` | Database security rules to paste into Firebase |
| `sw.js` | Lets the app open with no signal |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` | Home-screen app name and icons |
