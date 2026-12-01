# Local Data Schema

This schema is based on the Data section of `PRD.md` and the records in `lib/sample-data.ts`.

AsyncStorage stores key-value pairs, not relational SQL tables. These are logical tables: serialize each table as a JSON array, or serialize all arrays together under one AsyncStorage key. The IDs and foreign keys below describe how the records relate.

## Conventions

- `string (YYYY-MM-DD)` stores a calendar date, such as `2026-12-08`.
- `string (ISO 8601 date-time)` stores a date and time, such as `2026-11-20T06:15:00`.
- `string[]` and `object` are stored as JSON values inside AsyncStorage.
- A required field must be present. Nullable fields may contain `null`; optional fields may be omitted or set to `null` where shown in the sample rows.
- `[]` or `{}` in the sample rows means the sample source did not provide values for that field; it does not imply a user answered “none.”
- Sample IDs for nested rows are generated here to give each row a stable primary key; the source sample records only define appointment IDs.

## Tables

### `user_profiles`

One local profile per user. The sample appointments do not include a profile.

| Column | Type | Required | Notes |
|---|---|---:|---|
| `user_id` | string | Yes | Primary key and account identifier. |
| `preferred_name` | string | No | Display/preferred name; omit if the user does not provide one. |
| `diabetes_type` | string | No | Optional profile detail, only if the user chooses to provide it. |
| `preferences` | string[] (JSON) | Yes | App preferences; use `[]` when there are no saved preferences. |

**Sample rows:** None in `lib/sample-data.ts`.

### `appointments`

| Column | Type | Required | Notes |
|---|---|---:|---|
| `id` | string | Yes | Primary key. |
| `user_id` | string | No | Foreign key to `user_profiles.user_id`; optional for the current single-device sample. |
| `appointment_date` | string (YYYY-MM-DD) | Yes | Scheduled appointment date. |
| `provider_label` | string | Yes | Non-identifying provider or practice label. |
| `preparation_status` | `"not_started" \| "in_progress" \| "completed"` | Yes | Preparation progress. |

| id | user_id | appointment_date | provider_label | preparation_status |
|---|---|---|---|---|
| `appointment-001` | `null` | `2026-12-08` | Endocrinology practice | completed |
| `appointment-002` | `null` | `2026-10-14` | Diabetes care team | completed |
| `appointment-003` | `null` | `2027-01-19` | Endocrinology follow-up | in_progress |

### `appointment_preparations`

One preparation record per appointment. The sample contains a status and prepared summary, but not the original questionnaire answers or concern-category selections.

| Column | Type | Required | Notes |
|---|---|---:|---|
| `appointment_id` | string | Yes | Primary key and foreign key to `appointments.id`. |
| `concern_categories` | string[] (JSON) | Yes | Selected concern categories; use `[]` if not captured. |
| `symptoms` | string[] (JSON) | Yes | Symptoms entered for preparation. |
| `medication_or_insulin_issues` | string[] (JSON) | Yes | Issues entered for preparation; not medication instructions. |
| `lifestyle_challenges` | string[] (JSON) | Yes | Lifestyle challenges entered for preparation. |
| `goals` | string[] (JSON) | Yes | Personal goals for the appointment. |
| `free_text_answers` | object (JSON) | Yes | Answers keyed by question or prompt; use `{}` if none are available. |
| `completion_status` | `"not_started" \| "in_progress" \| "completed"` | Yes | Matches the appointment preparation status. |

| appointment_id | concern_categories | symptoms | medication_or_insulin_issues | lifestyle_challenges | goals | free_text_answers | completion_status |
|---|---|---|---|---|---|---|---|
| `appointment-001` | `[]` | `["Fatigue","Shakiness","Early-morning sweating"]` | `[]` | `[]` | `["Feel more confident recognizing low readings","Reduce surprise overnight lows"]` | `{}` | completed |
| `appointment-002` | `[]` | `["Headache","Difficulty concentrating"]` | `[]` | `[]` | `["Make daily logging easier","Reduce uncertainty about meal timing"]` | `{}` | completed |
| `appointment-003` | `[]` | `["Tiredness","Low motivation"]` | `[]` | `[]` | `["Create a manageable logging routine","Return to a few consistent daily diabetes tasks"]` | `{}` | in_progress |

### `appointment_summaries`

The appointment date is duplicated here as a summary snapshot; it should match the linked appointment. Summary questions are referenced by `question_ids`.

