# ExamDuo App – React Native Assignment

React Native (Expo, TypeScript) implementation of the ExamDuo App Developer Intern recruitment task.

**APK download:** [ADD APK LINK HERE]

## Screenshots

| Home | Enroll WebView | Wi-Fi pop-up |
| --- | --- | --- |
| ![Home](screenshots/home.png) | ![WebView](screenshots/webviewscreen.png) | ![Wi-Fi](screenshots/wifi.png) |

## Features

1. **Home tab, recreated from Figma**
   - Header with greeting, cart and notification icons
   - Search bar and promotional banner
   - "Recommended for you" filter chips and course cards (hard-coded data)
   - "Our selections" card with exam toggle, year chips and topper strip
   - Bottom tab bar; the other four tabs are placeholders
2. **Enroll button**
   - Every Enroll button opens `https://examduo.ai/cat/practice` inside the app in a WebView
   - An on-screen Back button and the Android hardware back button return to the Home tab
3. **Wi-Fi pop-up**
   - Shows "Connected to Wi-Fi Network" or "Not Connected to Wi-Fi Network" whenever Wi-Fi is turned on or off
   - Built on `@react-native-community/netinfo`; ignores the initial reading so the alert only fires on a real change

## Tech stack

- Expo SDK, React Native, TypeScript
- `react-native-webview`
- `@react-native-community/netinfo`
- `expo-linear-gradient`
- `@expo-google-fonts/nunito`
- `@expo/vector-icons`

## Getting started

```bash
npm install
npm start
```

Scan the QR code with Expo Go, or run on an Android device or emulator:

```bash
npm run android
```

## Build the APK

The `preview` profile in `eas.json` produces an installable APK.

```bash
npx eas-cli@latest build --platform android --profile preview
```

## Project structure

```text
assets/                  Images and icons
src/
  components/            CourseCard, BottomTabBar
  data/                  Hard-coded courses, filters, toppers
  hooks/                 useWifiAlert (connectivity handling)
  screens/               HomeScreen, WebViewScreen, Placeholder
  theme.ts               Colors and font tokens
App.tsx                  Entry point, tab and WebView navigation
```

## Design notes

- Navigation is simple state in `App.tsx`. The app has one real screen plus a WebView, so a navigation library wasn't needed.
- Colors and fonts live in `src/theme.ts`, so the whole UI can be restyled in one place.
- Course data lives in `src/data/courses.ts`, separate from the UI.

## About me

**Aakash Tutlani**: B.Tech Computer Science student at Maharaja Agrasen Institute of Technology, Delhi (2024–2028, CGPA 9.2/10), working as a Software Developer at Hillborn AI Technologies.

I build and ship mobile and web products with Flutter, Swift, React, Node.js and Go. Apps I've shipped:

- **D360** (Flutter, Go): workforce management platform with live apps
  - [Website](https://d360manpower.com/)
  - [Play Store – Customer](https://play.google.com/store/apps/details?id=com.customer.d360) · [Play Store – Captain](https://play.google.com/store/apps/details?id=com.captain.d360)
  - [App Store – Bouncers](https://apps.apple.com/in/app/d360-bouncers/id6760615351) · [App Store – Captains](https://apps.apple.com/in/app/d360-captains/id6760615413)
- **PlayYoga**: [playoga.co.in](https://www.playoga.co.in/)
- **YesBroker**: [yesbroker.online](https://yesbroker.online/)

Portfolio: [aakashtutlani.me](https://www.aakashtutlani.me/) · GitHub: [aakash-lol](https://github.com/aakash-lol)