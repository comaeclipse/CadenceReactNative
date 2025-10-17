# Cadence (Expo React Native)

Cadence is now a React Native app powered by Expo, migrated from a Next.js web app while preserving the iOS-style mobile layout and design.

## Prerequisites
- Node.js 18 or 20
- Expo Go app (iOS/Android) for device testing
- Optional: Xcode (iOS simulator) or Android Studio (emulator)

## Install & Run
```
npm install
npx expo start
```
- Scan the QR in the terminal/Dev Tools with Expo Go.
- Shortcuts: `a` Android emulator, `i` iOS simulator (macOS), `w` web.

This project targets Expo SDK 54 to match current Expo Go.

## Project Structure
- `app/` — Screens via Expo Router
- `components/` — Shared UI components
- `index.js` — Router entry
- `app.json` — Expo config
- `tailwind.config.js`, `app.css` — NativeWind/Tailwind setup
- `babel.config.js`, `metro.config.js` — Build configs

## Notes
- Layout, colors, and visual design match the original mobile UI.
- Calendar, Reports, and Settings have stub screens ready for full porting.

## Scripts
- `npm start` — Start Metro bundler
- `npm run android` — Build & run on Android
- `npm run ios` — Build & run on iOS (macOS)
- `npm run web` — Web preview (dev only)