| Column | Type | Required | Notes |
|---|---|---:|---|
| `id` | string | Yes | Primary key. |
| `appointment_id` | string | Yes | Unique foreign key to `appointments.id`. |
| `appointment_date` | string (YYYY-MM-DD) | Yes | Date shown on the summary; matches the appointment date. |
| `concerns` | string[] (JSON) | Yes | Main concerns for discussion. |
| `question_ids` | string[] (JSON) | Yes | IDs of included rows in `generated_questions`. |
| `symptoms` | string[] (JSON) | Yes | Symptoms to discuss. |
| `goals` | string[] (JSON) | Yes | Personal goals for the visit. |

| id | appointment_id | appointment_date | concerns | question_ids | symptoms | goals |
|---|---|---|---|---|---|---|
| `appointment-001-summary` | `appointment-001` | `2026-12-08` | `["Frequent overnight lows after active evenings","Feeling tired during workdays"]` | `["question-001","question-002","question-003"]` | `["Fatigue","Shakiness","Early-morning sweating"]` | `["Feel more confident recognizing low readings","Reduce surprise overnight lows"]` |
| `appointment-002-summary` | `appointment-002` | `2026-10-14` | `["Inconsistent readings around shift changes","Difficulty remembering meals on unusually busy days"]` | `["question-004","question-005"]` | `["Headache","Difficulty concentrating"]` | `["Make daily logging easier","Reduce uncertainty about meal timing"]` |
| `appointment-003-summary` | `appointment-003` | `2027-01-19` | `["Feelings of diabetes burnout","Skipping routine checks during an unusually busy month"]` | `["question-006","question-007","question-008"]` | `["Tiredness","Low motivation"]` | `["Create a manageable logging routine","Return to a few consistent daily diabetes tasks"]` |

### `generated_questions`

| Column | Type | Required | Notes |
|---|---|---:|---|
| `id` | string | Yes | Primary key. |
| `appointment_id` | string | Yes | Foreign key to `appointments.id`. |
| `question_text` | string | Yes | Question to discuss with the healthcare team. |
| `topic_category` | string | No | Category is not included in the sample records. |
| `source_response` | string | No | Source response is not included in the sample records. |
| `included_in_summary` | boolean | Yes | Whether this question is included in the appointment summary. |

| id | appointment_id | question_text | topic_category | source_response | included_in_summary |
|---|---|---|---|---|---:|
| `question-001` | `appointment-001` | What pattern might explain the overnight lows? | `null` | `null` | true |
| `question-002` | `appointment-001` | Could evening activity or meal timing be affecting overnight readings? | `null` | `null` | true |
| `question-003` | `appointment-001` | What should I track for the next few weeks? | `null` | `null` | true |
| `question-004` | `appointment-002` | How much variation should I expect during schedule changes? | `null` | `null` | true |
| `question-005` | `appointment-002` | What is the easiest way to record meals during a busy shift? | `null` | `null` | true |
| `question-006` | `appointment-003` | How can the routine be simplified during stressful weeks? | `null` | `null` | true |
| `question-007` | `appointment-003` | Which information is most important to bring to follow-up visits? | `null` | `null` | true |
| `question-008` | `appointment-003` | What support options are available for diabetes burnout? | `null` | `null` | true |

### `visit_notes`

| Column | Type | Required | Notes |
|---|---|---:|---|
| `id` | string | Yes | Primary key. |
| `appointment_id` | string | Yes | Unique foreign key to `appointments.id`. |
| `provider_recommendations` | string[] (JSON) | Yes | Recommendations recorded from the visit. |
| `medication_changes` | string[] (JSON) | Yes | Medication or dosing changes explicitly communicated by the provider; never calculate them in the app. |
| `general_notes` | string | No | General visit notes; not included in the sample records. |

| id | appointment_id | provider_recommendations | medication_changes | general_notes |
|---|---|---|---|---|
| `appointment-001-visit` | `appointment-001` | `["Continue tracking overnight readings and evening activity.","Bring one example of each concern to the next visit."]` | `[]` | `null` |
| `appointment-002-visit` | `appointment-002` | `["Use short notes rather than trying to record a complete day.","Review repeated patterns at the next visit."]` | `["The patient was told to follow the existing medication plan discussed in the visit."]` | `null` |
| `appointment-003-visit` | `appointment-003` | `["Discussing priorities and reducing the burden of the routine.","Bring a short list of tasks that feel hardest."]` | `[]` | `null` |

### `follow_up_tasks`

| Column | Type | Required | Notes |
|---|---|---:|---|
| `id` | string | Yes | Primary key. |
| `visit_note_id` | string | Yes | Foreign key to `visit_notes.id`. |
| `title` | string | Yes | Follow-up action. |
| `due_date` | string (YYYY-MM-DD) | Yes | Intended completion date. |
| `done` | boolean | Yes | Whether the task is complete. |

