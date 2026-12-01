---
name: react-native-screen
description: Build one mobile-first Expo Router screen for this project at a time. Use for React Native screen implementation, navigation wiring, state handling, accessibility, and verification.
---

# React Native Screen

Use this skill when implementing or changing a screen in the Diabetes Care Conversation Assistant.

## Read first

- Read `PRD.md` before implementation.
- Read `AGENTS.md` and follow its working rules.
- Inspect the existing route and reusable components before creating a new pattern.
- Implement only the current screen or requested feature.
- Do not edit `docs/` or unrelated files.

## Project requirements

- Use Expo Router routes in `src/app/`.
- Keep reusable components in `src/components/`.
- Use `Link`, `router`, or `useLocalSearchParams` from `expo-router` when navigation is needed.
- Use React Native components and installed Expo modules before proposing dependencies.
- Keep UI mobile-first and usable on iOS, Android, and web.
- Preserve the project-wide light and dark theme behavior.
- Use Expo SDK 58-compatible APIs.
- Use TypeScript and do not use `any`.

## Implementation workflow

1. Identify the screen name, purpose, user action, and next route from `PRD.md`.
2. Inspect nearby screens and shared components.
3. Build one screen at a time.
4. Add only loading, empty, validation, success, and error states required by the screen.
5. Use clear, concise, patient-friendly language.
6. Wire navigation and persistent data only when the screen's PRD milestone requires it.
7. Stop after the screen is complete so the user can test it before another feature is added.

## Forms and health data

- Treat symptoms, medication details, glucose concerns, appointment notes, and photos as sensitive health information.
- Ask for the minimum information needed for the screen.
- Clearly label inputs and distinguish optional fields.
- Never present generated questions or saved answers as medical advice.
- Keep treatment or dosing recommendations outside the MVP.
- Do not add external health services or analytics without explicit approval.

## Accessibility

- Use descriptive `accessibilityLabel` values for icon-only controls.
- Keep touch targets large enough for comfortable use.
- Preserve readable text and support system text sizing.
- Maintain sufficient contrast in light and dark modes.
- Avoid relying on color alone to communicate status.
- Keep keyboard focus and input behavior predictable.

## Testing

After changing a screen:

- Run `npx expo lint`.
- Run `npx tsc --noEmit`.
- Test the primary action and at least one validation or empty state.
- Verify navigation back and forward.
- Verify light and dark modes when theme styling changes.

Do not claim the screen is complete until the relevant checks pass or their failures are reported explicitly.
