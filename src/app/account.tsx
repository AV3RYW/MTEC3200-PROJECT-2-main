import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, TextInput } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAppData } from '@/context/app-data-context';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export default function AccountScreen() {
  const { profile, isLoading, saveProfile, clearProfile } = useAppData();
  const safeAreaInsets = useSafeAreaInsets();
  const [preferredName, setPreferredName] = useState(profile?.preferredName ?? '');
  const [diabetesType, setDiabetesType] = useState(profile?.diabetesType ?? '');
  const [status, setStatus] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const save = async () => {
    const name = preferredName.trim();
    if (!name) {
      setStatus('Enter a preferred name.');
      return;
    }

    setIsSaving(true);
    try {
      await saveProfile({
        preferredName: name,
        diabetesType: diabetesType.trim(),
        preferences: [],
      });
      setStatus('Local profile saved.');
    } catch {
      setStatus('The profile could not be saved.');
    } finally {
      setIsSaving(false);
    }
  };

  const clear = async () => {
    setIsSaving(true);
    try {
      await clearProfile();
      setPreferredName('');
      setDiabetesType('');
      setStatus('Local profile cleared.');
    } catch {
      setStatus('The profile could not be cleared.');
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
          <ThemedText type="subtitle">Local profile</ThemedText>
          <ThemedText themeColor="textSecondary">
            This prototype stores profile data only on this device. It is not an authenticated
            account yet.
          </ThemedText>
        </ThemedView>

        {isLoading ? (
          <ThemedText themeColor="textSecondary">Loading profile…</ThemedText>
        ) : (
          <>
            <ThemedView style={styles.field}>
              <ThemedText type="smallBold">Preferred name</ThemedText>
              <TextInput
                value={preferredName}
                onChangeText={setPreferredName}
                placeholder="Preferred name"
                placeholderTextColor="#777777"
                accessibilityLabel="Preferred name"
                style={styles.input}
              />
            </ThemedView>

            <ThemedView style={styles.field}>
              <ThemedText type="smallBold">Diabetes type (optional)</ThemedText>
              <TextInput
                value={diabetesType}
                onChangeText={setDiabetesType}
                placeholder="For example, Type 1 or Type 2"
                placeholderTextColor="#777777"
                accessibilityLabel="Diabetes type"
                style={styles.input}
              />
            </ThemedView>

            {status ? (
              <ThemedText
                accessibilityLiveRegion="polite"
                themeColor={status.includes('could not') || status.includes('Enter') ? 'textSecondary' : 'text'}
                type="small">
                {status}
              </ThemedText>
            ) : null}

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Save local profile"
              disabled={isSaving}
              onPress={save}
              style={({ pressed }) => [
                styles.primaryButton,
                (pressed || isSaving) && styles.pressed,
              ]}>
              <ThemedText type="smallBold" style={styles.primaryButtonText}>
                {isSaving ? 'Saving…' : 'Save profile'}
              </ThemedText>
            </Pressable>

            {profile ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Clear local profile"
                disabled={isSaving}
                onPress={clear}
                style={({ pressed }) => [
                  styles.secondaryButton,
                  pressed && styles.pressed,
                ]}>
                <ThemedText type="smallBold">Clear profile</ThemedText>
              </Pressable>
            ) : null}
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
  secondaryButton: {
    minHeight: 48,
    borderRadius: Spacing.two,
    borderWidth: 1,
    borderColor: '#9CA3AF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.75 },
});