| id | visit_note_id | title | due_date | done |
|---|---|---|---|---:|
| `task-001` | `appointment-001-visit` | Log evening activity and meals for two weeks | `2026-12-22` | false |
| `task-002` | `appointment-001-visit` | Write down questions as they come up | `2026-12-21` | true |
| `task-003` | `appointment-002-visit` | Review the next two weeks of context entries | `2026-10-28` | true |
| `task-004` | `appointment-002-visit` | Prepare three questions about schedule changes | `2026-11-03` | false |
| `task-005` | `appointment-003-visit` | Choose one simple daily task to resume | `2027-01-10` | false |

### `context_logs`

Sample logs are nested under appointments in `lib/sample-data.ts`; their `appointment_id` values below preserve that relationship. New daily logs may have no appointment, so `appointment_id` is optional.

| Column | Type | Required | Notes |
|---|---|---:|---|
| `id` | string | Yes | Primary key. |
| `appointment_id` | string | No | Foreign key to `appointments.id`; omit for an unlinked daily log. |
| `date_time` | string (ISO 8601 date-time) | Yes | When the context was recorded. |
| `glucose_concern` | string | Yes | User-entered glucose concern or observation; may be an empty string. |
| `medication_or_insulin` | string | Yes | User-entered medication or insulin detail; may be an empty string. |
| `carbs` | string | No | Optional carbohydrate value entered by the user. |
| `insulin_units` | string | No | Optional insulin units entered by the user; the app must not calculate or recommend a dose. |
| `meal` | string | Yes | Meal context; may be an empty string. |
| `activity` | string | Yes | Activity context; may be an empty string. |
| `symptoms` | string[] (JSON) | Yes | Symptoms; use `[]` when none are entered. |
| `mood_or_stress` | string | Yes | Mood or stress context; may be an empty string. |
| `note` | string | Yes | Free-text note; may be an empty string. |
| `photo_reference` | string or null | Yes | Optional photo reference; store `null` when no photo is attached. |

| id | appointment_id | date_time | glucose_concern | medication_or_insulin | carbs | insulin_units | meal | activity | symptoms | mood_or_stress | note | photo_reference |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `log-001` | `appointment-001` | `2026-11-20T06:15:00` | Glucose was low soon after waking after an active evening. | Recorded usual bedtime insulin dose. | `null` | `null` | Light dinner two hours before a long walk. | Long walk in the evening. | `["Shakiness","Sweating"]` | Tired but not stressed. | I remember feeling fine at bedtime, then waking up shaky. | `null` |
| `log-002` | `appointment-001` | `2026-11-22T15:40:00` | Glucose rose during a busy workday. | No dose change; usual scheduled medication. | `null` | `null` | Late lunch and a snack at an afternoon meeting. | Mostly seated with a short walk. | `["Thirst"]` | Busy and mildly frustrated. | The meeting ran late and I was not able to eat at my usual time. | `null` |
| `log-003` | `appointment-002` | `2026-10-02T13:10:00` | Reading was higher than usual after a shift started later than planned. | Recorded medication timing as usual. | `null` | `null` | Breakfast skipped; meal eaten near the start of the shift. | Standing and moving more than normal. | `["Headache"]` | Stressed by a changed work schedule. | The routine changed at the last minute and meals became hard to track. | `sample-meal-002.jpg` |
| `log-004` | `appointment-003` | `2026-12-12T20:25:00` | No single glucose concern; several routine tasks felt overwhelming. | Current routine recorded by the patient. | `null` | `null` | Takeout meal during a busy evening. | Minimal planned activity. | `["Tiredness"]` | Overwhelmed and emotionally drained. | I stopped logging because keeping up with work and diabetes felt too much. | `null` |

## Relationships

- `appointments.user_id` refers to `user_profiles.user_id` when a profile is available.
- `appointment_preparations.appointment_id`, `appointment_summaries.appointment_id`, and `visit_notes.appointment_id` refer to `appointments.id`.
- `generated_questions.appointment_id` refers to `appointments.id`; `appointment_summaries.question_ids` identifies the questions displayed in that summary.
- `follow_up_tasks.visit_note_id` refers to `visit_notes.id`.
- `context_logs.appointment_id` optionally refers to `appointments.id`.

## Sample Data Gaps

- There are no user-profile records in the sample.
- The source does not contain raw appointment-preparation answers, concern-category selections, lifestyle-challenge selections, generated-question categories, generated-question source responses, or general visit notes. The sample rows use empty arrays, empty objects, or `null` rather than inventing those values.
- The optional `carbs` and `insulin_units` fields were added to the TypeScript context-log type, but none of the existing sample logs provide values for them.
