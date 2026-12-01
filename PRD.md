# PRD: Diabetes Care Conversation Assistant

## Summary

Diabetes Care Conversation Assistant is a mobile app that helps adults with diabetes prepare for endocrinology appointments, capture meaningful context about their diabetes management, and leave visits with clear outcomes. It turns a stressful, memory-heavy process into guided reflection, practical questions, and saved appointment notes.

## Problem

**Problem statement:**

People with diabetes struggle to remember specific symptoms, glucose patterns, decisions, life events, and questions by the time of a healthcare appointment. They may feel interrogated when providers ask why readings were inconsistent or what happened on a particular day weeks or months earlier.

**How might we:**

How might we help people with diabetes capture relevant context with less effort and use it to have more productive, less stressful conversations with their healthcare team?

## Research

- **Participants:** Four people appear in the available interview screenshots. The sample includes adults discussing personal diabetes management and some casual discussion of care-team communication. Names and locations are omitted. This is a small directional sample, not a representative study.
- **Key findings:**
  - Patients often feel overwhelmed or judged during medical appointments.
  - People cannot reliably recall specific day-to-day details weeks or months after the fact.
  - Diabetes management creates ongoing mental and administrative burden across glucose readings, medication, meals, activity, and stress.
  - Patients want to prepare questions and communicate symptoms, concerns, goals, and care challenges more clearly.
  - Existing diabetes tools emphasize glucose numbers and data aggregation but provide limited support for personal context, emotions, stress, burnout, and decision-making.
- **What surprised us:** The unmet need extends beyond remembering context: patients want data translated into understandable trends and clearer explanations of whether a pattern is caused by habits, decisions, or devices. They also want the app to support goals and education, not only prepare questions for an appointment.

Supporting files: `docs/interview-synthesis.md`, `docs/synthesis.md`, `docs/mvp.md`, `docs/comparative-analysis.md`, and the interview and wireframe images in `docs/`.

## Users

**Patient**

- **Who they are:** An adult living with Type 1 or Type 2 diabetes, including a newly diagnosed person who is learning to manage appointments and treatment discussions.
- **Goal:** Prepare for an appointment, remember important context, ask useful questions, and retain provider recommendations.
- **Context:** Uses the app on a phone between appointments and during a visit, often when tired, stressed, or managing diabetes burnout.

**Caregiver or diabetes educator**

- **Who they are:** A person who supports a patient by helping organize health information or practice appointment communication.
- **Goal:** Help the patient preserve concerns and understand the next care steps.
- **Context:** May assist outside the appointment or help review saved summaries, while the patient remains the primary app user.

## Platform

- **Platform:** Native mobile app built with Expo and React Native.
- **Why:** A phone is available in daily life and in the clinical setting, making it useful for quick context logs, guided preparation, and appointment notes. Expo Router supports cross-platform iOS, Android, and web builds from one codebase.

## Core flow

The one flow that must work from start to finish.

1. The patient opens the Home screen and chooses to start or continue appointment preparation.
2. The patient completes a guided preparation flow about concerns, symptoms, medication or dosing issues, lifestyle challenges, and goals.
3. The app generates questions and an appointment summary based on the patient's responses.
4. The patient opens the saved summary during the visit, records provider recommendations and follow-up tasks, and saves the result for later reference.

## Screens

**Home**

- **User type:** Patient
- **Purpose:** Provide a clear starting point for preparing for or reviewing an appointment.
- **Elements:** App identity, upcoming appointment status, next appointment or preparation prompt, daily log entry point, calendar or history entry point, camera entry point, and bottom navigation.
- **Main action:** Start or continue an appointment preparation.
- **Leads to:** Appointment preparation, log, calendar/history, or camera screen.

**Appointment preparation**

- **User type:** Patient
- **Purpose:** Collect concerns and convert them into discussion topics.
- **Elements:** Guided questions, answer fields, concern categories, progress state, and a review step.
- **Main action:** Complete a preparation section and continue.
- **Leads to:** Appointment summary.

**Log**

- **User type:** Patient
- **Purpose:** Capture specific daily context and concerns without requiring a full appointment preparation.
- **Elements:** Blood sugar concern, medication, insulin, meal, activity, symptom, mood or stress, free-text notes, photo attachment option, and save action.
- **Main action:** Save a log entry.
- **Leads to:** Home or calendar/history.

**Camera**

- **User type:** Patient
- **Purpose:** Attach visual context to a log entry, such as a meal or medication packaging.
- **Elements:** Camera preview, capture control, review or retake control, add to log control, and cancel.
- **Main action:** Capture or select a photo and attach it to a log entry.
- **Leads to:** Log entry or Home.

**Calendar / Log History**

- **User type:** Patient
- **Purpose:** Find and review context captured on earlier dates.
- **Elements:** Calendar month view, date selection, entries for the selected date, and links to open or edit entries.
- **Main action:** Select a date or open a saved entry.
- **Leads to:** Log detail or entry editing.

**Appointment summary**

- **User type:** Patient
- **Purpose:** Give the patient a concise, usable conversation guide for the appointment.
- **Elements:** Main concerns, generated questions, symptoms to discuss, personal goals, and appointment date.
- **Main action:** Save or open the summary during the appointment.
- **Leads to:** Visit notes or Home.

**Visit notes**

- **User type:** Patient
- **Purpose:** Preserve provider recommendations and the next steps after an appointment.
- **Elements:** Provider recommendations, medication or dosing changes, follow-up tasks, due dates, and general notes.
- **Main action:** Save the visit outcome.
- **Leads to:** Calendar/history or Home.

