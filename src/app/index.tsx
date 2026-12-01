import { router } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { sampleAppointments } from '../../lib/sample-data';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useAppData, type SavedContextLog } from '@/context/app-data-context';

type QuickActionProps = {
  title: string;
  subtitle: string;
  iconLabel: 'LOG' | 'PHOTO';
  route: '/log' | '/calendar' | '/camera';
};

function formatAppointmentDate(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
  }).format(new Date(`${date}T12:00:00`));
}

function formatLogDate(dateTime: string) {
  const date = new Date(dateTime);
  if (Number.isNaN(date.getTime())) {
    return 'Date unavailable';
  }
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

function getLogPreview(log: SavedContextLog) {
  if (log.glucoseConcern) {
    return `Blood sugar: ${log.glucoseConcern}`;
  }
  if (log.meal) {
    return `Meal: ${log.meal}`;
  }
  if (log.note) {
    return log.note;
  }
  if (log.symptoms.length > 0) {
    return `Symptoms: ${log.symptoms.join(', ')}`;
  }
  return 'Open Calendar to review this saved log.';
}

function QuickAction({ title, subtitle, iconLabel, route }: QuickActionProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={() => router.push(route)}
      style={({ pressed }) => [styles.quickAction, pressed && styles.pressed]}>
      <ThemedView type="backgroundElement" style={styles.quickActionIcon}>
        <ThemedText type="smallBold">{iconLabel}</ThemedText>
      </ThemedView>
      <ThemedView style={styles.quickActionText}>
        <ThemedText type="smallBold">{title}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {subtitle}
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
}

export default function HomeScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const { profile, appointments, contextLogs } = useAppData();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const upcomingAppointment =
    appointments
      .filter((appointment) => new Date(`${appointment.appointmentDate}T12:00:00`) >= today)
      .sort((a, b) => a.appointmentDate.localeCompare(b.appointmentDate))[0] ??
    sampleAppointments.find((appointment) => appointment.appointmentDate === '2026-12-08') ??
    sampleAppointments[0];
  const lastAppointment =
    [...appointments]
      .sort((a, b) => b.appointmentDate.localeCompare(a.appointmentDate))
      .find((appointment) => new Date(`${appointment.appointmentDate}T12:00:00`) < today) ??
    sampleAppointments.find((appointment) => appointment.appointmentDate === '2026-10-14') ??
    sampleAppointments[1];
  const latestLog = [...contextLogs].sort((a, b) => b.dateTime.localeCompare(a.dateTime))[0];

  const preparationLabel =
    upcomingAppointment.preparationStatus === 'completed'
      ? 'Review preparation'
      : upcomingAppointment.preparationStatus === 'in_progress'
        ? 'Continue preparation'
        : 'Start preparation';

  return (
    <ThemedView style={styles.screen}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.content,
          Platform.select({
            web: { paddingTop: Spacing.six },
            default: { paddingTop: safeAreaInsets.top + Spacing.four },
          }),
        ]}>
        <ThemedView style={styles.header}>
          <ThemedText type="subtitle">
            {profile?.preferredName ? `Good morning, ${profile.preferredName}` : 'Good morning'}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Prepare for a more confident visit
          </ThemedText>
        </ThemedView>

        <ThemedView type="backgroundElement" style={styles.appointmentCard}>
          <ThemedView type="backgroundElement" style={styles.appointmentTopRow}>
            <ThemedView type="backgroundElement" style={styles.appointmentIcon}>
              <ThemedText type="smallBold">DATE</ThemedText>
            </ThemedView>
            <ThemedView type="backgroundElement" style={styles.appointmentText}>
              <ThemedText type="small" themeColor="textSecondary">
                NEXT APPOINTMENT
              </ThemedText>
              <ThemedText type="smallBold">
                {formatAppointmentDate(upcomingAppointment.appointmentDate)}
              </ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {upcomingAppointment.providerLabel}
              </ThemedText>
            </ThemedView>
          </ThemedView>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={preparationLabel}
            onPress={() => router.push('/appointment-preparation')}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
            <ThemedText type="smallBold" style={styles.primaryButtonText}>
              {preparationLabel}
            </ThemedText>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Schedule a new appointment"
            onPress={() => router.push('/appointment')}
            style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
            <ThemedText type="smallBold">Schedule new appointment</ThemedText>
          </Pressable>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="smallBold">Capture context</ThemedText>
          <ThemedView type="backgroundElement" style={styles.quickActions}>
            <QuickAction
              title="Add a log"
              subtitle="Save a daily detail"
              iconLabel="LOG"
              route="/log"
            />
            <ThemedView type="backgroundElement" style={styles.separator} />
            <QuickAction
              title="Open camera"
              subtitle="Attach meal or medicine"
              iconLabel="PHOTO"
              route="/camera"
            />
          </ThemedView>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="smallBold">Recent activity</ThemedText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              latestLog
                ? `View saved log from ${formatLogDate(latestLog.dateTime)} in Calendar`
                : `View appointment from ${formatAppointmentDate(lastAppointment.appointmentDate)} in Calendar`
            }
            onPress={() => router.push('/calendar')}
            style={({ pressed }) => [styles.historyCard, pressed && styles.pressed]}>
            <ThemedView type="backgroundElement" style={styles.historyText}>
              <ThemedText type="smallBold">{latestLog ? 'Latest log' : 'Past appointment'}</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {latestLog
                  ? `${formatLogDate(latestLog.dateTime)} · ${getLogPreview(latestLog)}`
                  : `${formatAppointmentDate(lastAppointment.appointmentDate)} · ${
                      lastAppointment.visitNotes.followUpTasks.filter((task) => task.done).length
                    } tasks done`}
              </ThemedText>
            </ThemedView>
            <ThemedText themeColor="textSecondary" style={styles.chevron}>
              ›
            </ThemedText>
          </Pressable>
        </ThemedView>

        <ThemedText type="small" themeColor="textSecondary" style={styles.disclaimer}>
          This app does not replace medical advice. Discussion questions are prompts to review with
          your healthcare team.
        </ThemedText>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollView: { flex: 1 },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.five,
    gap: Spacing.four,
  },
  header: { gap: Spacing.one },
  appointmentCard: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  appointmentTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  appointmentIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appointmentText: { flex: 1, gap: Spacing.half },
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
  section: { gap: Spacing.two },
  quickActions: {
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
  },
  quickAction: {
    minHeight: 84,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  quickActionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionText: { flex: 1 },
  separator: { height: StyleSheet.hairlineWidth },
  historyCard: {
    minHeight: 72,
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
  },
  historyText: { flex: 1 },
  chevron: { fontSize: 28, lineHeight: 32 },
  disclaimer: { textAlign: 'center' },
});
