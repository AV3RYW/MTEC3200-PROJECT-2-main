import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, TextInput } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAppData } from '@/context/app-data-context';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

function isValidDate(value: string) {
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(`${value}T12:00:00`);
  return !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value;
}

export default function AppointmentScreen() {
  const { addAppointment, isLoading } = useAppData();
  const safeAreaInsets = useSafeAreaInsets();
  const [appointmentDate, setAppointmentDate] = useState('');
  const [providerLabel, setProviderLabel] = useState('');
  const [status, setStatus] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const saveAppointment = async () => {
    if (!isValidDate(appointmentDate)) {
      setStatus('Enter a valid date in YYYY-MM-DD format.');
      return;
    }
    if (!providerLabel.trim()) {
      setStatus('Enter a provider or practice label.');
      return;
    }

    setIsSaving(true);
    try {
      await addAppointment(appointmentDate, providerLabel);
      setStatus('Appointment saved.');
      setAppointmentDate('');
      setProviderLabel('');
    } catch {
      setStatus('The appointment could not be saved.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ThemedView style={styles.screen}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          Platform.select({
            web: { paddingTop: Spacing.six },
            default: { paddingTop: safeAreaInsets.top + Spacing.four },
          }),
        ]}>
        <ThemedView style={styles.heading}>
          <ThemedText type="subtitle">New appointment</ThemedText>
          <ThemedText themeColor="textSecondary">
            Schedule an appointment and add it to your local history.
          </ThemedText>
        </ThemedView>

        {isLoading ? (
          <ThemedText themeColor="textSecondary">Loading appointments…</ThemedText>
        ) : (
          <>
            <ThemedView style={styles.field}>
              <ThemedText type="smallBold">Appointment date</ThemedText>
              <TextInput
                value={appointmentDate}
                onChangeText={setAppointmentDate}
                placeholder="YYYY-MM-DD"
                placeholderTextColor="#777777"
                accessibilityLabel="Appointment date"
                style={styles.input}
              />
            </ThemedView>

            <ThemedView style={styles.field}>
              <ThemedText type="smallBold">Provider or practice</ThemedText>
              <TextInput
                value={providerLabel}
                onChangeText={setProviderLabel}
                placeholder="For example, Endocrinology practice"
                placeholderTextColor="#777777"
                accessibilityLabel="Provider or practice"
                style={styles.input}
              />
            </ThemedView>

            {status ? (
              <ThemedText
                accessibilityLiveRegion="polite"
                themeColor="textSecondary"
                type="small">
                {status}
              </ThemedText>
            ) : null}

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Save appointment"
              disabled={isSaving}
              onPress={saveAppointment}
              style={({ pressed }) => [
                styles.primaryButton,
                (pressed || isSaving) && styles.pressed,
              ]}>
              <ThemedText type="smallBold" style={styles.primaryButtonText}>
                {isSaving ? 'Saving…' : 'Save appointment'}
              </ThemedText>
            </Pressable>
          </>
        )}

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Return to Home"
          onPress={() => router.replace('/')}>
          <ThemedText type="linkPrimary">Back to Home</ThemedText>
        </Pressable>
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
    paddingBottom: BottomTabInset + Spacing.five,
    gap: Spacing.four,
  },
  heading: { gap: Spacing.two },
  field: { gap: Spacing.two },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: '#9CA3AF',
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.three,
    color: '#000000',
    backgroundColor: '#FFFFFF',
  },
  primaryButton: {
    minHeight: 48,
    borderRadius: Spacing.two,
    backgroundColor: '#315C8C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: { color: '#FFFFFF' },
  pressed: { opacity: 0.75 },
});
