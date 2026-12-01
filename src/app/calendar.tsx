import { useMemo, useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { AppointmentRecord } from '../../lib/sample-data';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useAppData, type SavedContextLog } from '@/context/app-data-context';
import { useTheme } from '@/hooks/use-theme';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTH_FORMATTER = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
});

function getLocalDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getLogDateKey(dateTime: string) {
  const date = new Date(dateTime);
  return Number.isNaN(date.getTime()) ? '' : getLocalDateKey(date);
}

function getMonthKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function getMonthDate(monthKey: string) {
  const [year, month] = monthKey.split('-').map(Number);
  return new Date(year, month - 1, 1);
}

function getDateLabel(dateKey: string) {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(year, month - 1, day));
}

function getTimeLabel(dateTime: string) {
  const date = new Date(dateTime);
  if (Number.isNaN(date.getTime())) {
    return 'Time not available';
  }
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

function createMonthOptions(
  appointments: AppointmentRecord[],
  contextLogs: SavedContextLog[],
) {
  const months = new Set<string>();
  const currentMonth = new Date();
  for (let offset = -12; offset <= 12; offset += 1) {
    months.add(getMonthKey(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + offset, 1)));
  }
  for (const appointment of appointments) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(appointment.appointmentDate)) {
      months.add(appointment.appointmentDate.slice(0, 7));
    }
  }
  for (const log of contextLogs) {
    const dateKey = getLogDateKey(log.dateTime);
    if (dateKey) {
      months.add(dateKey.slice(0, 7));
    }
  }
  return [...months].sort().map((key) => ({ key, date: getMonthDate(key) }));
}

function DetailRow({ label, value }: { label: string; value: string }) {
  if (!value.trim()) {
    return null;
  }
  return (
    <ThemedView style={styles.detailRow}>
      <ThemedText type="smallBold" style={styles.detailLabel}>
        {label}
      </ThemedText>
      <ThemedText style={styles.detailValue}>{value}</ThemedText>
    </ThemedView>
  );
}

function DetailList({ label, values }: { label: string; values: string[] }) {
  if (values.length === 0) {
    return null;
  }
  return <DetailRow label={label} value={values.join(', ')} />;
}

function LogDetails({ log }: { log: SavedContextLog }) {
  return (
    <ThemedView type="backgroundElement" style={styles.entryCard}>
      <ThemedText type="smallBold">Daily log · {getTimeLabel(log.dateTime)}</ThemedText>
      <DetailRow label="Blood sugar" value={log.glucoseConcern} />
      <DetailRow label="Meal" value={log.meal} />
      <DetailRow label="Carbs" value={log.carbs ?? ''} />
      <DetailRow label="Insulin units" value={log.insulinUnits ?? ''} />
      <DetailRow label="Medication or insulin" value={log.medicationOrInsulin} />
      <DetailRow label="Activity" value={log.activity} />
      <DetailList label="Symptoms" values={log.symptoms} />
      <DetailRow label="Mood or stress" value={log.moodOrStress} />
      <DetailRow label="Note" value={log.note} />
      {log.photoReference ? (
        <DetailRow label="Photo attachment" value={log.photoReference} />
      ) : null}
    </ThemedView>
  );
}

function AppointmentDetails({ appointment }: { appointment: AppointmentRecord }) {
  const tasks = appointment.visitNotes.followUpTasks.map(
    (task) => `${task.title} · ${task.done ? 'Done' : `Due ${task.dueDate}`}`,
  );

  return (
    <ThemedView type="backgroundElement" style={styles.entryCard}>
      <ThemedText type="smallBold">Appointment · {appointment.providerLabel}</ThemedText>
      <DetailRow label="Preparation status" value={appointment.preparationStatus.replace('_', ' ')} />
      <DetailList label="Concerns" values={appointment.summary.concerns} />
      <DetailList label="Questions" values={appointment.summary.questions} />
      <DetailList label="Symptoms" values={appointment.summary.symptoms} />
      <DetailList label="Goals" values={appointment.summary.goals} />
      <DetailList label="Provider recommendations" values={appointment.visitNotes.providerRecommendations} />
      <DetailList label="Medication changes" values={appointment.visitNotes.medicationChanges} />
      <DetailList label="Follow-up tasks" values={tasks} />
    </ThemedView>
  );
}

