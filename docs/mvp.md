# MVP: Diabetes Care Conversation Assistant

## Project Overview

Diabetes Care Conversation Assistant is a mobile application designed to help people with diabetes have more productive and less stressful conversations with their endocrinologists and healthcare teams. Many patients feel interrogated during appointments and struggle to communicate their concerns, goals, and experiences effectively. The app helps users prepare for appointments, organize important health information, and build confidence in clinical discussions.

---

# Problem Statement

People with diabetes often:

- Feel overwhelmed during medical appointments.
- Forget important questions they want to ask.
- Have difficulty explaining symptoms, challenges, or concerns.
- Feel judged or interrogated when discussing diabetes management.
- Leave appointments without fully understanding their care plan.

This communication gap can lead to reduced patient engagement, lower satisfaction, and worse health outcomes.

---

# Target Users

## Primary Users

- Adults managing Type 1 Diabetes
- Adults managing Type 2 Diabetes
- Newly diagnosed diabetes patients

## Secondary Users

- Caregivers
- Diabetes educators
- Endocrinologists seeking better patient engagement

---

# Value Proposition

The application helps patients prepare for diabetes appointments through guided reflection, symptom tracking, and question generation so they can have more confident and productive healthcare conversations.

---

# MVP Goal

Validate that patients find value in a structured appointment preparation tool before investing in advanced health tracking, AI analysis, or healthcare integrations.

Success will be measured by:

- Users completing appointment preparation sessions.
- Users reporting increased confidence before appointments.
- Positive feedback on question-generation features.
- Return usage before multiple appointments.

---

# Core Features (Version 1)

## 1. Appointment Preparation Wizard

Users answer guided questions about:

- Blood sugar concerns
- Medication issues
- Symptoms
- Lifestyle challenges
- Goals for the upcoming appointment

### Why It Matters

Provides structure and reduces anxiety before visits.

---

## 2. Question Builder

Automatically generates discussion topics based on user responses.

Examples:

- "Should I adjust my insulin dosage?"
- "What can I do about frequent nighttime lows?"
- "Are my current A1C goals appropriate?"

### Why It Matters

Encourages active participation in appointments.

---

## 3. Appointment Summary

Generates a simple report containing:

- Main concerns
- Questions to ask
- Symptoms to discuss
- Personal health goals

### Why It Matters

Creates an actionable conversation guide.

---

## 4. Notes After Appointment

Patients can record:

- Provider recommendations
- Medication changes
- Follow-up tasks

### Why It Matters

Improves retention of visit information.

---

# Features Excluded From MVP

The following features will be considered for future releases:

- AI chatbot
- Continuous glucose monitor integration
- Electronic health record integration
- Medication reminders
- Provider messaging
- Predictive analytics
- Community support features
- Voice assistant functionality

---

# User Flow

1. User creates account.
2. User schedules appointment.
3. User completes preparation questionnaire.
4. App generates appointment summary.
5. User uses summary during provider visit.
6. User records visit outcomes.
7. User saves notes for future reference.

---

# Technical Requirements

## Frontend

- Unity
- TextMeshPro UI
- Mobile-first design

## Backend

- Firebase Authentication
- Firebase Firestore

## Data Storage

Store:

- User profile
- Appointment data
- Generated questions
- Appointment summaries
- Personal notes

---

# Success Metrics

## Engagement

- 70%+ of users complete appointment preparation.
- Average of 5+ questions generated per appointment.

## Retention

- 40%+ return for a second appointment preparation.

## Satisfaction

- 80%+ report feeling more prepared for appointments.

---

# Future Roadmap

## Phase 2

- AI-powered question recommendations
- Personalized diabetes insights
- Care team collaboration

## Phase 3

- CGM integration
- EHR integration
- Predictive health recommendations

---

# Risks

| Risk | Mitigation |
|--------|------------|
| Users find setup time-consuming | Streamline questionnaire |
| Generated questions feel generic | Improve personalization |
| Low retention | Add appointment reminders |
| Health advice concerns | Position tool as guidance, not medical advice |

---

# MVP Definition of Done

The MVP is considered complete when:

- Users can create an account.
- Users can complete an appointment preparation flow.
- Users receive a generated appointment summary.
- Users can save appointment notes.
- Data persists between sessions.
- The application is tested with target users.