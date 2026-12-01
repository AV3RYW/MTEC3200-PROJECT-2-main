export type DiabetesContextLog = {
  /** The date and time this context was recorded. */
  dateTime: string;
  /** A short description of an unusually high or low glucose concern. */
  glucoseConcern: string;
  /** Medication or insulin details entered by the patient, without medical recommendations. */
  medicationOrInsulin: string;
  /** Carbohydrate amount as entered by the patient; it is not calculated or recommended by the app. */
  carbs?: string;
  /** Insulin units as entered by the patient; it is not calculated or recommended by the app. */
  insulinUnits?: string;
  /** Food or meal context relevant to the recorded concern. */
  meal: string;
  /** Physical activity near the concern or during the day. */
  activity: string;
  /** Symptoms the patient experienced. */
  symptoms: string[];
  /** Stress or mood context that may be relevant to diabetes management. */
  moodOrStress: string;
  /** The patient's own words describing what happened or was difficult. */
  note: string;
  /** A fictional image reference for meal or medication context; null when no photo was captured. */
  photoReference: string | null;
};

export type AppointmentTask = {
  /** The specific follow-up action agreed during or after the appointment. */
  title: string;
  /** The date by which the patient intends to complete the task. */
  dueDate: string;
  /** Whether the patient considers the task complete. */
  done: boolean;
};

export type VisitNote = {
  /** A general summary of what the healthcare team discussed. */
  providerRecommendations: string[];
  /** Medication or dosing changes explicitly communicated by the provider. */
  medicationChanges: string[];
  /** Tasks for the patient to complete after the visit. */
  followUpTasks: AppointmentTask[];
};

export type AppointmentSummary = {
  /** The patient's most important concerns for the appointment. */
  concerns: string[];
  /** Questions to discuss with the healthcare team. */
  questions: string[];
  /** Symptoms the patient wants to make sure are addressed. */
  symptoms: string[];
  /** Personal goals the patient wants the care plan to support. */
  goals: string[];
};

export type AppointmentRecord = {
  /** An internal, fictional identifier for this record; it is not a person or account name. */
  id: string;
  /** The date of the scheduled appointment. */
  appointmentDate: string;
  /** A general provider or practice label that does not identify a real person or clinic. */
  providerLabel: string;
  /** Whether the patient has completed the appointment-preparation flow. */
  preparationStatus: "not_started" | "in_progress" | "completed";
  /** The structured concerns, symptoms, and goals prepared for the visit. */
  summary: AppointmentSummary;
  /** A history of relevant daily context captured around this appointment. */
  contextLogs: DiabetesContextLog[];
  /** Notes and follow-up actions captured after the appointment. */
  visitNotes: VisitNote;
};

