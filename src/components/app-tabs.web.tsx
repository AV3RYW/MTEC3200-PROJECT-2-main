import { TabList, TabSlot, TabTrigger, Tabs } from 'expo-router/ui';
import { StyleSheet } from 'react-native';

import { MaxContentWidth, Spacing } from '@/constants/theme';

import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList style={styles.tabListContainer}>
        <ThemedView type="backgroundElement" style={styles.innerContainer}>
          <ThemedText type="smallBold" style={styles.brandText}>
            Care conversation
          </ThemedText>
          <TabTrigger name="home" href="/" style={styles.tabButtonView}>
            <ThemedText type="small">Home</ThemedText>
          </TabTrigger>
          <TabTrigger name="log" href="/log" style={styles.tabButtonView}>
            <ThemedText type="small">Log</ThemedText>
          </TabTrigger>
          <TabTrigger name="camera" href="/camera" style={styles.tabButtonView}>
            <ThemedText type="small">Camera</ThemedText>
          </TabTrigger>
          <TabTrigger name="calendar" href="/calendar" style={styles.tabButtonView}>
            <ThemedText type="small">Calendar</ThemedText>
          </TabTrigger>
          <TabTrigger name="account" href="/account" style={styles.tabButtonView}>
            <ThemedText type="small">Profile</ThemedText>
          </TabTrigger>
        </ThemedView>
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabListContainer: {
    position: 'absolute',
    width: '100%',
    padding: Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerContainer: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.five,
    borderRadius: Spacing.five,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    maxWidth: MaxContentWidth,
  },
  brandText: {
    marginRight: 'auto',
  },
  tabButtonView: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
  },
});
