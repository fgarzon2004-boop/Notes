# Notes App (Expo / React Native)

A simple notes app with login, profile setup, and a delete history — built for a school project.

- Log in / sign up, with a Show/Hide toggle on the password field (accounts saved on-device only — good enough for a demo, not real security)
- **Set up profile** screen right after signing up: pick a display name and an avatar color, editable later by tapping your avatar
- Add, edit, delete notes, with search
- Each note shows its **created date**, and an **edited date** if it's been changed since
- **Delete history** ("History" link in the notes header): deleted notes go here first, where you can restore them or delete them permanently, plus an "Empty" button to clear everything at once
- Notes, trash, and profile are all saved per-account using AsyncStorage, so they persist between app restarts

## Files
- `App.js` — owns navigation and all shared state (notes, trash, profile) and switches between screens
- `LoginScreen.js` — sign up / log in form, with show/hide password
- `ProfileSetupScreen.js` — display name + avatar color picker, shown after signup and reachable again by tapping the avatar
- `NotesScreen.js` — the notes list, search bar, add/edit modal, and header with profile + history links
- `TrashScreen.js` — deleted notes with restore / delete forever / empty trash
- `app.json` — Expo app config (name, icon background, Android package name)
- `package.json` — dependencies

This project targets **Expo SDK 54**, which requires:
- **Node.js 20 or newer** (SDK 54 will not work on Node 18)
- The latest **Expo Go** app from the App Store / Google Play (older Expo Go versions can't open SDK 54 projects)

## 1. Run it in Expo Go (fastest way to test)

1. Install [Node.js](https://nodejs.org) (version 20+) if you don't have it.
2. Install the Expo Go app on your phone (App Store / Google Play).
3. In this project folder, run:
   ```
   npm install
   npx expo start
   ```
4. Scan the QR code that appears with the Expo Go app (Android: scan directly in Expo Go; iPhone: scan with the Camera app).

Your app will open right on your phone — no build needed for this step.

## 2. Build a real APK file

This step needs an Expo (EAS) account, which is free.

1. Install the EAS CLI:
   ```
   npm install -g eas-cli
   ```
2. Log in (creates a free account if you don't have one):
   ```
   eas login
   ```
3. Set up the project for building:
   ```
   eas build:configure
   ```
   Choose Android when asked.
4. Build an APK (not the default AAB, since APK is easier to install directly on a phone):
   ```
   eas build -p android --profile preview
   ```
   If it asks about a build profile, add this to `eas.json` (created automatically) under `"preview"`:
   ```json
   "preview": {
     "android": {
       "buildType": "apk"
     }
   }
   ```
5. The command uploads your project to Expo's build servers and gives you a link when it's done (usually 10–15 minutes). Download the `.apk` from that link.
6. Transfer the APK to an Android phone and open it to install (you may need to allow "install from unknown sources" in Android settings).

That's it — steps 1–4 all run from your own computer's terminal; I can't run them from here since building an APK needs Expo's cloud build servers and a linked account.
