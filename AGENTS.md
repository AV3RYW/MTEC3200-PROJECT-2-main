# AGENTS.md

Instructions the AI follows for every task in this project.

## Project overview

Diabetes Care Conversation Assistant is an Expo/React Native mobile app that helps adults with diabetes prepare for endocrinology appointments, remember relevant context, generate discussion questions, and save provider recommendations and follow-up tasks.

Read `PRD.md` before starting any task. Use `docs/` for research and wireframe context, but do not edit files in `docs/`.

## Tech stack

**Native app**

- Expo SDK 58
- React Native 0.88.1
- React 19.3.0
- React DOM 19.3.0
- Expo Router 6.0.32 with typed routes
- React Compiler enabled
- Expo Go-compatible native APIs
- TypeScript 6.0.3

**Expo modules currently installed**

- `@expo/ui`
- `expo-constants`
- `expo-device`
- `expo-font`
- `expo-glass-effect`
- `expo-image`
- `expo-linking`
- `expo-splash-screen`
- `expo-status-bar`
- `expo-symbols`
- `expo-system-ui`
- `expo-web-browser`
- `react-native-gesture-handler`
- `react-native-reanimated`
- `react-native-safe-area-context`
- `react-native-screens`
- `react-native-web`
- `react-native-worklets`

**Development dependencies**

- `@types/react`
- `typescript`

Firebase Authentication and Firestore are specified in `PRD.md`, but they are not currently installed. Do not add them or any other dependency without asking first.

## Commands

- **Run the app:** `npx expo start`
- **Run Android:** `npx expo start --android`
- **Run iOS:** `npx expo start --ios`
- **Run web:** `npx expo start --web`
- **Lint:** `npx expo lint`
- **Typecheck:** `npx tsc --noEmit`
- **Fix Expo dependency versions:** `npx expo install --fix`
- **Install an Expo package:** `npx expo install <package>`
- **Reset starter project:** `node ./scripts/reset-project.js`
- **Expo doctor:** `npx expo-doctor`

Use `bunx` instead of `npx` only when `bun.lock` is present.

## Project structure

- `PRD.md`: product requirements, scope, screens, data, and success criteria
- `docs/`: research, MVP notes, synthesis, competitive analysis, and wireframes; do not edit
- `src/app/`: Expo Router screens and `_layout.tsx` navigation
- `src/components/`: reusable UI components
- `src/constants/`: app constants and theme values
- `src/hooks/`: reusable React hooks
- `src/global.css`: global styles
- `assets/`: icons and images
- `scripts/`: project maintenance scripts

## Working rules

- Read `PRD.md` before starting a task.
- Work on one screen or feature at a time.
- Stop after each step so the user can test before continuing.
- Explain every change in plain language, including which files changed and why.
- Ask before adding a dependency or changing a dependency manifest.
- Do not change files unrelated to the current task.
- Do not add features that are not in `PRD.md`.
- Keep the implementation simple and use the clearest existing pattern.
- Never put API keys or passwords in source code. Use environment variables and keep secrets out of version control.
- After every code change, add a dated entry to `PROGRESS.md` describing what changed.
- When requirements are ambiguous, stop and ask before choosing a behavior that significantly affects scope or UX.
- Preserve the existing Expo starter behavior until the current feature deliberately replaces it.

## Project skills

- Use `.github/skills/react-native-screen/SKILL.md` when implementing or changing an Expo Router screen.

## Native app rules

- Use Expo Router for all navigation. Route files belong in `src/app/`; reusable code belongs outside route files.
- Prefer Expo modules and libraries already installed.
- Use only libraries that work in Expo Go unless the app is moved to a development build.
- Do not create or hand-edit `ios/` or `android/` directories; configure native behavior through `app.json` or approved config plugins.
- Do not add custom native code or features requiring paid developer accounts.
- Design mobile-first and verify iOS, Android, and web behavior when applicable.
- Use current SDK 58 APIs; breaking changes may remove APIs that older Expo examples describe.
- Preserve portrait orientation and the app's existing automatic light/dark interface setting.
- Use React Native and Expo components before adding a component library.
- Use `Link`, `router`, and `useLocalSearchParams` from `expo-router` for routing.
- Keep route components in a screen-sized scope and extract reusable UI into `src/components/`.

## Code style

- Use clear, descriptive names for files, functions, components, types, and data fields.
- Use TypeScript and appropriate types instead of `any`.
- Reuse existing theme, hook, and component patterns before introducing new ones.
- Add short comments only where logic is not self-explanatory.
- Keep UI text concise and patient-friendly.
- Handle loading, empty, validation, save-success, and save-error states.
- Include accessible labels and meaningful text alternatives for controls and images.
- Use dependency-aware, targeted linting and typechecking after code changes.

## Health data and privacy

- Treat logs, symptoms, appointments, questions, medications, and photos as sensitive health information.
- Do not send health data to external services unless the user explicitly consents and the feature is in scope.
- Do not generate medical dosing or treatment recommendations.
- Present generated questions as prompts for discussion with a healthcare professional.
- Keep the app's disclaimer visible and state that it does not replace medical advice.
- Avoid collecting diabetes type or other profile details unless they are necessary for a user-facing MVP flow.

## Out of scope

- AI chatbot
- Continuous glucose monitor integration
- Electronic health record integration
- Medication reminders
- Provider messaging
- Predictive analytics
- Community support features
- Voice assistant functionality
- Medical dosing or treatment recommendations