## Features

**Must-have (MVP):**

- User account creation and sign-in.
- Appointment creation and scheduling.
- Guided appointment preparation questionnaire.
- Concern and symptom categorization.
- Generated discussion topics and questions.
- Appointment summary.
- Notes after an appointment.
- Daily context log with text and basic diabetes-related fields.
- Optional photo attachment.
- Calendar/log history.
- Persistent storage across sessions.
- Health guidance disclaimer stating that the app does not replace medical advice.

**Nice to have, but not MVP:**

- Appointment reminders.
- User-editable question templates.
- Caregiver or diabetes educator sharing.
- Export or print of appointment summaries.
- Improved personalization and question ranking.

**Out of scope:**

- AI chatbot.
- Continuous glucose monitor integration.
- Electronic health record integration.
- Medication reminders.
- Provider messaging.
- Predictive analytics.
- Community support.
- Voice assistant functionality.
- Medical dosing or treatment recommendations.

## Data

What the app stores or sends.

- **User profile:** Account identifier, display name or preferred name, diabetes type if the user chooses to provide it, and app preferences.
- **Appointment:** Date, provider or practice label, preparation status, and linked summary.
- **Appointment preparation:** Concern categories, symptoms, medication or insulin issues, lifestyle challenges, goals, free-text answers, and completion status.
- **Generated question:** Question text, topic category, source response, and whether it is in the appointment summary.
- **Appointment summary:** Concerns, questions, symptoms, goals, and appointment date.
- **Visit note:** Provider recommendations, medication or dosing changes, follow-up tasks, due dates, and general notes.
- **Context log:** Date and time, glucose concern, medication or insulin details entered by the user, meal, activity, symptoms, stress or mood, text note, and optional photo.

## Technical requirements

- Expo SDK 58, React Native 0.88, React 19, Expo Router, and TypeScript.
- Mobile-first responsive UI that works on iOS and Android and does not require custom native code.
- Firebase Authentication for account creation and sign-in.
- Firebase Firestore for persistent appointment, summary, log, and visit data.
- Secure handling of personal health information; do not store API keys or secrets in the app or source code.
- Local loading, empty, validation, and save states for every primary flow.
- Clear confirmation when an entry is saved or when a save fails.
- Core data remains retrievable after closing and reopening the app.
- Accessibility: readable text, clear focus and touch targets, descriptive labels, and support for system text sizing.
- The app must present generated questions as prompts for discussion, not as medical advice or autonomous treatment decisions.

## Success criteria

- A person outside the team completes the core flow from creating an appointment through saving visit notes without help.
- At least 70% of test users complete an appointment preparation session.
- Test users receive at least five relevant questions or discussion topics per prepared appointment.
- At least 80% of test users report feeling more prepared before an appointment.
- At least 40% of test users return for a second appointment preparation.
- At least 70% of test users can successfully save and reopen an appointment summary or visit note.
- Testers can find a past context log entry from the calendar/history screen without help.

## Milestones

**Milestone 1: Home and navigation**

- **What gets built:** Mobile Home screen, primary navigation, upcoming appointment placeholder or state, and entry points for preparation, log, calendar, and camera.
- **Done when:** A tester can open the app, understand the available actions, and reach each MVP screen.

**Milestone 2: Account and appointment setup**

- **What gets built:** Firebase Authentication, profile state, appointment creation, and persisted appointment data.
- **Done when:** A tester can create an account, schedule an appointment, close the app, reopen it, and see the appointment.

**Milestone 3: Preparation and question generation**

- **What gets built:** Guided preparation questionnaire, concern categories, local or rule-based question generation, and summary review.
- **Done when:** A tester can answer guided questions and receive a saved summary containing main concerns, goals, and at least five discussion questions.

**Milestone 4: Log and history**

- **What gets built:** Text-based context logging, basic category fields, optional photo attachment, calendar view, and entry history.
- **Done when:** A tester can save a log entry and find it again by date, including reopening and editing or deleting it.

**Milestone 5: Visit notes and end-to-end testing**

- **What gets built:** Visit outcome form, linked appointment history, persistent data, validation and save states, and the medical guidance disclaimer.
- **Done when:** A tester can complete the full core flow and keep the appointment summary and visit notes available after restarting the app.

## Assumptions and risks

- **Riskiest assumption:** Patients will complete a structured preparation flow rather than abandon it because they find it too long or burdensome.
- The generated questions may feel generic unless the flow captures enough of the patient's own language and situation.
- Photo attachment can add value for meal or medication context, but it may also increase setup time and privacy concerns.
- Diabetes-related free text and photos are sensitive health information; local and cloud storage must be protected and user-facing privacy language must be clear.
- The MVP relies on rule-based question generation, which may not understand every concern or produce individualized questions.
- Users may enter medical details they do not want to share. Cloud sync and sharing capabilities must remain opt-in and scoped to explicit user actions.
- Appointment timing, reminder behavior, and provider details may vary across users.

## Open questions

- How many preparation questions can users complete before effort becomes a barrier?
- Which predefined concern categories are most useful for the first version?
- Should users enter diabetes type and a diabetes-related profile field, or should those details remain optional?
- What minimum photo and text attachment privacy controls are required for the MVP?
- Are Firestore security rules and account deletion the required production baseline for the MVP?
- How should the app describe the difference between a generated discussion question and medical advice?
