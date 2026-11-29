<div align="center">

# ExamDuo App

React Native (Expo, TypeScript) implementation of the ExamDuo App Developer Intern recruitment task.

[![Download APK](https://img.shields.io/badge/Download-APK-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://github.com/aakash-lol/examduo-app/releases/download/v1.0.0/examduo.apk)
[![Release](https://img.shields.io/badge/Release-v1.0.0-3F95DB?style=for-the-badge)](https://github.com/aakash-lol/examduo-app/releases/tag/v1.0.0)

</div>

## Install the app

1. On an Android phone, open the [APK link](https://github.com/aakash-lol/examduo-app/releases/download/v1.0.0/examduo.apk) (or the [release page](https://github.com/aakash-lol/examduo-app/releases/tag/v1.0.0)).
2. Download `examduo.apk` and open it. If Android asks, allow installs from this source.
3. Launch **ExamDuo**.

<!--
## Screenshots

| Home | Enroll WebView | Wi-Fi pop-up |
| --- | --- | --- |
| ![Home](screenshots/home.png) | ![WebView](screenshots/webview.png) | ![Wi-Fi](screenshots/wifi.png) |
-->

## Task checklist

| Requirement | Status | Implementation |
| --- | --- | --- |
| Home tab matching the Figma design | Done | `src/screens/HomeScreen.tsx` with hard-coded course data and placeholder tabs |
| Enroll opens the page in a WebView with a way back | Done | `src/screens/WebViewScreen.tsx` loads `https://examduo.ai/cat/practice` in the app |
| Wi-Fi on/off pop-up | Done | `src/hooks/useWifiAlert.ts` built on NetInfo |
| APK | Done | Built with EAS, attached to the [v1.0.0 release](https://github.com/aakash-lol/examduo-app/releases/tag/v1.0.0) |

## Features

**Home tab**
- Header with greeting, cart and notification icons
- Search bar and promotional banner
- "Recommended for you" filter chips and course cards
- "Our selections" card with exam toggle, year chips and topper strip
- Bottom tab bar, with placeholder screens for the other four tabs

**Enroll**
- Every Enroll button (banner and course cards) opens the practice page inside the app
- The on-screen Back button and the Android hardware back button return to the Home tab

**Wi-Fi pop-up**
- Shows "Connected to Wi-Fi Network" or "Not Connected to Wi-Fi Network" when Wi-Fi is turned on or off
- Ignores the first reading at launch, so the alert only fires on a real change

## Tech stack

| Area | Library |
| --- | --- |
| Framework | Expo, React Native, TypeScript |
| In-app browser | `react-native-webview` |
| Connectivity | `@react-native-community/netinfo` |
| UI | `expo-linear-gradient`, `@expo-google-fonts/nunito`, `@expo/vector-icons` |

## Run locally

```bash
npm install
npm start
```

Scan the QR code with Expo Go, or open it on an Android device or emulator:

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

## Design decisions

- **Simple navigation.** There is one real screen plus a WebView, so `App.tsx` switches between them with state instead of adding a navigation library.
- **Central theme.** Colors and fonts live in `src/theme.ts`, so the UI can be restyled in one place.
- **Data separate from UI.** Course, filter and topper data live in `src/data/courses.ts`.

## About me

**Aakash Tutlani**: B.Tech Computer Science student at Maharaja Agrasen Institute of Technology, Delhi (2024-2028, CGPA 9.2/10), working as a Software Developer at Hillborn AI Technologies.

I build and ship mobile and web products with Flutter, Swift, React, Node.js and Go. Apps I've shipped:

- **D360** (Flutter, Go), a workforce management platform with live apps: [website](https://d360manpower.com/), Play Store ([customer](https://play.google.com/store/apps/details?id=com.customer.d360), [captain](https://play.google.com/store/apps/details?id=com.captain.d360)), App Store ([Bouncers](https://apps.apple.com/in/app/d360-bouncers/id6760615351), [Captains](https://apps.apple.com/in/app/d360-captains/id6760615413))
- **PlayYoga**: [playoga.co.in](https://www.playoga.co.in/)
- **YesBroker**: [yesbroker.online](https://yesbroker.online/)

[Portfolio](https://www.aakashtutlani.me/) · [GitHub](https://github.com/aakash-lol)