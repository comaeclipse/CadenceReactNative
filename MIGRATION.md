# Migration: Next.js to Expo React Native

This project was converted from a Next.js mobile-first web app to an Expo React Native app while preserving the original mobile layout and visual design.

## Summary of Changes
- Replaced Next.js app with Expo + Expo Router structure.
- Ported the mobile shell/header/bottom navigation into `components/MobileLayout.tsx` using React Native primitives and NativeWind utility classes.
- Recreated the Home screen in `app/index.tsx`, including:
  - Quick stats cards (3-up layout)
  - Gradient “Log Incident” panel (using `expo-linear-gradient`)
  - Incident list cards with matching spacing/typography/colors
- Stubbed additional screens (Calendar, Reports, Settings) to preserve navigation.
- Removed web/Next/Capacitor-specific files and folders (`src/`, `public/`, `ios/`, `next.config.ts`, `capacitor.config.ts`, etc.).
- Added Expo configuration (`app.json`), Metro/Babel configs, Tailwind/NativeWind setup, and TypeScript config.

## Tech Stack (New)
- Expo SDK 54
- React Native 0.81.x
- Expo Router 6
- NativeWind + Tailwind CSS
- lucide-react-native (icons)

## Run Instructions
```
npm install
npx expo start
```
Scan the QR with Expo Go (SDK 54). Shortcuts: `a` (Android), `i` (iOS), `w` (web).

## Future Work
- Port remaining screens (Calendar, Reports, Settings, Timeline, Log, etc.) to RN.
- Replace Dexie/IndexedDB with AsyncStorage/SQLite and adapt data access accordingly.
- Optional: Add custom fonts (e.g., Geist) for exact typography parity.

