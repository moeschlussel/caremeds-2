import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { GlassCard } from '../ui/GlassCard';
import { DynamicButtonGroup, ButtonOption } from '../ui/DynamicButtonGroup';
import { Ionicons } from '@expo/vector-icons';
import { palette, spacing } from '../theme/tokens';
import { mockUserSettings } from '../data/mockUserData';

interface NotificationsScreenProps {
  navigation?: any;
}

export function NotificationsScreen({ navigation }: NotificationsScreenProps) {
  const [refillReminderDays, setRefillReminderDays] = useState<Set<string>>(
    new Set([mockUserSettings.refill_reminder_days.toString()])
  );

  const handleGoBack = () => {
    if (navigation) {
      navigation.goBack();
    }
  };

  const handleRefillReminderChange = (value: string) => {
    setRefillReminderDays(new Set([value]));
  };

  const refillOptions: ButtonOption[] = [
    { value: '3', label: '3 days' },
    { value: '7', label: '7 days' },
    { value: '14', label: '14 days' },
    { value: 'other', label: 'Other' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={palette.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={styles.backButton} />
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Preferences Section */}
        <Text style={styles.sectionTitle}>PREFERENCES</Text>

        <GlassCard title="Refill Reminders" style={styles.card}>
          <Text style={styles.helperText}>
            Get reminded to refill your medications before they run out
          </Text>

          <View style={{ marginTop: spacing.md }}>
            <DynamicButtonGroup
              options={refillOptions}
              selectedValues={refillReminderDays}
              onSelect={handleRefillReminderChange}
              columns={2}
              multiSelect={false}
            />
          </View>
        </GlassCard>

        {/* Version Footer */}
        <Text style={styles.versionText}>CareMeds v2.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.bg0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: palette.gray900,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: palette.gray500,
    marginBottom: spacing.sm,
    letterSpacing: 0.5,
  },
  card: {
    marginBottom: spacing.lg,
  },
  helperText: {
    fontSize: 14,
    color: palette.gray500,
    lineHeight: 20,
  },
  versionText: {
    fontSize: 14,
    color: palette.gray500,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});
