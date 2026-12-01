import { router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';

export default function AppointmentPreparationScreen() {
  return (
    <ThemedView style={styles.screen}>
      <ThemedView style={styles.content}>
        <ThemedText type="subtitle">Appointment preparation</ThemedText>
        <ThemedText themeColor="textSecondary">
          This screen will guide you through concerns, symptoms, questions, and goals.
        </ThemedText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Return to Home"
          onPress={() => router.replace('/')}
          style={styles.button}>
          <ThemedText type="smallBold" style={styles.buttonText}>
            Back to Home
          </ThemedText>
        </Pressable>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
    gap: Spacing.three,
  },
  button: {
    minHeight: 48,
    borderRadius: Spacing.two,
    backgroundColor: '#315C8C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: '#FFFFFF' },
});
