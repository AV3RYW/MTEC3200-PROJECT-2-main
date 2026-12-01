# Diabetes Care Conversation Assistant

Diabetes Care Conversation Assistant is a mobile app that helps adults with diabetes prepare for endocrinology appointments, capture relevant context, ask useful questions, and retain provider recommendations and follow-up tasks.

For the complete MVP scope, screens, success criteria, and milestones, see [PRD.md](./PRD.md).

## Problem

People with diabetes often forget specific symptoms, glucose patterns, decisions, life events, and questions by the time of a healthcare appointment. They may feel interrogated when providers ask why readings were inconsistent or what happened on a particular day several weeks or months earlier.

Managing diabetes also adds continuous attention to meals, activity, medication, symptoms, stress, and glucose information. This mental burden can contribute to burnout and make it difficult to explain the context behind diabetes data in a productive conversation.

## Solution

The app provides a guided way to:

- Create and prepare for an upcoming appointment.
- Record concerns, symptoms, medication or insulin issues, lifestyle challenges, and personal goals.
- Generate a concise appointment summary and discussion questions.
- Log daily context such as meals, activity, stress, symptoms, and optional photos.
- Review saved entries through a calendar and log history.
- Record provider recommendations and follow-up tasks after a visit.

Generated questions are discussion prompts for the healthcare team, not medical advice or autonomous treatment recommendations.

## Platform

This MVP is a native mobile app built with Expo and React Native. The current configuration supports iOS, Android, and web from one Expo Router codebase.

The app is designed mobile-first for use on a phone between appointments and during a clinical visit. It runs with Expo Go-compatible libraries and does not require custom native code.

## Tech stack

- Expo SDK 58
- React Native 0.88.1
- React 19.3.0
- Expo Router 6.0.32 with typed routes
- TypeScript 6.0.3
- Expo UI and Expo modules
- React Native Gesture Handler, Reanimated, Worklets, Safe Area Context, and Screens

The PRD specifies Firebase Authentication and Firebase Firestore for future account and persistent-data features. They are not currently installed in this project.

## Get started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the Expo development server:

   ```bash
   npx expo start
   ```

3. Open the app using one of the options shown in the Expo terminal:

   - [Expo Go](https://expo.dev/go) on a compatible physical device
   - [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
   - [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
   - [Web browser](https://docs.expo.dev/workflow/web/)
   - A [development build](https://docs.expo.dev/develop/development-builds/introduction/) if a native feature is later added

Route files live in `src/app/`, reusable UI lives in `src/components/`, and shared constants and hooks live in `src/constants/` and `src/hooks/`.

## How to run the app

Run the app for all supported platforms:

```bash
npx expo start --tunnel
```

Run a specific platform:

```bash
npx expo start --android
npx expo start --ios
npx expo start --web
```

Use Expo-compatible package installation:

```bash
npx expo install <package>
npx expo install --fix
```

For project linting and type checking:

```bash
npx expo lint
npx tsc --noEmit
```

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