export default function CalendarScreen() {
  const { appointments, contextLogs, isLoading, storageError } = useAppData();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const [selectedDateKey, setSelectedDateKey] = useState(getLocalDateKey(new Date()));
  const [isMonthPickerOpen, setIsMonthPickerOpen] = useState(false);

  const monthOptions = useMemo(
    () => createMonthOptions(appointments, contextLogs),
    [appointments, contextLogs],
  );
  const selectedMonthKey = selectedDateKey.slice(0, 7);
  const selectedMonth = getMonthDate(selectedMonthKey);
  const firstWeekdayOffset = (selectedMonth.getDay() + 6) % 7;
  const dayCount = new Date(
    selectedMonth.getFullYear(),
    selectedMonth.getMonth() + 1,
    0,
  ).getDate();
  const gridCellCount = Math.ceil((firstWeekdayOffset + dayCount) / 7) * 7;
  const cellSize = Math.max(
    34,
    Math.min(48, (windowWidth - Spacing.four * 2 - Spacing.two * 6) / 7),
  );

  const activityCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const log of contextLogs) {
      const dateKey = getLogDateKey(log.dateTime);
      if (dateKey) {
        counts.set(dateKey, (counts.get(dateKey) ?? 0) + 1);
      }
    }
    for (const appointment of appointments) {
      counts.set(
        appointment.appointmentDate,
        (counts.get(appointment.appointmentDate) ?? 0) + 1,
      );
    }
    return counts;
  }, [appointments, contextLogs]);

  const selectedLogs = contextLogs.filter(
    (log) => getLogDateKey(log.dateTime) === selectedDateKey,
  );
  const selectedAppointments = appointments.filter(
    (appointment) => appointment.appointmentDate === selectedDateKey,
  );
  const selectedDateHasData = selectedLogs.length + selectedAppointments.length > 0;

  const contentTopPadding =
    Platform.OS === 'web' ? Spacing.four : insets.top + Spacing.two;

  return (
    <ThemedView style={styles.screen}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: contentTopPadding,
            paddingBottom: insets.bottom + BottomTabInset + Spacing.five,
          },
        ]}>
        <ThemedView style={styles.heading}>
          <ThemedText type="subtitle">Calendar</ThemedText>
          <ThemedText themeColor="textSecondary">
            Choose a date to review saved context and appointments.
          </ThemedText>
        </ThemedView>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Choose month, currently ${MONTH_FORMATTER.format(selectedMonth)}`}
          accessibilityHint="Opens the month list."
          onPress={() => setIsMonthPickerOpen(true)}
          style={({ pressed }) => [
            styles.monthSelector,
            { borderColor: theme.textSecondary },
            pressed && styles.pressed,
          ]}>
          <ThemedText type="smallBold">{MONTH_FORMATTER.format(selectedMonth)}</ThemedText>
          <ThemedText type="smallBold" themeColor="textSecondary">
            ▼
          </ThemedText>
        </Pressable>

        <ThemedView type="backgroundElement" style={styles.calendarCard}>
          <ThemedView style={styles.weekdayRow}>
            {WEEKDAYS.map((weekday) => (
              <ThemedText
                key={weekday}
                type="smallBold"
                themeColor="textSecondary"
                style={[styles.weekday, { width: cellSize }]}>
                {weekday}
              </ThemedText>
            ))}
          </ThemedView>
          <ThemedView style={styles.dateGrid}>
            {Array.from({ length: gridCellCount }, (_, index) => {
              const day = index - firstWeekdayOffset + 1;
              if (day < 1 || day > dayCount) {
                return (
                  <ThemedView
                    key={`blank-${index}`}
                    style={[styles.dayCell, { width: cellSize, height: cellSize }]}
                  />
                );
              }
              const dateKey = `${selectedMonthKey}-${String(day).padStart(2, '0')}`;
              const itemCount = activityCounts.get(dateKey) ?? 0;
              const isSelected = selectedDateKey === dateKey;
              return (
                <Pressable
                  key={dateKey}
                  accessibilityRole="button"
                  accessibilityLabel={`${getDateLabel(dateKey)}${itemCount ? `, ${itemCount} saved item${itemCount === 1 ? '' : 's'}` : ''}`}
                  accessibilityState={{ selected: isSelected }}
                  onPress={() => setSelectedDateKey(dateKey)}
                  style={({ pressed }) => [
                    styles.dayCell,
                    {
                      width: cellSize,
                      height: cellSize,
                      backgroundColor: isSelected ? '#315C8C' : 'transparent',
                      borderColor: isSelected ? '#315C8C' : 'transparent',
                    },
                    pressed && styles.pressed,
                  ]}>
                  <ThemedText
                    type="small"
                    style={[
                      styles.dayNumber,
                      isSelected && styles.selectedDayText,
                    ]}>
                    {day}
                  </ThemedText>
                  {itemCount > 0 ? (
                    <ThemedView
                      style={[
                        styles.activityDot,
                        { backgroundColor: isSelected ? '#FFFFFF' : '#315C8C' },
                      ]}
                    />
                  ) : null}
                </Pressable>
              );
            })}
          </ThemedView>
          <ThemedView style={styles.legend}>
            <ThemedView style={[styles.activityDot, { backgroundColor: '#315C8C' }]} />
            <ThemedText type="small" themeColor="textSecondary">
              Saved log or appointment
            </ThemedText>
          </ThemedView>
        </ThemedView>

        <ThemedView style={styles.selectedDayHeading}>
          <ThemedText type="smallBold">{getDateLabel(selectedDateKey)}</ThemedText>
          {selectedDateHasData ? (
            <ThemedText type="small" themeColor="textSecondary">
              {selectedLogs.length + selectedAppointments.length} item
              {selectedLogs.length + selectedAppointments.length === 1 ? '' : 's'}
            </ThemedText>
          ) : null}
        </ThemedView>

        {isLoading ? (
          <ThemedText themeColor="textSecondary">Loading saved history…</ThemedText>
        ) : storageError ? (
          <ThemedView type="backgroundElement" style={styles.emptyCard}>
            <ThemedText type="smallBold">Saved history could not be loaded</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {storageError}
            </ThemedText>
          </ThemedView>
        ) : selectedDateHasData ? (
          <ThemedView style={styles.entries}>
            {selectedLogs.map((log) => (
              <LogDetails key={log.id} log={log} />
            ))}
            {selectedAppointments.map((appointment) => (
              <AppointmentDetails key={appointment.id} appointment={appointment} />
            ))}
          </ThemedView>
        ) : (
          <ThemedView type="backgroundElement" style={styles.emptyCard}>
            <ThemedText type="smallBold">No saved details for this date</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Choose another day to review its logs or appointments.
            </ThemedText>
          </ThemedView>
        )}
      </ScrollView>

      <Modal
        visible={isMonthPickerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsMonthPickerOpen(false)}>
        <ThemedView style={styles.modalBackdrop}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close month selector"
            onPress={() => setIsMonthPickerOpen(false)}
            style={StyleSheet.absoluteFill}
          />
          <ThemedView
            accessibilityViewIsModal
            type="background"
            style={styles.monthMenu}>
            <ThemedText type="smallBold" style={styles.monthMenuTitle}>
              Choose a month
            </ThemedText>
            <ScrollView style={styles.monthList}>
              {monthOptions.map(({ key, date }) => {
                const isSelected = key === selectedMonthKey;
                return (
                  <Pressable
                    key={key}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    onPress={() => {
                      setSelectedDateKey(`${key}-01`);
                      setIsMonthPickerOpen(false);
                    }}
                    style={({ pressed }) => [
                      styles.monthOption,
                      isSelected && { backgroundColor: theme.backgroundSelected },
                      pressed && styles.pressed,
                    ]}>
                    <ThemedText type={isSelected ? 'smallBold' : 'small'}>
                      {MONTH_FORMATTER.format(date)}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </ScrollView>
            <Pressable
              accessibilityRole="button"
              onPress={() => setIsMonthPickerOpen(false)}
              style={styles.closeButton}>
              <ThemedText type="smallBold">Close</ThemedText>
            </Pressable>
          </ThemedView>
        </ThemedView>
      </Modal>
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
  monthSelector: {
    minHeight: 48,
    paddingHorizontal: Spacing.three,
    borderWidth: 1,
    borderRadius: Spacing.five,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pressed: { opacity: 0.72 },
  calendarCard: {
    borderRadius: Spacing.three,
    padding: Spacing.two,
    gap: Spacing.two,
  },
  weekdayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  weekday: {
    textAlign: 'center',
    fontSize: 12,
  },
  dateGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  dayCell: {
    borderWidth: 1,
    borderRadius: Spacing.two,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.one,
  },
  dayNumber: { lineHeight: 20 },
  selectedDayText: { color: '#FFFFFF' },
  activityDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    position: 'absolute',
    bottom: 3,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.one,
  },
  selectedDayHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  entries: { gap: Spacing.three },
  entryCard: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  detailRow: { gap: Spacing.half },
  detailLabel: { fontSize: 13 },
  detailValue: { fontSize: 15 },
  emptyCard: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    padding: Spacing.four,
  },
  monthMenu: {
    width: '100%',
    maxWidth: 380,
    maxHeight: '80%',
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  monthMenuTitle: { paddingBottom: Spacing.one },
  monthList: { flexGrow: 0 },
  monthOption: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.two,
  },
  closeButton: {
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