export const sampleAppointments: AppointmentRecord[] = [
  {
    id: "appointment-001",
    appointmentDate: "2026-12-08",
    providerLabel: "Endocrinology practice",
    preparationStatus: "completed",
    summary: {
      concerns: [
        "Frequent overnight lows after active evenings",
        "Feeling tired during workdays",
      ],
      questions: [
        "What pattern might explain the overnight lows?",
        "Could evening activity or meal timing be affecting overnight readings?",
        "What should I track for the next few weeks?",
      ],
      symptoms: ["Fatigue", "Shakiness", "Early-morning sweating"],
      goals: [
        "Feel more confident recognizing low readings",
        "Reduce surprise overnight lows",
      ],
    },
    contextLogs: [
      {
        dateTime: "2026-11-20T06:15:00",
        glucoseConcern: "Glucose was low soon after waking after an active evening.",
        medicationOrInsulin: "Recorded usual bedtime insulin dose.",
        meal: "Light dinner two hours before a long walk.",
        activity: "Long walk in the evening.",
        symptoms: ["Shakiness", "Sweating"],
        moodOrStress: "Tired but not stressed.",
        note: "I remember feeling fine at bedtime, then waking up shaky.",
        photoReference: null,
      },
      {
        dateTime: "2026-11-22T15:40:00",
        glucoseConcern: "Glucose rose during a busy workday.",
        medicationOrInsulin: "No dose change; usual scheduled medication.",
        meal: "Late lunch and a snack at an afternoon meeting.",
        activity: "Mostly seated with a short walk.",
        symptoms: ["Thirst"],
        moodOrStress: "Busy and mildly frustrated.",
        note: "The meeting ran late and I was not able to eat at my usual time.",
        photoReference: null,
      },
    ],
    visitNotes: {
      providerRecommendations: [
        "Continue tracking overnight readings and evening activity.",
        "Bring one example of each concern to the next visit.",
      ],
      medicationChanges: [],
      followUpTasks: [
        {
          title: "Log evening activity and meals for two weeks",
          dueDate: "2026-12-22",
          done: false,
        },
        {
          title: "Write down questions as they come up",
          dueDate: "2026-12-21",
          done: true,
        },
      ],
    },
  },
  {
    id: "appointment-002",
    appointmentDate: "2026-10-14",
    providerLabel: "Diabetes care team",
    preparationStatus: "completed",
    summary: {
      concerns: [
        "Inconsistent readings around shift changes",
        "Difficulty remembering meals on unusually busy days",
      ],
      questions: [
        "How much variation should I expect during schedule changes?",
        "What is the easiest way to record meals during a busy shift?",
      ],
      symptoms: ["Headache", "Difficulty concentrating"],
      goals: [
        "Make daily logging easier",
        "Reduce uncertainty about meal timing",
      ],
    },
    contextLogs: [
      {
        dateTime: "2026-10-02T13:10:00",
        glucoseConcern: "Reading was higher than usual after a shift started later than planned.",
        medicationOrInsulin: "Recorded medication timing as usual.",
        meal: "Breakfast skipped; meal eaten near the start of the shift.",
        activity: "Standing and moving more than normal.",
        symptoms: ["Headache"],
        moodOrStress: "Stressed by a changed work schedule.",
        note: "The routine changed at the last minute and meals became hard to track.",
        photoReference: "sample-meal-002.jpg",
      },
    ],
    visitNotes: {
      providerRecommendations: [
        "Use short notes rather than trying to record a complete day.",
        "Review repeated patterns at the next visit.",
      ],
      medicationChanges: [
        "The patient was told to follow the existing medication plan discussed in the visit.",
      ],
      followUpTasks: [
        {
          title: "Review the next two weeks of context entries",
          dueDate: "2026-10-28",
          done: true,
        },
        {
          title: "Prepare three questions about schedule changes",
          dueDate: "2026-11-03",
          done: false,
        },
      ],
    },
  },
  {
    id: "appointment-003",
    appointmentDate: "2027-01-19",
    providerLabel: "Endocrinology follow-up",
    preparationStatus: "in_progress",
    summary: {
      concerns: [
        "Feelings of diabetes burnout",
        "Skipping routine checks during an unusually busy month",
      ],
      questions: [
        "How can the routine be simplified during stressful weeks?",
        "Which information is most important to bring to follow-up visits?",
        "What support options are available for diabetes burnout?",
      ],
      symptoms: ["Tiredness", "Low motivation"],
      goals: [
        "Create a manageable logging routine",
        "Return to a few consistent daily diabetes tasks",
      ],
    },
    contextLogs: [
      {
        dateTime: "2026-12-12T20:25:00",
        glucoseConcern: "No single glucose concern; several routine tasks felt overwhelming.",
        medicationOrInsulin: "Current routine recorded by the patient.",
        meal: "Takeout meal during a busy evening.",
        activity: "Minimal planned activity.",
        symptoms: ["Tiredness"],
        moodOrStress: "Overwhelmed and emotionally drained.",
        note: "I stopped logging because keeping up with work and diabetes felt too much.",
        photoReference: null,
      },
    ],
    visitNotes: {
      providerRecommendations: [
        "Discussing priorities and reducing the burden of the routine.",
        "Bring a short list of tasks that feel hardest.",
      ],
      medicationChanges: [],
      followUpTasks: [
        {
          title: "Choose one simple daily task to resume",
          dueDate: "2027-01-10",
          done: false,
        },
      ],
    },
  },
];
