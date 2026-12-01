import { useState } from 'react';
import {
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAppData } from '@/context/app-data-context';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type LogFieldProps = {
  label: string;
  value: string;
  placeholder: string;
  onChangeText: (value: string) => void;
  multiline?: boolean;
  keyboardType?: 'default' | 'decimal-pad';
  accessibilityHint?: string;
};

function LogField({
  label,
  value,
  placeholder,
  onChangeText,
  multiline = false,
  keyboardType = 'default',
  accessibilityHint,
}: LogFieldProps) {
  const theme = useTheme();
  return (
    <ThemedView style={styles.field}>
      <ThemedText type="smallBold">{label}</ThemedText>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={accessibilityHint}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.textSecondary}
        keyboardType={keyboardType}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={[
          styles.input,
          {
            backgroundColor: theme.background,
            borderColor: theme.textSecondary,
            color: theme.text,
          },
          multiline && styles.multilineInput,
        ]}
      />
    </ThemedView>
  );
}

export default function LogScreen() {
  const { addContextLog, isLoading, storageError } = useAppData();
  const theme = useTheme();
  const safeAreaInsets = useSafeAreaInsets();
  const [glucoseConcern, setGlucoseConcern] = useState('');
  const [medicationOrInsulin, setMedicationOrInsulin] = useState('');
  const [meal, setMeal] = useState('');
  const [carbs, setCarbs] = useState('');
  const [insulinUnits, setInsulinUnits] = useState('');
  const [activity, setActivity] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [moodOrStress, setMoodOrStress] = useState('');
  const [note, setNote] = useState('');
  const [status, setStatus] = useState('');
  const [statusIsError, setStatusIsError] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const saveLog = async () => {
    const hasContent = [
      glucoseConcern,
      medicationOrInsulin,
      meal,
      carbs,
      insulinUnits,
      activity,
      symptoms,
      moodOrStress,
      note,
    ].some((value) => value.trim().length > 0);

    if (!hasContent) {
      setStatusIsError(true);
      setStatus('Add at least one detail before saving.');
      return;
    }

    Keyboard.dismiss();
    setIsSaving(true);
    setStatus('');
    try {
      await addContextLog({
        dateTime: new Date().toISOString(),
        glucoseConcern: glucoseConcern.trim(),
        medicationOrInsulin: medicationOrInsulin.trim(),
        carbs: carbs.trim(),
        insulinUnits: insulinUnits.trim(),
        meal: meal.trim(),
        activity: activity.trim(),
        symptoms: symptoms
          .split(',')
          .map((symptom) => symptom.trim())
          .filter(Boolean),
        moodOrStress: moodOrStress.trim(),
        note: note.trim(),
        photoReference: null,
      });
      setGlucoseConcern('');
      setMedicationOrInsulin('');
      setMeal('');
      setCarbs('');
      setInsulinUnits('');
      setActivity('');
      setSymptoms('');
      setMoodOrStress('');
      setNote('');
      setStatusIsError(false);
      setStatus('Your log was saved on this device.');
    } catch {
      setStatusIsError(true);
      setStatus('The log could not be saved. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ThemedView style={styles.screen}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.content,
          Platform.select({
            web: { paddingTop: Spacing.four },
            default: { paddingTop: safeAreaInsets.top + Spacing.two },
          }),
          { paddingBottom: safeAreaInsets.bottom + BottomTabInset + Spacing.five },
        ]}>
        <ThemedView style={styles.heading}>
          <ThemedText type="subtitle">Add a new log</ThemedText>
          <ThemedText themeColor="textSecondary">
            Capture a few details to help remember what was happening.
          </ThemedText>
        </ThemedView>

        {isLoading ? (
          <ThemedText accessibilityRole="alert" themeColor="textSecondary">
            Loading your saved data…
          </ThemedText>
        ) : storageError ? (
          <ThemedView type="backgroundElement" style={styles.messageCard}>
            <ThemedText type="smallBold">Saved data could not be loaded</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {storageError}
            </ThemedText>
          </ThemedView>
        ) : (
          <ThemedView type="backgroundElement" style={styles.formCard}>
            <LogField
              label="Blood sugar"
              value={glucoseConcern}
              onChangeText={setGlucoseConcern}
              placeholder="Reading or what stood out"
              accessibilityHint="Optional; enter a reading or describe a glucose concern."
            />
            <LogField
              label="Meal"
              value={meal}
              onChangeText={setMeal}
              placeholder="What did you eat?"
            />

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Add photo"
              onPress={() => {
                setStatusIsError(false);
                setStatus('Photo capture is not available yet; you can still save this log.');
              }}
              style={({ pressed }) => [styles.photoButton, pressed && styles.pressed]}>
              <ThemedText type="smallBold" style={{ color: theme.text }}>
                Add photo
              </ThemedText>
            </Pressable>

            <ThemedView style={styles.numericRow}>
              <ThemedView style={styles.numericField}>
                <LogField
                  label="Carbs"
                  value={carbs}
                  onChangeText={setCarbs}
                  placeholder="Optional"
                  keyboardType="decimal-pad"
                  accessibilityHint="Optional; enter a value you already know."
                />
              </ThemedView>
              <ThemedView style={styles.numericField}>
                <LogField
                  label="Insulin units"
                  value={insulinUnits}
                  onChangeText={setInsulinUnits}
                  placeholder="Optional"
                  keyboardType="decimal-pad"
                  accessibilityHint="Optional record only; the app does not calculate or recommend doses."
                />
              </ThemedView>
            </ThemedView>
            <ThemedText type="small" themeColor="textSecondary">
              Enter values only if you want to record them. The app does not calculate or recommend
              dosing.
            </ThemedText>

            <LogField
              label="Medication or insulin details"
              value={medicationOrInsulin}
              onChangeText={setMedicationOrInsulin}
              placeholder="Optional details you want to remember"
            />
            <LogField
              label="Activity"
              value={activity}
              onChangeText={setActivity}
              placeholder="What were you doing?"
            />
            <LogField
              label="Symptoms"
              value={symptoms}
              onChangeText={setSymptoms}
              placeholder="Separate multiple symptoms with commas"
            />
            <LogField
              label="Mood or stress"
              value={moodOrStress}
              onChangeText={setMoodOrStress}
              placeholder="How were you feeling?"
            />
            <LogField
              label="Note"
              value={note}
              onChangeText={setNote}
              placeholder="Anything else you want to remember?"
              multiline
            />

            {status ? (
              <ThemedText
                accessibilityRole={statusIsError ? 'alert' : 'text'}
                accessibilityLiveRegion="polite"
                type="small"
                style={statusIsError ? styles.errorText : styles.successText}>
                {status}
              </ThemedText>
            ) : null}

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Save log"
              disabled={isSaving}
              onPress={saveLog}
              style={({ pressed }) => [
                styles.submitButton,
                (pressed || isSaving) && styles.pressed,
              ]}>
              <ThemedText type="smallBold" style={styles.submitButtonText}>
                {isSaving ? 'Saving…' : 'Log'}
              </ThemedText>
            </Pressable>
          </ThemedView>
        )}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    gap: Spacing.three,
  },
  heading: { gap: Spacing.one },
  formCard: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  field: { gap: Spacing.two },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.three,
    fontSize: 16,
  },
  multilineInput: {
    minHeight: 104,
    paddingTop: Spacing.two,
  },
  photoButton: {
    minHeight: 44,
    alignSelf: 'flex-start',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#9CA3AF',
    borderRadius: Spacing.five,
    paddingHorizontal: Spacing.three,
  },
  numericRow: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  numericField: { flex: 1 },
  submitButton: {
    minHeight: 52,
    borderRadius: Spacing.five,
    backgroundColor: '#315C8C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: { color: '#FFFFFF' },
  pressed: { opacity: 0.75 },
  errorText: { color: '#B42318' },
  successText: { color: '#18794E' },
  messageCard: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.two,
  },
});
